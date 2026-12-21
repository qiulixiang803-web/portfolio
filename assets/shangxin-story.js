/* ─────────────────────────────────────────────────────────────
   上新工坊 · 个人网站里的专属项目页
   只作用于 project.html?id=shangxin
   ───────────────────────────────────────────────────────────── */
const SX_STUDIO = 'https://qiulixiang803-web.github.io/shangxin-studio/studio.html';
const SX_GITHUB = 'https://github.com/qiulixiang803-web/shangxin-studio';
const SX_V = '20261221a';
const sxAsset = (path) => `./assets/shangxin/${path}?v=${SX_V}`;

const SX_SHOTS = [
  {
    key: 'form', no: 'SHOT 01 / 准备工作', chrome: 'studio.html — 商品图与商品信息',
    title: '一张白底图，先填六格信息',
    desc: '选一个示例商品——保温杯、精华液、帆布包，或上传自己的白底图；填名称、品牌、售价、类目、文案风格和 3–5 个卖点，再勾选要发的平台。',
  },
  {
    key: 'overview', no: 'SHOT 02 / 总览', chrome: 'studio.html — 总览',
    title: '16 件素材，一次铺开',
    desc: '生成完先看总览：5 个标题、1 份详情、2 篇笔记、1 条脚本、6 张场景图和 1 张海报；直接可用率、改后可用率和待审核数量实时更新。',
  },
  {
    key: 'copy', no: 'SHOT 03 / 文案', chrome: 'studio.html — 文案',
    title: '5 个标题 + 详情页，逐条可改',
    desc: '标题按 60 字符校验（汉字算 2），单条能「换一条」；详情页能重新生成。每条都能标记直接可用 / 改后可用 / 不可用。',
  },
  {
    key: 'notes', no: 'SHOT 04 / 种草与脚本', chrome: 'studio.html — 小红书笔记与短视频脚本',
    title: '两篇小红书 + 一条 6 段短视频脚本',
    desc: '笔记带标题、正文和话题标签；短视频脚本分时间、画面、口播三列，照着拍就行。',
  },
  {
    key: 'images', no: 'SHOT 05 / 图片', chrome: 'studio.html — 场景图与海报',
    title: '6 张场景图 + 750×1000 促销海报',
    desc: '极简棚拍、木质桌面、大理石台面、户外自然光、居家生活、节日促销；商品像素保持原样，右下角带「AI生成」，支持单张换一版、下载 PNG。',
  },
  {
    key: 'compliance', no: 'SHOT 06 / 合规质检', chrome: 'studio.html — 合规质检',
    title: '8 项规则逐条过，说清哪里要改',
    desc: '广告法绝对化用语、美妆医疗宣称、标题长度、价格一致、卖点覆盖、商品一致性、AI 标识和商业合作标注；结果随文案修改实时更新。',
  },
];

const SX_SOP = [
  {
    no: '01', tag: 'OPEN · 打开工作台', title: '打开工作台，先挑一个示例',
    body: `<p>打开 <strong>qiulixiang803-web.github.io/shangxin-studio/studio.html</strong>。这是一个纯静态网页，不用注册，也没有付费入口；顶部会标出当前模式：<span class="sx-ui">文案：本地模板</span><span class="sx-ui">图片：本地合成</span>。</p>
      <p>左侧先点<span class="sx-ui">保温杯</span><span class="sx-ui">精华液</span><span class="sx-ui">帆布包</span>里的任意一个示例，或者上传自己的白底图。演示用示例最省事，不需要准备任何素材。</p>`,
    shot: 'form',
  },
  {
    no: '02', tag: 'FILL · 六格商品信息', title: '填六格信息，把商品说清楚',
    body: `<p>依次填：<strong>商品名称、品牌、售价、类目、文案风格、3–5 个卖点</strong>（每行一个），再勾选目标平台：淘宝/天猫、抖音、小红书。卖点里若出现「顶级」「最低价」这类词，输入时就会当场标红。</p>
      <p>想换一种说话方式，可以把风格从「专业可信」切到「活泼种草」「高端质感」或「促销冲量」，文案会跟着变。</p>`,
    shot: '',
  },
  {
    no: '03', tag: 'GENERATE · 一键生成', title: '点一下，生成整套 16 件素材',
    body: `<p>点左侧的<span class="sx-ui">一键生成整套素材</span>。进度会依次走过：读取商品图 → 生成文案（本地模板）→ 生成 6 张场景图 → 生成 750×1000 海报 → 合规质检。</p>
      <p>文案 9 件 + 图片 7 张，全部在你的浏览器里算；不配任何模型 Key 也能完整跑完。</p>`,
    shot: 'overview',
  },
  {
    no: '04', tag: 'REVIEW · 逐条审核', title: '能用的留下，不合适的当场换',
    body: `<p>在<span class="sx-ui">文案</span>和<span class="sx-ui">图片</span>两个页签里逐条看。每个标题旁有字数（如 53/60），可以<span class="sx-ui">换一条</span>；详情页可以<span class="sx-ui">重新生成</span>；场景图可以<span class="sx-ui">换一版</span>或<span class="sx-ui">下载 PNG</span>。</p>
      <p>每条都标成<span class="sx-ui">直接可用</span><span class="sx-ui">改后可用</span><span class="sx-ui">不可用</span>；回到总览就能看到三种状态和实时可用率。</p>`,
    shot: 'copy',
  },
  {
    no: '05', tag: 'COMPLIANCE · 合规质检', title: '合规检查：提醒不阻断，但要说清为什么',
    body: `<p>切到<span class="sx-ui">合规质检</span>：8 项规则逐条核对，通过会写通过，提醒会指到具体哪一句或哪张图。比如小红书笔记没写「商业合作」，可以点<span class="sx-ui">加标注</span>后再导出。</p>
      <p>改了文案或售价，质检结果会实时重算；提醒不阻断导出，但发布前最好一条条处理完。</p>`,
    shot: 'compliance',
  },
  {
    no: '06', tag: 'EXPORT · 导出素材包', title: '导出 HTML 素材包，发给同事或自己存档',
    body: `<p>确认无误后点右上角<span class="sx-ui">导出素材包</span>，会下载一个独立的 HTML 文件：全部文案和图片都在里面，断网也能打开。</p>
      <p>单张 PNG 也能在「图片」页签里单独下载，PNG 里写入了 AI 生成元数据。演示版不保存历史项目，刷新或关闭前先导出。</p>`,
    shot: 'images',
  },
];

