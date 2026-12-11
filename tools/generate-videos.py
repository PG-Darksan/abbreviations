#!/usr/bin/env python3
"""
Generate 16:9 HD (1280x720 @ 20fps) explainer MP4 videos, WebP posters,
WebVTT subtitles, and js/data-videos.js manifest for Abbreviations Atlas.

Uses persistent Chromium (Playwright) for museum-editorial HTML/CSS typography
and FFmpeg native C-SIMD filtergraphs (smoothup/fade xfade transitions + live
editorial progress bar) for crisp, fast, compact HD encoding.

Every video ends with a clean 3.5s HisatorNotebook sponsor end-card showing
ONLY the official icon and text (no app interior/UI).

Usage:
  python3 tools/generate-videos.py                           # Build all 232 videos
  python3 tools/generate-videos.py --ids special-overview,term-laser
  python3 tools/generate-videos.py --skip-existing           # Resume missing videos
  python3 tools/generate-videos.py --workers 2               # Parallel encode workers
  python3 tools/generate-videos.py --manifest-only           # Rebuild js/data-videos.js
  python3 tools/generate-videos.py --preview-dir /tmp/qa     # Dump sample PNG frames
"""

import argparse
import asyncio
import base64
import hashlib
import json
import math
import subprocess
import tempfile
import time
import wave
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

import edge_tts
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_PATH = ROOT / "tools" / "video-scripts.json"
TEMPLATE_PATH = ROOT / "tools" / "video-template.html"
AD_LOGO_HD = ROOT / "assets" / "hisator-logo-hd.png"
AD_LOGO_FALLBACK = ROOT / "assets" / "hisator-logo.png"
OUT_DIR = ROOT / "videos"
MANIFEST_JS_PATH = ROOT / "js" / "data-videos.js"
TTS_CACHE_DIR = Path("/tmp/abbr_atlas_tts_cache_v2")
FRAME_CACHE_DIR = Path("/tmp/abbr_atlas_frames_cache_v1")

WIDTH = 1280
HEIGHT = 720
FPS = 15
SR = 44100
DEFAULT_VOICE = "ja-JP-NanamiNeural"
DEFAULT_RATE = "+15%"
AD_DURATION = 3.5
MIN_SCENE_SEC = 2.6
SCENE_PAD_BEFORE = 0.20
SCENE_PAD_AFTER = 0.34


