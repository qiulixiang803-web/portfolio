/* ─────────────────────────────────────────────────────────────
   无人机飞行培训 · AI 动作评估 · 个人网站专属项目页
   只作用于 project.html?id=uav
   ───────────────────────────────────────────────────────────── */
const UV_DEMO = 'https://qiulixiang803-web.github.io/uav-flight-ai-eval/Demo/';
const UV_GITHUB = 'https://github.com/qiulixiang803-web/uav-flight-ai-eval';
const UV_V = '20261221a';
const uvAsset = (path) => `./assets/uav/${path}?v=${UV_V}`;

const UV_SHOTS = [
  {
    key: 'select', no: 'LOG 01 / 选场景、机型、科目', chrome: '训练场 · 入门训练机 · 自由练习',
    title: '第一步：选场景、机型和科目',
    desc: '三个场景（训练场、城市配送、山区林地）、三种机型（入门训练机、航拍机、轻型物流机）和四个科目；右侧先看画面、HUD 和平面图，再挑一个科目开始。',
  },
  {
    key: 'brief', no: 'LOG 02 / 任务简报', chrome: '训练场 · 定点悬停 · 任务简报',
    title: '开始前，先看任务简报',
    desc: '点科目会弹出简报：目标、操作要点、时限和评分标准。比如定点悬停是：平均偏差 35 分、高度波动 25 分、最大偏差 15 分、机头偏转 15 分、修正频率 10 分。',
  },
  {
    key: 'flight', no: 'LOG 03 / 飞行中', chrome: '训练场 · 定点悬停 · 飞行中',
    title: '飞的时候，HUD 会把状态说清楚',
    desc: '高度、水平速度、油门、机头朝向、风扰和输入设备实时更新；顶部提示剩余秒数，一旦定点偏移或偏航会立刻提醒，左下角飞行平面图同步画轨迹。',
  },
  {
    key: 'report', no: 'LOG 04 / 评估结果', chrome: '训练场 · 定点悬停 · 评估结果',
    title: '飞完立刻出分，评分项逐条对应评分表',
    desc: '示例这次定点悬停拿到 88 分：5 项得分逐条列出，问题事件单独扣分；主要问题给操作建议，问题时间线点一下就能在平面图里定位。',
  },
  {
    key: 'report-detail', no: 'LOG 05 / 回放与导出', chrome: '训练场 · 定点悬停 · 回放与导出',
    title: '回放、再飞、导出，都收在同一份记录里',
    desc: '平面图回放能叠加示范飞行，高度曲线看波动；可以生成 AI 点评、再飞一次、设为示范飞行、导出飞行数据 CSV；练习记录保留每次分数变化。',
  },
  {
    key: 'city', no: 'LOG 06 / 三场景 · 三机型', chrome: '城市配送 · 轻型物流机',
    title: '城市配送、山区林地，不只是换背景',
    desc: '城市配送是楼宇间的楼顶航线，山区林地是起伏地形和树木间的投放点；机型手感也不同：物流机更重、惯性大、刹车慢，最大倾角只有 13°。',
  },
];

// 一次真实定点悬停评估的记录（88 分，2026-12-21 实测；时间为相对进入考核的秒数）
const UV_PICKS = [
  [0.04, 0, 3, 0, 0], [0.39, 0.04, 3.05, 0.19, 3.3], [0.73, 0.17, 3.11, 0.23, 3.6], [1.08, 0.26, 3.14, 0.24, 3.6],
  [1.44, 0.31, 3.13, 0.26, 4], [1.78, 0.32, 3.09, 0.26, 3.9], [2.13, 0.26, 3.02, 0.24, 4.2], [2.48, 0.18, 2.97, 0.22, 4.2],
  [2.83, 0.05, 2.92, 0.18, 4.4], [3.19, -0.06, 2.92, 0.15, 4.3], [3.54, 1.32, 2.96, 0.1, 4.5], [3.88, 1.37, 3.01, 0.06, 4.3],
  [4.24, 1.24, 3.08, 0.01, 4.4], [4.58, -0.31, 3.13, -0.01, 4.1], [4.93, -0.25, 3.14, -0.04, 4.1], [5.29, -0.16, 3.12, -0.06, 3.9],
  [5.63, -0.02, 3.06, -0.06, 3.8], [5.99, 0.09, 3, -0.05, 3.5], [6.33, 0.21, 2.94, -0.03, 3.4], [6.68, 0.28, 2.92, 0, 3.1],
  [7.04, 0.32, 2.94, 0.05, 3], [7.38, 0.3, 2.98, 0.09, 2.7], [7.74, 0.23, 3.05, 0.14, 2.7], [8.09, 0.14, 3.1, 0.17, 2.4],
  [8.44, 0, 3.14, 0.21, 2.4], [8.79, -0.11, 3.13, 0.23, 2.1], [9.13, -0.23, 3.09, 0.26, 2.2], [9.48, -0.29, 3.04, 0.26, 2],
  [9.84, -0.32, 2.97, 0.25, 2.2], [10.19, -0.3, 2.93, 0.23, 2.1], [10.54, -0.21, 2.92, 0.2, 2.3], [10.88, -0.12, 2.95, 0.17, 2.2],
  [11.23, 0.03, 3.01, 0.12, 2.5], [11.59, 0.13, 3.07, 0.08, 2.5], [11.94, 0.25, 3.13, 0.03, 2.8], [12.29, 0.3, 3.14, 0, 2.8],
  [12.63, 0.32, 3.12, -0.04, 3.2], [12.98, 0.28, 3.07, -0.05, 3.2], [13.34, 0.19, 3, -0.06, 3.6], [13.69, 0.09, 2.95, -0.06, 3.6],
  [14.04, -0.05, 2.92, -0.04, 4], [14.38, -0.16, 2.93, -0.01, 4], [14.73, -0.26, 2.98, 0.03, 4.3], [14.98, -0.3, 3.01, 0.05, 4.2],
];
const UV_END = 14.98;
const UV_EVENT_T = 3.54; // 回放里取到 00:03 的偏移点
const UV_RESULT = {
  score: 88,
  items: [
    { name: '平均水平偏差', value: '0.34 m', score: 33.8, pts: 35 },
    { name: '最大水平偏差', value: '1.37 m', score: 6.7, pts: 15, low: true },
    { name: '高度波动（标准差）', value: '0.08 m', score: 25, pts: 25 },
    { name: '机头偏转（最大）', value: '5°', score: 15, pts: 15 },
    { name: '修正频率（次/10 秒）', value: '6.01', score: 10, pts: 10 },
  ],
  penalty: -3,
  event: '00:03 定点偏移，偏离定点 1.2 米',
};