const SX_SPECS = [
  {
    code: 'A / CANVAS', tag: '图像合成',
    title: '图片在本地合成，商品像素不动',
    body: `<p>抠图、换背景、阴影、反射和海报排版全部用浏览器 <strong>Canvas / SVG</strong> 在本地完成，不联网、不上传商品图。</p>`,
    list: [
      '6 张场景图：极简棚拍 / 木质桌面 / 大理石台面 / 户外自然光 / 居家生活 / 节日促销',
      '1 张 750×1000 促销海报：品牌、商品名、卖点、价格和按钮都在版心',
      '合成图里商品区域与抠图原像素一致率 100.0%',
      '每张图右下角有「AI生成」显式角标；PNG 内写入 tEXt 元数据',
    ],
  },
  {
    code: 'B / COPY', tag: '文案生成',
    title: '模板先行，大模型是可选项',
    body: `<p>默认走<strong>本地模板</strong>：不配 Key、不联网也能出 9 件文案。想换更自然的写法，可以自己启动本地 <span class="sx-code">server.js</span> 把 <span class="sx-code">/api/copy</span> 转发给大模型。</p>`,
    list: [
      '5 个商品标题：按 60 字符校验，汉字算 2，超长给压缩建议',
      '1 份详情页文案：先说结论，再按卖点逐条展开',
      '2 篇小红书笔记 + 1 条 6 段短视频脚本',
      'Key 只从环境变量读取，不进前端；顶部标明当前模式',
    ],
  },
  {
    code: 'C / RULES', tag: '规则引擎',
    title: '合规不是感觉，是 8 条可追溯规则',
    body: `<p>合规判断用<strong>规则引擎</strong>，不靠模型猜。每条结果都能对上具体规则、具体句子，改完文案或价格会实时重算。</p>`,
    list: [
      '广告法绝对化用语 / 美妆医疗宣称 / 标题长度',
      '标价一致 / 卖点覆盖 / 商品一致性',
      'AI 生成标识 / 商业合作标注',
      '无阻断问题 → 2 条提醒也不拦你导出，但会逐条列清',
    ],
  },
  {
    code: 'D / LOCAL', tag: '运行方式',
    title: '纯静态，没有账号也没有后端',
    body: `<p>整个项目就是 <span class="sx-code">index.html</span> + <span class="sx-code">studio.html</span> + <span class="sx-code">app.js</span>；<span class="sx-code">server.js</span> 只是可选的大模型转发小服务。放到 GitHub Pages 就能直接用。</p>`,
    list: [
      '无后端、无账号、无付费入口',
      '商品图、文案草稿和审核状态都在当前页面内存里',
      '导出 1 个独立 HTML 素材包，文案和图片都在里面',
      '演示版不保存历史项目：刷新或关闭前先导出',
    ],
  },
];

const SX_PIPE = [
  ['01 / INPUT', '1 张白底图', '六格商品信息 + 目标平台'],
  ['02 / COPY', '9 件文案', '5 标题 / 详情 / 2 笔记 / 脚本'],
  ['03 / IMAGE', '7 张图片', '6 场景图 + 1 张海报'],
  ['04 / REVIEW', '逐条审核', '直接可用 / 改后可用 / 不可用'],
  ['05 / CHECK', '8 项质检', '规则引擎，实时重算'],
  ['06 / EXPORT', '1 个文件', '独立 HTML 素材包'],
];