def fmt_vtt_time(sec: float) -> str:
    ms = int(round(max(0.0, sec) * 1000))
    h, rem = divmod(ms, 3600_000)
    m, rem = divmod(rem, 60_000)
    s, ms = divmod(rem, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{ms:03d}"


def clean_hex(hex_color: str) -> str:
    h = (hex_color or "#c84b31").strip().lstrip("#")
    if len(h) == 3:
        h = "".join(ch * 2 for ch in h)
    if len(h) != 6:
        return "c84b31"
    return h


def tts_cache_key(text: str, voice: str, rate: str) -> Path:
    digest = hashlib.sha1(f"{voice}|{rate}|{text}".encode("utf-8")).hexdigest()
    return TTS_CACHE_DIR / f"{digest}.wav"


async def synth_one_tts(
    sem: asyncio.Semaphore, text: str, voice: str, rate: str
) -> Path:
    wav_path = tts_cache_key(text, voice, rate)
    if wav_path.exists() and wav_path.stat().st_size > 1000:
        return wav_path

    async with sem:
        if wav_path.exists() and wav_path.stat().st_size > 1000:
            return wav_path
        mp3_tmp = wav_path.with_name(f"{wav_path.stem}.tmp.mp3")
        wav_tmp = wav_path.with_name(f"{wav_path.stem}.tmp.wav")
        last_err = None
        for attempt in range(5):
            try:
                comm = edge_tts.Communicate(text, voice=voice, rate=rate)
                await comm.save(str(mp3_tmp))
                cmd = [
                    "ffmpeg",
                    "-y",
                    "-v",
                    "error",
                    "-i",
                    str(mp3_tmp),
                    "-ac",
                    "1",
                    "-ar",
                    str(SR),
                    "-af",
                    "silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB",
                    "-f",
                    "wav",
                    str(wav_tmp),
                ]
                subprocess.run(cmd, check=True)
                wav_tmp.replace(wav_path)
                mp3_tmp.unlink(missing_ok=True)
                return wav_path
            except Exception as e:
                last_err = e
                mp3_tmp.unlink(missing_ok=True)
                wav_tmp.unlink(missing_ok=True)
                await asyncio.sleep(0.8 * (attempt + 1))
        raise RuntimeError(f"TTS failed after retries for {text[:30]!r}: {last_err}")


async def prefetch_all_tts(videos: list[dict], concurrency: int = 8) -> dict[str, str]:
    TTS_CACHE_DIR.mkdir(parents=True, exist_ok=True)
    jobs: dict[tuple[str, str, str], None] = {}
    for v in videos:
        voice = v.get("voice") or DEFAULT_VOICE
        for s in v.get("scenes", []):
            txt = (s.get("narration") or "").strip()
            if txt:
                jobs[(txt, voice, DEFAULT_RATE)] = None

    sem = asyncio.Semaphore(concurrency)
    total = len(jobs)
    done = 0
    t0 = time.time()
    mapping: dict[str, str] = {}

    async def runner(item):
        nonlocal done
        txt, voice, rate = item
        p = await synth_one_tts(sem, txt, voice, rate)
        done += 1
        if done % 60 == 0 or done == total:
            elapsed = time.time() - t0
            print(f"  [TTS] {done}/{total} clips ready ({elapsed:.1f}s)", flush=True)
        return item, str(p)

    results = await asyncio.gather(*(runner(item) for item in jobs.keys()))
    for (txt, voice, rate), path_str in results:
        mapping[f"{voice}|{rate}|{txt}"] = path_str
    return mapping


def read_wav_mono(path: str) -> np.ndarray:
    with wave.open(path, "rb") as wf:
        frames = wf.readframes(wf.getnframes())
        data = np.frombuffer(frames, dtype=np.int16).astype(np.float32) / 32768.0
        if wf.getnchannels() > 1:
            data = data.reshape(-1, wf.getnchannels()).mean(axis=1)
        return data


def synthesize_audio_track(
    scene_wavs: list[tuple[np.ndarray, float, float]],
    scene_starts: list[float],
    ad_start: float,
    total_dur: float,
    seed: int = 0,
) -> np.ndarray:
    """
    Build a polished 44.1kHz stereo audio mix:
      - Clear centered Japanese neural narration
      - Warm, gentle Rhodes/pad editorial BGM (ducked under voice)
      - Subtle marimba transition pluck at each scene change
      - Warm resolving chime at HisatorNotebook sponsor end-card
    """
    n_samples = int(math.ceil(total_dur * SR))
    t = np.arange(n_samples, dtype=np.float32) / SR

    chords = [
        [261.63, 329.63, 392.00, 493.88],
        [220.00, 261.63, 329.63, 392.00],
        [174.61, 220.00, 261.63, 329.63],
        [196.00, 246.94, 293.66, 329.63],
    ]
    shift = 1.0 if (seed % 2 == 0) else 1.12246
    bar_sec = 4.0
    bgm_l = np.zeros(n_samples, dtype=np.float32)
    bgm_r = np.zeros(n_samples, dtype=np.float32)

    n_bars = int(math.ceil(total_dur / bar_sec))
    for b in range(n_bars):
        s0 = int(b * bar_sec * SR)
        s1 = min(n_samples, int((b + 1) * bar_sec * SR))
        if s1 <= s0:
            break
        lt = np.arange(s1 - s0, dtype=np.float32) / SR
        dur_b = (s1 - s0) / SR
        env = np.minimum(1.0, lt / 0.45) * np.minimum(1.0, np.maximum(0.0, (dur_b - lt) / 0.45))
        chord = chords[b % len(chords)]
        seg_l = np.zeros_like(lt)
        seg_r = np.zeros_like(lt)
        for idx, f in enumerate(chord):
            freq = f * shift * (0.5 if idx == 0 else 1.0)
            wave_f = np.sin(2.0 * np.pi * freq * lt) + 0.16 * np.sin(4.0 * np.pi * freq * lt)
            pan = 0.38 + 0.24 * (idx / max(1, len(chord) - 1))
            seg_l += wave_f * (1.0 - pan) * 0.24
            seg_r += wave_f * pan * 0.24
        bgm_l[s0:s1] += seg_l * env
        bgm_r[s0:s1] += seg_r * env

    pulse = 0.85 + 0.15 * np.sin(2.0 * np.pi * 0.5 * t)
    bgm_l *= pulse * 0.085
    bgm_r *= pulse * 0.085

    voice = np.zeros(n_samples, dtype=np.float32)
    duck = np.ones(n_samples, dtype=np.float32)

    for samples, start_sec, _scene_dur in scene_wavs:
        peak = float(np.max(np.abs(samples))) if len(samples) else 0.0
        if peak > 1e-4:
            samples = samples * (0.82 / peak)
        s0 = int(round(start_sec * SR))
        s1 = min(n_samples, s0 + len(samples))
        if s1 > s0:
            voice[s0:s1] += samples[: s1 - s0]
            d0 = max(0, s0 - int(0.15 * SR))
            d1 = min(n_samples, s1 + int(0.20 * SR))
            duck[d0:d1] = 0.52

    win = int(0.08 * SR)
    if win > 1:
        kernel = np.ones(win, dtype=np.float32) / win
        duck = np.convolve(duck, kernel, mode="same")

    bgm_l *= duck
    bgm_r *= duck

    def add_chime(at_sec: float, freqs: list[float], amp: float = 0.12, decay: float = 0.38, spread: float = 0.05):
        for i, freq in enumerate(freqs):
            st = int(round((at_sec + i * spread) * SR))
            ln = int(round(decay * 3.0 * SR))
            en = min(n_samples, st + ln)
            if en <= st or st < 0:
                continue
            lt = np.arange(en - st, dtype=np.float32) / SR
            env = np.minimum(1.0, lt / 0.008) * np.exp(-lt / decay)
            tone = (np.sin(2.0 * np.pi * freq * lt) + 0.18 * np.sin(4.0 * np.pi * freq * lt)) * env * amp
            bgm_l[st:en] += tone * (0.55 if i % 2 == 0 else 0.45)
            bgm_r[st:en] += tone * (0.45 if i % 2 == 0 else 0.55)

    for idx, st_sec in enumerate(scene_starts):
        if idx == 0:
            add_chime(0.06, [523.25 * shift, 659.25 * shift], amp=0.09, decay=0.28, spread=0.055)
        else:
            add_chime(st_sec + 0.04, [587.33 * shift, 783.99 * shift], amp=0.08, decay=0.24, spread=0.045)

    # Warm resolving sponsor chime for HisatorNotebook end-card
    add_chime(
        ad_start + 0.08,
        [523.25 * shift, 659.25 * shift, 783.99 * shift, 1046.50 * shift],
        amp=0.11,
        decay=0.55,
        spread=0.075,
    )

    fi = min(n_samples, int(0.18 * SR))
    fo = min(n_samples, int(0.65 * SR))
    if fi > 0:
        ramp = np.linspace(0.0, 1.0, fi, dtype=np.float32)
        bgm_l[:fi] *= ramp
        bgm_r[:fi] *= ramp
    if fo > 0:
        ramp = np.linspace(1.0, 0.0, fo, dtype=np.float32)
        bgm_l[-fo:] *= ramp
        bgm_r[-fo:] *= ramp

    mix_l = np.clip(voice + bgm_l, -0.96, 0.96)
    mix_r = np.clip(voice + bgm_r, -0.96, 0.96)
    stereo = np.stack([mix_l, mix_r], axis=1)
    return (stereo * 32767.0).astype(np.int16)


def render_key_images_with_playwright(
    videos: list[dict], ad_logo_data_url: str, cache_dir: Path, preview_dir: Path | None = None
) -> dict[str, dict]:
    """
    Use a single persistent Chromium instance to render crisp HTML/CSS key frames
    and WebP posters for every video in the batch, reusing cached PNGs if present.
    """
    rendered: dict[str, dict] = {}
    cache_dir.mkdir(parents=True, exist_ok=True)
    ad_paths = [str(cache_dir / f"_shared_ad_step{st}.png") for st in (0, 1)]

    # Identify which videos actually need rendering
    need_ad = any(not Path(p).exists() for p in ad_paths)
    need_videos = []
    for v in videos:
        vid = v["id"]
        v_dir = cache_dir / vid
        poster_webp = OUT_DIR / f"{vid}.webp"
        scene_imgs = []
        missing = not poster_webp.exists()
        for s_idx, sc in enumerate(v["scenes"]):
            steps = [0, 1, 2] if sc.get("progressive") else [2]
            step_paths = [str(v_dir / f"s{s_idx}_st{st}.png") for st in steps]
            if any(not Path(p).exists() for p in step_paths):
                missing = True
            scene_imgs.append(step_paths)
        rendered[vid] = {"scene_imgs": scene_imgs, "ad_imgs": ad_paths}
        if missing or preview_dir:
            need_videos.append(v)

    if not need_ad and not need_videos:
        print(f"  [HTML->PNG] All {len(videos)} videos loaded from cache!", flush=True)
        return rendered

    template_url = TEMPLATE_PATH.as_uri()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": WIDTH, "height": HEIGHT}, device_scale_factor=1)
        page.goto(template_url, wait_until="load")

        if need_ad or preview_dir:
            for step in (0, 1):
                p_ad = Path(ad_paths[step])
                if not p_ad.exists() or preview_dir:
                    page.evaluate(
                        "payload => window.renderFrame(payload)",
                        {"template": "ad-hisator", "step": step, "adLogoDataUrl": ad_logo_data_url},
                    )
                    page.screenshot(path=str(p_ad))
                if preview_dir and step == 1:
                    preview_dir.mkdir(parents=True, exist_ok=True)
                    Image.open(p_ad).save(preview_dir / "ad_hisator_endcard.png")

        t0 = time.time()
        for idx, v in enumerate(need_videos):
            vid = v["id"]
            v_dir = cache_dir / vid
            v_dir.mkdir(parents=True, exist_ok=True)

            poster_webp = OUT_DIR / f"{vid}.webp"
            if not poster_webp.exists() or preview_dir:
                page.evaluate(
                    "payload => window.renderFrame(payload)",
                    {"template": "poster", "data": v["poster"]},
                )
                poster_png = v_dir / "poster.png"
                page.screenshot(path=str(poster_png))
                with Image.open(poster_png) as im:
                    im.convert("RGB").resize((640, 360), Image.Resampling.LANCZOS).save(
                        poster_webp, "WEBP", quality=82, method=4
                    )
                if preview_dir:
                    Image.open(poster_png).save(preview_dir / f"{vid}_poster.png")

            total_scenes = len(v["scenes"])
            for s_idx, sc in enumerate(v["scenes"]):
                steps = [0, 1, 2] if sc.get("progressive") else [2]
                for st in steps:
                    sp = v_dir / f"s{s_idx}_st{st}.png"
                    if not sp.exists() or preview_dir:
                        page.evaluate(
                            "payload => window.renderFrame(payload)",
                            {
                                "template": sc["template"],
                                "data": sc["data"],
                                "sceneIndex": s_idx,
                                "totalScenes": total_scenes,
                                "step": st,
                            },
                        )
                        page.screenshot(path=str(sp))
                    if preview_dir and st == 2:
                        Image.open(sp).save(preview_dir / f"{vid}_scene{s_idx}.png")

            if (idx + 1) % 30 == 0 or (idx + 1) == len(need_videos):
                print(
                    f"  [HTML->PNG] {idx + 1}/{len(need_videos)} rendered ({time.time() - t0:.1f}s)",
                    flush=True,
                )

        browser.close()
    return rendered


def encode_one_video(task: dict) -> dict:
    """
    Assemble timeline segments (scenes + progressive reveals + 3.5s HisatorNotebook
    icon+text end-card) and encode via FFmpeg C-SIMD xfade + live progress bar.
    """
    v = task["video"]
    vid = v["id"]
    scene_imgs_paths = task["scene_imgs"]
    ad_imgs_paths = task["ad_imgs"]
    tts_paths = task["tts_paths"]
    seed = task["seed"]

    # 1. Load narration audio & compute exact scene timings
    scene_wavs = []
    scene_starts = []
    scene_durs = []
    cursor = 0.0

    for wav_path in tts_paths:
        samples = read_wav_mono(wav_path)
        speech_dur = len(samples) / SR
        sc_dur = max(MIN_SCENE_SEC, SCENE_PAD_BEFORE + speech_dur + SCENE_PAD_AFTER)
        scene_starts.append(cursor)
        scene_durs.append(sc_dur)
        scene_wavs.append((samples, cursor + SCENE_PAD_BEFORE, sc_dur))
        cursor += sc_dur

    ad_start = cursor
    total_dur = ad_start + AD_DURATION

    # 2. Write WebVTT subtitles synced to narration
    vtt_lines = ["WEBVTT", ""]
    for s_idx, sc in enumerate(v["scenes"]):
        st = scene_starts[s_idx] + 0.12
        en = scene_starts[s_idx] + scene_durs[s_idx] - 0.12
        sub_txt = sc.get("subtitle") or sc.get("narration") or ""
        vtt_lines.append(f"{fmt_vtt_time(st)} --> {fmt_vtt_time(en)}")
        vtt_lines.append(sub_txt)
        vtt_lines.append("")
    vtt_lines.append(f"{fmt_vtt_time(ad_start + 0.25)} --> {fmt_vtt_time(total_dur - 0.15)}")
    vtt_lines.append("[PR] HisatorNotebook — 調べた略語をマインドマップと AI で整理")
    vtt_lines.append("")
    (OUT_DIR / f"{vid}.vtt").write_text("\n".join(vtt_lines), encoding="utf-8")

    # 3. Synthesize mixed stereo WAV
    audio_int16 = synthesize_audio_track(scene_wavs, scene_starts, ad_start, total_dur, seed=seed)
    wav_tmp = Path(tempfile.mkstemp(prefix=f"aud_{vid}_", suffix=".wav")[1])
    with wave.open(str(wav_tmp), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(audio_int16.tobytes())

    # 4. Build visual segment timeline: list of (img_path, visible_dur, trans_in_type, trans_in_dur)
    # Using xfade semantics: each transition overlaps previous segment by trans_dur.
    segments: list[tuple[str, float, str, float]] = []

    for s_idx, step_paths in enumerate(scene_imgs_paths):
        s_dur = scene_durs[s_idx]
        if len(step_paths) == 3:
            d0 = max(0.85, s_dur * 0.24)
            d1 = max(0.95, s_dur * 0.30)
            d2 = max(1.00, s_dur - d0 - d1)
            segments.append((step_paths[0], d0, "smoothup" if s_idx > 0 else "none", 0.38 if s_idx > 0 else 0.0))
            segments.append((step_paths[1], d1, "fade", 0.30))
            segments.append((step_paths[2], d2, "fade", 0.30))
        else:
            segments.append((step_paths[-1], s_dur, "smoothup" if s_idx > 0 else "none", 0.38 if s_idx > 0 else 0.0))

    # Mandatory 3.5s HisatorNotebook icon+text end-card (step0 icon -> step1 full icon + text)
    segments.append((ad_imgs_paths[0], 0.55, "fade", 0.40))
    segments.append((ad_imgs_paths[1], AD_DURATION - 0.55, "smoothup", 0.38))

    # Compute exact FFmpeg input durations so xfade overlaps sum to exact total_dur
    n_seg = len(segments)
    cmd = ["ffmpeg", "-y", "-v", "error", "-threads", "1"]
    for i, (img_p, vis_dur, _tr, _td) in enumerate(segments):
        next_td = segments[i + 1][3] if i + 1 < n_seg else 0.0
        in_dur = vis_dur + next_td + (0.10 if i == n_seg - 1 else 0.0)
        cmd += ["-loop", "1", "-framerate", str(FPS), "-t", f"{in_dur:.3f}", "-i", img_p]

    # Accent progress bar source
    bar_idx = n_seg
    accent_hex = clean_hex(v.get("accent") or "#c84b31")
    cmd += ["-f", "lavfi", "-i", f"color=c=#{accent_hex}:s={WIDTH}x6:r={FPS}"]

    # Audio input
    aud_idx = n_seg + 1
    cmd += ["-i", str(wav_tmp)]

    # Build filter_complex chain (convert PNG inputs to yuv420p first for fast SIMD xfade)
    filters = []
    for i in range(n_seg):
        if i == 0:
            filters.append("[0:v]format=yuv420p,fade=t=in:st=0:d=0.28[s0]")
        else:
            filters.append(f"[{i}:v]format=yuv420p[s{i}]")
    filters.append(f"[{bar_idx}:v]format=yuv420p[bar]")

    cur_label = "s0"
    acc_time = segments[0][1]

    for i in range(1, n_seg):
        _p, vis_dur, tr_type, tr_dur = segments[i]
        out_label = f"v{i}"
        offset = max(0.05, acc_time)
        filters.append(
            f"[{cur_label}][s{i}]xfade=transition={tr_type}:duration={tr_dur:.3f}:offset={offset:.3f}[{out_label}]"
        )
        cur_label = out_label
        acc_time += vis_dur

    # Overlay smooth animated progress bar along bottom edge
    filters.append(
        f"[{cur_label}][bar]overlay=x=-{WIDTH}+{WIDTH}*t/{total_dur:.3f}:y={HEIGHT - 6}:shortest=1[vout]"
    )

    mp4_path = OUT_DIR / f"{vid}.mp4"
    mp4_tmp = OUT_DIR / f".{vid}.tmp.mp4"

    cmd += [
        "-filter_complex",
        ";".join(filters),
        "-map",
        "[vout]",
        "-map",
        f"{aud_idx}:a:0",
        "-c:v",
        "libx264",
        "-profile:v",
        "high",
        "-level",
        "4.0",
        "-pix_fmt",
        "yuv420p",
        "-preset",
        "veryfast",
        "-tune",
        "stillimage",
        "-crf",
        "28",
        "-g",
        str(FPS * 3),
        "-c:a",
        "aac",
        "-b:a",
        "48k",
        "-ac",
        "2",
        "-ar",
        str(SR),
        "-movflags",
        "+faststart",
        "-t",
        f"{total_dur:.3f}",
        str(mp4_tmp),
    ]

    try:
        subprocess.run(cmd, check=True)
        mp4_tmp.replace(mp4_path)
    finally:
        wav_tmp.unlink(missing_ok=True)
        mp4_tmp.unlink(missing_ok=True)

    return {
        "id": vid,
        "duration": round(total_dur, 1),
        "bytes": mp4_path.stat().st_size,
    }


def probe_duration(mp4_path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(mp4_path),
        ],
        text=True,
    ).strip()
    return round(float(out), 1)


def write_manifest(all_videos: list[dict]):
    items = []
    for v in all_videos:
        vid = v["id"]
        mp4 = OUT_DIR / f"{vid}.mp4"
        webp = OUT_DIR / f"{vid}.webp"
        vtt = OUT_DIR / f"{vid}.vtt"
        if not mp4.exists():
            continue
        dur = probe_duration(mp4)
        items.append(
            {
                "id": vid,
                "kind": v["kind"],
                "termId": v.get("termId") or None,
                "typeId": v.get("typeId") or None,
                "category": v["category"],
                "categoryName": v["categoryName"],
                "categoryShort": v["categoryShort"],
                "accent": v["accent"],
                "title": v["title"],
                "shortTitle": v["shortTitle"],
                "badge": v["badge"],
                "typeLabel": v["typeLabel"],
                "isMyth": bool(v.get("isMyth")),
                "featured": bool(v.get("featured")),
                "duration": dur,
                "src": f"./videos/{vid}.mp4",
                "poster": f"./videos/{vid}.webp" if webp.exists() else "",
                "vtt": f"./videos/{vid}.vtt" if vtt.exists() else "",
            }
        )

    js = (
        "/* ==========================================================================\n"
        "   略語アトラス（Abbreviations Atlas）— 解説動画マニフェスト（自動生成）\n"
        "   ========================================================================== */\n"
        "(function (global) {\n"
        '  "use strict";\n'
        f"  global.ABBR_VIDEOS = {json.dumps(items, ensure_ascii=False)};\n"
        "})(window);\n"
    )
    MANIFEST_JS_PATH.write_text(js, encoding="utf-8")
    print(f"Wrote manifest: {len(items)} videos -> {MANIFEST_JS_PATH}", flush=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--ids", default="", help="Comma-separated video IDs to build")
    parser.add_argument("--skip-existing", action="store_true")
    parser.add_argument("--limit", type=int, default=0, help="Max videos to build in this run")
    parser.add_argument("--workers", type=int, default=2)
    parser.add_argument("--tts-concurrency", type=int, default=8)
    parser.add_argument("--manifest-only", action="store_true")
    parser.add_argument("--preview-dir", default="")
    args = parser.parse_args()

    payload = json.loads(SCRIPTS_PATH.read_text(encoding="utf-8"))
    all_videos = payload["videos"]
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    if args.manifest_only:
        write_manifest(all_videos)
        return

    if args.ids:
        wanted = {x.strip() for x in args.ids.split(",") if x.strip()}
        target_videos = [v for v in all_videos if v["id"] in wanted]
    else:
        target_videos = all_videos

    if args.skip_existing:
        target_videos = [
            v
            for v in target_videos
            if not (
                (OUT_DIR / f"{v['id']}.mp4").exists()
                and (OUT_DIR / f"{v['id']}.webp").exists()
                and (OUT_DIR / f"{v['id']}.vtt").exists()
            )
        ]

    if args.limit > 0:
        target_videos = target_videos[: args.limit]

    if not target_videos:
        print("All target videos already exist.")
        write_manifest(all_videos)
        return

    logo_path = AD_LOGO_HD if AD_LOGO_HD.exists() else AD_LOGO_FALLBACK
    logo_b64 = base64.b64encode(logo_path.read_bytes()).decode("ascii")
    ad_logo_data_url = f"data:image/png;base64,{logo_b64}"

    print(f"Building {len(target_videos)} HD videos (1280x720 @ {FPS}fps)...", flush=True)
    t_total = time.time()

    print("Step 1/3: Synthesizing Japanese neural narration (edge-tts)...", flush=True)
    tts_map = asyncio.run(prefetch_all_tts(target_videos, concurrency=args.tts_concurrency))

    preview_dir = Path(args.preview_dir) if args.preview_dir else None
    print("Step 2/3: Rendering editorial HTML/CSS scene frames & WebP posters...", flush=True)
    rendered = render_key_images_with_playwright(
        target_videos, ad_logo_data_url, FRAME_CACHE_DIR, preview_dir=preview_dir
    )

    print(f"Step 3/3: Encoding MP4 videos ({args.workers} workers)...", flush=True)
    tasks = []
    for idx, v in enumerate(target_videos):
        vid = v["id"]
        voice = v.get("voice") or DEFAULT_VOICE
        tts_paths = [
            tts_map[f"{voice}|{DEFAULT_RATE}|{(s.get('narration') or '').strip()}"]
            for s in v["scenes"]
        ]
        tasks.append(
            {
                "video": v,
                "scene_imgs": rendered[vid]["scene_imgs"],
                "ad_imgs": rendered[vid]["ad_imgs"],
                "tts_paths": tts_paths,
                "seed": idx,
            }
        )

    t_enc = time.time()
    total_bytes = 0
    done = 0
    if args.workers <= 1:
        for tk in tasks:
            res = encode_one_video(tk)
            done += 1
            total_bytes += res["bytes"]
            print(
                f"  [MP4] {done}/{len(tasks)} {res['id']}: {res['duration']}s, {res['bytes']/1024:.0f} KB",
                flush=True,
            )
    else:
        with ProcessPoolExecutor(max_workers=args.workers) as ex:
            futs = {ex.submit(encode_one_video, tk): tk["video"]["id"] for tk in tasks}
            for fut in as_completed(futs):
                res = fut.result()
                done += 1
                total_bytes += res["bytes"]
                if done % 10 == 0 or done == len(tasks) or len(tasks) <= 10:
                    elapsed = time.time() - t_enc
                    avg_kb = (total_bytes / done) / 1024
                    rate_s = elapsed / done
                    eta = rate_s * (len(tasks) - done)
                    print(
                        f"  [MP4] {done}/{len(tasks)} ({elapsed:.1f}s, avg {avg_kb:.0f} KB, ETA {eta:.0f}s) last={res['id']}",
                        flush=True,
                    )

    print(
        f"Finished {len(target_videos)} videos in {time.time() - t_total:.1f}s "
        f"(batch size: {total_bytes / (1024*1024):.1f} MB)",
        flush=True,
    )
    write_manifest(all_videos)


if __name__ == "__main__":
    main()
