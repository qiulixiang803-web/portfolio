/* ─────────────────────────────────────────────────────────────
   上新工坊 · 电商上新流水线（商家后台 / 工单纸风格）
   只作用于 project.html?id=shangxin
   ───────────────────────────────────────────────────────────── */
const SX_STUDIO = 'https://qiulixiang803-web.github.io/shangxin-studio/studio.html';
const SX_GITHUB = 'https://github.com/qiulixiang803-web/shangxin-studio';
const SX_V = '20261223b';
const sxAsset = (path) => `./assets/shangxin/${path}?v=${SX_V}`;
const sxEsc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

function sxTitleLen(text) {
  let n = 0;
  for (const ch of String(text || '')) n += /[^\x00-\xff]/.test(ch) ? 2 : 1;
  return n;
}

const SX_SCENES = [
  { key: 'studio', short: '棚拍', name: '极简棚拍', bg: 'scenes/studio.webp' },
  { key: 'wood', short: '木桌', name: '木质桌面', bg: 'scenes/wood.webp' },
  { key: 'marble', short: '大理石', name: '大理石台面', bg: 'scenes/marble.webp' },
  { key: 'outdoor', short: '户外', name: '户外自然光', bg: 'scenes/outdoor.webp' },
  { key: 'home', short: '居家', name: '居家生活', bg: 'scenes/home.webp' },
  { key: 'festival', short: '节日', name: '节日促销', bg: 'scenes/festival.webp' },
];

const SX_PRODUCTS = [
  {
    key: 'cup', short: '保温杯', sku: 'SKU 01', brand: '山野', name: '316不锈钢保温杯 500ml',
    price: 129, cat: '家居日用', points: 4, img: 'bottle.webp', alt: '山野 316 不锈钢保温杯'
  },
  {
    key: 'serum', short: '精华液', sku: 'SKU 02', brand: '素研', name: '玻色因紧致精华液 30ml',
    price: 269, cat: '美妆个护', points: 4, img: 'serum.webp', alt: '素研 玻色因紧致精华液'
  },
  {
    key: 'bag', short: '帆布包', sku: 'SKU 03', brand: '日常制所', name: '加厚帆布托特包 大容量',
    price: 79, cat: '服饰箱包', points: 4, img: 'bag.webp', alt: '日常制所 加厚帆布托特包'
  },
];

const SX_BITS = [
  ['标', 'titles', '商品标题 1'], ['标', 'titles', '商品标题 2'], ['标', 'titles', '商品标题 3'],
  ['标', 'titles', '商品标题 4'], ['标', 'titles', '商品标题 5'],
  ['详', 'detail', '详情页文案'],
  ['笔', 'notes', '小红书笔记 1'], ['笔', 'notes', '小红书笔记 2'],
  ['脚', 'script', '短视频脚本'],
  ['景', 'scenes', '场景图 · 极简棚拍'], ['景', 'scenes', '场景图 · 木质桌面'], ['景', 'scenes', '场景图 · 大理石台面'],
  ['景', 'scenes', '场景图 · 户外自然光'], ['景', 'scenes', '场景图 · 居家生活'], ['景', 'scenes', '场景图 · 节日促销'],
  ['海', 'poster', '促销海报'],
];

const SX_COPY_SAMPLE = {
  product: '山野 316不锈钢保温杯 500ml · ¥129',
  titles: [
    '【家居日用】316不锈钢保温杯 500ml 12小时保温 ¥129到手',
    '实测下来：316不锈钢保温杯 500ml，一键开盖单手喝这点很加分',
    '316不锈钢保温杯 500ml怎么选？看这4点就够了',
    '山野316不锈钢保温杯 500ml 316不锈钢内胆 一键开盖单手喝 ¥129',
    '山野 316不锈钢保温杯 500ml｜316不锈钢内胆，12小时保温'
  ],
  detail: {
    conclusion: '山野这款316不锈钢保温杯 500ml，316不锈钢内胆是它最实在的地方。¥129这个价位，适合想先买一件试试、又不想在质量上将就的人。',
    points: [
      '316不锈钢内胆：这一点在日常使用里最容易被感知，不需要额外学习成本。',
      '12小时保温：不是堆参数，而是直接影响用起来的顺手程度。',
      '一键开盖单手喝：买之前最容易忽略、用一周后最容易觉得值的一项。',
      '480g轻量杯身：同价位里不常见，建议下单前对照自己的使用场景确认。'
    ],
    who: '适合正在挑家里那些用久了才知道差别的东西、希望一次买对的人。价格不高，作为日常替换或送人都合适。',
    buy: '品牌：山野｜类目：家居日用｜售价：¥129。下单前确认规格与库存，收到后按说明使用。'
  },
  notes: [
    {
      title: '真心话｜316不锈钢保温杯 500ml',
      body: '最近在找家里那些用久了才知道差别的东西，挑了很久最后留下这个。最打动我的是316不锈钢内胆，12小时保温也很实用，日常用起来不用小心翼翼。¥129这个价格，我觉得对得起用料。用了一段时间没有出现糟心的小毛病，属于会推荐给朋友的那类。',
      tags: ['#好物分享', '#家居好物', '#真实体验']
    },
    {
      title: '山野这个316不锈钢保温杯，适合懒人',
      body: '一开始是被316不锈钢内胆吸引，到手后发现480g轻量杯身也做得很到位。用起来很顺手，不用研究半天说明书。如果你也在纠结要不要买，我的建议是先想清楚使用频率：用得勤就值，用不上再便宜也是浪费。',
      tags: ['#家居好物', '#开箱', '#购物分享']
    }
  ],
  script: [
    { sec: '0–3s', shot: '手持商品靠近镜头，背景干净', line: '还在为家里那些用久了才知道差别的东西发愁？看这个316不锈钢保温杯 500ml。' },
    { sec: '3–8s', shot: '商品旋转展示，给细节特写', line: '316不锈钢内胆，这是它最直观的卖点。' },
    { sec: '8–15s', shot: '上手使用，拍真实动作', line: '12小时保温，用起来不用额外适应。' },
    { sec: '15–22s', shot: '对比普通款，指出差别', line: '一键开盖单手喝，同价位里不常见。' },
    { sec: '22–28s', shot: '价格与规格同框', line: '¥129，品牌是山野，规格和库存看下方。' },
    { sec: '28–32s', shot: '商品定格，字幕提示', line: '想换的可以先收藏，活动期再下单。' }
  ]
};

const SX_SHOTS = {
  step1: { key: 'step1', file: 'step1.webp', label: '01 · 放入白底图', title: '放入一张白底图', desc: '选示例商品或上传白底图，左侧直接看到原图与透明底预览。' },
  step2: { key: 'step2', file: 'step2.webp', label: '02 · 填商品信息', title: '填清楚商品信息', desc: '名称、品牌、售价、类目、卖点和平台填完，示例商品也能直接跑。' },
  step3: { key: 'step3', file: 'step3.webp', label: '03 · 生成总览', title: '一次生成整套素材', desc: '16 件素材一次铺开，总览实时算可用率和待审核数。' },
  step4: { key: 'step4', file: 'step4.webp', label: '04 · 逐条审核', title: '逐条筛，标可用', desc: '标题可改可换一条，每条文案单独标「直接可用 / 改后可用 / 不可用」。' },
  step5: { key: 'step5', file: 'step5.webp', label: '05 · 合规质检', title: '过一遍质检，再导出', desc: '8 条规则逐条核对，命中词可一键替换，只提醒不阻断导出。' },
  images: { key: 'images', file: 'images.webp', label: '06 · 六张场景图', title: '6 张场景图 + 1 张海报', desc: '六张干净背景本地合成，商品像素保持原样。' },
  serum: { key: 'serum', file: 'compliance-serum.webp', label: '07 · 精华液质检', title: '8 条规则：精华液命中 8 处「顶级」', desc: '换一个商品，同一套规则会给出不同的命中结果。' }
};
const SX_GALLERY_KEYS = ['step1', 'step2', 'step3', 'step4', 'step5', 'images', 'serum'];