function uvMapPoint(x, z) { return [300 + x * 105, 176 - (z - 0.1) * 105]; }
function uvRouteD(picks, mini = false) {
  let d = '';
  picks.forEach((p, i) => {
    let [px, py] = uvMapPoint(p[1], p[3]);
    if (mini) { px = 90 + (px - 300) * 0.26; py = 44 + (py - 176) * 0.26; }
    d += `${i ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)} `;
  });
  return d.trim();
}

function uvMiniMapSvg() {
  return `<svg viewBox="0 0 180 88" role="img" aria-label="飞行平面图回放小样">
    <defs><pattern id="uvmg" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="rgba(140,180,210,.16)" stroke-width="1"/></pattern></defs>
    <rect width="180" height="88" fill="#0a141c"/><rect width="180" height="88" fill="url(#uvmg)"/>
    <circle cx="90" cy="44" r="20" fill="none" stroke="rgba(255,204,102,.8)" stroke-width="1.4"/>
    <circle cx="90" cy="44" r="7" fill="none" stroke="rgba(255,204,102,.55)" stroke-width="1"/>
    <path d="${uvRouteD(UV_PICKS, true)}" fill="none" stroke="#4aa3ff" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="${(90 + (1.32 * 105) * 0.26).toFixed(1)}" cy="${(44 + (3.8) * 0.26).toFixed(1)}" r="2.6" fill="#ff5a36"/>
    <circle cx="90" cy="44" r="2" fill="#ffcc66"/>
  </svg>`;
}

const UV_SORTIE = [
  ['01', '选场景、机型和科目', '你', 'user'],
  ['02', '飞行，采轨迹和姿态', '你', 'user'],
  ['03', '13 项指标逐项打分', 'AI · 规则引擎', 'ai'],
  ['04', '标出 10 类问题时间点', 'AI · 规则引擎', 'ai'],
  ['05', '生成可回放报告', 'AI · 规则引擎', 'ai'],
  ['06', '教员复核、改一句', '你', 'user'],
  ['07', '导出 CSV、进看板', '你', 'user'],
];

const UV_STEPS = [
  {
    no: '01', en: 'PRE-FLIGHT', tag: '选科目', title: '先选场景、机型和科目',
    body: `<p>打开在线 Demo，右侧面板从上到下选：<strong>场景</strong>（训练场 / 城市配送 / 山区林地）、<strong>机型</strong>（入门训练机 / 航拍机 / 轻型物流机）、<strong>科目</strong>（定点悬停 / 水平 8 字 / 楼顶航线投送 / 林地航线投送）。</p>
      <p>点科目会弹出任务简报：目标、操作要点、时限和评分标准；看完点<span class="uv-key">开始飞行</span>。</p>`,
    shot: 'brief',
  },
  {
    no: '02', en: 'TAKE OFF', tag: '起飞', title: '看 HUD，把飞机飞进科目',
    body: `<p>键盘就能飞：<span class="uv-key">W/S</span> 油门、<span class="uv-key">A/D</span> 方向、<span class="uv-key">↑/↓</span> 升降、<span class="uv-key">←/→</span> 副翼；插上富斯 <strong>FS-SM600</strong> 手柄也能自动识别，按提示校准轴即可。</p>
      <p>悬停要飞进 3 米光圈稳住 15 秒；8 字要沿黄线飞完 16 个航点；航线科目要按航点飞到投放点降落。</p>`,
    shot: 'flight',
  },
  {
    no: '03', en: 'SCORE', tag: '看结果', title: '飞完或提前结束，立刻出评估结果',
    body: `<p>完成科目、超时或点结束，系统会给出<strong>分数、指标得分表、主要问题、问题时间线和操作建议</strong>；平面图回放和高度曲线同步画出来。</p>
      <p>点时间线里的任意一条，平面图上会用红点标出当时的位置：比如 00:03 的「定点偏移」发生在哪一米。</p>`,
    shot: 'report',
  },
  {
    no: '04', en: 'REVIEW', tag: '点评与回放', title: '再让教员点评，把问题练掉',
    body: `<p>点<span class="uv-key">生成 AI 点评</span>：没配模型 Key 时用本地规则生成，也能读；想接大模型就在本机跑 <code>server.js</code> 用环境变量配置，Key 不进浏览器。</p>
      <p>可以<span class="uv-key">再飞一次</span>、把这次<strong>设为示范飞行</strong>（下次回放会叠加灰色参考轨迹），或<span class="uv-key">导出飞行数据</span> CSV。</p>`,
    shot: 'report-detail',
  },
  {
    no: '05', en: 'NEXT SORTIE', tag: '换场景再练', title: '带着下一次的练习目标，换个场景再飞',
    body: `<p>练习记录会保留同一场景 / 科目 / 机型的分数变化（例如 100 → 88 → 88）。打开「加风扰」、换更重的物流机，难度会立刻上一个台阶。</p>
      <p>它是<strong>练习辅助</strong>，不替代真机训练与官方考试；把每次问题练到稳定，再去真机更像样。</p>`,
    shot: 'city',
  },
];

