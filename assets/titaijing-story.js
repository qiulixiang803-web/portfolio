/* ─────────────────────────────────────────────────────────────
   体态镜 · AI 体态评估 · 个人网站专属项目页
   身体观察手记；只作用于 project.html?id=titaijing
   ───────────────────────────────────────────────────────────── */
const TJ_DEMO = 'https://qiulixiang803-web.github.io/titaijing-demo/';
const TJ_GITHUB = 'https://github.com/qiulixiang803-web/titaijing-demo';
const TJ_V = '20261221a';
const tjAsset = (path) => `./assets/titaijing/${path}?v=${TJ_V}`;

const TJ_SHOTS = [
  {
    key: 'intro', no: '01 / 推门', title: '先看一份样例，再决定要不要拍',
    desc: '欢迎页把三件事说在前面：照片只在浏览器里处理、报告由规则引擎生成、结果不是医疗诊断。没有档案也可以点「先看一份样例报告」。',
  },
  {
    key: 'analysis', no: '02 / 拍照前 + 正面指标', title: '先回答照片测不出的 4 个问题',
    desc: '足弓、久坐时长、运动频率、疼痛部位；再拍正面和侧面两张全身照。样例用合成示意图和预计算指标演示完整流程。',
  },
  {
    key: 'metrics', no: '03 / 14 项指标', title: '14 项指标，分正常 / 轻度 / 中度 / 重度',
    desc: '正面 9 项 + 侧面 5 项：高低肩、骨盆倾斜、头前伸、圆肩、膝对线、重心偏移、足部旋转、脊柱侧弯提示等；每项都有数值、分级和说明。',
  },
  {
    key: 'report', no: '04 / 评估报告', title: '70 分体态分，先看总体再看训练重点',
    desc: '报告用规则引擎根据指标和问卷生成：本次最需要关注的是「高低肩 3.6°」，并给出三项训练重点和四周后同角度复拍的建议。',
  },
  {
    key: 'detail', no: '05 / 逐项解读', title: '每个指标都配日常调整和小动作',
    desc: '从「高低肩」到「骨盆倾斜」，每项都有解释、日常调整和 2 个可练的动作与组数；不是只丢一句「多注意」。',
  },
  {
    key: 'meals', no: '06 / 一周饮食', title: '按档案算出一周的三餐与加餐',
    desc: '根据性别、年龄、身高、体重、活动量和目标，估算每日热量与三大营养素，再分配到一周七天的早午晚餐和加餐。',
  },
  {
    key: 'recommend', no: '07 / 运动方向', title: '按体态问题推荐运动，不读取定位',
    desc: '普拉提、瑜伽、核心训练、力量训练、体态矫正、游泳 6 个方向，写清为什么匹配；找场馆由用户自己点开系统地图搜索。',
  },
];