const SX_STEPS = [
  {
    no: '01', key: 'step1', title: '放入一张白底图', scene: '商品图 · 本地去底',
    body: '点一个示例商品，或上传自己的白底图。浏览器本地去底、补边、羽化，只换背景，不动商品像素。',
    inp: '1 张白底图', out: '透明底预览 + 原图对照'
  },
  {
    no: '02', key: 'step2', title: '填清楚商品信息', scene: '商品信息 · 一张上新工单',
    body: '填名称、品牌、售价、类目、文案风格、平台和 3–5 个卖点；卖点里有广告法禁用词，左侧会立刻标出来。',
    inp: '名称 / 价格 / 卖点', out: '一套统一的商品口径'
  },
  {
    no: '03', key: 'step3', title: '一次生成整套素材', scene: '生成 · 16 件一次出齐',
    body: '点「一键生成整套素材」：5 个标题、详情页、2 篇笔记、1 条脚本、6 张场景图和 1 张海报，全部落在同一页。',
    inp: '商品信息 + 白底图', out: '9 文案 + 6 场景 + 1 海报'
  },
  {
    no: '04', key: 'step4', title: '逐条筛，标可用', scene: '审核 · 可用率实时算',
    body: '标题能改、能换一条；每张图可标「直接可用 / 改后可用 / 不可用」。总览实时统计可用率和还剩多少待审核。',
    inp: '16 件素材', out: '可用率 + 待审核清单'
  },
  {
    no: '05', key: 'step5', title: '过一遍质检，再导出', scene: '合规质检 · 只提醒不拦截',
    body: '8 条规则逐条核对，命中词可一键替换，笔记可补商业合作标注。确认后导出带全部文案和图片的 HTML 素材包。',
    inp: '全套素材', out: '8 条规则结论 + HTML 素材包'
  }
];

/* ── 合规质检台用的真实规则结果 ───────────────────────────── */
const SX_QA_PRODUCTS = {
  cup: {
    key: 'cup', short: '保温杯', name: '山野 316 保温杯', price: 129,
    medical: '非美妆类目，不适用', serumHits: false,
    notes: ['真心话｜316不锈钢保温杯 500ml', '山野这个316不锈钢保温杯，适合懒人']
  },
  serum: {
    key: 'serum', short: '精华液', name: '素研 玻色因精华液', price: 269,
    medical: '未发现治疗、消炎、根治等表述', serumHits: true,
    notes: ['真心话｜玻色因紧致精华液 30ml', '素研这个玻色因紧致精华液，适合懒人']
  },
  bag: {
    key: 'bag', short: '帆布包', name: '日常制所 帆布包', price: 79,
    medical: '非美妆类目，不适用', serumHits: false,
    notes: ['真心话｜加厚帆布托特包 大容量', '日常制所这个加厚帆布托特包，买完没后悔']
  }
};

const SX_QA_RULE_NAMES = ['广告法绝对化用语', '美妆医疗宣称', '标题长度', '价格一致性', '卖点覆盖', '商品一致性', 'AI 生成标识', '商业合作标注'];

/* ── 审核台的 16 件真实清单 ──────────────────────────────── */
const SX_TITLE_ALTS = {
  T01: [
    '【家居日用】316不锈钢保温杯 500ml 12小时保温 ¥129到手',
    '【家居日用】316不锈钢保温杯 500ml 12小时保温 ¥129到手 亲测',
    '【家居日用】316不锈钢保温杯 500ml 12小时保温 ¥129到手 回购款'
  ],
  T03: [
    '316不锈钢保温杯 500ml怎么选？看这4点就够了',
    '316不锈钢保温杯 500ml怎么选？看这4点就够了 亲测',
    '316不锈钢保温杯 500ml怎么选？看这4点就够了 不踩雷'
  ],
  T05: [
    '山野 316不锈钢保温杯 500ml｜316不锈钢内胆，12小时保温',
    '山野 316不锈钢保温杯 500ml｜316不锈钢内胆，12小时保温 亲测',
    '山野 316不锈钢保温杯 500ml｜316不锈钢内胆，12小时保温 回购款'
  ]
};

const SX_RV_PRE = {
  T01: 'ok', T02: 'ok', T03: 'ok', T04: 'edit', T05: 'edit',
  D01: 'ok', N01: 'edit', N02: 'edit', S01: 'ok',
  I01: 'ok', I02: 'ok', I03: 'ok', I04: 'ok', I05: 'ok', I06: 'edit', P01: 'ok'
};

function sxReviewItems() {
  const c = SX_COPY_SAMPLE;
  const items = c.titles.map((t, i) => {
    const id = 'T0' + (i + 1);
    return {
      id, kind: 'titles', name: t, sub: `${sxTitleLen(t)}/60 字 · 淘宝天猫 60 字符上限`,
      swap: !!SX_TITLE_ALTS[id]
    };
  });
  items.push({ id: 'D01', kind: 'detail', name: '详情页文案', sub: '5 段 · 先说结论 / 4 个卖点 / 适合谁 / 购买提示' });
  items.push({ id: 'N01', kind: 'notes', name: '小红书笔记 1', sub: c.notes[0].title });
  items.push({ id: 'N02', kind: 'notes', name: '小红书笔记 2', sub: c.notes[1].title });
  items.push({ id: 'S01', kind: 'script', name: '短视频脚本', sub: '6 段分镜 · 0–32 秒' });
  SX_SCENES.forEach((s, i) => {
    items.push({ id: 'I0' + (i + 1), kind: 'scenes', name: '场景图 · ' + s.name, sub: '1000×1000 · 本地合成 · AI 标识' });
  });
  items.push({ id: 'P01', kind: 'poster', name: '促销海报', sub: '750×1000 · 含价格与 AI 标识' });
  return items;
}

/* ── 出料口：文案样例折叠面板 ─────────────────────────────── */
function sxCopyRowHtml() {
  const c = SX_COPY_SAMPLE;
  const panelHead = '<div class="sx-copy-sample-head"><span>真实生成样例</span><b>' + sxEsc(c.product) + '</b></div>';
  const panels = {
    titles: panelHead + c.titles.map((t, i) => `
      <div class="sx-sample-title">
        <span class="sx-sample-idx">${String(i + 1).padStart(2, '0')}</span>
        <p>${sxEsc(t)}</p>
        <small>${sxTitleLen(t)} / 60 字</small>
      </div>`).join(''),
    detail: panelHead + `
      <div class="sx-sample-detail-sec"><h4>【先说结论】</h4><p>${sxEsc(c.detail.conclusion)}</p></div>
      <div class="sx-sample-detail-sec"><h4>【${c.detail.points.length}个具体的地方】</h4><ol>${c.detail.points.map((x) => `<li>${sxEsc(x)}</li>`).join('')}</ol></div>
      <div class="sx-sample-detail-sec"><h4>【适合谁】</h4><p>${sxEsc(c.detail.who)}</p></div>
      <div class="sx-sample-detail-sec"><h4>【购买提示】</h4><p>${sxEsc(c.detail.buy)}</p></div>`,
    notes: panelHead + c.notes.map((n, i) => `
      <div class="sx-sample-note">
        <span class="sx-sample-note-no">小红书笔记 0${i + 1}</span>
        <h4>${sxEsc(n.title)}</h4>
        <p>${sxEsc(n.body)}</p>
        <div class="sx-sample-tags">${n.tags.map((t) => `<span>${sxEsc(t)}</span>`).join('')}</div>
      </div>`).join(''),
    script: panelHead + `
      <div class="sx-sample-script-head"><span>时间</span><span>画面</span><span>口播</span></div>
      ${c.script.map((r) => `
      <div class="sx-sample-script-row">
        <span class="sx-script-time">${sxEsc(r.sec)}</span>
        <span class="sx-script-shot">${sxEsc(r.shot)}</span>
        <span class="sx-script-line">${sxEsc(r.line)}</span>
      </div>`).join('')}`
  };
  const rows = [
    ['titles', '5', '个商品标题', '60 字内 · 逐条换'],
    ['detail', '1', '份详情页', '5 段结构'],
    ['notes', '2', '篇小红书笔记', '带话题标签'],
    ['script', '1', '条短视频脚本', '6 段分镜']
  ];
  return rows.map(([key, num, name, hint], i) => `
    <div class="sx-copy-item">
      <button type="button" class="sx-copy-row" data-sx-copy="${key}" aria-expanded="${i === 0 ? 'true' : 'false'}" aria-controls="sx-copy-panel-${key}">
        <b>${num}</b><strong>${name}</strong><span>${hint}</span><i class="sx-copy-caret" aria-hidden="true">▾</i>
      </button>
      <div class="sx-copy-panel" id="sx-copy-panel-${key}"${i === 0 ? '' : ' hidden'}>${panels[key]}</div>
    </div>`).join('');
}