const UV_FEATURES = [
  {
    code: 'A / RULES', tag: '评分与问题事件',
    title: '13 项指标和 10 类事件，全部可解释',
    body: `<p>打分和问题检测用<strong>规则引擎</strong>，逐项对应考试评分表；每个问题都带时间点，能指到哪一秒。</p>`,
    list: [
      '3 种评分表：定点悬停 / 水平 8 字 / 航线投送，共 13 项指标',
      '10 类问题事件：修正过量、高度骤降、偏离航线、定点偏移、硬着陆…',
      '事件扣分：严重 −8、一般 −3（最高 −30）；碰撞 / 坠地另扣 10 分',
      '结果可复现，不靠模型「感觉」打分',
    ],
  },
  {
    code: 'B / LLM', tag: '大模型分工',
    title: '大模型只把结果写成人话，不参与打分',
    body: `<p>规则引擎先产出结构化结果，大模型再把它写成一段<strong>教员口吻的点评</strong>；没有 Key 时自动退回本地规则。</p>`,
    list: [
      '点评要求 200 字以内：总体、最多两个问题、一个下次目标',
      '只依据评测数据，不编造数据里没有的情况',
      'API Key 只放在本地服务环境变量，不进浏览器、不进日志',
      '不配置任何 Key，整条模拟和评估流程也能跑完',
    ],
  },
  {
    code: 'C / SIM', tag: '网页模拟与手柄',
    title: '3 场景 × 3 机型 × 4 科目，打开网页就能飞',
    body: `<p>用 <strong>Three.js / WebGL</strong> 在浏览器里做姿态模式模拟；不装客户端，键盘与富斯 FS-SM600 都能用。</p>`,
    list: [
      '训练场 / 城市配送 / 山区林地，各带地形、障碍与航线',
      '入门训练机 / 航拍机 / 轻型物流机：最大倾角、惯性、拖拽不同',
      'W/S 油门、A/D 方向、↑↓ 升降、←→ 副翼；C 切换视角，R 复位',
      '手柄检测、轴识别、校准与默认映射，都有面板可调',
    ],
  },
  {
    code: 'D / REPORT', tag: '报告与课堂',
    title: '飞完不是结束，问题要能回放',
    body: `<p>把每个问题都落在一张<strong>可回放的报告</strong>里：平面图、高度曲线、时间线联动，再进班级看板和 CSV。</p>`,
    list: [
      '平面图：本次轨迹蓝色、示范灰色，问题点红色 / 黄色',
      '高度曲线：看悬停或巡航时的高度波动',
      '每条问题配操作建议；教员可复核、改一句再发',
      'CSV 导出与看板；文档里的试点数据、ROI 均为示例值',
    ],
  },
];