// 样例报告里的真实指标（样例档案；合成示意图 + 预计算指标）
const TJ_REGIONS = {
  front: [
    {
      id: 'head', label: '头', name: '头颈', left: 50, top: 12.7,
      indicators: [{ name: '头部侧倾', value: '1.2°', level: '正常', mild: false }],
      desc: '头部相对身体中线向一侧轻倾；数值很小，属于照片里的轻微姿态差异。',
      tip: '手机举到眼睛高度，电脑屏幕上沿与视线平齐；每 30 分钟收一次下巴。',
    },
    {
      id: 'shoulder', label: '肩', name: '肩部', left: 67, top: 29,
      indicators: [{ name: '高低肩', value: '3.6°', level: '轻度', mild: true }],
      desc: '两侧肩膀不等高，常见于惯用单侧背包、单侧久坐或一侧胸背紧张；短期可能只是站姿，长期会让颈肩代偿。',
      tip: '背包两侧轮流背，或改用双肩包；每坐 40 分钟起身活动肩胛；每天做 2 组肩胛绕环（10 次 / 组）。',
    },
    {
      id: 'spine', label: '脊', name: '脊柱', left: 50, top: 43.5,
      indicators: [{ name: '脊柱侧弯提示', value: '4.1°', level: '轻度', mild: true }],
      desc: '肩、髋倾斜方向相反且重心偏移，照片上出现了需要进一步确认的信号。这不是诊断，也不代表一定有侧弯。',
      tip: '建议找专业老师做前屈试验，必要时就医拍片；先不要自行做大幅度扭转拉伸。',
    },
    {
      id: 'pelvis', label: '盆', name: '骨盆', left: 50, top: 60.5,
      indicators: [{ name: '骨盆倾斜（正面）', value: '2.8°', level: '轻度', mild: true }],
      desc: '左右髋不等高，常和单腿站立、跷二郎腿、臀中肌力量不均有关；它是正面照片里的静态表现，不一定代表结构问题。',
      tip: '避免长期跷二郎腿，站立时双脚均匀承重；可以练臀中肌侧抬腿和单腿站立平衡。',
    },
    {
      id: 'knee', label: '膝', name: '膝部', left: 40, top: 79,
      indicators: [
        { name: '左膝对线', value: '6.2°', level: '轻度', mild: true },
        { name: '右膝对线', value: '4.3°', level: '正常', mild: false },
      ],
      desc: '左膝相对髋-踝连线有偏内或偏外，常见于臀肌、足弓控制和站姿习惯；数值越大越值得关注。',
      tip: '站立时膝盖对准第二脚趾，少做膝盖内扣的深蹲；可以做弹力带侧向走和靠墙静蹲。',
    },
    {
      id: 'foot', label: '足', name: '足部与重心', left: 60, top: 93,
      indicators: [
        { name: '重心偏移', value: '4.6%', level: '轻度', mild: true },
        { name: '左脚外八', value: '18°', level: '轻度', mild: true },
        { name: '右脚外八', value: '12°', level: '正常', mild: false },
      ],
      desc: '站姿重心没有落在双脚中间，左脚脚尖相对正前方外转较多；外八本身不一定有害，但两侧差异大时值得留意。',
      tip: '排队、等电梯时把重心放回双脚中间；走路留意脚尖方向，选择前掌宽松的鞋。',
    },
  ],
  side: [
    {
      id: 'head', label: '头', name: '头颈', left: 49, top: 12.3,
      indicators: [{ name: '头前伸', value: '16°', level: '轻度', mild: true }],
      desc: '耳朵明显在肩膀前方，常见于长期低头看手机、电脑屏幕偏低；颈后肌群会持续紧张。',
      tip: '手机举到眼睛高度，电脑屏幕上沿与视线平齐；每 30 分钟收一次下巴。',
    },
    {
      id: 'shoulder', label: '肩', name: '肩部', left: 40, top: 29,
      indicators: [{ name: '圆肩（肩前移）', value: '3.4%', level: '轻度', mild: true }],
      desc: '肩峰相对身体中线向前移；侧面的数值是近似值，适合看自己的变化趋势，不用于横向比较。',
      tip: '多做开胸和肩胛后缩；练肩胛稳定时动作放慢，不要耸肩。',
    },
    {
      id: 'back', label: '背', name: '上背', left: 59, top: 36.5,
      indicators: [{ name: '上背驼背（近似）', value: '12°', level: '轻度', mild: true }],
      desc: '上背弧度偏大，和久坐、伏案姿势有关；侧面近似值适合看趋势。',
      tip: '电脑屏幕垫高；每天做温和的猫牛式 8 次 × 1 组，不追求极限幅度。',
    },
    {
      id: 'pelvis', label: '盆', name: '骨盆', left: 51, top: 60.5,
      indicators: [{ name: '骨盆前倾（近似）', value: '10°', level: '轻度', mild: true }],
      desc: '骨盆向前旋转的角度偏大，是侧面照片的近似值；先看趋势，不用于横向比较。',
      tip: '训练重点放在骨盆中立与核心稳定；避免用塌腰代替挺胸。',
    },
    {
      id: 'knee', label: '膝', name: '膝部', left: 50, top: 80.5,
      indicators: [{ name: '膝超伸', value: '181°', level: '正常', mild: false }],
      desc: '侧面膝关节伸展角度在正常范围，站立时保持膝盖微松即可。',
      tip: '站立时不要刻意向后顶死膝盖；日常走动保持自然屈伸。',
    },
  ],
};

const TJ_STEPS = [
  {
    no: '01', en: 'ASK', title: '先答 4 个小问题', shot: 'intro',
    body: `<p>拍照前先补上照片测不出的部分：<strong>足弓、久坐时长、运动频率、疼痛部位</strong>。没有档案也能先看样例报告。</p>`,
    note: '约 1 分钟 · 样例不写档案',
  },
  {
    no: '02', en: 'SHOOT', title: '拍正面、侧面<br>两张全身照', shot: 'analysis',
    body: `<p>站在光线均匀处，穿贴身衣物，双脚与肩同宽。MediaPipe 在浏览器本机识别人体关键点；<strong>照片不上传、不保存到外部</strong>。</p>`,
    note: '摄像头需 HTTPS / localhost',
  },
  {
    no: '03', en: 'READ', title: '读 14 项指标，<br>生成报告', shot: 'report',
    body: `<p>正面 9 项 + 侧面 5 项，按<strong>正常 / 轻度 / 中度 / 重度</strong>分级。样例得到 70 分，报告列出最需要关注的高低肩、三项训练重点和逐项解读。</p>`,
    note: '规则引擎生成，不调用大模型',
  },
  {
    no: '04', en: 'ACT', title: '拿到饮食与<br>运动方向', shot: 'meals',
    body: `<p>按档案估算每日热量与三大营养素，分到一周三餐；再按体态问题匹配 6 个运动方向，每个都写清为什么。</p>`,
    note: '只给参考，不是医疗建议',
  },
  {
    no: '05', en: 'RECHECK', title: '留一条记录，<br>四周后对比', shot: 'detail',
    body: `<p>同一档案会留下每次记录，可以按时间看变化。建议每天 10 分钟、每周 3 次，四周后按同样角度重拍，再看趋势。</p>`,
    note: '数据只存在当前浏览器',
  },
];