function sxReviewListHtml() {
  return sxReviewItems().map((it) => `
    <li class="sx-rv-row" data-rv-row="${it.id}">
      <span class="sx-rv-code">${it.id}</span>
      <div class="sx-rv-text">
        <p class="sx-rv-name"${it.kind === 'titles' ? ` data-rv-title="${it.id}"` : ''}>${sxEsc(it.name)}</p>
        <small class="sx-rv-sub"${it.kind === 'titles' ? ` data-rv-sub="${it.id}"` : ''}>${sxEsc(it.sub)}</small>
      </div>
      <div class="sx-rv-acts">
        ${it.swap ? `<button type="button" class="sx-rv-swap" data-rv-swap="${it.id}" title="按真实模板候选换一条" aria-label="换一条标题 ${it.id}">换一条 ↻</button>` : ''}
        <button type="button" class="sx-rv-btn sx-rv-ok" data-rv-id="${it.id}" data-rv-status="ok" aria-pressed="false" aria-label="直接可用：${it.id}" title="直接可用">✓</button>
        <button type="button" class="sx-rv-btn sx-rv-edit" data-rv-id="${it.id}" data-rv-status="edit" aria-pressed="false" aria-label="改后可用：${it.id}" title="改后可用">✎</button>
        <button type="button" class="sx-rv-btn sx-rv-bad" data-rv-id="${it.id}" data-rv-status="bad" aria-pressed="false" aria-label="不可用：${it.id}" title="不可用">×</button>
      </div>
    </li>`).join('');
}