function uvPageTemplate(backHref) {
  const shotsHtml = UV_SHOTS.map((s, i) => `
    <article class="uv-shot uv-reveal" style="transition-delay:${(i % 2) * 60}ms">
      <button type="button" class="uv-shot-btn" data-uv-index="${i}" aria-label="放大查看：${s.title}">
        <span class="uv-shot-bar"><i></i><span>${s.chrome}</span><b>1440 × 900</b></span>
        <span class="uv-shot-frame"><img src="${uvAsset(`shots/${s.key}.webp`)}" alt="${s.title}的真实 Demo 截图" loading="lazy" decoding="async" width="1440" height="900"></span>
      </button>
      <div class="uv-shot-cap">
        <span class="no">${s.no}</span>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <span class="uv-shot-zoom">点图放大，可左右翻看 6 张 ↗</span>
      </div>
    </article>`).join('');

  const sortieHtml = UV_SORTIE.map(([n, text, actor, type]) => `
    <li><span>${n}</span><span>${text}</span><em class="uv-tag-${type}">${actor}</em></li>`).join('');

  const stepsHtml = UV_STEPS.map((s, i) => `
    <article class="uv-step uv-reveal" style="transition-delay:${Math.min(i * 45, 180)}ms">
      <div class="uv-step-stub"><small>${s.no} / ${s.en}</small><b>${s.no}</b><span>${s.tag}</span></div>
      <div class="uv-step-main"><h3>${s.title}</h3>${s.body}</div>
      <div class="uv-step-thumb"><img src="${uvAsset(`shots/${s.shot}.webp`)}" alt="${s.title}的真实截图" loading="lazy" decoding="async" width="200" height="125"></div>
    </article>`).join('');

  const featuresHtml = UV_FEATURES.map((f, i) => `
    <article class="uv-feature uv-reveal" style="transition-delay:${(i % 2) * 60}ms">
      <div class="uv-feature-top"><code>${f.code}</code><span>${f.tag}</span></div>
      <h3>${f.title}</h3>
      ${f.body}
      <ul>${f.list.map(li => `<li>${li}</li>`).join('')}</ul>
    </article>`).join('');

  const itemsHtml = UV_RESULT.items.map(it => {
    const pct = Math.round((it.score / it.pts) * 100);
    return `<div class="uv-item${it.low ? ' is-low' : ''}"><span>${it.name}</span><b>${it.score.toFixed(1)} <em>/ ${it.pts}</em></b><div class="uv-bar"><i style="width:${pct}%"></i></div></div>`;
  }).join('');

  const mapPath = uvRouteD(UV_PICKS);
  const eventPoint = uvMapPoint(1.32, 0.1);
  const startPoint = uvMapPoint(0, 0);

  return `
  <article class="uv" id="uv-top">
    <!-- ── Hero ─────────────────────────────────────────── -->
    <section class="uv-hero" id="uv-hero">
      <svg class="uv-hero-art uv-hero-art--rings" viewBox="0 0 820 820" aria-hidden="true">
        <circle cx="410" cy="410" r="390" fill="none" stroke="rgba(11,107,203,.14)" stroke-width="1"/>
        <circle cx="410" cy="410" r="310" fill="none" stroke="rgba(11,107,203,.16)" stroke-width="1" stroke-dasharray="4 8"/>
        <circle cx="410" cy="410" r="220" fill="none" stroke="rgba(11,107,203,.18)" stroke-width="1"/>
        <circle cx="410" cy="410" r="110" fill="none" stroke="rgba(11,107,203,.16)" stroke-width="1" stroke-dasharray="2 6"/>
        <path d="M410 20V800M20 410H800" stroke="rgba(11,107,203,.13)" stroke-width="1"/>
        <path d="M530 300l120-120" stroke="rgba(255,90,54,.35)" stroke-width="1.5" stroke-dasharray="7 6"/>
      </svg>
      <svg class="uv-hero-art uv-hero-art--route" viewBox="0 0 460 440" aria-hidden="true">
        <path d="M30 360 C120 280 150 140 260 170 S360 300 430 90" fill="none" stroke="rgba(11,107,203,.25)" stroke-width="2" stroke-dasharray="8 8"/>
        <circle cx="30" cy="360" r="6" fill="none" stroke="rgba(11,107,203,.45)" stroke-width="2"/>
        <circle cx="430" cy="90" r="8" fill="none" stroke="rgba(255,90,54,.5)" stroke-width="2"/>
      </svg>
      <div class="uv-wrap">
        <div class="uv-topbar">
          <a class="uv-back" href="${backHref}">← 返回精选项目</a>
          <span class="uv-casecode">CASE STUDY <b>· 04</b> / 无人机飞行培训 UAV</span>
        </div>
        <div class="uv-hero-grid">
          <div class="uv-hero-copy">
            <span class="uv-kicker"><b>UAV</b>AI 产品 / 职业教育 · 可在线玩</span>
            <div class="uv-brandline"><b>无人机飞行培训 · AI 动作评估</b><i>SIM × RULE ENGINE × REVIEW</i></div>
            <h1 class="uv-title">每个学员的动作，<br><em>都有人替你看见。</em></h1>
            <p class="uv-lead">学员在模拟器上练，系统按考试评分表<strong>逐项打分</strong>，标出问题出在第几秒，再写一段教员口吻、能直接念给学员听的点评。</p>
            <div class="uv-actions">
              <a class="uv-btn uv-btn-primary" href="${UV_DEMO}" target="_blank" rel="noopener noreferrer">打开在线 Demo ↗</a>
              <a class="uv-btn uv-btn-ghost" href="#uv-replay">先看回放台 ↓</a>
              <a class="uv-btn uv-btn-text" href="${UV_GITHUB}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
            <div class="uv-meta"><span>网页打开即用</span><span>键盘 / 富斯手柄</span><span>无 Key 也能点评</span></div>
            <div class="uv-stats">
              <div class="uv-stat"><b>03</b><span>训练场景</span></div>
              <div class="uv-stat"><b>04</b><span>考核科目</span></div>
              <div class="uv-stat"><b>13</b><span>评分指标</span></div>
              <div class="uv-stat"><b>10</b><span>类问题事件</span></div>
            </div>
          </div>

          <div class="uv-stage" aria-label="无人机模拟飞行 Demo 与评估结果">
            <div class="uv-monitor">
              <span class="uv-corner uv-corner--tl"></span><span class="uv-corner uv-corner--tr"></span><span class="uv-corner uv-corner--bl"></span><span class="uv-corner uv-corner--br"></span>
              <div class="uv-monitor-bar"><i></i><span>● REC</span><em>训练场 · 入门训练机 · 定点悬停</em><b>1440×900</b></div>
              <div class="uv-monitor-screen"><img src="${uvAsset('shots/report.webp')}" alt="无人机模拟飞行 Demo 的评估结果真实截图" width="1440" height="900"></div>
            </div>
            <div class="uv-stamp"><b>演示模式</b>规则打分 · 模型写点评</div>
            <aside class="uv-float uv-score" aria-label="评估分数示例">
              <small><span>本次得分</span><span>定点悬停</span></small>
              <b>88<em>/ 100</em></b>
              <p>5 项评分 · 1 条一般事件<br><span>事件扣分 −3</span></p>
            </aside>
            <figure class="uv-float uv-float-radar">
              ${uvMiniMapSvg()}
              <figcaption><span>平面图回放</span><b>00:03 定点偏移</b></figcaption>
            </figure>
            <figure class="uv-pad">
              <img src="${uvAsset('drone-pad.webp')}" alt="模拟飞行中的轻型物流机与起降点" width="500" height="300">
              <span>3 机型 / 手柄 &amp; 键盘</span>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 01 为什么 ──────────────────────────────────────── -->
    <section class="uv-sec uv-why" id="uv-why">
      <div class="uv-wrap">
        <div class="uv-why-grid">
          <div class="uv-why-copy uv-reveal">
            <span class="uv-kicker"><b>01</b>问题 · 为什么做 AI 动作评估</span>
            <h2>教员只有一双眼睛，<br><em>学员有十几台模拟器。</em></h2>
            <p>线下无人机培训里，最贵的不是设备，是教员的注意力。学员在电脑模拟器上练，教员站在旁边逐架次口头点评；一名教员同时只能照看两台模拟器，不同教员的说法也不统一：同样的悬停，一个说「有点飘」，另一个说「还行」。</p>
            <p>练习过程也没留下记录。学员下课只记得「今天被说了几次」，不知道自己是在第 34 秒修正过量，还是第 62 秒高度掉出了范围。我把考试评分表拆成可量化的打分项：<strong>悬停看平均水平偏差、高度波动、机头漂移和修正频率；8 字和航线看航点、轨迹偏差、投放点偏差和接地速度</strong>。每个问题事件都带时间点，报告里能回放到具体哪一秒。</p>
            <div class="uv-why-quote"><b>目标不是替代教员，</b>是把「练完之后的点评」变成可回看的记录，让教员把注意力放在真正需要判断的地方。</div>
          </div>
          <aside class="uv-sortie uv-reveal" style="transition-delay:70ms" aria-label="一个架次怎么走完">
            <div class="uv-sortie-head">
              <div><small>SORTIE FLOW / 一个架次怎么走完</small><b>一条练习线，从起飞到报告</b></div>
              <span>7 STEPS</span>
            </div>
            <ol class="uv-sortie-list">${sortieHtml}</ol>
            <p class="uv-sortie-foot"><b>打分用规则引擎，结果能对上评分表；</b>大模型只负责把结果写成教员的话，不参与加减分。</p>
          </aside>
        </div>
      </div>
    </section>

    <!-- ── 02 真实界面截图 ────────────────────────────────── -->
    <section class="uv-sec uv-look" id="uv-look">
      <div class="uv-wrap">
        <div class="uv-look-head">
          <div class="uv-sechead uv-reveal">
            <span class="uv-kicker"><b>02</b>真实界面 · 6 张 Demo 实拍</span>
            <h2>先看它跑一遍。<br>不是录屏，是<em>能点的模拟器</em>。</h2>
            <p>下面每一张都来自真实运行的在线 Demo：在 1440×900 窗口里飞完一次定点悬停，从任务简报、空中 HUD 到 88 分的评估报告。点任意一张可以放大，也能左右翻看。</p>
          </div>
          <span class="uv-live-tag uv-reveal">真实运行 · 可放大</span>
        </div>
        <div class="uv-shot-grid">${shotsHtml}</div>
        <p class="uv-look-foot">* 截图里的成绩、轨迹和学员数据均为演示数据；本次示例：训练场 · 入门训练机 · 定点悬停，88 分。</p>
      </div>
    </section>

    <!-- ── 03 回放台交互 ──────────────────────────────────── -->
    <section class="uv-sec uv-replay" id="uv-replay">
      <div class="uv-wrap">
        <div class="uv-sechead uv-reveal">
          <span class="uv-kicker"><b>03</b>互动小样 · 架次回放台</span>
          <h2>问题到底出在<em>第几秒</em>？<br>拖一下时间轴就知道。</h2>
          <p>这是按一次真实定点悬停评估（88 分）的数据做的回放小样。点「回放这一架次」、拖动时间轴，或直接点 00:03 的橙色事件，看定点偏移发生时偏差、高度和机头怎么变。</p>
        </div>
        <div class="uv-replay-grid">
          <div class="uv-hud-panel uv-reveal">
            <div class="uv-hud-head">
              <b>回放小样 / 训练场 · 入门训练机 · 定点悬停</b>
              <span>轨迹取自真实评估记录 · <em>总时长 00:15</em></span>
            </div>
            <div class="uv-map-wrap">
              <svg viewBox="0 0 600 360" role="img" aria-label="定点悬停轨迹回放图">
                <defs>
                  <pattern id="uvgrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="rgba(120,160,190,.14)" stroke-width="1"/></pattern>
                  <radialGradient id="uvhalo" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="rgba(255,204,102,.22)"/><stop offset="100%" stop-color="rgba(255,204,102,0)"/></radialGradient>
                </defs>
                <rect width="600" height="360" fill="#08131c"/><rect width="600" height="360" fill="url(#uvgrid)"/>
                <circle cx="300" cy="176" r="150" fill="url(#uvhalo)"/>
                <circle cx="300" cy="176" r="112" fill="none" stroke="rgba(255,204,102,.18)" stroke-width="1" stroke-dasharray="5 6"/>
                <circle cx="300" cy="176" r="58" fill="none" stroke="rgba(255,204,102,.35)" stroke-width="1"/>
                <circle cx="300" cy="176" r="24" fill="none" stroke="rgba(255,204,102,.8)" stroke-width="1.8"/>
                <path d="M300 20V340M16 176H584" stroke="rgba(140,180,210,.12)" stroke-width="1"/>
                <text x="572" y="34" text-anchor="end" fill="rgba(200,221,232,.55)" font-family="SFMono-Regular,Menlo,monospace" font-size="9" letter-spacing="1">↑ FAR / 远处</text>
                <text x="24" y="338" fill="rgba(200,221,232,.5)" font-family="SFMono-Regular,Menlo,monospace" font-size="9" letter-spacing="1">10 m GRID</text>
                <path d="${mapPath}" fill="none" stroke="rgba(74,163,255,.35)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
                <path id="uv-route-done" d="${mapPath}" fill="none" stroke="#4aa3ff" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
                <circle cx="${startPoint[0]}" cy="${startPoint[1]}" r="3.2" fill="#8ec8ff"/>
                <circle id="uv-evring" cx="${eventPoint[0]}" cy="${eventPoint[1]}" r="12" fill="rgba(255,90,54,.16)" stroke="rgba(255,90,54,.5)" stroke-width="1"/>
                <circle cx="${eventPoint[0]}" cy="${eventPoint[1]}" r="3.6" fill="#ff5a36"/>
                <text x="${eventPoint[0] + 10}" y="${eventPoint[1] - 10}" fill="#ffb29f" font-family="SFMono-Regular,Menlo,monospace" font-size="10">00:03 定点偏移</text>
                <g id="uv-dot" transform="translate(${startPoint[0]},${startPoint[1]})">
                  <circle r="10" fill="rgba(142,200,255,.18)" stroke="rgba(142,200,255,.6)" stroke-width="1"/>
                  <circle r="4" fill="#f4f9fc" stroke="#0b6bcb" stroke-width="2"/>
                </g>
              </svg>
              <div class="uv-map-readout">READOUT / 水平偏差 <span id="uv-map-dev">0.00 m</span> · 高度 <b id="uv-map-alt">3.00 m</b></div>
              <div class="uv-map-legend"><span><i></i>本次轨迹</span><span><i></i>问题事件</span><span><i style="background:#ffcc66"></i>3 米悬停圈</span></div>
              <div class="uv-verdict" id="uv-verdict">待回放</div>
            </div>
            <div class="uv-timeline">
              <div class="uv-range-row">
                <span class="uv-time-now" id="uv-time-now">T+00:00.0</span>
                <input class="uv-range" id="uv-scrub" type="range" min="0" max="${UV_END}" step="0.02" value="0" aria-label="回放时间轴">
                <button type="button" class="uv-play" id="uv-play">▶ 回放这一架次</button>
              </div>
              <div class="uv-event-row">
                <button type="button" class="uv-event-btn is-ok" data-uv-time="0"><i></i>00:00 进入光圈</button>
                <button type="button" class="uv-event-btn" data-uv-time="${UV_EVENT_T}"><i></i>00:03 定点偏移 −3</button>
                <button type="button" class="uv-event-btn is-finish" data-uv-time="${UV_END}"><i></i>00:15 完成 · 88 分</button>
              </div>
              <div class="uv-telemetry">
                <div class="uv-tel"><small>当前时间</small><b id="uv-tel-time">00:00.0</b></div>
                <div class="uv-tel" id="uv-tel-dev-box"><small>水平偏差</small><b id="uv-tel-dev">0.00 m</b></div>
                <div class="uv-tel"><small>高度</small><b id="uv-tel-alt">3.00 m</b></div>
                <div class="uv-tel"><small>机头偏转</small><b id="uv-tel-yaw">0.0°</b></div>
              </div>
              <p class="uv-replay-note">* 交互小样用真实评估记录里的轨迹点做回放；数据只用于展示「时间点 ↔ 位置 ↔ 指标」的联动，不代表任何真实学员。</p>
            </div>
          </div>
          <aside class="uv-report uv-reveal" style="transition-delay:70ms" aria-label="评估结果示例">
            <div class="uv-report-head">
              <div><small>EVALUATION / 评估结果</small><b>定点悬停 · 训练场 · 入门训练机</b></div>
              <div class="uv-report-score"><b>88</b><span>用时 15.0 秒 · 完成</span></div>
            </div>
            <div class="uv-report-meta">评分项 5 项 · 问题事件 1 条（一般）· 高度均值 3.03 m · 碰撞 0 次</div>
            <div class="uv-report-items">${itemsHtml}</div>
            <div class="uv-report-penalty"><span>问题事件扣分 · 00:03 定点偏移（偏离 1.2 m）</span><b>−3</b></div>
            <p class="uv-report-diag"><b>教员视角：</b>高度很稳、机头也稳住；最需要改的是 00:03 的定点偏移。下次练习把平均偏差压到 0.5 m 以内、最大偏差控制在 1 m 内。</p>
            <p class="uv-report-foot">* 真实工作台里，时间线每条都可点击；平面图能叠加示范飞行，高度曲线和 CSV 导出都在报告下方。</p>
          </aside>
        </div>
      </div>
    </section>

    <!-- ── 04 飞行清单 / 使用步骤 ──────────────────────────── -->
    <section class="uv-sec uv-guide" id="uv-guide">
      <div class="uv-wrap">
        <div class="uv-sechead uv-reveal">
          <span class="uv-kicker"><b>04</b>飞行清单 · 五步上手</span>
          <h2>五步，从起飞<br>到一份<em>能回放的报告</em>。</h2>
          <p>第一遍用示例的「训练场 · 入门训练机 · 定点悬停」最省事：不用装客户端，键盘也能飞，不配模型 Key 也能看到完整的评估和点评。</p>
        </div>
        <div class="uv-steps">${stepsHtml}</div>
        <div class="uv-guide-foot"><span><b>没有手柄？</b>直接键盘飞，W/S 油门、A/D 方向、方向键升降 / 副翼；手柄面板会自动识别富斯 FS-SM600。</span><span><b>提示：</b>第一次玩先看简报里的操作要点，再点开始飞行。</span></div>
      </div>
    </section>

    <!-- ── 05 背后怎么做 ──────────────────────────────────── -->
    <section class="uv-sec uv-build" id="uv-how">
      <div class="uv-wrap">
        <div class="uv-sechead uv-reveal">
          <span class="uv-kicker"><b>05</b>背后分工 · 产品与实现</span>
          <h2>不是把 13 项打分丢给 AI，<br>是把<em>规则与点评</em>分开。</h2>
          <p>这一版我负责产品定位、科目与评分项定义、交互与提示词设计，以及 00–09 共 10 份产品文档；Demo 里还做了 3 个场景、3 种机型、4 个科目和导出 / 看板。</p>
        </div>
        <div class="uv-features">${featuresHtml}</div>
        <div class="uv-aiflow uv-reveal">
          <div class="uv-aiflow-head"><b>一轮评估，怎么发生</b><small>RULE ENGINE FIRST · LLM ONLY WRITES</small></div>
          <div class="uv-aiflow-track">
            <span class="uv-node"><small>INPUT</small>学员飞行动作 + 轨迹</span><span class="uv-arrow">→</span>
            <span class="uv-node is-ai"><small>RULE ENGINE</small>13 项打分 + 10 类事件</span><span class="uv-arrow">→</span>
            <span class="uv-node"><small>STRUCTURED</small>结构化结果 JSON</span><span class="uv-arrow">→</span>
            <span class="uv-node is-ai"><small>LLM · OPTIONAL</small>写成教员口吻点评</span><span class="uv-arrow">→</span>
            <span class="uv-node"><small>FALLBACK</small>无 Key → 本地规则点评</span><span class="uv-arrow">→</span>
            <span class="uv-node is-human"><small>HUMAN</small>教员复核、改一句</span>
          </div>
          <div class="uv-aiflow-bottom"><b>打分归规则引擎</b><span>·</span><b>表达归模型（可选）</b><span>·</span><b>标准与责任归教员</b><span>·</span>不配置任何 Key，模拟、评分、报告与本地点评全部可用。</div>
        </div>
        <div class="uv-stackline">
          <em>做出来的东西</em>
          <span>Three.js / WebGL</span><span>Canvas 2D</span><span>Vanilla JavaScript</span><span>Node 本地服务（可选）</span><span>富斯 FS-SM600 / 键盘</span><span>CSV</span><span>GitHub Pages</span>
        </div>
      </div>
    </section>

    <!-- ── 06 验收与边界 ──────────────────────────────────── -->
    <section class="uv-sec uv-proof" id="uv-proof">
      <div class="uv-wrap">
        <div class="uv-sechead uv-reveal">
          <span class="uv-kicker"><b>06</b>验收与边界 · 能自动，但不替人下结论</span>
          <h2>能自动，<br>但不替人<em>下结论</em>。</h2>
          <p>我用在线 Demo 实际飞了一次示例「训练场 · 入门训练机 · 定点悬停」：规则引擎给出 88 分、5 项指标得分和 1 条问题事件；下面也把这一版明确不做的事写清楚。</p>
        </div>
        <div class="uv-metrics uv-reveal">
          <div class="uv-metric"><b>03<em>×03×04</em></b><span>3 场景 × 3 机型 × 4 科目</span></div>
          <div class="uv-metric"><b>13<em>项</em></b><span>评分指标：悬停 / 8 字 / 航线三套评分表</span></div>
          <div class="uv-metric"><b>10<em>类</em></b><span>问题事件：全部带时间点，可回放定位</span></div>
          <div class="uv-metric"><b>88<em>分</em></b><span>示例定点悬停实测：1 条一般事件，扣 3 分</span></div>
        </div>
        <div class="uv-proof-grid">
          <div class="uv-check uv-reveal">
            <div class="uv-check-title">实际跑过</div>
            <ul class="uv-check-list">
              <li><span><b>示例定点悬停跑通</b>：88 分、5 项得分（33.8 / 6.7 / 25 / 15 / 10）、1 条 00:03 一般事件，事件扣 3 分。</span></li>
              <li><span><b>问题时间线能定位</b>：点击事件可在平面图回放里标出位置；高度曲线保留全程高度波动，HUD 在飞行中实时更新。</span></li>
              <li><span><b>场景与机型真的会变</b>：训练场、城市配送、山区林地；入门训练机、航拍机、轻型物流机的最大倾角 / 惯性不同，评分与问题检测随之改变。</span></li>
              <li><span><b>AI 点评有兜底</b>：报告页可生成教员点评；没有模型 Key 或接口不可用时退回本地规则，文字仍可读，不影响前面评分。</span></li>
              <li><span><b>上课用得到的出口</b>：可再飞一次、设为示范飞行、导出飞行数据 CSV；练习记录保留同一科目 / 机型的分数变化。</span></li>
              <li><span><b>产品文档一起交付</b>：00–09 共 10 份文档（一页纸、调研、竞品、PRD、功能清单、AI 方案、评测、指标、计划、试点复盘）。</span></li>
            </ul>
          </div>
          <div class="uv-bound uv-reveal" style="transition-delay:70ms">
            <div class="uv-bound-title">边界与不能做的事</div>
            <ul class="uv-bound-list">
              <li><b>练习辅助，不是考试认证</b>它帮教员看见更多架次，不替代真机训练，也不构成任何官方考核、执照或认证；官方要求以机构和主管部门为准。</li>
              <li><b>打分不交给大模型</b>指标和问题检测全部由规则引擎计算，可复现、能对上评分表；大模型只负责组织语言，不参与加减分。</li>
              <li><b>演示数据不是真实机构</b>仓库里的试点数据、评测结果和 ROI 都是示例值，用来说明文档怎么写，不代表真实项目成绩。</li>
              <li><b>3D 模拟是简化模型</b>网页里的飞行与场景是教学演示级模拟，不等同真实飞行动力学或真机环境；键盘与手柄手感也会有差异。</li>
              <li><b>接入真实机构前还要做</b>评分表、隐私告知和学员数据授权需单独确认；模型 Key 只放服务端环境变量，Demo 数据留在本机。</li>
            </ul>
            <p class="uv-bound-foot">演示数据均为示例；真机训练与官方考核请以机构和主管部门要求为准。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 结尾 ──────────────────────────────────────────── -->
    <section class="uv-final" id="uv-final">
      <div class="uv-wrap">
        <span class="uv-kicker"><b>READY</b>选一个科目，先飞一个架次</span>
        <h2>自己飞一遍，<br>比看介绍<em>更直接</em>。</h2>
        <p>不用注册，打开就是模拟器。右侧选场景、机型和科目，键盘就能起飞；飞完立刻看到分数、问题时间线和回放。</p>
        <div class="uv-final-actions">
          <a class="uv-btn uv-btn-primary" href="${UV_DEMO}" target="_blank" rel="noopener noreferrer">打开在线 Demo ↗</a>
          <a class="uv-btn uv-btn-ghost" href="#uv-guide">再看一遍飞行清单 ↑</a>
        </div>
        <p class="uv-final-note">演示数据均为示例 · 不配置 Key 也能完整演示 · 练习辅助，不是考试认证</p>
        <div class="uv-final-foot">
          <span>无人机飞行培训 · AI 动作评估 · 作品集案例</span>
          <nav aria-label="页尾导航">
            <a href="#uv-top">↑ 回到开头</a>
            <a href="${backHref}">← 返回精选项目</a>
          </nav>
        </div>
      </div>
    </section>

    <dialog class="uv-lightbox" id="uv-lightbox" aria-label="无人机飞行培训 Demo 真实截图">
      <div class="uv-lb-inner">
        <div class="uv-lb-top"><i></i><span>uav-flight-ai-eval / Demo</span><b>SHOT <span id="uv-lb-index">01 / 06</span></b><button type="button" class="uv-lb-close" aria-label="关闭">×</button></div>
        <div class="uv-lb-body"><img alt=""><button type="button" class="uv-lb-nav uv-lb-prev" aria-label="上一张">‹</button><button type="button" class="uv-lb-nav uv-lb-next" aria-label="下一张">›</button></div>
        <div class="uv-lb-cap"><small></small><b></b><span></span></div>
      </div>
    </dialog>
  </article>`;
}