function sxEsc(str) {
  return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function sxPageTemplate(backHref) {
  const shotHtml = SX_SHOTS.map((s, i) => `
    <article class="sx-shot sx-reveal" style="transition-delay:${(i % 2) * 70}ms">
      <button type="button" class="sx-shot-btn" data-sx-index="${i}" aria-label="放大查看：${sxEsc(s.title)}">
        <span class="sx-shot-chrome"><i></i><i></i><i></i><span>${sxEsc(s.chrome)}</span><b>1440 × 900</b></span>
        <span class="sx-shot-frame"><img src="${sxAsset(`shots/${s.key}.webp`)}" alt="${sxEsc(s.title)}的真实工作台截图" loading="lazy" decoding="async" width="1280" height="800"></span>
      </button>
      <div class="sx-shot-cap">
        <span class="no">${s.no}</span>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <span class="sx-shot-zoom">点图放大，可左右翻看 6 张 ↗</span>
      </div>
    </article>`).join('');

  const sopHtml = SX_SOP.map((s, i) => `
    <div class="sx-sop-row sx-reveal" style="transition-delay:${Math.min(i * 45, 180)}ms">
      <div class="sx-sop-no"><b>${s.no}</b>STEP</div>
      <div class="sx-sop-main">
        <span class="sx-sop-tag">${s.tag}</span>
        <h3>${s.title}</h3>
        ${s.body}
      </div>
      ${s.shot ? `<div class="sx-sop-thumb"><img src="${sxAsset(`shots/${s.shot}.webp`)}" alt="${sxEsc(s.title)}的真实截图" loading="lazy" decoding="async" width="210" height="131"><span>实拍 · studio.html</span></div>` : '<div></div>'}
    </div>`).join('');

  const specsHtml = SX_SPECS.map((s, i) => `
    <article class="sx-spec sx-reveal" style="transition-delay:${(i % 2) * 70}ms">
      <div class="sx-spec-top"><code>${s.code}</code><span>${s.tag}</span></div>
      <h3>${s.title}</h3>
      ${s.body}
      <ul class="sx-spec-list">${s.list.map(li => `<li>${li}</li>`).join('')}</ul>
    </article>`).join('');

  const pipeHtml = SX_PIPE.map(([code, title, desc]) => `
    <div class="sx-pipe-node"><b>${code}</b><strong>${title}</strong><span>${desc}</span></div>`).join('');

  const rulesHtml = [
    ['absolute', '广告法绝对化用语', '✕', 'bad'],
    ['medical', '美妆医疗宣称', '✕', 'bad'],
    ['length', '标题长度', '✕', 'bad'],
    ['price', '标价一致', '✕', 'bad'],
  ].map(([key, name]) => `
    <div class="sx-rule" data-sx-rule="${key}">
      <span class="sx-rule-ico">·</span>
      <div class="sx-rule-main"><b>${name} <em>待检查</em></b><p>等待质检</p></div>
    </div>`).join('');

  const barcode = Array.from({ length: 26 }, (_, i) => `<i style="width:${[2, 4, 1, 2, 3][i % 5]}px;height:${[100, 82, 100, 68, 90][i % 5]}%"></i>`).join('');

  return `
  <article class="sx" id="sx-top">
    <!-- ── Hero ─────────────────────────────────────────── -->
    <section class="sx-hero" id="sx-hero">
      <div class="sx-wrap">
        <div class="sx-topbar">
          <a class="sx-back" href="${sxEsc(backHref)}">← 返回精选项目</a>
          <span class="sx-casecode">CASE STUDY <b>· 01</b> / 上新工坊 STUDIO / 01</span>
        </div>
        <div class="sx-hero-grid">
          <div class="sx-hero-copy">
            <span class="sx-kicker"><b>01</b>AI 产品 / 电商内容 · 可在线试</span>
            <div class="sx-brandline" style="margin-top:14px"><b>上新工坊</b><i>STUDIO / 01</i></div>
            <h1 class="sx-title">一张白底图，<br>出齐<em>整套</em>上新素材。</h1>
            <p class="sx-lead">面向淘宝、抖音、小红书的<strong>本地素材工作台</strong>：上传一张商品白底图，填六格信息，一次生成 5 个标题、详情页、2 篇种草笔记、短视频脚本、6 张场景图和 1 张海报，再顺手过一遍广告法合规质检。</p>
            <div class="sx-actions">
              <a class="sx-btn sx-btn-primary" href="${SX_STUDIO}" target="_blank" rel="noopener noreferrer">打开工作台试一张 ↗</a>
              <a class="sx-btn sx-btn-ghost" href="#sx-lab">先看质检台 ↓</a>
              <a class="sx-btn sx-btn-text" href="${SX_GITHUB}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
            <div class="sx-meta"><span>纯静态 · 免注册</span><span>文案：本地模板</span><span>图片：本地合成</span></div>
            <div class="sx-stats">
              <div class="sx-stat"><b>16</b><span>件素材 / 套</span></div>
              <div class="sx-stat"><b>08</b><span>项合规质检</span></div>
              <div class="sx-stat"><b>06</b><span>张场景图</span></div>
              <div class="sx-stat"><b>00</b><span>商品图上传</span></div>
            </div>
          </div>

          <div class="sx-stage" aria-label="上新工坊真实工作台与生成素材">
            <div class="sx-stage-grid" aria-hidden="true"></div>
            <div class="sx-browser">
              <div class="sx-browser-bar"><i></i><i></i><i></i><span class="sx-browser-url">qiulixiang803-web.github.io/shangxin-studio/studio.html</span><b>1440×900</b></div>
              <img src="${sxAsset('shots/form.webp')}" alt="上新工坊真实工作台：商品图、六格信息和生成步骤" width="1280" height="800">
            </div>
            <figure class="sx-float-card sx-float-scene">
              <img src="${sxAsset('scene.webp')}" alt="生成的极简棚拍场景图" width="296" height="306">
              <figcaption>场景图 / 极简棚拍</figcaption>
            </figure>
            <figure class="sx-float-card sx-float-poster">
              <img src="${sxAsset('poster.webp')}" alt="生成的 750×1000 促销海报" width="295" height="411">
              <figcaption>促销海报 / 750×1000</figcaption>
            </figure>
            <div class="sx-float-check">
              <small><span>PREFLIGHT / 合规质检</span><span>8 RULES</span></small>
              <b>无阻断问题 · 2 条提醒</b>
              <span>7 项通过 ✓ / 商业合作标注提醒</span>
            </div>
            <div class="sx-float-stamp"><b>本地合成</b>NO UPLOAD</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 01 为什么 ──────────────────────────────────────── -->
    <section class="sx-sec sx-why" id="sx-why">
      <div class="sx-wrap">
        <div class="sx-why-grid">
          <div class="sx-why-copy sx-reveal">
            <span class="sx-kicker"><b>02</b>起点 · 为什么做上新工坊</span>
            <h2>上新最累的，不是没灵感，<br>是每次都要<em>从一张白底图</em><br>把整套素材重来一遍。</h2>
            <p>中小商家上新一款，要准备 5 个标题、详情页、2 篇小红书笔记、1 条短视频脚本、6 张场景图和 1 张海报。没有专职设计，场景图只能外包，一套下来三天，文案还容易在广告法上踩词。</p>
            <p>我把这件事做成一条固定流水线：<strong>一张白底图 + 六格信息</strong>，一次生成整套素材，再按广告法逐条自检。能自动的重复劳动交给浏览器，标准、审核和最终决定留给人。</p>
            <div class="sx-why-points">
              <div><b>1 → 16</b><span>一张图到一套素材</span></div>
              <div><b>8 条</b><span>合规规则逐条过</span></div>
              <div><b>0 上传</b><span>商品图只在本地</span></div>
            </div>
          </div>
          <div class="sx-ticket-wrap sx-reveal" style="transition-delay:80ms">
            <div class="sx-ticket" aria-label="一套上新素材清单">
              <div class="sx-ticket-head">
                <div><small>上新工坊 · 物料清单</small><b>一套新品需要什么</b></div>
                <div class="sx-barcode" aria-hidden="true">${barcode}</div>
              </div>
              <div class="sx-ticket-sub"><span>STUDIO / 01 — ISSUE 01</span><span>示例：山野保温杯</span></div>
              <ul class="sx-ticket-list">
                <li><span>商品标题</span><i></i><b>× 05</b></li>
                <li><span>详情页文案</span><i></i><b>× 01</b></li>
                <li><span>小红书种草笔记</span><i></i><b>× 02</b></li>
                <li><span>短视频脚本（6 段）</span><i></i><b>× 01</b></li>
                <li><span>场景图</span><i></i><b>× 06</b></li>
                <li><span>促销海报 750×1000</span><i></i><b>× 01</b></li>
                <li><span>合规质检</span><i></i><b>× 08</b></li>
              </ul>
              <div class="sx-ticket-total"><span>一套素材合计</span><b><em>16</em> 件内容 + <em>8</em> 项检查</b></div>
              <div class="sx-ticket-foot"><span>INPUT / 1 张白底图 + 6 格信息</span><span>OUTPUT / 1 个 HTML 素材包</span></div>
              <span class="sx-ticket-stamp">本地生成 · 不上传</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 03 真实截图 ────────────────────────────────────── -->
    <section class="sx-sec sx-look" id="sx-look">
      <div class="sx-wrap">
        <div class="sx-look-head">
          <div class="sx-sechead sx-reveal">
            <span class="sx-kicker"><b>03</b>工作台 · 真的跑过</span>
            <h2>不是效果图，<br>是能点的<em>上新工作台</em>。</h2>
            <p>下面 6 张都是真实工作台在 1440×900 窗口下的截图：从选商品、填参数到生成、审核、合规质检。点任意一张可以放大，也能左右翻看。</p>
          </div>
          <span class="sx-real-tag sx-reveal">100% 真实界面 · 可放大</span>
        </div>
        <div class="sx-shot-grid">${shotHtml}</div>
        <p class="sx-look-foot">* 截图里是示例商品「山野 316 不锈钢保温杯 500ml」；所有品牌、商品与文案均为演示数据。</p>
      </div>
    </section>

    <!-- ── 04 合规质检交互 ────────────────────────────────── -->
    <section class="sx-sec sx-lab" id="sx-lab">
      <div class="sx-wrap">
        <div class="sx-sechead sx-reveal">
          <span class="sx-kicker"><b>04</b>动手试试 · 合规质检台</span>
          <h2>别只信文案，<br>把这段带货话<em>丢进质检台</em>。</h2>
          <p>这是按真实规则引擎做的交互小样：点「开始质检」，它会标出风险词并给出替换建议；点每条旁边的「改这条」，看标价、字数、规则状态实时变化。</p>
        </div>
        <div class="sx-lab-grid">
          <div class="sx-proof-sheet sx-reveal" id="sx-sheet">
            <div class="sx-sheet-head"><span>PREFLIGHT / 上架前校对样张</span><b>示例：山野保温杯</b></div>
            <div class="sx-sheet-label"><span>商品标题（60 字符内）</span><span class="sx-count" id="sx-count">72 / 60</span></div>
            <div class="sx-copy-title" id="sx-copy-title" aria-live="polite"></div>
            <div class="sx-price-row">
              <div class="sx-price-box sx-price-input"><small>售价（输入）</small><b>¥129</b></div>
              <div class="sx-price-box" id="sx-price-poster"><small>海报价（取自海报）</small><b id="sx-poster-price">¥109</b></div>
            </div>
            <div class="sx-sheet-facts"><span>类目：家居日用</span><span>文案风格：专业可信</span><span>平台：淘宝 / 抖音 / 小红书</span></div>
            <div class="sx-sheet-actions">
              <button type="button" class="sx-btn sx-btn-primary" id="sx-scan-btn">开始质检</button>
              <button type="button" class="sx-btn-small" id="sx-reset-btn">重置样张</button>
            </div>
            <p class="sx-sheet-result" id="sx-sheet-result">还没质检。点「开始质检」，按真实工作台的 4 条规则先跑一遍这个样张。</p>
            <p class="sx-sheet-note">* 真实工作台共 8 项质检；这里取出最容易踩坑的 4 项做交互小样，按真实阈值模拟。</p>
          </div>
          <div class="sx-rulebox sx-reveal" style="transition-delay:80ms">
            <div class="sx-rulebox-head"><b>合规质检结果</b><span id="sx-rule-summary">待检查 · 4 条规则</span></div>
            <div class="sx-rule-list" id="sx-rule-list">
              ${rulesHtml}
              <div class="sx-rule is-warn">
                <span class="sx-rule-ico">!</span>
                <div class="sx-rule-main"><b>商业合作标注 <em>提醒</em></b><p>小红书 / 抖音若为商业合作，发布时记得标「广告 / 合作」；不阻断导出。</p></div>
              </div>
            </div>
            <p class="sx-rule-note">真实工作台还会检查卖点覆盖、商品一致性、AI 生成标识等，共 8 项；结果随文案修改实时更新。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 05 SOP 操作工单 ────────────────────────────────── -->
    <section class="sx-sec sx-guide" id="sx-guide">
      <div class="sx-wrap">
        <div class="sx-sechead sx-reveal">
          <span class="sx-kicker"><b>05</b>操作工单 · 六步跑完一次上新</span>
          <h2>照着这张工单，<br>把一张白底图变成<em>一套素材</em>。</h2>
          <p>第一遍建议直接用示例保温杯走完，六步大约五分钟；每一步都能停下来改，没有必须一次性通过的流程。</p>
        </div>
        <div class="sx-sop">${sopHtml}</div>
        <div class="sx-sop-foot"><span><b>不用 API Key：</b>文案默认本地模板，图片全部本地合成；接自己的大模型只是可选项。</span><span><b>提示：</b>演示版刷新不保留历史，确认后记得先导出素材包。</span></div>
      </div>
    </section>

    <!-- ── 06 后台工序 ────────────────────────────────────── -->
    <section class="sx-sec sx-build" id="sx-how">
      <div class="sx-wrap">
        <div class="sx-sechead sx-reveal">
          <span class="sx-kicker"><b>06</b>后台工序 · 产品与实现</span>
          <h2>不是把模板套上去，<br>是把一条<em>上新流水线</em>做通。</h2>
          <p>从输入、文案模板、Canvas 图像合成，到规则引擎质检和审核导出，这一版是我一个人从产品定义、界面、提示词到前后端逻辑做出来的可运行原型。</p>
        </div>
        <div class="sx-pipe sx-reveal">${pipeHtml}</div>
        <div class="sx-specs">${specsHtml}</div>
        <div class="sx-stackline">
          <em>做出来的东西</em>
          <span>HTML</span><span>CSS</span><span>Vanilla JavaScript</span><span>Canvas 2D</span><span>SVG</span><span>File / Blob API</span><span>可选 Node 转发</span><span>GitHub Pages</span>
        </div>
      </div>
    </section>

    <!-- ── 07 验收与边界 ──────────────────────────────────── -->
    <section class="sx-sec sx-proof" id="sx-proof">
      <div class="sx-wrap">
        <div class="sx-sechead sx-reveal">
          <span class="sx-kicker"><b>07</b>验收与边界 · 跑过的才算</span>
          <h2>能生成，也知道<br>哪些事<em>不该交给它</em>。</h2>
          <p>下面是我用示例商品「山野 316 不锈钢保温杯 500ml」在工作台里真实点完一遍的结果，以及这一版明确不做的事。</p>
        </div>
        <div class="sx-metrics sx-reveal">
          <div class="sx-metric"><b>16<em>件</em></b><span>一套素材：文案 9 件 + 图片 7 张</span></div>
          <div class="sx-metric"><b>08<em>项</em></b><span>合规质检：规则引擎逐条可追溯</span></div>
          <div class="sx-metric"><b>100<em>%</em></b><span>合成图中商品与原图像素一致率</span></div>
          <div class="sx-metric"><b>750<em>×1000</em></b><span>促销海报尺寸；6 张场景图也可单张导出</span></div>
        </div>
        <div class="sx-proof-grid">
          <div class="sx-check sx-reveal">
            <div class="sx-check-title">实际跑过</div>
            <ul class="sx-check-list">
              <li><span><b>示例保温杯一键生成成功</b>：5 个标题（53 / 57 / 51 / 42 / 59 字符，均在 60 以内）、1 份覆盖 4 个卖点的详情页、2 篇笔记、1 条 6 段脚本。</span></li>
              <li><span><b>图片全部本地合成</b>：6 张场景图 + 1 张 750×1000 海报；极简棚拍、木质桌面、大理石台面、户外、居家、节日六种背景，右下角带「AI生成」。</span></li>
              <li><span><b>合规质检给出可解释结果</b>：7 项通过 + 1 条商业合作提醒；点「加标注」后结果实时更新，提醒不阻断导出。</span></li>
              <li><span><b>每条素材可单独审核</b>：直接可用 / 改后可用 / 不可用；标题可换一条、详情可重新生成、场景图可换一版、单张下载 PNG。</span></li>
              <li><span><b>导出独立 HTML 素材包</b>：文案和图片都在一个文件里，断网也能打开；导出按钮在右上角，生成前是禁用状态。</span></li>
              <li><span><b>纯静态也能跑</b>：没有后端、账号和付费入口；商品图片在浏览器里裁剪与合成，不上传服务器。</span></li>
            </ul>
          </div>
          <div class="sx-limits sx-reveal" style="transition-delay:80ms">
            <div class="sx-limits-title">边界与不能做的事</div>
            <ul class="sx-limit-list">
              <li><b>场景图是本地合成，不是模型画的真实场景</b>抠图、换背景、阴影、反射、海报排版在浏览器 canvas 完成，商品像素保持原样；正式商用更建议把白底主图用实拍原图。</li>
              <li><b>合规检查不是法律意见</b>规则引擎能拦住明确的违规词和格式问题，但代替不了平台审核和人工判断；上线前请按平台最新规则再核对一遍。</li>
              <li><b>文案默认本地模板</b>接大模型是可选能力：需要自己跑 <span class="sx-code">server.js</span> 并配置环境变量；模型输出同样需要人工审核，Demo 顶部会标明当前模式。</li>
              <li><b>演示版没有账号、云端和历史项目</b>刷新或关闭页面后，本次生成结果不会保留；确认后先导出素材包。正式上线需补齐账号体系、素材授权、隐私与内容审核。</li>
              <li><b>示例品牌与商品均为虚构</b>「山野」、示例卖点、价格和文案只用于演示流程，不对应任何真实品牌或商品。</li>
            </ul>
            <p class="sx-limits-foot">素材的最终发布责任仍在商家；工具负责把重复劳动变快，把人该拍板的地方标清楚。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 结尾 ──────────────────────────────────────────── -->
    <section class="sx-final" id="sx-final">
      <div class="sx-wrap">
        <span class="sx-kicker"><b>READY</b>拿一张白底图，先试一套</span>
        <h2>一张白底图，<br>先跑一遍<em>上新流水线</em>。</h2>
        <p>不用注册，打开就是工作台。工作台里有保温杯、精华液、帆布包三个示例，点一下就能看到整套素材长什么样。</p>
        <div class="sx-final-actions">
          <a class="sx-btn sx-btn-primary" href="${SX_STUDIO}" target="_blank" rel="noopener noreferrer">打开工作台试一张 ↗</a>
          <a class="sx-btn sx-btn-ghost" href="#sx-guide">再看一遍操作工单 ↑</a>
        </div>
        <p class="sx-final-note">纯静态 · 商品图不上传 · 文案本地模板 · 无账号 / 无付费</p>
        <div class="sx-final-foot">
          <span>上新工坊 STUDIO / 01 · 电商上新素材本地生成 · 作品集案例</span>
          <nav aria-label="页尾导航">
            <a href="#sx-top">↑ 回到开头</a>
            <a href="${sxEsc(backHref)}">← 返回精选项目</a>
          </nav>
        </div>
      </div>
    </section>

    <dialog class="sx-lightbox" id="sx-lightbox" aria-label="上新工坊真实工作台截图：${SX_SHOTS.length} 张">
      <div class="sx-lb-inner">
        <div class="sx-lb-top"><i></i><i></i><i></i><span>studio.html</span><b>SHOT <span id="sx-lb-index">01 / 06</span></b><button type="button" class="sx-lb-close" aria-label="关闭">×</button></div>
        <div class="sx-lb-body">
          <img alt="">
          <button type="button" class="sx-lb-nav sx-lb-prev" aria-label="上一张">‹</button>
          <button type="button" class="sx-lb-nav sx-lb-next" aria-label="下一张">›</button>
        </div>
        <div class="sx-lb-cap"><small></small><b></b><span></span></div>
      </div>
    </dialog>
  </article>`;
}

/* ── 合规质检台交互 ───────────────────────────────────────── */
function sxWeightedLength(text) {
  let total = 0;
  for (const ch of text) total += /[\x00-\xff]/.test(ch) ? 1 : 2;
  return total;
}

function sxTidyTitle(text) {
  return text.replace(/[ \t]+/g, ' ').replace(/｜\s+/g, '｜').replace(/\s+｜/g, '｜').replace(/\s+/g, ' ').trim();
}

function sxSetupLab(root) {
  const sheet = root.querySelector('#sx-sheet');
  if (!sheet) return;
  const titleEl = root.querySelector('#sx-copy-title');
  const countEl = root.querySelector('#sx-count');
  const posterPriceEl = root.querySelector('#sx-poster-price');
  const posterBox = root.querySelector('#sx-price-poster');
  const scanBtn = root.querySelector('#sx-scan-btn');
  const resetBtn = root.querySelector('#sx-reset-btn');
  const resultEl = root.querySelector('#sx-sheet-result');
  const summaryEl = root.querySelector('#sx-rule-summary');
  const ruleList = root.querySelector('#sx-rule-list');

  const PRICE = 129;
  const INITIAL_TITLE = '全网最低价｜顶级316不锈钢保温杯 500ml 美白养颜 官方正品 限时抢购 第一选择';
  let title = INITIAL_TITLE;
  let posterPrice = 109;
  let scanned = false;
  let scanning = false;
  let scanTimer = null;

  const absRegex = /全网最低价|最低价|顶级|第一选择|第一|国家级/g;
  const medRegex = /美白养颜|美白|养颜|祛斑|抗炎/g;

  const detect = () => {
    const absTerms = [...new Set((title.match(absRegex) || []))];
    const medTerms = [...new Set((title.match(medRegex) || []))];
    const length = sxWeightedLength(title);
    return {
      absolute: absTerms,
      medical: medTerms,
      length,
      lengthOver: length > 60,
      priceBad: posterPrice !== PRICE,
      issues: (absTerms.length ? 1 : 0) + (medTerms.length ? 1 : 0) + (length > 60 ? 1 : 0) + (posterPrice !== PRICE ? 1 : 0),
    };
  };

  const markRules = (key, state, badge, finding, fixLabel) => {
    const row = ruleList.querySelector(`[data-sx-rule="${key}"]`);
    if (!row) return;
    row.className = `sx-rule is-${state}`;
    row.querySelector('.sx-rule-ico').textContent = state === 'pass' ? '✓' : state === 'bad' ? '!' : '·';
    row.querySelector('.sx-rule-main b').innerHTML = `${row.dataset.name || row.querySelector('.sx-rule-main b').childNodes[0].textContent.trim()} <em>${badge}</em>`;
    const p = row.querySelector('.sx-rule-main p');
    p.innerHTML = finding;
    const oldBtn = row.querySelector('.sx-rule-fix');
    if (oldBtn) oldBtn.remove();
    if (fixLabel) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sx-rule-fix';
      btn.textContent = fixLabel;
      btn.addEventListener('click', () => applyFix(key));
      row.appendChild(btn);
    }
  };

  // 把规则名存在 row 上，避免反复 innerHTML 时丢名字
  ruleList.querySelectorAll('[data-sx-rule]').forEach(row => {
    const name = row.querySelector('.sx-rule-main b').childNodes[0].textContent.trim();
    row.dataset.name = name;
  });

  const renderTitle = () => {
    let html = sxEsc(title);
    if (scanned) {
      html = html.replace(/(全网最低价|最低价|顶级|第一选择|美白养颜|美白|养颜|祛斑|抗炎)/g, '<mark>$1</mark>');
    }
    titleEl.innerHTML = html;
  };

  const render = () => {
    const d = detect();
    renderTitle();
    countEl.textContent = `${d.length} / 60`;
    countEl.classList.toggle('over', d.lengthOver);
    posterPriceEl.textContent = `¥${posterPrice}`;
    posterBox.classList.toggle('is-bad', scanned && d.priceBad);
    posterBox.classList.toggle('is-ok', scanned && !d.priceBad);

    if (!scanned) {
      ['absolute', 'medical', 'length', 'price'].forEach(key => {
        markRules(key, 'pending', '待检查', '等待质检', '');
      });
      summaryEl.textContent = '待检查 · 4 条规则 + 1 条提醒';
      resultEl.innerHTML = '还没质检。点「开始质检」，按真实工作台的 4 条规则先跑一遍这个样张。';
      scanBtn.disabled = false;
      scanBtn.className = 'sx-btn sx-btn-primary';
      scanBtn.textContent = scanning ? '质检中…' : '开始质检';
      return;
    }

    const absFinding = d.absolute.length
      ? `命中 <strong>${d.absolute.map(t => `「${t}」`).join('、')}</strong>；绝对化用语不能用于商品标题。`
      : '未发现绝对化用语';
    markRules('absolute', d.absolute.length ? 'bad' : 'pass', d.absolute.length ? '待修改' : '通过', absFinding, d.absolute.length ? '改这条' : '');

    const medFinding = d.medical.length
      ? `家居日用类目出现 <strong>${d.medical.map(t => `「${t}」`).join('、')}</strong>；非美妆类目不能这样宣称功效。`
      : '非美妆类目，未发现功效宣称';
    markRules('medical', d.medical.length ? 'bad' : 'pass', d.medical.length ? '待修改' : '通过', medFinding, d.medical.length ? '改这条' : '');

    const lenFinding = d.lengthOver
      ? `当前 <strong>${d.length}/60</strong> 字符（汉字算 2），超出 ${d.length - 60}；建议压缩到 60 以内。`
      : `当前 ${d.length}/60 字符，未超过 60`;
    markRules('length', d.lengthOver ? 'bad' : 'pass', d.lengthOver ? '待修改' : '通过', lenFinding, d.lengthOver ? '改这条' : '');

    const priceFinding = d.priceBad
      ? `海报价 <strong>¥${posterPrice}</strong>，输入售价 <strong>¥${PRICE}</strong>，两边不一致。`
      : `海报价格与输入售价一致（¥${PRICE}）`;
    markRules('price', d.priceBad ? 'bad' : 'pass', d.priceBad ? '待修改' : '通过', priceFinding, d.priceBad ? '改这条' : '');

    const warnings = 1;
    if (d.issues > 0) {
      summaryEl.textContent = `待修改 ${d.issues} 条 · 提醒 ${warnings} 条`;
      resultEl.innerHTML = `<b>发现 ${d.issues} 条待修改。</b> 点右侧对应的「改这条」；文案或价格一改，这里会实时重算。`;
      scanBtn.disabled = true;
      scanBtn.className = 'sx-btn sx-btn-ghost';
      scanBtn.textContent = `还有 ${d.issues} 条待改`;
    } else {
      summaryEl.textContent = `通过 4 条 · 提醒 ${warnings} 条`;
      resultEl.innerHTML = `<b>4 条规则全部通过。</b> 现在这段标题和标价可以放上货架了；商业合作笔记发布时记得补标注。`;
      scanBtn.disabled = true;
      scanBtn.className = 'sx-btn sx-btn-primary sx-btn-done';
      scanBtn.textContent = '全部通过 ✓';
    }
  };

  const applyFix = (key) => {
    if (key === 'absolute') {
      title = sxTidyTitle(title
        .replace(/全网最低价/g, '日常好价')
        .replace(/最低价/g, '日常好价')
        .replace(/顶级/g, '')
        .replace(/第一选择/g, '省心选择')
        .replace(/国家级/g, ''));
    } else if (key === 'medical') {
      title = sxTidyTitle(title
        .replace(/美白养颜|美白|养颜|祛斑|抗炎/g, '')
        .replace(/功效/g, ''));
    } else if (key === 'length') {
      title = '山野316不锈钢保温杯 500ml 12小时保温 一键开盖';
    } else if (key === 'price') {
      posterPrice = PRICE;
    }
    render();
  };

  scanBtn.addEventListener('click', () => {
    if (scanned || scanning) return;
    scanning = true;
    scanBtn.disabled = true;
    scanBtn.textContent = '质检中…';
    sheet.classList.remove('sx-scanning');
    void sheet.offsetWidth;
    sheet.classList.add('sx-scanning');
    window.clearTimeout(scanTimer);
    scanTimer = window.setTimeout(() => {
      scanning = false;
      scanned = true;
      sheet.classList.remove('sx-scanning');
      render();
    }, 520);
  });

  resetBtn.addEventListener('click', () => {
    window.clearTimeout(scanTimer);
    scanning = false;
    scanned = false;
    title = INITIAL_TITLE;
    posterPrice = 109;
    sheet.classList.remove('sx-scanning');
    render();
  });

  render();
}