function sxPageTemplate(backHref) {
  const tabs = SX_SCENES.map((s, i) => `<button type="button" role="tab" aria-controls="sx-win" aria-selected="${i === 0 ? 'true' : 'false'}" data-sx-scene="${i}">${sxEsc(s.short)}</button>`).join('');
  const bits = SX_BITS.map((b, i) => `<button type="button" class="sx-bit" data-kind="${b[1]}" aria-label="查看${sxEsc(b[2])}" title="${sxEsc(b[2])}">${b[0]}</button>`).join('');
  const products = SX_PRODUCTS.map((p, i) => `
    <button type="button" class="sx-ptab" data-sx-product="${p.key}" aria-pressed="${i === 0 ? 'true' : 'false'}">
      <span class="sx-ptab-pic"><img src="${sxAsset(p.img)}" alt="" loading="lazy" decoding="async"></span>
      <span class="sx-ptab-txt"><b>${sxEsc(p.short)}</b><small>¥${p.price}</small></span>
    </button>`).join('');
  const steps = SX_STEPS.map((s, i) => `
    <button type="button" class="sx-fstep" role="tab" aria-controls="sx-flow-stage" aria-selected="${i === 0 ? 'true' : 'false'}" data-sx-step="${i}">
      <span class="sx-fstep-no">${s.no}</span>
      <span class="sx-fstep-txt"><b>${sxEsc(s.title)}</b><small>${sxEsc(s.scene)}</small></span>
      <span class="sx-fstep-go" aria-hidden="true">→</span>
    </button>`).join('');
  const polaroids = SX_SCENES.map((s, i) => `
    <button type="button" class="sx-polaroid" data-sx-pick="${i}" aria-pressed="${i === 0 ? 'true' : 'false'}" aria-label="换进流水线：${sxEsc(s.name)}" title="换进流水线：${sxEsc(s.name)}">
      <span class="sx-polaroid-pic">
        <img src="${sxAsset(s.bg)}" alt="" loading="lazy" decoding="async" width="1000" height="1000">
        <img src="${sxAsset('bottle.webp')}" alt="" width="453" height="1348">
      </span>
      <figcaption>${sxEsc(s.name)}<small>0${i + 1} / 06</small></figcaption>
    </button>`).join('');
  const shots = SX_GALLERY_KEYS.map((key) => {
    const s = SX_SHOTS[key];
    return `
    <button type="button" class="sx-shot" data-sx-open="${key}" aria-label="放大查看：${sxEsc(s.title)}">
      <span class="sx-shot-frame"><img src="${sxAsset(`shots/${s.file}`)}" alt="${sxEsc(s.title)}的真实工作台截图" loading="lazy" decoding="async" width="1280" height="800"></span>
      <span class="sx-shot-cap"><span>${sxEsc(s.label)}</span><small>点开 ↗</small></span>
    </button>`;
  }).join('');
  const qaRuleChips = SX_QA_RULE_NAMES.map((n) => `<span>${sxEsc(n)}</span>`).join('');
  const qaProductTabs = Object.values(SX_QA_PRODUCTS).map((p, i) => `
    <button type="button" class="sx-qtab" data-qa-product="${p.key}" aria-pressed="${i === 0 ? 'true' : 'false'}">${sxEsc(p.short)}</button>`).join('');
  const copyRows = sxCopyRowHtml();
  const reviewList = sxReviewListHtml();
  const step0 = SX_STEPS[0];
  const shot0 = SX_SHOTS[step0.key];

  return `<div class="sx" id="sx-root">
  <section class="sx-hero" id="sx-top">
    <div class="sx-wrap">
      <div class="sx-topbar">
        <a class="sx-back" href="${sxEsc(backHref)}">← 返回精选项目</a>
        <span class="sx-casecode">BATCH #01 / <b>上新工坊 · 上新流水线</b></span>
      </div>
      <div class="sx-hero-grid">
        <div class="sx-hero-copy sx-rise">
          <div class="sx-brandrow">
            <span class="sx-logo" aria-hidden="true">工</span>
            <div class="sx-brandtxt"><b>上新工坊</b><small>SHANGXIN STUDIO · 电商上新流水线</small></div>
            <span class="sx-typepill">AI 产品 / 电商内容</span>
          </div>
          <h1>
            <span class="sx-line">一张白底图，</span>
            <span class="sx-line">走完一整条</span>
            <span class="sx-line"><em>上新流水线。</em></span>
          </h1>
          <p class="sx-lead">从一张商品白底图出发，到 <b>9 件文案、6 张场景图、1 张促销海报</b>，再到审核与合规质检，一条流水线跑完一整套上新。</p>
          <div class="sx-cta-row">
            <a class="sx-btn sx-btn-red" href="${SX_STUDIO}" target="_blank" rel="noopener noreferrer">打开工作台 ↗</a>
            <a class="sx-btn sx-btn-ghost" href="#sx-flow">先看 5 步流程 ↓</a>
          </div>
          <ul class="sx-statrow" aria-label="项目关键数字">
            <li><b>16</b><span>件素材 / 套</span></li>
            <li><b>5</b><span>步跑完上新</span></li>
            <li><b>8</b><span>条质检规则</span></li>
            <li><b>¥0</b><span>免注册直接用</span></li>
          </ul>
        </div>

        <div class="sx-hero-side sx-rise sx-delay-1">
          <div class="sx-machine" id="sx-machine" data-scene="0" data-product="cup">
            <div class="sx-machine-bar">
              <span class="sx-machine-lamp" aria-hidden="true"></span>
              <b>上新流水线</b><small>LINE 01 · 本地运行</small>
              <span class="sx-machine-state" id="sx-run-state">待机</span>
            </div>
            <div class="sx-product-tabs" role="group" aria-label="选择示例商品">${products}</div>
            <div class="sx-window" id="sx-win" role="tabpanel" aria-label="流水线场景预览">
              <img class="sx-window-bg" id="sx-bg" src="${sxAsset(SX_SCENES[0].bg)}" alt="极简棚拍场景背景" decoding="async" fetchpriority="high">
              <img class="sx-window-item" id="sx-item" src="${sxAsset('bottle.webp')}" alt="山野 316 不锈钢保温杯" decoding="async">
              <span class="sx-window-tag" id="sx-tag">01 · 极简棚拍</span>
              <span class="sx-window-ai">AI生成 · 本地合成</span>
              <span class="sx-window-scan" aria-hidden="true"></span>
            </div>
            <div class="sx-scene-tabs" role="tablist" aria-label="切换场景">${tabs}</div>
            <div class="sx-deck">
              <button type="button" class="sx-run" id="sx-run">
                <span class="sx-run-ic" id="sx-run-ic" aria-hidden="true">▶</span><span id="sx-run-label">按下上新 · 出 16 件</span>
              </button>
              <div class="sx-counter"><span class="sx-counter-num" id="sx-count">00</span><span class="sx-counter-label">/ 16 件已出</span></div>
            </div>
            <div class="sx-tray" id="sx-tray" aria-label="16 件素材出料口">${bits}</div>
            <div class="sx-receipt">
              <div class="sx-receipt-main">
                <span class="sx-receipt-k">本单商品</span>
                <b id="sx-receipt-name">山野 316不锈钢保温杯 500ml</b>
                <small id="sx-receipt-meta">¥129 · 4 个卖点 · 家居日用 · 淘宝/天猫 · 抖音 · 小红书</small>
              </div>
              <span class="sx-receipt-stamp" aria-hidden="true">1 单<br>16 件</span>
            </div>
          </div>
        </div>
      </div>

      <ul class="sx-meta" aria-label="项目信息">
        <li><span>项目类型</span><b>AI 电商内容工具 · 可运行 MVP</b></li>
        <li><span>我的角色</span><b>产品定义 / 交互设计 / 前端实现</b></li>
        <li><span>运行方式</span><b>纯静态网页 · 浏览器本地计算</b></li>
        <li><span>核心产出</span><b>16 件上新素材 + 8 条合规质检</b></li>
      </ul>
    </div>
  </section>

  <section class="sx-section sx-flow" id="sx-flow">
    <div class="sx-wrap">
      <div class="sx-head">
        <div><span class="sx-tag">01 / 上新流程</span><h2>5 步走完，<em>一条流水线。</em></h2></div>
        <span class="sx-head-note">点左边任一步，右边看真实工作台截图</span>
      </div>
      <div class="sx-flow-shell">
        <div class="sx-flow-list" role="tablist" aria-label="上新五步">${steps}</div>
        <div class="sx-flow-stage" id="sx-flow-stage" role="tabpanel">
          <div class="sx-shotbar" aria-hidden="true">
            <i></i><i></i><i></i><span>studio.html · 真实工作台界面</span><b id="sx-flow-idx">01 / 05</b>
          </div>
          <button type="button" class="sx-stage-shot" id="sx-stage-shot" data-sx-open="step1" aria-label="放大查看当前步骤的真实界面">
            <img id="sx-stage-img" src="${sxAsset(`shots/${shot0.file}`)}" alt="${sxEsc(shot0.title)}的真实工作台截图" width="1280" height="800" decoding="async">
            <span class="sx-stage-zoom">放大看真实界面 ↗</span>
          </button>
          <div class="sx-stage-info">
            <div class="sx-stage-top">
              <h3 id="sx-stage-title">${sxEsc(step0.title)}</h3>
              <span class="sx-stage-scene" id="sx-stage-scene">${sxEsc(step0.scene)}</span>
            </div>
            <p id="sx-stage-body">${sxEsc(step0.body)}</p>
            <dl class="sx-stage-io">
              <div><dt>输入</dt><dd id="sx-stage-in">${sxEsc(step0.inp)}</dd></div>
              <div><dt>产出</dt><dd id="sx-stage-out">${sxEsc(step0.out)}</dd></div>
            </dl>
            <div class="sx-stage-foot">
              <div class="sx-stage-nav">
                <button type="button" class="sx-stepnav" id="sx-step-prev" aria-label="上一步">← 上一步</button>
                <button type="button" class="sx-stepnav sx-stepnav-next" id="sx-step-next" aria-label="下一步">下一步 →</button>
              </div>
              <a class="sx-textlink" href="${SX_STUDIO}" target="_blank" rel="noopener noreferrer">在真实工作台打开 ↗</a>
            </div>
          </div>
        </div>
      </div>
      <p class="sx-flow-note">第一次打开，建议先用示例商品跑一遍：不用准备白底图，半分钟能看完整个流程。</p>
    </div>
  </section>

  <section class="sx-section sx-out" id="sx-output">
    <div class="sx-wrap">
      <div class="sx-head">
        <div><span class="sx-tag">02 / 出料口</span><h2>一按，16 件<em>全出来。</em></h2></div>
        <span class="sx-head-note">样例商品：山野 316 保温杯 · ¥129</span>
      </div>
      <div class="sx-out-grid">
        <article class="sx-tile sx-scenes" id="sx-scenes-tile">
          <div class="sx-tile-head"><b>场景图 × 6</b><span>六张干净背景 + 同一只商品，本地合成 · 点图换进流水线</span></div>
          <div class="sx-polaroids">${polaroids}</div>
        </article>

        <article class="sx-tile sx-copy" id="sx-copy-tile">
          <div class="sx-tile-head"><b>文案 × 9</b><span>点每一行，展开看实际生成样例</span></div>
          <div class="sx-copy-stack">${copyRows}</div>
        </article>

        <article class="sx-tile sx-poster" id="sx-poster-tile">
          <div class="sx-tile-head"><b>海报 × 1</b><span>750 × 1000 · 含价格与 AI 标识</span></div>
          <figure>
            <img class="sx-poster-pic" src="${sxAsset('poster.webp')}" alt="生成的 750×1000 促销海报" loading="lazy" decoding="async" width="750" height="1000">
            <figcaption class="sx-poster-copy">
              <b>750 × 1000 促销海报</b>
              <span>同一张商品图</span>
              <p>价格取自输入，图上带「AI生成」角标。</p>
            </figcaption>
          </figure>
        </article>

        <article class="sx-tile sx-manifest-tile" id="sx-manifest-tile">
          <div class="sx-tile-head"><b>出料清单 × 16</b><span>一张工单，数得清</span></div>
          <ul class="sx-manifest">
            <li><span>商品标题</span><i></i><b>5</b></li>
            <li><span>详情页文案</span><i></i><b>1</b></li>
            <li><span>小红书笔记</span><i></i><b>2</b></li>
            <li><span>短视频脚本</span><i></i><b>1</b></li>
            <li><span>场景图</span><i></i><b>6</b></li>
            <li><span>促销海报</span><i></i><b>1</b></li>
          </ul>
          <div class="sx-manifest-foot"><span>9 文案 + 6 场景 + 1 海报</span><b>16 件</b></div>
          <div class="sx-barcode" aria-hidden="true"></div>
          <small class="sx-manifest-note">BATCH #01 · SHANGXIN STUDIO · 样例数据来自山野保温杯</small>
        </article>
      </div>
    </div>
  </section>

  <section class="sx-section sx-review-sec" id="sx-review">
    <div class="sx-wrap">
      <div class="sx-head">
        <div><span class="sx-tag">03 / 素材审核台</span><h2>16 件素材，<em>你来筛一遍。</em></h2></div>
        <span class="sx-head-note">点右边 ✓ / ✎ / × 标记，可用率实时算</span>
      </div>
      <div class="sx-review-shell">
        <aside class="sx-review-dash" aria-label="审核统计">
          <span class="sx-dash-label">这套素材的可用率</span>
          <div class="sx-review-big"><b id="sx-rv-rate">0</b><span>%</span></div>
          <small class="sx-dash-sub">可用率 =（直接可用 + 改后可用）÷ 16</small>
          <div class="sx-rv-bar" aria-hidden="true">
            <i class="sx-rv-bar-ok" id="sx-rv-bar-ok"></i>
            <i class="sx-rv-bar-edit" id="sx-rv-bar-edit"></i>
            <i class="sx-rv-bar-bad" id="sx-rv-bar-bad"></i>
          </div>
          <ul class="sx-rv-stats">
            <li><b id="sx-rv-ok-rate">0%</b><span>直接可用率</span><em id="sx-rv-ok">0 件</em></li>
            <li><b id="sx-rv-edit-rate">0%</b><span>改后可用率</span><em id="sx-rv-edit">0 件</em></li>
            <li><b id="sx-rv-pending">16</b><span>待审核</span><em id="sx-rv-bad">不可用 0 件</em></li>
          </ul>
          <p class="sx-rv-msg" id="sx-rv-msg">还没开始审：从右边点 ✓ / ✎ / × 标记。</p>
          <div class="sx-rv-actions">
            <button type="button" class="sx-btn sx-btn-gold" id="sx-rv-pre">一键预审 ✦</button>
            <button type="button" class="sx-btn sx-btn-line" id="sx-rv-reset">重置</button>
          </div>
          <span class="sx-rv-stamp" id="sx-rv-stamp" aria-hidden="true">已审完</span>
        </aside>

        <div class="sx-review-board">
          <div class="sx-rv-board-head">
            <div><b>出料清单 · 16 件</b><small>山野 316 保温杯 · BATCH #01</small></div>
            <div class="sx-rv-legend"><span class="ok">✓ 直接可用</span><span class="edit">✎ 改后可用</span><span class="bad">× 不可用</span></div>
          </div>
          <ol class="sx-rv-list" id="sx-rv-list">${reviewList}</ol>
          <div class="sx-rv-board-foot">
            <span>再点一次同一个状态可以取消；结果只用于这套演示。</span>
            <a class="sx-textlink" href="${SX_STUDIO}" target="_blank" rel="noopener noreferrer">去工作台导出素材包 ↗</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="sx-section sx-qa-sec" id="sx-qa">
    <div class="sx-wrap">
      <div class="sx-head">
        <div><span class="sx-tag">04 / 合规质检台</span><h2>8 条规则，<em>先替你筛一遍。</em></h2></div>
        <span class="sx-head-note">真实规则引擎结果 · 换商品试试</span>
      </div>
      <div class="sx-qa-card" id="sx-qa-card">
        <div class="sx-qa-bar">
          <div class="sx-qa-bar-title">
            <span class="sx-qa-lamp" aria-hidden="true"></span>
            <b>QC-01 / 合规质检台</b>
            <small>规则判断，不靠模型猜</small>
          </div>
          <div class="sx-qa-tabs" role="group" aria-label="选择质检商品">${qaProductTabs}</div>
          <span class="sx-qa-badge" id="sx-qa-badge" data-level="idle">待质检</span>
        </div>

        <div class="sx-qa-idle" id="sx-qa-idle">
          <div class="sx-qa-idle-stamp" aria-hidden="true">QC</div>
          <h3>8 条规则待运行</h3>
          <p>用真实规则检查绝对化用语、医疗宣称、标题长度、价格一致等 8 项。换到「精华液」会命中 8 处「顶级」。</p>
          <div class="sx-qa-rulechips">${qaRuleChips}</div>
          <button type="button" class="sx-btn sx-btn-red" id="sx-qa-start">▶ 开始质检</button>
          <small>结果来自工作台对真实示例商品的生成结果</small>
        </div>

        <div class="sx-qa-results" id="sx-qa-results" hidden>
          <div class="sx-qa-summary">
            <div><b id="sx-qa-headline">—</b><span id="sx-qa-subline"></span></div>
            <small id="sx-qa-source">山野 316 保温杯 · 本地规则引擎</small>
          </div>
          <ul class="sx-qa-rules" id="sx-qa-rules"></ul>
          <div class="sx-qa-foot">
            <div class="sx-qa-foot-btns">
              <button type="button" class="sx-textbtn" id="sx-qa-rescan">重置并重检 ↻</button>
              <span>只提醒、不阻断导出；改完自动重算。</span>
            </div>
            <a class="sx-btn sx-btn-ghost sx-btn-sm" href="${SX_STUDIO}" target="_blank" rel="noopener noreferrer">打开工作台导出 ↗</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="sx-section sx-why" id="sx-why">
    <div class="sx-wrap sx-why-grid">
      <div class="sx-why-copy">
        <span class="sx-tag">05 / 起点 · 为什么做</span>
        <h2>上新最累的，<br>不是写一条文案，<br><em>是把整套都补齐。</em></h2>
        <p>一款新品上架，要准备 5 个标题、一份详情页、两篇种草笔记、一条短视频脚本、6 张场景图和 1 张促销海报。对没有专职设计的中小商家来说，只能一项项外包或自己硬凑，常常商品都拍好了，上新还要拖上几天。</p>
        <p>上新工坊把这些活收进同一条流程：输入只要一张白底图和几条商品信息，剩下的按模板、规则和本地合成一次补齐，让商家把时间留给选品和定价。</p>
      </div>
      <div class="sx-why-side">
        <div class="sx-why-card"><span>01</span><div><b>素材散</b><p>标题、详情、笔记、脚本、场景图和海报散在 5 个工具里，格式和口径很难对齐。</p></div></div>
        <div class="sx-why-card"><span>02</span><div><b>设计贵</b><p>6 张场景图就要单独约拍或外包，小商家一次上新很难摊平这笔成本。</p></div></div>
        <div class="sx-why-card"><span>03</span><div><b>文案怕踩词</b><p>绝对化用语、医疗宣称、价格不一致，人工逐条检查很容易漏。</p></div></div>
      </div>
    </div>
  </section>

  <section class="sx-section sx-sop" id="sx-sop">
    <div class="sx-wrap">
      <div class="sx-head">
        <div><span class="sx-tag">06 / 设计取舍</span><h2>不是把模型接进来，<br><em>就结束了。</em></h2></div>
        <span class="sx-head-note">3 条做产品的底线</span>
      </div>
      <div class="sx-sop-grid">
        <article class="sx-sop-card">
          <div class="sx-sop-top"><span>SOP 01</span><i aria-hidden="true">✓</i></div>
          <h3>商品像素不动</h3>
          <p>抠图、换背景、加阴影全部在浏览器本地完成，商品本身不交给模型重绘，不改颜色和比例。合成后用画布像素比对计算一致性，一致率会直接显示在图片下方。</p>
          <small>抠图 · 补边 · 羽化 · 本地合成</small>
        </article>
        <article class="sx-sop-card">
          <div class="sx-sop-top"><span>SOP 02</span><i aria-hidden="true">✓</i></div>
          <h3>合规交给规则，不靠模型猜</h3>
          <p>绝对化用语、医疗宣称、标题长度、价格一致等 8 类检查用规则引擎逐条判断，能说清违反了哪一条、该改哪里，也只提醒、不阻断导出。</p>
          <small>8 条规则 · 逐条解释 · 只提醒不拦截</small>
        </article>
        <article class="sx-sop-card">
          <div class="sx-sop-top"><span>SOP 03</span><i aria-hidden="true">✓</i></div>
          <h3>每条结果都能被筛选</h3>
          <p>素材不是生成完就堆给用户。标题可以逐条换，图片可以逐张标「直接可用 / 改后可用 / 不可用」，总览实时算可用率，最后打包成一个自包含的 HTML 素材包。</p>
          <small>可用率 · 逐条标注 · HTML 素材包</small>
        </article>
      </div>
    </div>
  </section>

  <section class="sx-proof" id="sx-proof">
    <div class="sx-wrap">
      <div class="sx-proof-head">
        <div>
          <span class="sx-tag sx-tag-light">实拍存档 · 真的跑过</span>
          <h2>不是效果图，<br>是能点的<em>工作台。</em></h2>
          <p>7 张都来自真实工作台运行界面，点任意一张放大看。</p>
        </div>
      </div>
      <div class="sx-proof-grid">${shots}</div>
      <div class="sx-proof-foot">
        <span>studio.html · 纯静态 · 图片和文案都在浏览器本地算</span>
        <button type="button" id="sx-open-first">打开第一张 ↗</button>
      </div>
    </div>
  </section>

  <section class="sx-section sx-limits" id="sx-limits">
    <div class="sx-wrap">
      <div class="sx-head">
        <div><span class="sx-tag">边界 · 演示版说明</span><h2>做到哪，<em>没做什么。</em></h2></div>
        <span class="sx-head-note">4 条边界，先讲清楚</span>
      </div>
      <div class="sx-limits-grid">
        <div class="sx-limit"><span>01</span><b>商品像素不动</b><p>本地只做抠图、换背景、加阴影，不改商品本身。</p></div>
        <div class="sx-limit"><span>02</span><b>背景是预置的</b><p>6 张 AI 生成的场景背景图，不是每次实时出图；每张图都带「AI生成」角标。</p></div>
        <div class="sx-limit"><span>03</span><b>文案先用本地模板</b><p>不接大模型也能完整跑通，先把流程和交互验证清楚，是演示级 MVP。</p></div>
        <div class="sx-limit"><span>04</span><b>质检只提醒不拦截</b><p>导出前自己再读一遍；商业合作等提醒请按平台要求处理。</p></div>
      </div>
    </div>
  </section>

  <section class="sx-fine-wrap">
    <div class="sx-wrap">
      <div class="sx-cta">
        <span class="sx-cta-stamp" aria-hidden="true">¥0<br>免注册</span>
        <div class="sx-cta-copy">
          <span class="sx-cta-k">READY TO LIST / 下一批上新</span>
          <h2>把这张白底图，<br>丢进流水线<em>试试。</em></h2>
          <p>示例商品直接跑，不用注册，也不用准备任何素材。</p>
        </div>
        <div class="sx-cta-actions">
          <a class="sx-btn sx-btn-gold" href="${SX_STUDIO}" target="_blank" rel="noopener noreferrer">打开上新工坊 ↗</a>
          <a class="sx-cta-link" href="${SX_GITHUB}" target="_blank" rel="noopener noreferrer">GitHub 源码 ↗</a>
        </div>
      </div>

      <div class="sx-foot">
        <span>BATCH #01 / SHANGXIN STUDIO · 2026</span>
        <a href="${sxEsc(backHref)}">← 返回精选项目</a>
      </div>
    </div>
  </section>

  <dialog class="sx-lb" id="sx-lb" aria-label="真实工作台截图">
    <div class="sx-lb-top"><i></i><i></i><i></i><span>studio.html</span><b>SHOT <span id="sx-lb-idx">01 / 07</span></b><button type="button" class="sx-lb-close" aria-label="关闭">×</button></div>
    <div class="sx-lb-body">
      <img id="sx-lb-img" alt="">
      <button type="button" class="sx-lb-nav sx-lb-prev" aria-label="上一张">‹</button>
      <button type="button" class="sx-lb-nav sx-lb-next" aria-label="下一张">›</button>
    </div>
    <div class="sx-lb-cap"><b id="sx-lb-title"></b><span id="sx-lb-desc"></span><small id="sx-lb-label"></small></div>
  </dialog>
  <div class="sx-toast" id="sx-toast" role="status" aria-live="polite"></div>
</div>`;
}

