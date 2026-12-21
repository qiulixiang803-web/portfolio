/* ─────────────────────────────────────────────────────────────
   上新工坊 · 上新造物机（复古玩具工厂 / 贴纸海报风）
   只作用于 project.html?id=shangxin
   ───────────────────────────────────────────────────────────── */
const SX_STUDIO = 'https://qiulixiang803-web.github.io/shangxin-studio/studio.html';
const SX_GITHUB = 'https://github.com/qiulixiang803-web/shangxin-studio';
const SX_V = '20261222k';
const sxAsset = (path) => `./assets/shangxin/${path}?v=${SX_V}`;

const SX_SCENES = [
  { key: 'studio', short: '棚拍', name: '极简棚拍', bg: 'scenes/studio.webp' },
  { key: 'wood', short: '木桌', name: '木质桌面', bg: 'scenes/wood.webp' },
  { key: 'marble', short: '大理石', name: '大理石台面', bg: 'scenes/marble.webp' },
  { key: 'outdoor', short: '户外', name: '户外自然光', bg: 'scenes/outdoor.webp' },
  { key: 'home', short: '居家', name: '居家生活', bg: 'scenes/home.webp' },
  { key: 'festival', short: '节日', name: '节日促销', bg: 'scenes/festival.webp' },
];

const SX_SHOTS = [
  { key: 'form', no: '01', label: '填商品信息', title: '选示例或上传白底图，填名称、售价、卖点和平台', desc: '六格信息填完，示例商品也能直接跑完整流程。' },
  { key: 'overview', no: '02', label: '总览', title: '16 件素材一次铺开，可用率实时算', desc: '文案 9 件 + 图片 7 张，逐条审核。' },
  { key: 'images', no: '03', label: '图片', title: '6 张场景图 + 1 张促销海报', desc: '六张预置背景本地合成，商品像素保持原样。' },
  { key: 'compliance', no: '04', label: '合规质检', title: '8 条规则逐条核对，提醒不阻断导出', desc: '点名字句和图片，改完自动重算。' },
];

const SX_STEPS = [
  { no: '01', title: '放入一张白底图', tag: '输入 · 一张商品白底图',
    body: '选一个示例商品，或上传自己的白底图。浏览器在本地完成去底、补边和边缘羽化，只改背景，不改商品本身；左侧会直接显示原图与透明底预览，方便先确认边缘是否干净。' },
  { no: '02', title: '填清楚商品信息', tag: '输入 · 名称 / 品牌 / 售价 / 卖点 / 平台',
    body: '填好商品名称、品牌、售价、类目、文案风格、目标平台和 3–5 个核心卖点。这些信息会同时用于标题、详情页、笔记、脚本和海报，价格、卖点和商品名称前后保持一致。' },
  { no: '03', title: '一次生成整套素材', tag: '输出 · 16 件素材',
    body: '点「一键生成整套素材」，一次得到 5 个商品标题、1 份详情页、2 篇小红书笔记、1 条短视频脚本、6 张场景图和 1 张促销海报。演示版文案走本地模板，场景图与海报在浏览器里用预置背景合成。' },
  { no: '04', title: '逐条筛，标可用', tag: '审核 · 可用率实时计算',
    body: '在总览里查看全部 16 件素材，并实时统计「直接可用 / 改后可用 / 不可用」的比例，还剩多少待审核也一目了然。标题可以逐条换，每张图能单独标状态，导出前先看清整套素材的质量。' },
  { no: '05', title: '过一遍合规质检，再导出', tag: '输出 · 一个离线 HTML 素材包',
    body: '8 条规则逐条检查广告法绝对化用语、医疗宣称、标题长度、价格一致、卖点覆盖、商品一致性、AI 标识和商业合作标注。每条结论都会写明原因与修改建议，只提醒、不阻断导出；确认后导出一个自带全部文案和图片的 HTML 素材包。' },
];

const SX_BITS = [
  ['标', '#edd8cf', '商品标题'], ['标', '#edd8cf', '商品标题'], ['标', '#edd8cf', '商品标题'], ['标', '#edd8cf', '商品标题'], ['标', '#edd8cf', '商品标题'],
  ['详', '#f1e3c6', '详情页文案'],
  ['笔', '#eedbd5', '小红书笔记'], ['笔', '#eedbd5', '小红书笔记'],
  ['脚', '#d6e2d5', '短视频脚本'],
  ['景', '#e9dcc7', '场景图'], ['景', '#e9dcc7', '场景图'], ['景', '#e9dcc7', '场景图'], ['景', '#e9dcc7', '场景图'], ['景', '#e9dcc7', '场景图'], ['景', '#e9dcc7', '场景图'],
  ['海', '#e8d3ae', '促销海报'],
];