const TJ_HOW = [
  {
    no: '01', code: 'SEE / 识别', title: '人体关键点在浏览器里找',
    body: `<p><strong>MediaPipe PoseLandmarker</strong> 直接在本机浏览器运行，wasm 和模型都从本地加载，不连 CDN；页面用 CSP 禁止外部网络请求。</p>
      <p>之后如果换了浏览器或清了站点数据，照片与记录都不会保留。</p>`,
    tags: ['MediaPipe PoseLandmarker', '本地 wasm + 模型', 'CSP 禁止外链', '约 20MB 首次加载'],
  },
  {
    no: '02', code: 'MEASURE / 指标', title: '14 项指标，每个都有阈值',
    body: `<p><span class="tj-code">js/metrics.js</span> 负责计算，<span class="tj-code">js/thresholds.js</span> 把结果分成正常 / 轻度 / 中度 / 重度四档；关键点被遮挡或可见度不足时标「未测出」，不做评价。</p>
      <p>侧面指标（头前伸、圆肩、上背驼背、骨盆前倾等）是近似值，更适合看自己的趋势，不用于横向比较。</p>`,
    tags: ['14 项指标', '4 级阈值', '侧面近似值看趋势'],
  },
  {
    no: '03', code: 'WRITE / 报告', title: '规则写报告，大模型不参与',
    body: `<p><span class="tj-code">js/mock-api.js</span> 用本地规则生成总体评价、训练重点、逐项解读、日常调整和可练动作；<strong>不调用大模型</strong>。一周饮食按档案目标算热量和三大营养素；运动推荐按体态指标做规则匹配。</p>`,
    tags: ['规则引擎', '不调用大模型', '逐项可对上指标', '饮食 / 推荐也本地算'],
  },
  {
    no: '04', code: 'KEEP / 数据', title: '原生静态页面，没有账号',
    body: `<p>整个项目是原生 HTML、CSS、ES modules，没有构建步骤，可以直接部署到 GitHub Pages。没有账号体系，档案、记录和照片保存在当前浏览器的 <span class="tj-code">localStorage</span> 里。</p>
      <p>清除站点数据会同时清空档案、记录与照片；推荐不读取定位，找场馆由你主动点击跳转系统地图。</p>`,
    tags: ['原生静态', '无需构建', 'localStorage', '不读取定位'],
  },
];