function sxBind(article) {
  const $ = (sel) => article.querySelector(sel);
  const $$ = (sel) => [...article.querySelectorAll(sel)];
  const toastEl = $('#sx-toast');
  let toastTimer = null;
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('on'), 2200);
  };

  /* ── 首屏流水线 ─────────────────────────────────────────── */
  const machine = $('#sx-machine');
  const win = $('#sx-win');
  const bg = $('#sx-bg');
  const itemImg = $('#sx-item');
  const tag = $('#sx-tag');
  const tabs = $$('[data-sx-scene]');
  const picks = $$('[data-sx-pick]');
  const productTabs = $$('[data-sx-product]');
  const bits = $$('.sx-bit');
  const runBtn = $('#sx-run');
  const runLabel = $('#sx-run-label');
  const runIc = $('#sx-run-ic');
  const countEl = $('#sx-count');
  const stateEl = $('#sx-run-state');
  const receiptName = $('#sx-receipt-name');
  const receiptMeta = $('#sx-receipt-meta');

  let sceneIndex = 0;
  let product = SX_PRODUCTS[0];
  let running = false;
  let bitTimer = null;

  SX_SCENES.forEach((s) => { const im = new Image(); im.src = sxAsset(s.bg); });

  const setScene = (idx, opts = {}) => {
    const next = ((idx % SX_SCENES.length) + SX_SCENES.length) % SX_SCENES.length;
    const s = SX_SCENES[next];
    const changed = next !== sceneIndex || opts.force;
    sceneIndex = next;
    if (changed) {
      win.classList.add('is-swap');
      bg.src = sxAsset(s.bg);
      bg.alt = `${s.name}场景背景`;
      const done = () => win.classList.remove('is-swap');
      if (bg.complete) window.setTimeout(done, 40);
      else bg.addEventListener('load', done, { once: true });
    }
    tag.textContent = `0${next + 1} · ${s.name}`;
    machine.dataset.scene = String(next);
    tabs.forEach((b, i) => b.setAttribute('aria-selected', i === next ? 'true' : 'false'));
    picks.forEach((b, i) => b.setAttribute('aria-pressed', i === next ? 'true' : 'false'));
    if (opts.toast) toast(`已换进流水线：${s.name} ↑`);
  };

  const resetRun = () => {
    window.clearTimeout(bitTimer);
    running = false;
    machine.classList.remove('is-running', 'is-done');
    bits.forEach((b) => b.classList.remove('is-out'));
    countEl.textContent = '00';
    runLabel.textContent = '按下上新 · 出 16 件';
    runIc.textContent = '▶';
    stateEl.textContent = '待机';
    stateEl.dataset.state = 'idle';
  };

  const setProduct = (key, opts = {}) => {
    if (running && !opts.force) {
      toast('等这批出齐再换商品');
      return;
    }
    const next = SX_PRODUCTS.find((p) => p.key === key) || SX_PRODUCTS[0];
    product = next;
    machine.dataset.product = next.key;
    win.classList.add('is-swap');
    window.setTimeout(() => win.classList.remove('is-swap'), 160);
    itemImg.src = sxAsset(next.img);
    itemImg.alt = next.alt;
    productTabs.forEach((b) => b.setAttribute('aria-pressed', b.dataset.sxProduct === next.key ? 'true' : 'false'));
    receiptName.textContent = `${next.brand} ${next.name}`;
    receiptMeta.textContent = `¥${next.price} · ${next.points} 个卖点 · ${next.cat} · 淘宝/天猫 · 抖音 · 小红书`;
    resetRun();
    if (opts.toast) toast(`本单换货：${next.short} · ¥${next.price}`);
  };

  tabs.forEach((btn) => btn.addEventListener('click', () => { if (!running) setScene(Number(btn.dataset.sxScene)); }));
  picks.forEach((btn) => btn.addEventListener('click', () => { if (!running) setScene(Number(btn.dataset.sxPick), { toast: true }); }));
  productTabs.forEach((btn) => btn.addEventListener('click', () => {
    if (btn.getAttribute('aria-pressed') === 'true') return;
    setProduct(btn.dataset.sxProduct, { toast: true });
  }));

  const finishRun = () => {
    running = false;
    window.clearTimeout(bitTimer);
    machine.classList.remove('is-running');
    machine.classList.add('is-done');
    runLabel.textContent = '再来一盒 ↻';
    runIc.textContent = '↻';
    countEl.textContent = String(bits.length);
    stateEl.textContent = '已出齐';
    stateEl.dataset.state = 'done';
    toast(`${product.short} 16 件出齐：9 文案 + 6 场景 + 1 海报`);
  };

  runBtn.addEventListener('click', () => {
    if (running) return;
    window.clearTimeout(bitTimer);
    running = true;
    machine.classList.remove('is-done');
    machine.classList.add('is-running');
    bits.forEach((b) => b.classList.remove('is-out'));
    countEl.textContent = '00';
    runLabel.textContent = '生成中…';
    runIc.textContent = '↻';
    stateEl.textContent = '运行中';
    stateEl.dataset.state = 'run';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      bits.forEach((b) => b.classList.add('is-out'));
      finishRun();
      return;
    }
    let shown = 0;
    const step = () => {
      if (!running) return;
      if (shown >= bits.length) {
        bitTimer = window.setTimeout(finishRun, 260);
        return;
      }
      bits[shown].classList.add('is-out');
      shown += 1;
      countEl.textContent = String(shown).padStart(2, '0');
      bitTimer = window.setTimeout(step, 64);
    };
    bitTimer = window.setTimeout(step, 360);
  });

  const openCopyRow = (key) => {
    const rows = $$('.sx-copy-row');
    rows.forEach((other) => {
      const open = other.dataset.sxCopy === key;
      other.setAttribute('aria-expanded', open ? 'true' : 'false');
      const panel = article.querySelector('#' + other.getAttribute('aria-controls'));
      if (panel) panel.hidden = !open;
    });
  };

  bits.forEach((bit) => bit.addEventListener('click', () => {
    if (!machine.classList.contains('is-done') || !bit.classList.contains('is-out')) return;
    const kind = bit.dataset.kind;
    if (['titles', 'detail', 'notes', 'script'].includes(kind)) {
      openCopyRow(kind);
      $('#sx-copy-tile').scrollIntoView({ behavior: 'smooth', block: 'center' });
      toast(`已定位：${bit.getAttribute('aria-label')} ↓`);
      return;
    }
    const target = kind === 'scenes' ? $('#sx-scenes-tile') : $('#sx-poster-tile');
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target.classList.add('is-flash');
    window.setTimeout(() => target.classList.remove('is-flash'), 1300);
    toast(`已定位：${bit.getAttribute('aria-label')} ↓`);
  }));

  // 文案样例折叠：点一行展开，看本地模板实际生成的内容
  const copyRows = $$('.sx-copy-row');
  copyRows.forEach((btn) => {
    btn.addEventListener('click', () => {
      const willOpen = btn.getAttribute('aria-expanded') !== 'true';
      copyRows.forEach((other) => {
        const open = other === btn && willOpen;
        other.setAttribute('aria-expanded', open ? 'true' : 'false');
        const panel = article.querySelector('#' + other.getAttribute('aria-controls'));
        if (panel) panel.hidden = !open;
      });
    });
  });

  /* ── 五步流程 ───────────────────────────────────────────── */
  const stepBtns = $$('[data-sx-step]');
  const stageShot = $('#sx-stage-shot');
  const stageImg = $('#sx-stage-img');
  const stageIdx = $('#sx-flow-idx');
  const stageTitle = $('#sx-stage-title');
  const stageScene = $('#sx-stage-scene');
  const stageBody = $('#sx-stage-body');
  const stageIn = $('#sx-stage-in');
  const stageOut = $('#sx-stage-out');
  const stepPrev = $('#sx-step-prev');
  const stepNext = $('#sx-step-next');
  let stepIndex = 0;

  const setStep = (idx) => {
    const next = ((idx % SX_STEPS.length) + SX_STEPS.length) % SX_STEPS.length;
    stepIndex = next;
    const s = SX_STEPS[next];
    const shot = SX_SHOTS[s.key];
    stepBtns.forEach((b, i) => b.setAttribute('aria-selected', i === next ? 'true' : 'false'));
    stageImg.src = sxAsset(`shots/${shot.file}`);
    stageImg.alt = `${shot.title}的真实工作台截图`;
    stageShot.dataset.sxOpen = shot.key;
    stageIdx.textContent = `${String(next + 1).padStart(2, '0')} / 05`;
    stageTitle.textContent = s.title;
    stageScene.textContent = s.scene;
    stageBody.textContent = s.body;
    stageIn.textContent = s.inp;
    stageOut.textContent = s.out;
  };
  stepBtns.forEach((btn) => btn.addEventListener('click', () => setStep(Number(btn.dataset.sxStep))));
  stepPrev.addEventListener('click', () => setStep(stepIndex - 1));
  stepNext.addEventListener('click', () => setStep(stepIndex + 1));

  /* ── 真实截图灯箱 ───────────────────────────────────────── */
  const dialog = $('#sx-lb');
  const lbImg = $('#sx-lb-img');
  const lbTitle = $('#sx-lb-title');
  const lbDesc = $('#sx-lb-desc');
  const lbLabel = $('#sx-lb-label');
  const lbIdx = $('#sx-lb-idx');
  let shotIndex = 0;
  const showShot = (idx) => {
    shotIndex = ((idx % SX_GALLERY_KEYS.length) + SX_GALLERY_KEYS.length) % SX_GALLERY_KEYS.length;
    const s = SX_SHOTS[SX_GALLERY_KEYS[shotIndex]];
    lbImg.src = sxAsset(`shots/${s.file}`);
    lbImg.alt = s.title;
    lbTitle.textContent = s.title;
    lbDesc.textContent = s.desc;
    lbLabel.textContent = s.label;
    lbIdx.textContent = `${String(shotIndex + 1).padStart(2, '0')} / ${String(SX_GALLERY_KEYS.length).padStart(2, '0')}`;
  };
  const openShot = (key) => {
    const idx = SX_GALLERY_KEYS.indexOf(key);
    showShot(idx < 0 ? 0 : idx);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  };
  $$('[data-sx-open]').forEach((btn) => btn.addEventListener('click', () => openShot(btn.dataset.sxOpen)));
  $('#sx-open-first').addEventListener('click', () => openShot('step1'));
  $('.sx-lb-prev').addEventListener('click', () => showShot(shotIndex - 1));
  $('.sx-lb-next').addEventListener('click', () => showShot(shotIndex + 1));
  $('.sx-lb-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); showShot(shotIndex - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); showShot(shotIndex + 1); }
  });

  /* ── 素材审核台 ─────────────────────────────────────────── */
  const rvState = {};
  const rvTitles = [...SX_COPY_SAMPLE.titles];
  const rvAltIdx = { T01: 0, T03: 0, T05: 0 };
  const rvRate = $('#sx-rv-rate');
  const rvBarOk = $('#sx-rv-bar-ok');
  const rvBarEdit = $('#sx-rv-bar-edit');
  const rvBarBad = $('#sx-rv-bar-bad');
  const rvOkRate = $('#sx-rv-ok-rate');
  const rvEditRate = $('#sx-rv-edit-rate');
  const rvOk = $('#sx-rv-ok');
  const rvEdit = $('#sx-rv-edit');
  const rvPending = $('#sx-rv-pending');
  const rvBad = $('#sx-rv-bad');
  const rvMsg = $('#sx-rv-msg');
  const rvStamp = $('#sx-rv-stamp');
  const rvBtns = $$('[data-rv-id]');
  const rvSwapBtns = $$('[data-rv-swap]');

  const renderReview = () => {
    let ok = 0, edit = 0, bad = 0;
    Object.values(rvState).forEach((v) => { if (v === 'ok') ok += 1; else if (v === 'edit') edit += 1; else if (v === 'bad') bad += 1; });
    const total = 16;
    const pending = total - ok - edit - bad;
    const rate = Math.round(((ok + edit) / total) * 100);
    rvRate.textContent = String(rate);
    rvOkRate.textContent = Math.round((ok / total) * 100) + '%';
    rvEditRate.textContent = Math.round(((ok + edit) / total) * 100) + '%';
    rvOk.textContent = `${ok} 件`;
    rvEdit.textContent = `${edit} 件`;
    rvPending.textContent = String(pending);
    rvBad.textContent = `不可用 ${bad} 件`;
    rvBarOk.style.width = `${(ok / total) * 100}%`;
    rvBarEdit.style.width = `${(edit / total) * 100}%`;
    rvBarBad.style.width = `${(bad / total) * 100}%`;
    rvBtns.forEach((b) => {
      const on = rvState[b.dataset.rvId] === b.dataset.rvStatus;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.classList.toggle('is-on', on);
    });
    rvStamp.classList.toggle('is-on', pending === 0 && ok + edit + bad === total);
    if (ok + edit + bad === 0) rvMsg.textContent = '还没开始审：从右边点 ✓ / ✎ / × 标记。';
    else if (pending > 0) rvMsg.textContent = `已审 ${total - pending}/16 · 还有 ${pending} 件待审核。`;
    else rvMsg.textContent = `16 件全部审完 · 可用率 ${rate}%。${bad ? `${bad} 件不可用已剔除。` : '没有不可用件。'}`;
  };

  rvBtns.forEach((btn) => btn.addEventListener('click', () => {
    const id = btn.dataset.rvId;
    const status = btn.dataset.rvStatus;
    if (rvState[id] === status) delete rvState[id];
    else rvState[id] = status;
    renderReview();
  }));

  rvSwapBtns.forEach((btn) => btn.addEventListener('click', () => {
    const id = btn.dataset.rvSwap;
    const alts = SX_TITLE_ALTS[id];
    if (!alts) return;
    rvAltIdx[id] = (rvAltIdx[id] + 1) % alts.length;
    const next = alts[rvAltIdx[id]];
    const nameEl = article.querySelector(`[data-rv-title="${id}"]`);
    const subEl = article.querySelector(`[data-rv-sub="${id}"]`);
    if (nameEl) nameEl.textContent = next;
    if (subEl) subEl.textContent = `${sxTitleLen(next)}/60 字 · 淘宝天猫 60 字符上限`;
    rvState[id] = 'edit';
    renderReview();
    toast(`${id} 已换一条（真实模板候选），标为「改后可用」`);
  }));

  $('#sx-rv-pre').addEventListener('click', () => {
    Object.keys(rvState).forEach((k) => delete rvState[k]);
    Object.assign(rvState, SX_RV_PRE);
    renderReview();
    toast('演示预审完成：11 件直接可用，5 件改后可用');
  });

  $('#sx-rv-reset').addEventListener('click', () => {
    Object.keys(rvState).forEach((k) => delete rvState[k]);
    ['T01', 'T03', 'T05'].forEach((id) => {
      rvAltIdx[id] = 0;
      const alts = SX_TITLE_ALTS[id];
      const nameEl = article.querySelector(`[data-rv-title="${id}"]`);
      const subEl = article.querySelector(`[data-rv-sub="${id}"]`);
      if (nameEl) nameEl.textContent = alts[0];
      if (subEl) subEl.textContent = `${sxTitleLen(alts[0])}/60 字 · 淘宝天猫 60 字符上限`;
    });
    renderReview();
    toast('审核台已重置');
  });

  /* ── 合规质检台 ─────────────────────────────────────────── */
  const qaCard = $('#sx-qa-card');
  const qaTabs = $$('[data-qa-product]');
  const qaBadge = $('#sx-qa-badge');
  const qaIdle = $('#sx-qa-idle');
  const qaResults = $('#sx-qa-results');
  const qaRulesEl = $('#sx-qa-rules');
  const qaHeadline = $('#sx-qa-headline');
  const qaSubline = $('#sx-qa-subline');
  const qaSource = $('#sx-qa-source');
  const qaStart = $('#sx-qa-start');
  const qaRescan = $('#sx-qa-rescan');
  let qaTimers = [];
  let qaActive = 'cup';
  const qaStates = {
    cup: { scanned: false, fixedBanned: false, adFixed: [false, false] },
    serum: { scanned: false, fixedBanned: false, adFixed: [false, false] },
    bag: { scanned: false, fixedBanned: false, adFixed: [false, false] }
  };

  const clearQaTimers = () => { qaTimers.forEach((t) => window.clearTimeout(t)); qaTimers = []; };

  const qaRulesFor = (p, st) => {
    const bannedFail = p.serumHits && !st.fixedBanned;
    const fixedCount = st.adFixed.filter(Boolean).length;
    const adPass = fixedCount === 2;
    const rules = [];
    rules.push({
      key: 'banned', name: '广告法绝对化用语',
      level: bannedFail ? 'fail' : 'pass',
      status: bannedFail ? '需处理' : '通过',
      summary: bannedFail
        ? '命中 8 处「顶级」，建议替换后再导出'
        : (p.serumHits ? '已替换 8 处「顶级」→「高品质」，未发现绝对化用语' : '未发现绝对化用语'),
      extra: bannedFail ? `
        <div class="sx-qa-hits">
          <div class="sx-qa-hit-tags"><span>命中位置</span><i>卖点</i><i>标题 4</i><i>标题 5</i><i>详情页文案 ×2</i><i>笔记 1</i><i>笔记 2</i><i>脚本 2</i></div>
          <div class="sx-qa-hit-sample"><span>标题 4</span><p>素研玻色因紧致精华液 30ml <mark>顶级</mark>玻色因配方 敏感肌可用 ¥269</p></div>
          <div class="sx-qa-hit-sample"><span>详情页</span><p>1. <mark>顶级</mark>玻色因配方：这一点在日常使用里最容易被感知…</p></div>
          <div class="sx-qa-hit-act">
            <button type="button" class="sx-qa-fix" data-qa-fix="banned">一键替换 8 处 →「高品质」</button>
            <small>等价于工作台里的逐处「替换为高品质」，替换后相邻规则会重新校验。</small>
          </div>
        </div>` : ''
    });
    rules.push({
      key: 'medical', name: '美妆医疗宣称', level: 'pass', status: '通过',
      summary: p.medical
    });
    rules.push({ key: 'title', name: '标题长度', level: 'pass', status: '通过', summary: '5 条标题均在 60 字符以内' });
    rules.push({ key: 'price', name: '价格一致性', level: 'pass', status: '通过', summary: `海报价格与输入一致（¥${p.price}）` });
    rules.push({ key: 'cover', name: '卖点覆盖', level: 'pass', status: '通过', summary: '详情页覆盖全部 4 个卖点' });
    rules.push({ key: 'consistency', name: '商品一致性', level: 'pass', status: '通过', summary: '合成图中商品区域与抠图原像素一致率 100.0%' });
    rules.push({ key: 'aimark', name: 'AI 生成标识', level: 'pass', status: '通过', summary: '7 张图均有「AI生成」角标，PNG 内写入 tEXt 元数据' });
    rules.push({
      key: 'ad', name: '商业合作标注',
      level: adPass ? 'pass' : 'tip',
      status: adPass ? '通过' : '提醒',
      summary: adPass
        ? '2 篇笔记已加商业合作标注（#广告）'
        : `2 篇笔记未标注商业合作；如为合作笔记，发布时需按平台要求标注`,
      extra: adPass ? '' : `
        <div class="sx-qa-notes">
          ${p.notes.map((n, i) => `
            <div class="sx-qa-note ${st.adFixed[i] ? 'is-fixed' : ''}">
              <span>笔记 ${i + 1}</span>
              <p>${sxEsc(n)}</p>
              ${st.adFixed[i]
                ? '<em>已标注 #广告</em>'
                : `<button type="button" class="sx-qa-fix sx-qa-fix-sm" data-qa-fix="ad" data-qa-note="${i}">加标注</button>`}
            </div>`).join('')}
        </div>`
    });
    return rules;
  };

  const qaCounts = (p, st) => {
    const blocking = p.serumHits && !st.fixedBanned ? 8 : 0;
    const tips = st.adFixed.filter((x) => !x).length;
    return { blocking, tips };
  };

  const renderQaBadge = () => {
    const p = SX_QA_PRODUCTS[qaActive];
    const st = qaStates[qaActive];
    if (!st.scanned) {
      qaBadge.textContent = '待质检';
      qaBadge.dataset.level = 'idle';
      return;
    }
    const { blocking, tips } = qaCounts(p, st);
    if (blocking > 0) {
      qaBadge.textContent = `${blocking} 个问题 · 需处理`;
      qaBadge.dataset.level = 'fail';
    } else if (tips > 0) {
      qaBadge.textContent = `无阻断问题，${tips} 条提醒`;
      qaBadge.dataset.level = 'tip';
    } else {
      qaBadge.textContent = '8 条规则全部通过';
      qaBadge.dataset.level = 'pass';
    }
  };

  const qaRuleHtml = (r) => `
    <li class="sx-qa-rule" data-level="${r.level}" data-qa-rule="${r.key}">
      <div class="sx-qa-rule-main">
        <span class="sx-qa-ic" aria-hidden="true">${r.level === 'pass' ? '✓' : r.level === 'tip' ? '!' : '×'}</span>
        <div class="sx-qa-rule-txt"><b>${sxEsc(r.name)}</b><p>${sxEsc(r.summary)}</p></div>
        <span class="sx-qa-pill">${r.status}</span>
      </div>
      ${r.extra || ''}
    </li>`;

  const renderQa = (opts = {}) => {
    const p = SX_QA_PRODUCTS[qaActive];
    const st = qaStates[qaActive];
    qaCard.dataset.product = qaActive;
    qaTabs.forEach((b) => b.setAttribute('aria-pressed', b.dataset.qaProduct === qaActive ? 'true' : 'false'));
    renderQaBadge();
    if (!st.scanned) {
      qaIdle.hidden = false;
      qaResults.hidden = true;
      qaCard.classList.remove('is-scanning');
      return;
    }
    qaIdle.hidden = true;
    qaResults.hidden = false;
    const rules = qaRulesFor(p, st);
    const { blocking, tips } = qaCounts(p, st);
    qaRulesEl.innerHTML = rules.map(qaRuleHtml).join('');
    if (blocking > 0) {
      qaHeadline.textContent = `${blocking} 个问题 · 需处理`;
      qaSubline.textContent = '先替换命中词，再导出更稳妥';
      qaCard.dataset.tone = 'fail';
    } else if (tips > 0) {
      qaHeadline.textContent = `无阻断问题，${tips} 条提醒`;
      qaSubline.textContent = '可导出；商业合作笔记请按平台要求标注';
      qaCard.dataset.tone = 'tip';
    } else {
      qaHeadline.textContent = '8 条规则全部通过';
      qaSubline.textContent = '可以导出素材包了';
      qaCard.dataset.tone = 'pass';
    }
    qaSource.textContent = `${p.name} · 本地规则引擎 · 改完自动重算`;
    if (opts.animate) {
      const rows = [...qaRulesEl.querySelectorAll('.sx-qa-rule')];
      rows.forEach((row) => row.classList.add('is-waiting'));
      rows.forEach((row, i) => {
        qaTimers.push(window.setTimeout(() => row.classList.remove('is-waiting'), 90 + i * 95));
      });
      qaTimers.push(window.setTimeout(() => qaCard.classList.remove('is-scanning'), 90 + rows.length * 95 + 80));
    }
  };

  const startQa = () => {
    clearQaTimers();
    const st = qaStates[qaActive];
    st.scanned = true;
    qaCard.classList.add('is-scanning');
    renderQa({ animate: true });
  };

  qaStart.addEventListener('click', startQa);
  qaRescan.addEventListener('click', () => {
    const st = qaStates[qaActive];
    st.fixedBanned = false;
    st.adFixed = [false, false];
    startQa();
  });

  qaTabs.forEach((btn) => btn.addEventListener('click', () => {
    if (qaActive === btn.dataset.qaProduct) return;
    clearQaTimers();
    qaActive = btn.dataset.qaProduct;
    qaCard.classList.remove('is-scanning');
    renderQa();
  }));

  qaRulesEl.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-qa-fix]');
    if (!btn) return;
    const st = qaStates[qaActive];
    if (btn.dataset.qaFix === 'banned') {
      st.fixedBanned = true;
      renderQa();
      renderQaBadge();
      toast('已把 8 处「顶级」替换为「高品质」');
    } else if (btn.dataset.qaFix === 'ad') {
      const i = Number(btn.dataset.qaNote);
      st.adFixed[i] = true;
      renderQa();
      toast(`笔记 ${i + 1} 已补「#广告」标注`);
    }
  });

  /* ── 初始化 ─────────────────────────────────────────────── */
  renderReview();
  renderQa();
  setProduct('cup', { force: true });
  setStep(0);
  setScene(0, { force: true });
}