const SX_COPY_SAMPLE = {
  product: '山野 316不锈钢保温杯 500ml · ¥129',
  titles: [
    '山野 316不锈钢保温杯 500ml｜316不锈钢内胆，12小时保温',
    '【家居日用】316不锈钢保温杯 500ml 12小时保温 ¥129到手',
    '实测下来：316不锈钢保温杯 500ml，一键开盖单手喝这点很加分',
    '山野316不锈钢保温杯 500ml 316不锈钢内胆 一键开盖单手喝 ¥129',
    '山野 316不锈钢保温杯 500ml｜316不锈钢内胆，12小时保温 回购款'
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
      title: '山野这个316不锈钢保温杯，比想象中好用',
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

function sxTitleLen(text) {
  let n = 0;
  for (const ch of String(text || '')) n += /[^\x00-\xff]/.test(ch) ? 2 : 1;
  return n;
}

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
    ['detail', '1', '份详情页', '五段结构'],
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

function sxEsc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function sxPageTemplate(backHref) {
  const tabs = SX_SCENES.map((s, i) => `<button type="button" role="tab" aria-controls="sx-win" aria-selected="${i === 0 ? 'true' : 'false'}" data-sx-scene="${i}">${sxEsc(s.short)}</button>`).join('');
  const bits = SX_BITS.map((b, i) => `<span class="sx-bit" style="--c:${b[1]};--r:${[-3, 2, -1, 3, 0, -2, 2, -1, 1, -3, 2, 0, 3, -2, 1, -1][i]}deg" title="${sxEsc(b[2])}" aria-label="${sxEsc(b[2])}">${b[0]}</span>`).join('');
  const steps = SX_STEPS.map((s) => `
    <li class="sx-flow-step">
      <div class="sx-flow-no"><b>${sxEsc(s.no)}</b><span>STEP</span></div>
      <div class="sx-flow-main">
        <div class="sx-flow-top"><h3>${sxEsc(s.title)}</h3><span class="sx-flow-tag">${sxEsc(s.tag)}</span></div>
        <p>${sxEsc(s.body)}</p>
      </div>
    </li>`).join('');
  const polaroids = SX_SCENES.map((s, i) => `
    <button type="button" class="sx-polaroid" data-sx-pick="${i}" aria-pressed="${i === 0 ? 'true' : 'false'}" aria-label="换进造物机：${sxEsc(s.name)}" title="换进造物机：${sxEsc(s.name)}">
      <span class="sx-polaroid-pic">
        <img src="${sxAsset(s.bg)}" alt="" loading="lazy" decoding="async" width="1000" height="1000">
        <img src="${sxAsset('bottle.webp')}" alt="" width="308" height="556">
      </span>
      <figcaption>${sxEsc(s.name)}<small>0${i + 1} / 06</small></figcaption>
    </button>`).join('');
  const shots = SX_SHOTS.map((s, i) => `
    <button type="button" class="sx-shot" data-sx-shot="${i}" aria-label="放大查看：${sxEsc(s.label)}">
      <span class="sx-shot-frame"><img src="${sxAsset(`shots/${s.key}.webp`)}" alt="${sxEsc(s.title)}的真实工作台截图" loading="lazy" decoding="async" width="1280" height="800"></span>
      <span class="sx-shot-cap"><span>${sxEsc(s.label)}</span><small>点开 ↗</small></span>
    </button>`).join('');

  const copyRows = sxCopyRowHtml();

  return `<div class="sx" id="sx-root">
  <section class="sx-hero" id="sx-top">
    <div class="sx-wrap">
      <div class="sx-topbar">
        <a class="sx-back" href="${sxEsc(backHref)}">← 返回精选项目</a>
        <span class="sx-casecode">CASE 01 / <b>上新工坊 STUDIO</b></span>
      </div>
      <div class="sx-hero-grid">
        <div class="sx-hero-copy sx-rise">
          <div class="sx-brandrow">
            <span class="sx-logo" aria-hidden="true">工</span>
            <div class="sx-brandtxt"><b>上新工坊</b><small>SHANGXIN STUDIO · 上新造物机</small></div>
            <span class="sx-typepill">AI 产品 / 电商内容</span>
          </div>
          <h1>
            <span class="sx-line">一张白底图，</span>
            <span class="sx-line">掉出整套</span>
            <span class="sx-line"><em>上新素材。</em></span>
          </h1>
          <p class="sx-lead">放进商品图，按一下「上新」：<b>标题、详情、笔记、脚本、6 张场景图和海报</b>一次出齐，顺手过一遍合规质检。</p>
          <div class="sx-cta-row">
            <a class="sx-btn sx-btn-red" href="${SX_STUDIO}" target="_blank" rel="noopener noreferrer">打开工作台 ↗</a>
            <a class="sx-btn sx-btn-ghost" href="#sx-steps">看看 5 步怎么走 ↓</a>
          </div>
          <ul class="sx-chips">
            <li style="--c:#b06a54">16 件素材</li>
            <li style="--c:#93aa97">9 文案 + 7 张图</li>
            <li style="--c:#b06a54">6 张新背景</li>
            <li style="--c:#c9ae7a">不用注册</li>
          </ul>
        </div>

        <div class="sx-hero-side sx-rise sx-delay-1">
          <div class="sx-machine" id="sx-machine" data-scene="0">
            <div class="sx-machine-bar">
              <span class="sx-machine-lamp" aria-hidden="true"></span>
              <b>上新造物机</b><small>NO.01 / 本地运行</small>
              <span class="sx-machine-lights" aria-hidden="true"><i></i><i></i><i></i></span>
            </div>
            <div class="sx-window" id="sx-win" role="tabpanel" aria-label="造物机场景预览">
              <img class="sx-window-bg" id="sx-bg" src="${sxAsset(SX_SCENES[0].bg)}" alt="极简棚拍场景背景" decoding="async" fetchpriority="high">
              <img class="sx-window-bottle" src="${sxAsset('bottle.webp')}" alt="山野 316 不锈钢保温杯" width="308" height="556" decoding="async">
              <span class="sx-window-tag" id="sx-tag">01 · 极简棚拍</span>
              <span class="sx-window-ai">AI生成</span>
              <span class="sx-window-scan" aria-hidden="true"></span>
            </div>
            <div class="sx-scene-tabs" role="tablist" aria-label="切换造物机场景">${tabs}</div>
            <div class="sx-deck">
              <button type="button" class="sx-run" id="sx-run">
                <span class="sx-run-ic" id="sx-run-ic" aria-hidden="true">▶</span><span id="sx-run-label">按下上新</span>
              </button>
              <div class="sx-counter"><span class="sx-counter-num" id="sx-count">00</span><span class="sx-counter-label">件素材掉出来</span></div>
            </div>
            <div class="sx-tray" id="sx-tray" aria-label="16 件素材出料口">${bits}</div>
            <div class="sx-sticker-a" aria-hidden="true">咔哒<br>16 件!</div>
            <div class="sx-sticker-b" aria-hidden="true">0 元 · 不用注册</div>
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

  <section class="sx-section sx-why" id="sx-why">
    <div class="sx-wrap sx-why-grid">
      <div class="sx-why-copy">
        <span class="sx-tag sx-tag-red">起点 · 为什么做</span>
        <h2>上新最累的，<br>不是写一条文案，<br><em>是把整套都补齐。</em></h2>
        <p>一款新品上架，要准备 5 个标题、一份详情页、两篇种草笔记、一条短视频脚本、6 张场景图和 1 张促销海报。对没有专职设计的中小商家来说，只能一项项外包或自己硬凑，常常商品都拍好了，上新还要拖上几天。</p>
        <p>上新工坊把这些活收进同一条流程：输入只要一张白底图和几条商品信息，剩下的按模板、规则和本地合成一次补齐，让商家把时间留给选品和定价。</p>
      </div>
      <div class="sx-why-side">
        <div class="sx-why-card"><span>01</span><b>素材散</b><p>标题、详情、笔记、脚本、场景图和海报散在 5 个工具里，格式和口径很难对齐。</p></div>
        <div class="sx-why-card"><span>02</span><b>设计贵</b><p>6 张场景图就要单独约拍或外包，小商家一次上新很难摊平这笔成本。</p></div>
        <div class="sx-why-card"><span>03</span><b>文案怕踩词</b><p>绝对化用语、医疗宣称、价格不一致，人工逐条检查很容易漏。</p></div>
      </div>
    </div>
  </section>

  <section class="sx-section sx-steps" id="sx-steps">
    <div class="sx-wrap">
      <div class="sx-head">
        <div><span class="sx-tag sx-tag-red">流程 · 5 步跑完</span><h2>从白底图到成品，<em>按这 5 步走。</em></h2></div>
        <span class="sx-head-note"><b>5</b> 步跑完，整套素材就能导出</span>
      </div>
      <ol class="sx-flow">${steps}</ol>
      <p class="sx-flow-note">第一次打开，建议先用示例商品跑一遍：不用准备白底图，半分钟能看完整个流程。</p>
    </div>
  </section>

  <section class="sx-section sx-out" id="sx-out">
    <div class="sx-wrap">
      <div class="sx-head">
        <div><span class="sx-tag sx-tag-red">出料口 · 16 件</span><h2>一按，掉出<em>这些。</em></h2></div>
        <span class="sx-head-note"><b>i</b> 点场景图，换进上面的造物机</span>
      </div>
      <div class="sx-out-grid">
        <article class="sx-tile sx-scenes">
          <div class="sx-tile-head"><b>场景图 × 6</b><span>六张干净背景 + 同一只商品，本地合成</span></div>
          <div class="sx-polaroids">${polaroids}</div>
        </article>

        <article class="sx-tile sx-copy">
          <div class="sx-tile-head"><b>文案 × 9</b><span>点每一行，展开看实际生成样例</span></div>
          <div class="sx-copy-stack">${copyRows}</div>
          <div class="sx-eq">9 文案 + 6 场景 + 1 海报 = <b>16 件</b></div>
        </article>

        <article class="sx-tile sx-poster">
          <div class="sx-tile-head"><b>海报 × 1</b></div>
          <figure>
            <img class="sx-poster-pic" src="${sxAsset('poster.webp')}" alt="生成的 750×1000 促销海报" loading="lazy" decoding="async" width="750" height="1000">
            <figcaption class="sx-poster-copy">
              <b>750 × 1000 促销海报</b>
              <span>同一张商品图</span>
              <p>价格取自输入，图上带「AI生成」角标。</p>
            </figcaption>
          </figure>
        </article>

        <article class="sx-tile sx-qa">
          <span class="sx-tag">顺手做的</span>
          <span class="sx-qa-stamp">提醒不阻断导出</span>
          <h3>8 条 <em>合规质检</em></h3>
          <p>广告法绝对化用语、医疗宣称、标题长度、价格一致、AI 标识……逐条说清哪里要改。</p>
          <div class="sx-rulechips"><span>绝对化用语</span><span>医疗宣称</span><span>标题长度</span><span>价格一致</span><span>+4 条</span></div>
        </article>
      </div>
    </div>
  </section>

  <section class="sx-section sx-thinking" id="sx-thinking">
    <div class="sx-wrap">
      <div class="sx-head">
        <div><span class="sx-tag sx-tag-red">设计取舍 · 三条底线</span><h2>不是把模型接进来，<br><em>就结束了。</em></h2></div>
        <span class="sx-head-note"><b>3</b> 个关键选择</span>
      </div>
      <div class="sx-think-grid">
        <article class="sx-think-card">
          <span class="sx-think-no">01</span>
          <h3>商品像素不动</h3>
          <p>抠图、换背景、加阴影全部在浏览器本地完成，商品本身不交给模型重绘，不改颜色和比例。合成后用画布像素比对计算一致性，一致率会直接显示在图片下方。</p>
          <small>抠图 · 补边 · 羽化 · 本地合成</small>
        </article>
        <article class="sx-think-card">
          <span class="sx-think-no">02</span>
          <h3>合规交给规则，不靠模型猜</h3>
          <p>绝对化用语、医疗宣称、标题长度、价格一致等 8 类检查用规则引擎逐条判断，能说清违反了哪一条、该改哪里，也只提醒、不阻断导出。</p>
          <small>8 条规则 · 逐条解释 · 只提醒不拦截</small>
        </article>
        <article class="sx-think-card">
          <span class="sx-think-no">03</span>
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
          <p>点任意一张，打开看真实界面。</p>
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
        <span class="sx-head-note"><b>4</b> 条边界，先讲清楚</span>
      </div>
      <div class="sx-limits-grid">
        <div class="sx-limit"><b>商品像素不动</b><p>本地只做抠图、换背景、加阴影，不改商品本身。</p></div>
        <div class="sx-limit"><b>背景是预置的</b><p>6 张 AI 生成的场景背景图，不是每次实时出图；每张图都带「AI生成」角标。</p></div>
        <div class="sx-limit"><b>文案先用本地模板</b><p>不接大模型也能完整跑通，先把流程和交互验证清楚，是演示级 MVP。</p></div>
        <div class="sx-limit"><b>质检只提醒不拦截</b><p>导出前自己再读一遍；商业合作等提醒请按平台要求处理。</p></div>
      </div>
    </div>
  </section>

  <section class="sx-fine-wrap">
    <div class="sx-wrap">
      <div class="sx-cta">
        <span class="sx-cta-stamp" aria-hidden="true">0 元<br>不用注册</span>
        <div class="sx-cta-copy">
          <h2>去工作台，<br><em>按一下</em>试试。</h2>
          <p>示例商品直接跑，不用注册，也不用准备任何素材。</p>
        </div>
        <div class="sx-cta-actions">
          <a class="sx-btn sx-btn-butter" href="${SX_STUDIO}" target="_blank" rel="noopener noreferrer">打开上新工坊 ↗</a>
          <a class="sx-cta-link" href="${SX_GITHUB}" target="_blank" rel="noopener noreferrer">GitHub 源码 ↗</a>
        </div>
      </div>

      <div class="sx-foot">
        <span>CASE 01 / SHANGXIN STUDIO · 2026</span>
        <a href="${sxEsc(backHref)}">← 返回精选项目</a>
      </div>
    </div>
  </section>

  <dialog class="sx-lb" id="sx-lb" aria-label="真实工作台截图">
    <div class="sx-lb-top"><i></i><i></i><i></i><span>studio.html</span><b>SHOT <span id="sx-lb-idx">01 / 04</span></b><button type="button" class="sx-lb-close" aria-label="关闭">×</button></div>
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
  const machine = $('#sx-machine');
  const win = $('#sx-win');
  const bg = $('#sx-bg');
  const tag = $('#sx-tag');
  const tabs = $$('[data-sx-scene]');
  const picks = $$('[data-sx-pick]');
  const bits = $$('.sx-bit');
  const runBtn = $('#sx-run');
  const runLabel = $('#sx-run-label');
  const runIc = $('#sx-run-ic');
  const countEl = $('#sx-count');
  const toastEl = $('#sx-toast');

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

  SX_SCENES.forEach((s) => { const im = new Image(); im.src = sxAsset(s.bg); });

  let sceneIndex = 0;
  let running = false;
  let bitTimer = null;
  let toastTimer = null;

  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('on'), 2200);
  };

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
    if (opts.toast) toast(`已换进造物机：${s.name} ↑`);
  };

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (running) return;
      setScene(Number(btn.dataset.sxScene));
    });
  });
  picks.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (running) return;
      setScene(Number(btn.dataset.sxPick), { toast: true });
    });
  });

  const finishRun = () => {
    running = false;
    window.clearTimeout(bitTimer);
    machine.classList.remove('is-running');
    machine.classList.add('is-done');
    runLabel.textContent = '再来一盒 ↻';
    runIc.textContent = '↻';
    countEl.textContent = String(bits.length);
    toast('16 件出齐：9 文案 + 6 场景 + 1 海报');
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
      bitTimer = window.setTimeout(step, 72);
    };
    bitTimer = window.setTimeout(step, 420);
  });

  // 真实截图灯箱
  const dialog = $('#sx-lb');
  const lbImg = $('#sx-lb-img');
  const lbTitle = $('#sx-lb-title');
  const lbDesc = $('#sx-lb-desc');
  const lbLabel = $('#sx-lb-label');
  const lbIdx = $('#sx-lb-idx');
  let shotIndex = 0;
  const showShot = (idx) => {
    shotIndex = ((idx % SX_SHOTS.length) + SX_SHOTS.length) % SX_SHOTS.length;
    const s = SX_SHOTS[shotIndex];
    lbImg.src = sxAsset(`shots/${s.key}.webp`);
    lbImg.alt = s.title;
    lbTitle.textContent = s.title;
    lbDesc.textContent = s.desc;
    lbLabel.textContent = s.label;
    lbIdx.textContent = `${String(shotIndex + 1).padStart(2, '0')} / ${String(SX_SHOTS.length).padStart(2, '0')}`;
  };
  const openShot = (idx) => {
    showShot(idx);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  };
  $$('[data-sx-shot]').forEach((btn) => btn.addEventListener('click', () => openShot(Number(btn.dataset.sxShot) || 0)));
  $('#sx-open-first').addEventListener('click', () => openShot(0));
  $('.sx-lb-prev').addEventListener('click', () => showShot(shotIndex - 1));
  $('.sx-lb-next').addEventListener('click', () => showShot(shotIndex + 1));
  $('.sx-lb-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); showShot(shotIndex - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); showShot(shotIndex + 1); }
  });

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