/* ── 回放台交互 ───────────────────────────────────────────── */
function uvSetupReplay(root) {
  const panel = root.querySelector('#uv-replay');
  if (!panel) return;
  const picks = UV_PICKS.map(p => ({ t: p[0], x: p[1], y: p[2], z: p[3], yaw: p[4] }));
  const scrub = root.querySelector('#uv-scrub');
  const playBtn = root.querySelector('#uv-play');
  const dot = root.querySelector('#uv-dot');
  const routeDone = root.querySelector('#uv-route-done');
  const evRing = root.querySelector('#uv-evring');
  const timeNow = root.querySelector('#uv-time-now');
  const verdict = root.querySelector('#uv-verdict');
  const telTime = root.querySelector('#uv-tel-time');
  const telDev = root.querySelector('#uv-tel-dev');
  const telDevBox = root.querySelector('#uv-tel-dev-box');
  const telAlt = root.querySelector('#uv-tel-alt');
  const telYaw = root.querySelector('#uv-tel-yaw');
  const mapDev = root.querySelector('#uv-map-dev');
  const mapAlt = root.querySelector('#uv-map-alt');
  const eventBtns = [...root.querySelectorAll('.uv-event-btn')];

  const sample = (t) => {
    if (t <= picks[0].t) return { ...picks[0], t };
    const last = picks[picks.length - 1];
    if (t >= last.t) return { ...last, t };
    for (let i = 1; i < picks.length; i++) {
      if (t <= picks[i].t) {
        const a = picks[i - 1], b = picks[i];
        const f = (t - a.t) / Math.max(0.0001, b.t - a.t);
        return {
          t, x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, z: a.z + (b.z - a.z) * f,
          yaw: Math.abs(a.yaw + (b.yaw - a.yaw) * f),
        };
      }
    }
    return { ...last, t };
  };
  const fmtTime = (t) => `00:${Math.min(59, Math.floor(t)).toString().padStart(2, '0')}.${Math.floor((t % 1) * 10)}`;

  let time = 0;
  let playing = false;
  let raf = null;
  let lastFrame = 0;

  const render = (t) => {
    time = Math.max(0, Math.min(UV_END, t));
    const s = sample(time);
    const [px, py] = uvMapPoint(s.x, s.z);
    dot.setAttribute('transform', `translate(${px.toFixed(1)},${py.toFixed(1)})`);
    routeDone.setAttribute('stroke-dashoffset', String(clamp01(1 - time / UV_END)));
    const dev = Math.hypot(s.x, s.z);
    const frac = clamp01(time / UV_END);
    scrub.value = String(time);
    scrub.style.setProperty('--pct', `${(frac * 100).toFixed(1)}%`);
    const fTime = fmtTime(time);
    timeNow.textContent = `T+${fTime}`;
    telTime.textContent = fTime;
    telDev.textContent = `${dev.toFixed(2)} m`;
    telAlt.textContent = `${s.y.toFixed(2)} m`;
    telYaw.textContent = `${s.yaw.toFixed(1)}°`;
    mapDev.textContent = `${dev.toFixed(2)} m`;
    mapAlt.textContent = `${s.y.toFixed(2)} m`;
    const isWarn = dev >= 1.2;
    telDevBox.classList.toggle('is-warn', isWarn);
    const nearEvent = Math.abs(time - UV_EVENT_T) < 0.6 && isWarn;
    evRing.setAttribute('r', nearEvent ? '17' : '12');
    evRing.setAttribute('fill', nearEvent ? 'rgba(255,90,54,.28)' : 'rgba(255,90,54,.14)');
    verdict.classList.toggle('is-warn', isWarn);
    verdict.classList.toggle('is-done', !isWarn && time >= UV_END - 0.05);
    verdict.textContent = isWarn ? '一般问题 · 定点偏移（超出 1.2 m 提示线）' : time >= UV_END - 0.05 ? '完成 · 88 分 · 1 条一般事件' : '稳定悬停';
    eventBtns.forEach(btn => {
      const evt = Number(btn.dataset.uvTime);
      const on = (evt === 0 && time < 0.25) || (Math.abs(evt - UV_EVENT_T) < 0.06 && isWarn) || (evt === UV_END && time >= UV_END - 0.05);
      btn.classList.toggle('is-on', on);
    });
  };

  const stop = () => {
    playing = false;
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    playBtn.textContent = '▶ 回放这一架次';
  };
  const tick = (now) => {
    if (!playing) return;
    if (!lastFrame) lastFrame = now;
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    let next = time + dt * 3.0;
    if (next >= UV_END) {
      render(UV_END);
      playing = false;
      raf = null;
      playBtn.textContent = '↻ 再回放一次';
      return;
    }
    render(next);
    raf = requestAnimationFrame(tick);
  };
  const start = () => {
    if (time >= UV_END - 0.02) render(0);
    playing = true;
    lastFrame = 0;
    playBtn.textContent = '⏸ 暂停';
    raf = requestAnimationFrame(tick);
  };

  playBtn.addEventListener('click', () => { if (playing) stop(); else start(); });
  scrub.addEventListener('input', () => { stop(); render(Number(scrub.value)); });
  eventBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      stop();
      render(Number(btn.dataset.uvTime));
    });
  });
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  render(0);
  if (!reduce) {
    // 滚到回放台附近时自动轻轻走一小段，提示这里能回放；只播放一次
    let autoStarted = false;
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !autoStarted) {
            autoStarted = true;
            io.disconnect();
            window.setTimeout(() => { if (!playing && time === 0) start(); }, 520);
          }
        });
      }, { threshold: 0.4 });
      io.observe(panel.querySelector('.uv-hud-panel'));
    }
  }
}