function tjEsc(str) {
  return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function tjHotButtons(view) {
  return TJ_REGIONS[view].map(r => `<button type="button" class="tj-hot tj-hot--${view}" style="left:${r.left}%;top:${r.top}%" data-tj-region="${r.id}" aria-label="${r.name}：${r.indicators.map(i => i.name).join('、')}">${r.label}</button>`).join('');
}

function tjFrontFigure() {
  return `
    <g class="tj-fig tj-fig--front">
      <path class="tj-guide tj-guide--accent" d="M76 149 L224 161"/>
      <path class="tj-guide" d="M66 330 Q150 344 234 330"/>
      <path class="tj-guide" d="M150 102 L150 334"/>
      <ellipse class="tj-line" cx="150" cy="66" rx="32" ry="41"/>
      <path class="tj-line" d="M137 105 L136 126 M163 105 L164 126"/>
      <path class="tj-line" d="M136 126 C115 131 96 139 82 160 M164 126 C185 131 204 139 218 160"/>
      <path class="tj-line" d="M82 160 C73 202 67 252 63 303 C62 314 70 318 76 310 C79 288 88 245 102 202"/>
      <path class="tj-line" d="M218 160 C227 202 233 252 237 303 C238 314 230 318 224 310 C221 288 212 245 198 202"/>
      <path class="tj-line" d="M112 144 C107 178 113 211 119 245 C110 267 107 294 114 323 C132 334 168 334 186 323 C193 294 190 267 181 245 C187 211 193 178 188 144"/>
      <path class="tj-line" d="M114 323 C112 370 111 424 108 476 L104 490 L130 490 L130 474 C134 426 140 378 146 337"/>
      <path class="tj-line" d="M154 337 C160 378 166 426 170 474 L170 490 L196 490 L192 476 C189 424 188 370 186 323"/>
      <path class="tj-line" d="M104 490 Q94 495 98 504 Q113 508 130 503 L130 490 M170 490 L170 503 Q187 508 202 504 Q206 495 196 490"/>
      <circle cx="68" cy="311" r="5" class="tj-line"/><circle cx="232" cy="311" r="5" class="tj-line"/>
      <text x="231" y="144">SHOULDER</text>
      <text x="8" y="325">PELVIS</text>
      <text x="18" y="516">FRONT · 正面示意</text>
    </g>`;
}

function tjSideFigure() {
  return `
    <g class="tj-fig tj-fig--side">
      <path class="tj-guide" d="M144 22 L144 512"/>
      <path class="tj-guide" d="M102 146 L198 142"/>
      <path class="tj-guide" d="M110 336 L190 336"/>
      <ellipse class="tj-line" cx="148" cy="64" rx="28" ry="36"/>
      <path class="tj-line" d="M121 59 Q114 65 121 70"/>
      <path class="tj-line" d="M138 98 L140 120 M159 98 L160 120"/>
      <path class="tj-line" d="M140 120 C124 123 111 136 110 158 C109 178 119 195 124 218 C129 242 128 263 122 283 C117 304 121 323 132 337"/>
      <path class="tj-line" d="M160 120 C176 124 187 143 184 164 C181 183 170 198 170 221 C170 243 176 262 178 282 C182 304 178 323 165 337"/>
      <path class="tj-line" d="M132 337 C144 346 157 345 165 337"/>
      <path class="tj-line" d="M150 131 C145 158 141 190 138 222 C136 244 136 263 138 282 Q132 290 138 295"/>
      <path class="tj-line" d="M132 337 C131 372 135 409 139 441 C141 462 142 480 142 494 L143 506 L170 506 L168 494 C166 470 163 444 161 414 C160 388 157 358 155 337"/>
      <path class="tj-line" d="M165 337 C167 372 166 408 168 441 C170 468 172 486 174 496 L178 506 M143 506 L182 506 L182 498 L168 494"/>
      <path class="tj-line" d="M132 506 L121 506"/>
      <text x="150" y="34">PLUMB LINE</text>
      <text x="18" y="516">SIDE · 侧面示意</text>
      <text x="8" y="340">PELVIS</text>
    </g>`;
}

function tjPageTemplate(backHref) {
  const heroShots = ['analysis', 'report', 'meals'];
  const heroCaps = { analysis: ['正面 · 侧面', '两张照片，14 项指标'], report: ['70 分', '规则生成的体态报告'], meals: ['1750 kcal', '按档案算的一周饮食'] };
  const heroHtml = heroShots.map((key, i) => {
    const main = key === 'report';
    return `<figure class="tj-screen${main ? ' tj-screen--main' : ''}">
      <button type="button" class="tj-screen-btn" data-tj-open="${key}" aria-label="放大查看：${heroCaps[key][1]}">
        <span class="tj-phone"><img src="${tjAsset(`shots/${key}.webp`)}" alt="${heroCaps[key][1]}真实截图" width="390" height="844"></span>
      </button>
      <figcaption><b>${heroCaps[key][1]}</b>${heroCaps[key][0]}</figcaption>
    </figure>`;
  }).join('');

  const stripHtml = TJ_SHOTS.map((s, i) => `
    <article class="tj-shot">
      <button type="button" class="tj-shot-btn" data-tj-index="${i}" aria-label="放大查看：${tjEsc(s.title)}">
        <span class="tj-shot-phone"><img src="${tjAsset(`shots/${s.key}.webp`)}" alt="${tjEsc(s.title)}真实截图" loading="lazy" decoding="async" width="390" height="844"></span>
      </button>
      <div class="tj-shot-cap">
        <span class="no">${s.no}</span>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <span class="tj-shot-zoom">点图放大 ↗</span>
      </div>
    </article>`).join('');

  const stepsHtml = TJ_STEPS.map(s => `
    <article class="tj-panel tj-reveal">
      <div class="tj-panel-shot"><img src="${tjAsset(`shots/${s.shot}.webp`)}" alt="${s.title}真实截图" loading="lazy" decoding="async" width="390" height="844"></div>
      <div class="tj-panel-no">${s.no}<small>${s.en}</small></div>
      <h3>${s.title}</h3>
      ${s.body}
      <span class="tj-panel-note">${s.note}</span>
    </article>`).join('');

  const howHtml = TJ_HOW.map(h => `
    <div class="tj-how-row tj-reveal">
      <div class="tj-how-no">${h.no}</div>
      <div class="tj-how-label"><small>${h.code}</small><b>${h.title}</b></div>
      <div class="tj-how-text">${h.body}<div class="tj-how-tags">${h.tags.map(t => `<span>${t}</span>`).join('')}</div></div>
    </div>`).join('');

  return `
  <article class="tj" id="tj-top">
    <!-- ── 居中封面 ──────────────────────────────────────── -->
    <section class="tj-hero" id="tj-hero">
      <svg class="tj-hero-contour" viewBox="0 0 1400 880" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" stroke="rgba(110,136,118,.2)" stroke-width="1">
          <path d="M-60 470 C160 280 380 380 520 290 S820 100 1050 240 S1310 390 1470 200"/>
          <path d="M-60 500 C170 310 390 410 540 320 S840 130 1070 270 S1320 420 1470 240"/>
          <path d="M-60 535 C170 345 400 445 550 355 S850 165 1080 305 S1330 455 1470 285"/>
          <path d="M-60 575 C175 385 410 485 565 395 S865 205 1095 345 S1345 495 1470 335"/>
          <path d="M-60 620 C180 430 420 530 580 440 S880 250 1110 390 S1360 540 1470 390"/>
          <path d="M-60 670 C185 480 430 580 595 490 S895 300 1125 440 S1375 590 1470 450"/>
        </g>
        <g fill="none" stroke="rgba(177,125,100,.2)" stroke-width="1">
          <path d="M-30 740 C220 620 520 720 760 610 S1180 500 1430 660"/>
          <path d="M-30 770 C230 650 530 750 770 640 S1185 530 1430 690"/>
        </g>
        <circle cx="1120" cy="128" r="54" fill="rgba(255,253,247,.55)" stroke="rgba(110,136,118,.25)"/>
        <circle cx="1120" cy="128" r="8" fill="rgba(177,125,100,.32)"/>
      </svg>
      <span class="tj-hero-side">照见 · 调整 · 复测 — POSTURE NOTES 01–14</span>
      <span class="tj-hero-side tj-hero-side--right">身体观察手记 / 2026 · 体态镜</span>
      <div class="tj-wrap">
        <div class="tj-topbar">
          <a class="tj-back" href="${tjEsc(backHref)}">← 返回精选项目</a>
          <span class="tj-casecode">CASE STUDY <b>· 06</b> / 体态镜 TITAIJING</span>
        </div>
        <div class="tj-hero-inner">
          <div class="tj-lockup">
            <span class="tj-emblem">镜</span>
            <div><b>体态镜</b><span>TITAIJING · AI POSTURE ASSESSMENT</span></div>
          </div>
          <span class="tj-kicker" style="margin-top:22px">AI 产品 / 健康工具 · 可在线看样例</span>
          <h1 class="tj-title">拍两张照片，<br>替身体<em>照一次镜子。</em></h1>
          <p class="tj-lead">回答 4 个拍照前的小问题，拍下正面和侧面两张全身照，拿到 <strong>14 项体态指标</strong>、一份说人话的评估报告、一周饮食和运动方向。照片只在你的浏览器里处理。</p>
          <div class="tj-actions">
            <a class="tj-btn tj-btn-primary" href="${TJ_DEMO}" target="_blank" rel="noopener noreferrer">打开体态镜，先看样例报告 ↗</a>
            <a class="tj-btn tj-btn-ghost" href="#tj-look">翻开真实界面 ↓</a>
            <a class="tj-btn tj-btn-text" href="${TJ_GITHUB}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
          <div class="tj-inline-meta"><span>14 项指标</span><span>正常 / 轻度 / 中度 / 重度</span><span>7 天饮食</span><span>0 张照片上传</span><span>不是医疗诊断</span></div>
        </div>
        <div class="tj-triptych">
          <div class="tj-screens">${heroHtml}</div>
        </div>
        <span class="tj-scrollhint">向下翻 · 5 分钟看懂体态镜</span>
      </div>
    </section>

    <!-- ── 01 起点 · 手记 ────────────────────────────────── -->
    <section class="tj-sec tj-why" id="tj-why">
      <div class="tj-wrap">
        <div class="tj-why-inner tj-reveal">
          <span class="tj-why-no" aria-hidden="true">01</span>
          <div class="tj-why-head">
            <span class="tj-kicker" style="justify-content:center">章一 · 关于照镜子</span>
            <h2>教练看一眼就知道，<br>客户看完<em>还是不知道。</em></h2>
          </div>
          <p class="tj-why-copy" style="margin-top:26px">很多体态评估到最后一句话就结束了：「有点高低肩，多注意」。没有数字，没有解释，也没有下一步。你走出门，只记得自己「体态不好」。</p>
          <p class="tj-why-copy"><strong>体态镜想把这句话说完。</strong>把照片里能看见的东西拆成 14 项指标，用正常 / 轻度 / 中度 / 重度说清程度；再把背后的原因翻译成日常改得动的小习惯、今天就能做的动作，以及四周后按同角度复拍的建议。</p>
          <div class="tj-turn">
            <div class="tj-turn-before"><small>教练的一句话 / BEFORE</small><p>「有点高低肩，回去多注意。」</p></div>
            <span class="tj-turn-arrow" aria-hidden="true">→</span>
            <div class="tj-turn-after"><small>体态镜的样例报告 / AFTER</small><b>高低肩 3.6°<em>轻度</em></b><span>背包两侧轮流背；每天 2 组肩胛绕环；每天 10 分钟、每周 3 次，四周后同角度重拍对比。</span></div>
          </div>
          <p class="tj-why-copy" style="margin-top:22px">不是给身材打分，也不是制造焦虑——<strong>是给每天的习惯照个镜子。</strong></p>
        </div>
      </div>
    </section>

    <!-- ── 02 真实界面 · 横向翻报告 ────────────────────────── -->
    <section class="tj-sec tj-look" id="tj-look">
      <div class="tj-wrap">
        <div class="tj-look-head">
          <div class="tj-sechead tj-reveal">
            <span class="tj-kicker">章二 · 真实界面</span>
            <h2>先翻一遍，<br>真实的界面。</h2>
            <p>下面 7 张都来自线上真实运行的体态镜：从欢迎页、样例拍摄结果、14 项指标到 70 分报告、一周饮食和运动推荐。左右滑动或点箭头翻看，点任意一张可以放大。</p>
          </div>
          <div class="tj-look-ctl tj-reveal">
            <span class="tj-look-count"><b id="tj-strip-now">01</b> / 07</span>
            <button type="button" class="tj-arrow" id="tj-prev" aria-label="上一张">‹</button>
            <button type="button" class="tj-arrow" id="tj-next" aria-label="下一张">›</button>
          </div>
        </div>
      </div>
      <div class="tj-strip" id="tj-strip">${stripHtml}</div>
      <div class="tj-wrap">
        <div class="tj-look-foot"><span>* 截图里为内置「样例档案」：合成示意图 + 预计算指标，不会写入真实档案和记录。</span><span>左右滑动 / 点箭头翻看 7 张 · 点图放大</span></div>
      </div>
    </section>

    <!-- ── 03 身体地图交互 ────────────────────────────────── -->
    <section class="tj-sec tj-map" id="tj-map">
      <div class="tj-wrap">
        <div class="tj-sechead tj-reveal">
          <span class="tj-kicker" style="justify-content:center">章三 · 身体地图</span>
          <h2>点一个部位，<br>看看身体<em>想说什么。</em></h2>
          <p>这里用的是体态镜样例报告里的真实指标。切换正面 / 侧面，再点身体上的小圆点：每个部位对应哪些指标、处于什么分级、今天可以怎么调整，一目了然。</p>
        </div>
        <div class="tj-map-grid">
          <div class="tj-body-card tj-reveal">
            <div class="tj-arch" aria-hidden="true"></div>
            <div class="tj-viewtoggle" role="tablist" aria-label="切换正面或侧面">
              <button type="button" role="tab" aria-selected="true" class="is-on" data-tj-view="front">正面</button>
              <button type="button" role="tab" aria-selected="false" data-tj-view="side">侧面</button>
            </div>
            <div class="tj-figure" id="tj-figure" data-view="front">
              <svg viewBox="0 0 300 520" role="img" aria-label="体态评估正面与侧面示意线稿">
                ${tjFrontFigure()}
                ${tjSideFigure()}
              </svg>
              ${tjHotButtons('front')}
              ${tjHotButtons('side')}
            </div>
            <p class="tj-map-hint">点绿点切换部位 · 侧面指标是看趋势的近似值</p>
          </div>
          <aside class="tj-region-card tj-reveal" id="tj-region-card" aria-live="polite">
            <div class="tj-region-meta"><span id="tj-reg-meta">正面 · 样例指标</span><b>样例档案</b></div>
            <h3 id="tj-reg-name">肩部</h3>
            <div class="tj-ind-list" id="tj-reg-inds"></div>
            <p class="tj-region-desc" id="tj-reg-desc"></p>
            <div class="tj-region-tip"><small>日常可以这样做</small><p id="tj-reg-tip"></p></div>
          </aside>
        </div>
        <p class="tj-map-note">* 指标来自真实样例报告（合成示意图与预计算指标）；分级阈值：正常 / 轻度 / 中度 / 重度。所有指标都是照片估算，只作体态参考，不能替代医生或专业老师的评估。</p>
      </div>
    </section>

    <!-- ── 04 折页步骤 ────────────────────────────────────── -->
    <section class="tj-sec tj-steps" id="tj-steps">
      <div class="tj-wrap">
        <div class="tj-sechead tj-reveal">
          <span class="tj-kicker">章四 · 折页说明</span>
          <h2>五步，从两张照片<br>到一份<em>看得懂的报告</em>。</h2>
          <p>第一遍不用自己拍：打开体态镜，点「先看一份样例报告」，用样例档案走完整流程最省事。</p>
        </div>
        <div class="tj-fold">${stepsHtml}</div>
        <div class="tj-steps-foot"><span><b>不用拍照也能看：</b>欢迎页点「先看一份样例报告」，用内置样例与合成示意图走完整流程。</span><span><b>提示：</b>样例不会写入你的档案和记录。</span></div>
      </div>
    </section>

    <!-- ── 05 报告背后 ────────────────────────────────────── -->
    <section class="tj-sec tj-how" id="tj-how">
      <div class="tj-wrap tj-how-inner">
        <div class="tj-sechead tj-reveal">
          <span class="tj-kicker" style="justify-content:center">章五 · 报告背后</span>
          <h2>一份报告，<br>是<em>怎么写出来的。</em></h2>
          <p>不是把照片丢给大模型猜一段话：识别在本机、指标有阈值、报告有规则，每一步都能对上。</p>
        </div>
        <div class="tj-how-list">${howHtml}</div>
      </div>
    </section>

    <!-- ── 06 适合谁 / 先看这一页 ─────────────────────────── -->
    <section class="tj-sec tj-bound" id="tj-bound">
      <div class="tj-wrap">
        <div class="tj-sechead tj-reveal">
          <span class="tj-kicker" style="justify-content:center">章六 · 先看这一页</span>
          <h2>它适合先照一次，<br>也有些不适合。</h2>
          <p>体态镜不是医生，也不是诊断工具。把适合谁、谁该先找专业人士写在前面，比把话说满更重要。</p>
        </div>
        <div class="tj-fit-grid">
          <div class="tj-fit tj-fit--yes tj-reveal">
            <small>FOR / 适合先照一次</small>
            <h3>想看清习惯，再慢慢调整的人</h3>
            <ul>
              <li><b>想知道自己的体态趋势</b>：高低肩、头前伸、骨盆前倾，先有个可对照的起点。</li>
              <li><b>久坐、单侧背包、跷二郎腿</b>：想从日常习惯改起，而不是只看一张对比图焦虑。</li>
              <li><b>想要能执行的小动作</b>：每天 10 分钟、每周 3 次，配日常调整和四周后复拍目标。</li>
              <li><b>愿意复测对比的人</b>：同一档案留下记录，看自己的变化趋势。</li>
            </ul>
          </div>
          <div class="tj-fit tj-fit--clinic tj-reveal" style="transition-delay:70ms">
            <small>PLEASE SEE A PRO / 先找专业的人</small>
            <h3>这些情况，别只靠一张照片</h3>
            <ul>
              <li><b>已经有疼痛、麻木或持续不适</b>：请及时就医，不要用体态报告替代检查。</li>
              <li><b>怀疑明显脊柱或关节问题</b>：需要医生查体、影像或专业评估来确认。</li>
              <li><b>正在接受治疗或康复</b>：训练与饮食安排先问医生或治疗师。</li>
              <li><b>想要一份医疗诊断或康复处方</b>：体态镜只做体态参考，做不到这件事。</li>
            </ul>
          </div>
        </div>
        <div class="tj-limits tj-reveal">
          <div class="tj-limits-head">说明书上的小字</div>
          <div class="tj-limit-cols">
            <p><b>照片与档案只留在当前浏览器</b>，换浏览器或清除站点数据会丢失；没有账号，也不会上传到外部位置。</p>
            <p><b>首次识别要加载本地模型</b>约 20MB（wasm + 模型），之后浏览器会缓存；摄像头需 HTTPS 或 localhost。</p>
            <p><b>样例不写档案</b>：样例报告使用合成示意图与预计算指标，只用来演示完整流程，不代表真实拍摄结果。</p>
            <p><b>报告由规则生成</b>：语气更接近结构化建议，不是大模型写作，也不是医疗诊断；每条建议都能对上指标。</p>
            <p><b>推荐只做方向匹配</b>，不读取定位；地图搜索由你主动点击后跳转到系统地图。</p>
            <p><b>微信内置浏览器可能限制摄像头</b>，建议在系统浏览器（Safari / Chrome）打开。</p>
          </div>
        </div>
        <p class="tj-bound-foot">* 体态镜是演示级 MVP；照片、档案和报告仅作体态参考。</p>
      </div>
    </section>

    <!-- ── 结尾 ──────────────────────────────────────────── -->
    <section class="tj-final" id="tj-final">
      <div class="tj-wrap">
        <div class="tj-final-card">
          <div class="tj-final-emblem">镜</div>
          <span class="tj-kicker" style="justify-content:center">今天，先照一眼</span>
          <h2>先照一眼，<br>再<em>慢慢调整。</em></h2>
          <p>不用先拍自己的照片——打开体态镜，先看一份完整的样例报告，再决定要不要留下自己的第一条记录。</p>
          <div class="tj-final-actions">
            <a class="tj-btn tj-btn-primary" href="${TJ_DEMO}" target="_blank" rel="noopener noreferrer">打开体态镜，先看样例报告 ↗</a>
            <a class="tj-btn tj-btn-ghost" href="#tj-steps">再看一遍五步说明 ↑</a>
          </div>
          <p class="tj-final-note">照片只在本机浏览器处理 · 规则生成报告 · 不是医疗诊断</p>
        </div>
        <div class="tj-final-foot">
          <span>体态镜 · AI 体态评估 · 作品集案例</span>
          <nav aria-label="页尾导航">
            <a href="#tj-top">↑ 回到开头</a>
            <a href="${tjEsc(backHref)}">← 返回精选项目</a>
          </nav>
        </div>
      </div>
    </section>

    <dialog class="tj-lightbox" id="tj-lightbox" aria-label="体态镜真实界面截图">
      <div class="tj-lb-inner">
        <button type="button" class="tj-lb-close" aria-label="关闭">×</button>
        <div class="tj-lb-body">
          <img alt="">
          <button type="button" class="tj-lb-nav tj-lb-prev" aria-label="上一张">‹</button>
          <button type="button" class="tj-lb-nav tj-lb-next" aria-label="下一张">›</button>
        </div>
        <div class="tj-lb-cap"><small></small><b></b><span></span></div>
      </div>
    </dialog>
  </article>`;
}

/* ── 身体地图 ─────────────────────────────────────────────── */
function tjSetupMap(root) {
  const fig = root.querySelector('#tj-figure');
  if (!fig) return;
  const tabs = [...root.querySelectorAll('[data-tj-view]')];
  const hots = [...root.querySelectorAll('.tj-hot')];
  const card = root.querySelector('#tj-region-card');
  const meta = root.querySelector('#tj-reg-meta');
  const nameEl = root.querySelector('#tj-reg-name');
  const indsEl = root.querySelector('#tj-reg-inds');
  const descEl = root.querySelector('#tj-reg-desc');
  const tipEl = root.querySelector('#tj-reg-tip');
  let view = 'front';
  let region = 'shoulder';

  const renderCard = (animate = true) => {
    const list = TJ_REGIONS[view];
    const data = list.find(r => r.id === region) || list[0];
    if (!data) return;
    region = data.id;
    meta.textContent = `${view === 'front' ? '正面' : '侧面'} · 样例指标`;
    nameEl.textContent = data.name;
    indsEl.innerHTML = data.indicators.map(i => `
      <div class="tj-ind">
        <span class="tj-ind-name">${i.name}</span>
        <span class="tj-ind-val">${i.value}<span class="tj-level ${i.mild ? 'tj-level--mild' : 'tj-level--ok'}">${i.level}</span></span>
      </div>`).join('');
    descEl.innerHTML = data.desc;
    tipEl.textContent = data.tip;
    fig.querySelectorAll('.tj-hot').forEach(h => {
      const isSide = h.classList.contains('tj-hot--side');
      const current = (view === 'side') === isSide;
      h.classList.toggle('is-on', current && h.dataset.tjRegion === region);
    });
    if (animate) {
      card.classList.remove('is-swap');
      void card.offsetWidth;
      card.classList.add('is-swap');
    }
  };

  const setView = (nextView) => {
    view = nextView;
    fig.dataset.view = view;
    tabs.forEach(t => {
      const on = t.dataset.tjView === view;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (!TJ_REGIONS[view].some(r => r.id === region)) region = TJ_REGIONS[view][0].id;
    renderCard();
  };

  tabs.forEach(t => t.addEventListener('click', () => setView(t.dataset.tjView)));
  fig.querySelectorAll('.tj-hot').forEach(h => {
    h.addEventListener('click', () => {
      region = h.dataset.tjRegion;
      renderCard();
    });
  });
  renderCard(false);
}

/* ── 横向翻报告 ───────────────────────────────────────────── */
function tjSetupStrip(root) {
  const strip = root.querySelector('#tj-strip');
  if (!strip) return;
  const prev = root.querySelector('#tj-prev');
  const next = root.querySelector('#tj-next');
  const nowEl = root.querySelector('#tj-strip-now');
  const cards = [...strip.querySelectorAll('.tj-shot')];

  const stepWidth = () => {
    if (!cards.length) return 240;
    const a = cards[0].getBoundingClientRect();
    const b = cards[1]?.getBoundingClientRect();
    return a.width + (b ? Math.max(0, b.left - a.right) : 16);
  };
  const currentIndex = () => {
    const r = strip.getBoundingClientRect();
    let best = 0, bestDist = Infinity;
    cards.forEach((c, i) => {
      const cr = c.getBoundingClientRect();
      const d = Math.abs(cr.left - r.left - 12);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    return best;
  };
  const visibleCount = () => {
    const cs = getComputedStyle(strip);
    const padL = parseFloat(cs.paddingLeft) || 0;
    const padR = parseFloat(cs.paddingRight) || 0;
    const gap = Math.max(0, stepWidth() - (cards[0]?.getBoundingClientRect().width || 240));
    return Math.min(cards.length, Math.max(1, Math.floor((strip.clientWidth - padL - padR + gap) / stepWidth()) + 1));
  };
  const firstIndex = () => Math.max(0, Math.round(strip.scrollLeft / stepWidth()));
  const sync = () => {
    const max = strip.scrollWidth - strip.clientWidth;
    const vis = visibleCount();
    const first = Math.min(cards.length - vis, firstIndex());
    if (nowEl) {
      const a = String(first + 1).padStart(2, '0');
      const b = String(first + vis).padStart(2, '0');
      nowEl.textContent = vis > 1 ? `${a}–${b}` : a;
    }
    const maxFirst = Math.max(0, cards.length - vis);
    if (prev) prev.disabled = strip.scrollLeft <= 2;
    if (next) next.disabled = first >= maxFirst || strip.scrollLeft >= max - 2;
  };
  const go = (dir) => {
    const maxFirst = Math.max(0, cards.length - visibleCount());
    const target = Math.max(0, Math.min(maxFirst, firstIndex() + dir));
    strip.scrollTo({ left: target * stepWidth(), behavior: 'auto' });
    window.setTimeout(sync, 60);
    sync();
  };
  prev?.addEventListener('click', () => go(-1));
  next?.addEventListener('click', () => go(1));
  let raf = null;
  strip.addEventListener('scroll', () => {
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = null; sync(); });
  }, { passive: true });
  window.addEventListener('resize', sync);
  sync();
}

function tjBind(article) {
  const dialog = article.querySelector('#tj-lightbox');
  const img = dialog.querySelector('.tj-lb-body img');
  const capSmall = dialog.querySelector('.tj-lb-cap small');
  const capTitle = dialog.querySelector('.tj-lb-cap b');
  const capDesc = dialog.querySelector('.tj-lb-cap span');
  const prevBtn = dialog.querySelector('.tj-lb-prev');
  const nextBtn = dialog.querySelector('.tj-lb-next');
  const closeBtn = dialog.querySelector('.tj-lb-close');
  let current = 0;
  const showShot = (index) => {
    current = (index + TJ_SHOTS.length) % TJ_SHOTS.length;
    const s = TJ_SHOTS[current];
    img.src = tjAsset(`shots/${s.key}.webp`);
    img.alt = s.title;
    capSmall.textContent = s.no;
    capTitle.textContent = s.title;
    capDesc.textContent = s.desc;
  };
  const openIndex = (i) => {
    showShot(i);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  };
  article.querySelectorAll('[data-tj-index]').forEach(btn => {
    btn.addEventListener('click', () => openIndex(Number(btn.getAttribute('data-tj-index')) || 0));
  });
  article.querySelectorAll('[data-tj-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-tj-open');
      const i = TJ_SHOTS.findIndex(s => s.key === key);
      openIndex(i >= 0 ? i : 0);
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

  tjSetupMap(article);
  tjSetupStrip(article);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = article.querySelectorAll('.tj-reveal');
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

function applyTitaijing(main, generic) {
  const backHref = generic.querySelector('.detail-back')?.getAttribute('href') || './projects.html?selected=titaijing';
  main.classList.add('tj-mode');
  document.body.classList.add('tj-body');
  const flow = main.querySelector('.archive-flow');
  if (!flow) return;
  flow.innerHTML = tjPageTemplate(backHref);
  document.title = '体态镜 · AI 体态评估 · 精选项目';
  document.documentElement.classList.remove('tj-loading');
  tjBind(flow.querySelector('.tj'));

  const header = main.querySelector(':scope > header');
  if (header) {
    const syncHeader = () => header.classList.toggle('tj-scrolled', window.scrollY > 8);
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }
}

function bootTitaijing() {
  const id = new URLSearchParams(location.search).get('id');
  if (id !== 'titaijing') {
    document.documentElement.classList.remove('tj-loading');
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
    applyTitaijing(main, generic);
    return true;
  };
  if (tryApply()) return;
  const observer = new MutationObserver(() => {
    if (tryApply()) observer.disconnect();
  });
  observer.observe(root, { childList: true, subtree: true });
  window.setTimeout(() => {
    if (!tryApply()) document.documentElement.classList.remove('tj-loading');
  }, 8000);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootTitaijing, { once: true });
else bootTitaijing();