function applyShangxin(main, generic) {
  const backHref = generic.querySelector('.detail-back')?.getAttribute('href') || './projects.html?selected=shangxin';
  main.classList.add('sx-mode');
  document.body.classList.add('sx-body');
  const flow = main.querySelector('.archive-flow');
  if (!flow) return;
  flow.innerHTML = sxPageTemplate(backHref);
  document.title = '上新工坊 · 电商上新素材本地生成 · 精选项目';
  document.documentElement.classList.remove('sx-loading');
  sxBind(flow.querySelector('.sx'));

  const header = main.querySelector(':scope > header');
  if (header) {
    const syncHeader = () => header.classList.toggle('sx-scrolled', window.scrollY > 8);
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }
}

function bootShangxin() {
  const id = new URLSearchParams(location.search).get('id');
  if (id !== 'shangxin') {
    document.documentElement.classList.remove('sx-loading');
    return;
  }
  const root = document.getElementById('root');
  if (!root) return;
  let done = false;
  const tryApply = () => {
    if (done) return true;
    const main = root.querySelector('main.module-page');
    const generic = root.querySelector('article.project-detail');
    if (!main || !generic) return false;
    done = true;
    applyShangxin(main, generic);
    return true;
  };
  if (tryApply()) return;
  const observer = new MutationObserver(() => {
    if (tryApply()) observer.disconnect();
  });
  observer.observe(root, { childList: true, subtree: true });
  window.setTimeout(() => {
    if (!tryApply()) document.documentElement.classList.remove('sx-loading');
  }, 8000);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootShangxin, { once: true });
else bootShangxin();