function clamp01(v) { return Math.max(0, Math.min(1, v)); }

function uvBind(article) {
  // 灯箱
  const dialog = article.querySelector('#uv-lightbox');
  const img = dialog.querySelector('.uv-lb-body img');
  const capSmall = dialog.querySelector('.uv-lb-cap small');
  const capTitle = dialog.querySelector('.uv-lb-cap b');
  const capDesc = dialog.querySelector('.uv-lb-cap span');
  const indexEl = dialog.querySelector('#uv-lb-index');
  const prevBtn = dialog.querySelector('.uv-lb-prev');
  const nextBtn = dialog.querySelector('.uv-lb-next');
  const closeBtn = dialog.querySelector('.uv-lb-close');
  let current = 0;
  const showShot = (index) => {
    current = (index + UV_SHOTS.length) % UV_SHOTS.length;
    const s = UV_SHOTS[current];
    img.src = uvAsset(`shots/${s.key}.webp`);
    img.alt = s.title;
    capSmall.textContent = s.no;
    capTitle.textContent = s.title;
    capDesc.textContent = s.desc;
    indexEl.textContent = `${String(current + 1).padStart(2, '0')} / ${String(UV_SHOTS.length).padStart(2, '0')}`;
  };
  article.querySelectorAll('[data-uv-index]').forEach(btn => {
    btn.addEventListener('click', () => {
      showShot(Number(btn.getAttribute('data-uv-index')) || 0);
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });
  });
  prevBtn.addEventListener('click', () => showShot(current - 1));
  nextBtn.addEventListener('click', () => showShot(current + 1));
  closeBtn.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { img.removeAttribute('src'); });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); showShot(current - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); showShot(current + 1); }
  });

  uvSetupReplay(article);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = article.querySelectorAll('.uv-reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -5% 0px' });
  items.forEach(el => io.observe(el));
}

function applyUav(main, generic) {
  const backHref = generic.querySelector('.detail-back')?.getAttribute('href') || './projects.html?selected=uav';
  main.classList.add('uv-mode');
  document.body.classList.add('uv-body');
  const flow = main.querySelector('.archive-flow');
  if (!flow) return;
  flow.innerHTML = uvPageTemplate(backHref);
  document.title = '无人机飞行培训 · AI 动作评估 · 精选项目';
  document.documentElement.classList.remove('uv-loading');
  uvBind(flow.querySelector('.uv'));

  const header = main.querySelector(':scope > header');
  if (header) {
    const syncHeader = () => header.classList.toggle('uv-scrolled', window.scrollY > 8);
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }
}

function bootUav() {
  const id = new URLSearchParams(location.search).get('id');
  if (id !== 'uav') {
    document.documentElement.classList.remove('uv-loading');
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
    applyUav(main, generic);
    return true;
  };
  if (tryApply()) return;
  const observer = new MutationObserver(() => {
    if (tryApply()) observer.disconnect();
  });
  observer.observe(root, { childList: true, subtree: true });
  window.setTimeout(() => {
    if (!tryApply()) document.documentElement.classList.remove('uv-loading');
  }, 8000);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootUav, { once: true });
else bootUav();
