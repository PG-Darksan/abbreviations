#!/usr/bin/env node
/**
 * Build structured narration & visual scene scripts for all 232 explainer videos
 * in Abbreviations Atlas (1 site overview + 1 myth special + 5 taxonomy guides
 * + 10 category digests + 215 individual abbreviation explainers).
 *
 * Output: tools/video-scripts.json
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function loadAtlasData() {
  const ctx = { window: {} };
  ctx.globalThis = ctx;
  ctx.self = ctx.window;
  vm.createContext(ctx);
  for (const rel of ["js/data-core.js", "js/data-extended.js"]) {
    const code = fs.readFileSync(path.join(ROOT, rel), "utf8");
    vm.runInContext(code, ctx, { filename: rel });
  }
  return {
    categories: ctx.window.ABBR_CATEGORIES || [],
    types: ctx.window.ABBR_TYPES || {},
    terms: ctx.window.ABBR_TERMS || [],
  };
}

function cleanSpeech(text) {
  return String(text || "")
    .replace(/[「」『』]/g, " ")
    .replace(/〇〇/g, "まるまる")
    .replace(/（[^）]{1,40}）/g, (m) => {
      const inner = m.slice(1, -1).trim();
      if (/^[A-Za-z0-9\s\-/:.&+]+$/.test(inner)) return "";
      return `、${inner}、`;
    })
    .replace(/\([^)]{1,40}\)/g, (m) => {
      const inner = m.slice(1, -1).trim();
      if (/^[A-Za-z0-9\s\-/:.&+]+$/.test(inner)) return "";
      return `、${inner}、`;
    })
    .replace(/[／/]/g, "、")
    .replace(/→/g, "、つまり")
    .replace(/[！!]+/g, "。")
    .replace(/\s+/g, " ")
    .replace(/、+/g, "、")
    .replace(/、\s*。/g, "。")
    .replace(/。\s*、/g, "。")
    .replace(/。+/g, "。")
    .replace(/^[、。]+|[、]+$/g, "")
    .trim();
}

function ensurePeriod(s) {
  const t = String(s || "").trim();
  if (!t) return "";
  return /[。！？!?]$/.test(t) ? t : `${t}。`;
}

function trimSentence(str, maxChars) {
  const s = String(str || "").trim();
  if (s.length <= maxChars) return s;
  const cut = s.slice(0, maxChars);
  const idx = Math.max(cut.lastIndexOf("。"), cut.lastIndexOf("、"));
  if (idx >= Math.floor(maxChars * 0.55)) {
    return cut.slice(0, idx + 1).replace(/、$/, "。");
  }
  return `${cut}…`;
}

function firstSentence(str, maxChars = 76) {
  const s = String(str || "").trim();
  const idx = s.indexOf("。");
  if (idx !== -1 && idx + 1 <= maxChars) {
    return s.slice(0, idx + 1);
  }
  return trimSentence(s, maxChars);
}

function primaryReading(term) {
  const r = String(term.reading || term.abbr || "").trim();
  // Take first reading if separated by ／ or / or ・ when multiple readings listed
  const first = r.split(/[／/]/)[0].trim();
  return first || term.abbr;
}

function buildTermVideo(term, catMap, types) {
  const cat = catMap.get(term.category) || {
    id: term.category,
    name: "略語",
    short: "略語",
    color: "#1F6E6C",
  };
  const typeObj = types[term.type] || { label: "略語", short: "略語" };
  const spokenName = primaryReading(term);
  const parts = Array.isArray(term.parts) ? term.parts : [];

  // Scene 1: Hook / Acronym Intro
  let introNarration;
  let introSubtitle;
  if (term.isMyth) {
    introNarration = ensurePeriod(
      `${spokenName}。よく聞く正式名称は、実は誤解かもしれません`
    );
    introSubtitle = `${term.abbr}（${term.reading}）— 実は誤解されやすい略語の正体とは？`;
  } else if (term.category === "japanese") {
    introNarration = ensurePeriod(
      `${spokenName}。普段何気なく使っているこの言葉、実は略語なんです`
    );
    introSubtitle = `${term.abbr}（${term.reading}）— 普段使っているけれど、実は略語！`;
  } else if (term.type === "acronym") {
    introNarration = ensurePeriod(
      `${spokenName}。単語のように読むこの言葉、実は頭文字から生まれた略語です`
    );
    introSubtitle = `${term.abbr}（${term.reading}）— 頭字語（アクロニム）を解剖`;
  } else {
    introNarration = ensurePeriod(
      `${spokenName}。正式名称と成り立ちを、1文字ずつ読み解きます`
    );
    introSubtitle = `${term.abbr}（${term.reading}）— 正式名称と頭文字の意味を読み解く`;
  }

  // Scene 2: Anatomy Breakdown
  let anatomyNarration;
  let anatomySubtitle;
  const jpClean = cleanSpeech(term.jpName);
  const summaryShort = cleanSpeech(firstSentence(term.summary, 66));

  if (term.isMyth) {
    anatomyNarration = ensurePeriod(
      `日本語では、${jpClean}。${summaryShort}`
    );
    anatomySubtitle = `${term.abbr}：${term.jpName} — ${firstSentence(term.summary, 58)}`;
  } else {
    const partHighlights = parts
      .slice(0, 4)
      .map((p) => {
        const mean = cleanSpeech(String(p.mean || "").split(/[（(]/)[0]);
        return mean;
      })
      .filter(Boolean);
    if (partHighlights.length >= 2 && jpClean.length <= 26) {
      anatomyNarration = ensurePeriod(
        `日本語では、${jpClean}。${summaryShort}`
      );
    } else {
      anatomyNarration = ensurePeriod(
        `意味は、${jpClean}。${summaryShort}`
      );
    }
    anatomySubtitle = `${term.full}（${term.jpName}）`;
  }

  // Scene 3: Trivia / Myth-Busting / Insight
  let insightText;
  let insightTag;
  let insightNarration;
  let insightSubtitle;

  if (term.isMyth && term.mythNote) {
    insightTag = "誤解・バクロニム検証";
    insightText = trimSentence(term.mythNote, 118);
    insightNarration = ensurePeriod(cleanSpeech(trimSentence(term.mythNote, 82)));
    insightSubtitle = trimSentence(term.mythNote, 74);
  } else if (term.trivia) {
    insightTag = "豆知識・由来のトリビア";
    insightText = trimSentence(term.trivia, 118);
    insightNarration = ensurePeriod(
      `豆知識です。${cleanSpeech(trimSentence(term.trivia, 78))}`
    );
    insightSubtitle = `豆知識：${trimSentence(term.trivia, 70)}`;
  } else {
    insightTag = "詳しい解説";
    insightText = trimSentence(term.detail, 118);
    insightNarration = ensurePeriod(cleanSpeech(trimSentence(term.detail, 80)));
    insightSubtitle = trimSentence(term.detail, 72);
  }

  return {
    id: `term-${term.id}`,
    kind: "term",
    termId: term.id,
    category: term.category,
    categoryName: cat.name,
    categoryShort: cat.short,
    accent: term.isMyth ? "#A6721F" : cat.color,
    voice: term.isMyth ? "ja-JP-KeitaNeural" : "ja-JP-NanamiNeural",
    title: `${term.abbr}（${term.reading}）の正式名称と由来`,
    shortTitle: `${term.abbr} — ${term.jpName}`,
    badge: term.isMyth ? "誤解・由来検証" : cat.short,
    typeLabel: typeObj.short || "略語",
    isMyth: Boolean(term.isMyth),
    featured: Boolean(term.featured),
    poster: {
      mode: "term",
      kicker: `${cat.short} · ${term.isMyth ? "由来注意" : typeObj.short}`,
      abbr: term.abbr,
      reading: term.reading,
      full: term.full,
      jpName: term.jpName,
      accent: term.isMyth ? "#A6721F" : cat.color,
      isMyth: Boolean(term.isMyth),
    },
    scenes: [
      {
        template: "term-intro",
        narration: introNarration,
        subtitle: introSubtitle,
        data: {
          kicker: `${cat.name} · ${typeObj.label}`,
          abbr: term.abbr,
          reading: term.reading,
          jpName: term.jpName,
          typeShort: typeObj.short,
          isMyth: Boolean(term.isMyth),
          accent: term.isMyth ? "#A6721F" : cat.color,
          summary: firstSentence(term.summary, 70),
        },
      },
      {
        template: "term-anatomy",
        progressive: true,
        narration: anatomyNarration,
        subtitle: anatomySubtitle,
        data: {
          kicker: term.isMyth ? "ORIGIN & STRUCTURE · 構成と背景" : "ACRONYM ANATOMY · 頭文字分解",
          abbr: term.abbr,
          reading: term.reading,
          full: term.full,
          jpName: term.jpName,
          isMyth: Boolean(term.isMyth),
          accent: term.isMyth ? "#A6721F" : cat.color,
          parts: parts.slice(0, 7),
        },
      },
      {
        template: "term-insight",
        narration: insightNarration,
        subtitle: insightSubtitle,
        data: {
          kicker: insightTag,
          abbr: term.abbr,
          reading: term.reading,
          jpName: term.jpName,
          isMyth: Boolean(term.isMyth),
          accent: term.isMyth ? "#A6721F" : cat.color,
          insightTag,
          insightText,
          summary: firstSentence(term.summary, 84),
          example: term.example ? trimSentence(term.example, 74) : "",
        },
      },
    ],
  };
}

function buildCategoryVideo(cat, catTerms) {
  const picks = catTerms
    .slice()
    .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (a.level || 2) - (b.level || 2))
    .slice(0, 6);

  const firstThree = picks.slice(0, 3);
  const nextThree = picks.slice(3, 6);

  const names1 = firstThree.map((t) => primaryReading(t)).join("、");
  const names2 = nextThree.map((t) => primaryReading(t)).join("、");

  return {
    id: `cat-${cat.id}`,
    kind: "category",
    category: cat.id,
    categoryName: cat.name,
    categoryShort: cat.short,
    accent: cat.color,
    voice: "ja-JP-NanamiNeural",
    title: `【${cat.name}】代表的な略語まとめ（全${catTerms.length}語）`,
    shortTitle: `${cat.name} ダイジェスト`,
    badge: "分野ダイジェスト",
    typeLabel: `全${catTerms.length}語`,
    isMyth: false,
    featured: true,
    poster: {
      mode: "feature",
      kicker: `DOMAIN DIGEST · 全${catTerms.length}語`,
      title: cat.name,
      subtitle: cat.desc,
      tags: picks.slice(0, 4).map((t) => t.abbr),
      accent: cat.color,
    },
    scenes: [
      {
        template: "feature-intro",
        narration: ensurePeriod(
          `${cleanSpeech(cat.name)}分野の略語ダイジェスト。全${catTerms.length}語の中から、知っておきたい代表語をまとめて紹介します`
        ),
        subtitle: `${cat.name}（全${catTerms.length}語）の代表的な略語をダイジェスト解説`,
        data: {
          kicker: `DOMAIN DIGEST · ${cat.short}`,
          title: cat.name,
          subtitle: cat.desc,
          statNum: `${catTerms.length}語`,
          statLabel: "この分野の収録略語",
          pills: picks.map((t) => t.abbr),
          accent: cat.color,
        },
      },
      {
        template: "feature-trio",
        progressive: true,
        narration: ensurePeriod(
          `まずは基本の3語。${names1}。正式名称を知ると、意味が一気にクリアになります`
        ),
        subtitle: `注目略語①：${firstThree.map((t) => `${t.abbr}（${t.jpName}）`).join(" / ")}`,
        data: {
          kicker: `${cat.name} · PICKUP 01–03`,
          heading: "押さえておきたい代表的な略語",
          accent: cat.color,
          items: firstThree.map((t) => ({
            abbr: t.abbr,
            reading: t.reading,
            full: trimSentence(t.full, 46),
            jpName: t.jpName,
            note: firstSentence(t.summary, 48),
          })),
        },
      },
      {
        template: "feature-trio",
        progressive: true,
        narration: ensurePeriod(
          `続いてこちらも注目。${names2}。気になった略語は辞典で個別解説動画もチェックできます`
        ),
        subtitle: `注目略語②：${nextThree.map((t) => `${t.abbr}（${t.jpName}）`).join(" / ")}`,
        data: {
          kicker: `${cat.name} · PICKUP 04–06`,
          heading: "さらに広がる必須・教養キーワード",
          accent: cat.color,
          items: nextThree.map((t) => ({
            abbr: t.abbr,
            reading: t.reading,
            full: trimSentence(t.full, 46),
            jpName: t.jpName,
            note: firstSentence(t.trivia || t.summary, 48),
          })),
        },
      },
    ],
  };
}

function buildTaxonomyVideos(types, terms) {
  const configs = [
    {
      id: "acronym",
      num: "TYPE 01",
      en: "Acronym",
      accent: "#C84B31",
      sampleIds: ["laser", "nasa", "unesco", "radar"],
      hook: "頭字語、アクロニム。複数語の頭文字をつなげて、1つの単語のように発音する略語です",
      mid: "レーザーやナサ、ユネスコ、レーダーなど、元の単語が忘れられるほど日常語として定着しています",
      takeaway: "正式名称に分解すると、技術や組織の本質がそのまま見えてきます",
    },
    {
      id: "initialism",
      num: "TYPE 02",
      en: "Initialism",
      accent: "#1F6E6C",
      sampleIds: ["api", "kpi", "mri", "gdp"],
      hook: "頭文字語、イニシャリズム。頭文字を並べつつ、アルファベットを1文字ずつ読む略語です",
      mid: "エーピーアイ、ケーピーアイ、エムアールアイ、ジーディーピーなど、実務やニュースで頻出します",
      takeaway: "アクロニムとの違いは読み方。1文字ずつ読むかどうかで見分けられます",
    },
    {
      id: "clipping",
      num: "TYPE 03",
      en: "Clipping",
      accent: "#2D5A88",
      sampleIds: ["dema", "infra", "sabusuku", "konbini"],
      hook: "短縮語、クリッピング。長い単語の前後を切り落として、呼びやすく短くした略語です",
      mid: "デマはデマゴギー、インフラはインフラストラクチャー、サブスクはサブスクリプションが元の言葉です",
      takeaway: "カタカナ語に特に多く、元の語を知るとニュアンスまで深く理解できます",
    },
    {
      id: "blend",
      num: "TYPE 04",
      en: "Portmanteau / Blend",
      accent: "#5C6B57",
      sampleIds: ["pasokon", "karaoke", "kosupa", "kitte"],
      hook: "混成語、かばん語。2つの言葉の一部同士を合体させて生まれた略語です",
      mid: "パソコン、カラオケ、コスパ、そして切手も切符手形から生まれた混成語。日本語の4拍リズムが鍵です",
      takeaway: "2拍プラス2拍の4拍に縮めることで、日本語らしい軽快な響きが生まれます",
    },
    {
      id: "myth",
      num: "TYPE 05",
      en: "Backronym / Folk Etymology",
      accent: "#A6721F",
      sampleIds: ["wifi", "sos", "ok", "dvd"],
      hook: "バクロニムと民間語源。本来は略語ではない言葉に、後から正式名称が当てられたタイプです",
      mid: "ワイファイやエスオーエス、オーケー、ディーブイディーなど、有名な俗説ほど実は後付けのケースが多くあります",
      takeaway: "由来を確かめることで、よくある勘違いを楽しくアップデートできます",
    },
  ];

  const termMap = new Map(terms.map((t) => [t.id, t]));

  return configs.map((cfg) => {
    const typeInfo = types[cfg.id] || { label: cfg.id, desc: "" };
    const samples = cfg.sampleIds.map((id) => termMap.get(id)).filter(Boolean);
    const totalCount = terms.filter((t) => t.type === cfg.id).length;

    return {
      id: `type-${cfg.id}`,
      kind: "taxonomy",
      typeId: cfg.id,
      category: "special",
      categoryName: "略語のしくみ",
      categoryShort: "しくみ解説",
      accent: cfg.accent,
      voice: "ja-JP-KeitaNeural",
      title: `【${cfg.num}】${typeInfo.label}のしくみ`,
      shortTitle: `${typeInfo.label}（${cfg.en}）`,
      badge: cfg.num,
      typeLabel: cfg.en,
      isMyth: cfg.id === "myth",
      featured: true,
      poster: {
        mode: "feature",
        kicker: `LINGUISTICS · ${cfg.num}`,
        title: typeInfo.label,
        subtitle: typeInfo.desc,
        tags: samples.map((s) => s.abbr),
        accent: cfg.accent,
      },
      scenes: [
        {
          template: "feature-intro",
          narration: ensurePeriod(cfg.hook),
          subtitle: `${cfg.num} ${typeInfo.label}（${cfg.en}）`,
          data: {
            kicker: `LINGUISTICS · ${cfg.num} · ${cfg.en}`,
            title: typeInfo.label,
            subtitle: typeInfo.desc,
            statNum: `${totalCount}語`,
            statLabel: "辞典内の該当語数",
            pills: samples.map((s) => s.abbr),
            accent: cfg.accent,
          },
        },
        {
          template: "feature-quad",
          progressive: true,
          narration: ensurePeriod(cfg.mid),
          subtitle: `代表例：${samples.map((s) => `${s.abbr}（${s.jpName}）`).join(" / ")}`,
          data: {
            kicker: `${cfg.num} · EXAMPLES`,
            heading: `${typeInfo.label}の代表例`,
            accent: cfg.accent,
            items: samples.map((s) => ({
              abbr: s.abbr,
              reading: s.reading,
              full: trimSentence(s.full, 44),
              jpName: s.jpName,
            })),
          },
        },
        {
          template: "feature-takeaway",
          narration: ensurePeriod(cfg.takeaway),
          subtitle: cfg.takeaway,
          data: {
            kicker: `${cfg.num} · KEY TAKEAWAY`,
            title: `${typeInfo.label}を見分けるポイント`,
            body: typeInfo.desc,
            highlight: cfg.takeaway,
            tags: samples.map((s) => `${s.abbr} = ${s.jpName}`),
            accent: cfg.accent,
          },
        },
      ],
    };
  });
}

function buildSpecialVideos(categories, terms) {
  const myths = terms.filter((t) => t.isMyth);
  const mythsA = myths.slice(0, 3);
  const mythsB = myths.slice(3, 6);

  const overview = {
    id: "special-overview",
    kind: "special",
    category: "special",
    categoryName: "特集・総合ガイド",
    categoryShort: "特集ガイド",
    accent: "#C84B31",
    voice: "ja-JP-NanamiNeural",
    title: "略語アトラス 紹介動画 — 215語の正式名称と由来を読み解く",
    shortTitle: "略語アトラス 総合ガイド",
    badge: "SITE GUIDE",
    typeLabel: "総合案内",
    isMyth: false,
    featured: true,
    poster: {
      mode: "feature",
      kicker: "ABBREVIATIONS ATLAS · 215 TERMS",
      title: "略語を正式名称から読み解く辞典",
      subtitle: "10分野215語の頭文字分解・バクロニム検証・4択クイズを動画と辞典で",
      tags: ["LASER", "Wi-Fi", "KPI", "切手"],
      accent: "#C84B31",
    },
    scenes: [
      {
        template: "feature-intro",
        narration:
          "略語アトラスへようこそ。レーザーやワイファイ、さらに切手やカラオケまで、全215語の略語を正式名称から読み解く辞典です。",
        subtitle: "略語アトラス — 10分野・215語の正式名称と由来を読み解く辞典",
        data: {
          kicker: "ABBREVIATIONS ATLAS · OFFICIAL GUIDE",
          title: "略語を正式名称から読み解く辞典",
          subtitle: "IT・ビジネス・科学・医療・国際機関・日常・日本語略語まで全10分野を網羅",
          statNum: `${terms.length}語`,
          statLabel: "全語に解説動画付き",
          pills: ["LASER", "API", "KPI", "MRI", "UNESCO", "Wi-Fi", "SOS", "切手"],
          accent: "#C84B31",
        },
      },
      {
        template: "feature-quad",
        progressive: true,
        narration:
          "1文字ずつの頭文字分解で、意味のつながりが直感的にわかります。実は略語ではないバクロニムの真実も徹底検証しています。",
        subtitle: "頭文字分解・由来トリビア・誤解バクロニム検証・4択クイズ道場",
        data: {
          kicker: "4 CORE FEATURES · 4つの学び方",
          heading: "略語アトラスの4つの特徴",
          accent: "#1F6E6C",
          items: [
            { abbr: "215語", reading: "全10分野収録", full: "IT / ビジネス / 科学 / 医療 / 国際 / 日本語", jpName: "正式名称＆1語ずつの対訳タイル" },
            { abbr: "由来注意", reading: "バクロニム検証", full: "Wi-Fi / SOS / OK / AD・BC / DVD / 食パン", jpName: "有名な誤解と本当の語源を解説" },
            { abbr: "4択クイズ", reading: "3モード出題", full: "正式名称当て・頭文字当て・逆引き出題", jpName: "10問チャレンジで知識を定着" },
            { abbr: "解説動画", reading: "全語対応シアター", full: "全215語＋分野・しくみ特集を動画化", jpName: "耳と目でスキマ時間に学べる" },
          ],
        },
      },
      {
        template: "feature-takeaway",
        narration:
          "気になる略語を検索して、カードや動画から奥深い言葉の世界を楽しんでみてください。",
        subtitle: "全215語のカードと動画で、言葉の成り立ちを楽しもう",
        data: {
          kicker: "START EXPLORING · さあ調べよう",
          title: "すべての略語に、ストーリーがある。",
          body: "頭文字・分野・タイプから瞬時に検索でき、気になる1語はそのまま動画と詳細カードで深掘りできます。",
          highlight: "まずは気になる略語を1つ選んで、正式名称をのぞいてみましょう。",
          tags: categories.slice(0, 6).map((c) => c.short),
          accent: "#C84B31",
        },
      },
    ],
  };

  const mythsSpecial = {
    id: "special-myths",
    kind: "special",
    category: "special",
    categoryName: "誤解・バクロニム特集",
    categoryShort: "誤解検証",
    accent: "#A6721F",
    voice: "ja-JP-KeitaNeural",
    title: "【検証特集】実は勘違いされやすい略語・バクロニム 6選",
    shortTitle: "誤解されやすい略語 6選",
    badge: "MYTH BUSTER",
    typeLabel: "バクロニム特集",
    isMyth: true,
    featured: true,
    poster: {
      mode: "feature",
      kicker: "BACKRONYM MYTHS · 6選検証",
      title: "実は勘違いされやすい略語 6選",
      subtitle: "Wi-Fi・SOS・OK・AD/BC・DVD・食パンの本当の由来を徹底検証",
      tags: myths.map((m) => m.abbr),
      accent: "#A6721F",
    },
    scenes: [
      {
        template: "feature-intro",
        narration:
          "実は勘違いされやすい略語6選。ワイファイやエスオーエスなど、当たり前のように信じられている俗説の真実を検証します。",
        subtitle: "実は勘違いされやすい略語・バクロニム 6選を徹底検証",
        data: {
          kicker: "BACKRONYM & FOLK ETYMOLOGY SPECIAL",
          title: "実は勘違いされやすい略語 6選",
          subtitle: "本来は略語ではない記号や造語に、後から正式名称が当てられた代表的な6語",
          statNum: `${myths.length}選`,
          statLabel: "定番の俗説を検証",
          pills: myths.map((m) => m.abbr),
          accent: "#A6721F",
        },
      },
      {
        template: "feature-trio",
        progressive: true,
        narration:
          "前半の3つ。ワイファイはハイファイをもじった造語。ディーブイディーは現在公式には略語ではありません。エーディーは英語ではなくラテン語由来です。",
        subtitle: "前半：Wi-Fi（ブランド造語）/ DVD（非略語化）/ AD・BC（ラテン語 Anno Domini）",
        data: {
          kicker: "MYTH BUSTER · PART 1 / 2",
          heading: "よくある誤解の真実 ①",
          accent: "#A6721F",
          items: mythsA.map((m) => ({
            abbr: m.abbr,
            reading: m.reading,
            full: trimSentence(m.full, 44),
            jpName: m.jpName,
            note: firstSentence(m.mythNote || m.summary, 52),
          })),
        },
      },
      {
        template: "feature-trio",
        progressive: true,
        narration:
          "後半の3つ。エスオーエスは打ちやすいモールス符号が由来。オーケーは19世紀のユーモア綴り。食パンは主食用パンや消しパン説が有力です。",
        subtitle: "後半：SOS（モールス符号）/ OK（oll korrect）/ 食パン（主食用・消しパン説）",
        data: {
          kicker: "MYTH BUSTER · PART 2 / 2",
          heading: "よくある誤解の真実 ②",
          accent: "#A6721F",
          items: mythsB.map((m) => ({
            abbr: m.abbr,
            reading: m.reading,
            full: trimSentence(m.full, 44),
            jpName: m.jpName,
            note: firstSentence(m.mythNote || m.summary, 52),
          })),
        },
      },
    ],
  };

  return [overview, mythsSpecial];
}

function main() {
  const { categories, types, terms } = loadAtlasData();
  const catMap = new Map(categories.map((c) => [c.id, c]));

  const specials = buildSpecialVideos(categories, terms);
  const taxonomyVideos = buildTaxonomyVideos(types, terms);
  const categoryVideos = categories.map((cat) =>
    buildCategoryVideo(
      cat,
      terms.filter((t) => t.category === cat.id)
    )
  );
  const termVideos = terms.map((t) => buildTermVideo(t, catMap, types));

  const allVideos = [...specials, ...taxonomyVideos, ...categoryVideos, ...termVideos];

  const outPath = path.join(ROOT, "tools", "video-scripts.json");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify({ generatedAt: new Date().toISOString(), count: allVideos.length, videos: allVideos }, null, 2), "utf8");

  console.log(`Built ${allVideos.length} video scripts -> ${outPath}`);
  console.log(
    `Breakdown: specials=${specials.length}, taxonomy=${taxonomyVideos.length}, categories=${categoryVideos.length}, terms=${termVideos.length}`
  );
}

main();