function sxBind(article) {
  // 截图画廊灯箱
  const dialog = article.querySelector('#sx-lightbox');
  const img = dialog.querySelector('.sx-lb-body img');
  const capSmall = dialog.querySelector('.sx-lb-cap small');
  const capTitle = dialog.querySelector('.sx-lb-cap b');
  const capDesc = dialog.querySelector('.sx-lb-cap span');
  const indexEl = dialog.querySelector('#sx-lb-index');
  const prevBtn = dialog.querySelector('.sx-lb-prev');
  const nextBtn = dialog.querySelector('.sx-lb-next');
  const closeBtn = dialog.querySelector('.sx-lb-close');
  let current = 0;

  const showShot = (index) => {
    current = (index + SX_SHOTS.length) % SX_SHOTS.length;
    const s = SX_SHOTS[current];
    img.src = sxAsset(`shots/${s.key}.webp`);
    img.alt = s.title;
    capSmall.textContent = s.no;
    capTitle.textContent = s.title;
    capDesc.textContent = s.desc;
    indexEl.textContent = `${String(current + 1).padStart(2, '0')} / ${String(SX_SHOTS.length).padStart(2, '0')}`;
  };

  article.querySelectorAll('[data-sx-index]').forEach(btn => {
    btn.addEventListener('click', () => {
      showShot(Number(btn.getAttribute('data-sx-index')) || 0);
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

  sxSetupLab(article);

  // 滚动出现
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = article.querySelectorAll('.sx-reveal');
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
