/* ─────────────────────────────────────────────────────────────
   咔卡 Kaka · 个人网站里的专属项目页
   只作用于 project.html?id=kaka
   ───────────────────────────────────────────────────────────── */
const KK_DEMO = 'https://kaka-teal-kappa.vercel.app/';
const KK_GITHUB = 'https://github.com/qiulixiang803-web/kaka';
const KK_V = '20261221a';
const kkAsset = (path) => `./assets/kaka/${path}${path.includes('?') ? '&' : '?'}v=${KK_V}`;

const KK_SHOTS = [
  {
    key: 'today', no: '01 / 今日', title: '打开就是一句「今天也好好吃饭」',
    desc: '日期、天气、糯米问候、今日小目标，还有早午晚加餐时间轴。吃过的饭会变成贴纸，排进今天这一页。',
  },
  {
    key: 'confirm', no: '02 / 记一餐', title: '认错了？改一下就好',
    desc: '拍照或只写文字都能记。识别结果能改名、删除、合并、手动添加；每一步都留了改口的机会。',
  },
  {
    key: 'journal', no: '03 / 手帐编辑', title: '拖一拖、转一转、贴上去',
    desc: '贴纸能缩放旋转，配胶带、便签和手写文字；排错了可以撤销，手帐会自动保存。',
  },
  {
    key: 'export', no: '04 / 导出', title: '把这一页带走',
    desc: '整页导出 1080×1920 PNG，或 3:4 分享卡；右下角水印可以自己关掉。',
  },
  {
    key: 'buddy', no: '05 / 饭搭子', title: '糯米会接住你的话',
    desc: '三个性格不同的饭搭子，能陪聊，也能把「我中午吃了牛肉面」写成一张一餐草稿。',
  },
  {
    key: 'team', no: '06 / 小队', title: '互相看见，不比数字',
    desc: '六人小队里打个卡、送朵小花、催一下饭友；比较的是有没有好好吃饭，不是体重和食量。',
  },
];

const KK_STICKERS = [
  { id: 'rice', name: '米饭', file: 'rice.svg' },
  { id: 'tomato-egg', name: '番茄炒蛋', file: 'tomato-egg.svg' },
  { id: 'apple', name: '苹果', file: 'apple.svg' },
  { id: 'cake', name: '蛋糕', file: 'cake.svg' },
  { id: 'salad', name: '沙拉', file: 'salad.svg' },
  { id: 'milk-tea', name: '珍珠奶茶', file: 'milk-tea.svg' },
  { id: 'dumpling', name: '饺子', file: 'dumpling.svg' },
  { id: 'beef-noodle', name: '牛肉面', file: 'beef-noodle.svg' },
];

const KK_GUIDE = [
  {
    no: '1', tag: '打开 · OPEN', title: '打开咔卡，先看到「今日」',
    body: `<p>打开 <strong>kaka-teal-kappa.vercel.app</strong>，顶部会显示「Demo 模式」：不用注册，也不用配任何模型 Key。第一次进入有 3 步引导，可以直接点<span class="kk-ui">跳过</span>。</p>
      <p>底部是<span class="kk-ui">今日</span><span class="kk-ui">手帐</span><span class="kk-ui">小队</span><span class="kk-ui">我的</span>四个入口，中间那颗珊瑚色相机按钮，随时都可以记一餐。</p>`,
    shot: '',
  },
  {
    no: '2', tag: '记一餐 · RECORD', title: '点相机，拍照、选图，或者只写文字',
    body: `<p>点某个餐次的<span class="kk-ui">还没记</span>，或底部相机。拍照 / 从相册选 / 只写文字三种入口——演示时最稳的是<span class="kk-ui">只写文字</span>，也能记下一句完整的一餐。</p>
      <p>在确认页点常吃的<span class="kk-ui">番茄炒蛋</span><span class="kk-ui">米饭</span>，或自己手动添一个；补上餐次、时间、心情、和谁、在哪，按<span class="kk-ui">记下来</span>。</p>`,
    shot: 'record',
  },
  {
    no: '3', tag: '改一改 · CHECK', title: '认错了就改，没认出来也能记',
    body: `<p>有照片时，咔卡会先给出识别结果。认错了点铅笔改名，多认的点垃圾桶删除，同一样东西能合并；识别为空也能保留手写的那一份。</p>
      <p>保存后会看到一句「贴好啦」，点<span class="kk-ui">去手帐摆一摆</span>，这顿饭就会变成贴纸落进今天的手帐页。</p>`,
    shot: 'confirm',
  },
  {
    no: '4', tag: '贴手帐 · STICK', title: '像摆弄纸质手帐一样，随便贴',
    body: `<p>在手帐编辑器里，贴纸可以拖动、缩放、旋转，也能叠放。底部工具栏能加<span class="kk-ui">贴纸</span><span class="kk-ui">文字</span><span class="kk-ui">胶带</span><span class="kk-ui">便签</span><span class="kk-ui">背景</span><span class="kk-ui">边框</span>。</p>
      <p>选中一个元素后，可以上移、下移、置顶、复制、锁定、改字、删除；左上角撤销 / 重做兜底，排版会自己保存。</p>`,
    shot: 'journal',
  },
  {
    no: '5', tag: '导出 · EXPORT', title: '把这一页带走，发哪儿都行',
    body: `<p>点右上角<span class="kk-ui">导出</span>，可以整页导出 <strong>1080×1920 PNG</strong>，或发一张 <strong>3:4 分享卡</strong>；右下角「咔卡 Kaka」水印也能自己关掉。</p>
      <p>「月册 PDF」目前标注为「即将上线」。设置里还可以把全部演示数据导出成 JSON 备份，或一键清空。</p>`,
    shot: 'export',
  },
  {
    no: '6', tag: '搭子和小队 · TOGETHER', title: '不想一个人记，就喊上饭搭子',
    body: `<p>今日页点糯米卡片，或相机旁的<span class="kk-ui">和糯米说一句</span>，进入搭子聊天。糯米、阿盐、沈叙三种性格，快捷指令有「帮我记一餐」「今天好累」「夸夸我」。</p>
      <p>小队页有 6 人示例小队，也可以输入口令 <code>KAKA88</code> 加入、或自己创建；每天打卡、送花、催一下饭友。排行榜可以隐藏我的排名。</p>`,
    shot: 'buddy',
  },
];

const KK_FEATURES = [
  {
    icon: 'tomato-egg.svg', title: '一条很轻的记录线', tag: 'RECORD · 三步内记完',
    body: `<p>拍照 / 相册 / 只写文字三种入口；识别结果可以<strong>改名、删除、合并、手动添加</strong>。识别超时、校验失败，或根本没配 Key，就自动退回本地兜底，流程不会卡住。</p>
      <p>没有连续打卡惩罚，也没有「断签」提醒。想记就记，忘了就忘了。</p>`,
    foot: '每一步都能改，也都可以不做。',
  },
  {
    icon: 'cake.svg', title: '从照片到一张白边贴纸', tag: 'CUTOUT · 三级兜底',
    body: `<p>抠图按三级走：<strong>服务端 remove.bg → 浏览器 @imgly 背景移除 → 圆角裁切</strong>，一层不行就退下一层。还有橡皮擦、恢复笔和撤销，边缘自己修。</p>
      <p>抠完加一圈白边，像真正的手帐贴纸；落进页面时带一点弹下来的动效。</p>`,
    foot: '一级不行退下一级，不把人卡在半路。',
  },
  {
    icon: 'apple.svg', title: '手帐编辑器，真的能排版', tag: 'JOURNAL · react-konva',
    body: `<p>贴纸可拖动、缩放、旋转、调层级；有 <strong>8 款胶带、5 色便签、18 个装饰、6 款纸 + 12 色 + 自定义背景、4 款边框、3 个模板</strong>；支持 50 步撤销和 1 秒防抖自动保存。</p>
      <p>日 / 周 / 月三种手帐周期；整页导出 1080×1920 PNG 和 1080×1440 分享卡。</p>`,
    foot: '不是把贴纸摆上去，是让你真的能排一页。',
  },
  {
    icon: 'milk-tea.svg', title: '搭子、小队与「不评判」红线', tag: 'TOGETHER · RED LINE',
    body: `<p>3 个饭搭子 × 6 类意图 × 4 个时段；有模型就接真实接口，没有就本地规则兜底。回复会过输出过滤：<strong>≤60 字、≤1 个问题</strong>，不给营养建议；安全模式直接转 12356 / 120 / 110。</p>
      <p>小队 3–8 人、6 位口令、可隐藏排名；比较的是打卡和鼓励，不是体重和食量。文案检查脚本会直接拦住「热量 / 超标 / 胖瘦」这类词。</p>`,
    foot: '不算热量、不打分、不排名，是写进代码的红线。',
  },
];

const KK_PIPE = ['拍一张 / 写一句', '识别食物', '确认改名', '抠成贴纸', '修边', '贴进手帐', '导出分享', '小队见证'];

function kkEsc(str) {
  return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function kkPageTemplate(backHref) {
  const shotsHtml = KK_SHOTS.map((s, i) => {
    const src = kkAsset(`shots/${s.key}.webp`);
    return `
      <article class="kk-shot-card kk-reveal" style="transition-delay:${i * 55}ms">
        <button type="button" class="kk-shot-btn" data-kk-full="${kkEsc(src)}" data-kk-title="${kkEsc(`${s.no} · ${s.title}`)}" data-kk-cap="${kkEsc(s.desc)}" aria-label="放大查看：${kkEsc(s.title)}">
          <span class="kk-shot-frame"><img src="${src}" alt="${kkEsc(s.title)}的真实界面截图" loading="lazy" decoding="async" width="390" height="844"></span>
          <span class="kk-shot-zoom" aria-hidden="true">点图放大 ↗</span>
        </button>
        <div class="kk-shot-cap">
          <span class="no">${s.no}</span>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
        </div>
      </article>`;
  }).join('');

  const trayHtml = KK_STICKERS.map(s => `
    <button type="button" class="kk-sticker-btn" data-kk-sticker="${s.id}">
      <img src="${kkAsset(`stickers/${s.file}`)}" alt="" width="46" height="46">
      <span>${s.name}</span>
    </button>`).join('');

  const guideHtml = KK_GUIDE.map((g, i) => `
    <article class="kk-step-card kk-reveal" style="transition-delay:${i * 50}ms">
      <div class="kk-step-main">
        <div class="kk-step-top"><span class="kk-step-no">${g.no}</span><span class="kk-step-tag">${g.tag}</span></div>
        <h3>${g.title}</h3>
        ${g.body}
      </div>
      ${g.shot ? `<span class="kk-mini-shot"><img src="${kkAsset(`shots/${g.shot}.webp`)}" alt="${kkEsc(g.title)}的真实界面截图" loading="lazy" decoding="async" width="82" height="178"></span>` : ''}
    </article>`).join('');

  const featuresHtml = KK_FEATURES.map((f, i) => `
    <article class="kk-feature kk-reveal" style="transition-delay:${i * 55}ms">
      <div class="kk-feature-top">
        <span class="kk-feature-icon"><img src="${kkAsset(`stickers/${f.icon}`)}" alt="" width="40" height="40"></span>
        <div><h3>${f.title}</h3><span class="kk-feature-tag">${f.tag}</span></div>
      </div>
      ${f.body}
      <span class="kk-feature-foot">${f.foot}</span>
    </article>`).join('');

  const pipeHtml = KK_PIPE.map((p, i) => `
    <span class="kk-pipe-step"><b>${String(i + 1).padStart(2, '0')}</b>${p}</span>${i < KK_PIPE.length - 1 ? '<span class="kk-pipe-arrow" aria-hidden="true">→</span>' : ''}`).join('');

  const stickerUrl = (name) => kkAsset(`stickers/${name}`);

  return `
  <article class="kk" id="kk-top">
    <!-- ── Hero ─────────────────────────────────────────── -->
    <section class="kk-hero" id="kk-hero">
      <div class="kk-dots" aria-hidden="true"></div>
      <div class="kk-wrap">
        <div class="kk-topbar">
          <a class="kk-back" href="${kkEsc(backHref)}">← 返回精选项目</a>
          <span class="kk-casecode">CASE STUDY <b>· 05</b> / 咔卡 KAKA</span>
        </div>
        <div class="kk-hero-grid">
          <div class="kk-hero-copy">
            <span class="kk-eyebrow">AI 产品 / 生活记录 · 在线可玩</span>
            <h1 class="kk-logo">咔卡 <span>Kaka</span></h1>
            <p class="kk-tagline">拍一张，<br><em>贴一页。</em></p>
            <p class="kk-lead">一本只记录、不评判的饮食手帐。把每餐拍成带白边的贴纸，拖进自己的手帐页；不算卡路里，不打分，也不催你打卡。</p>
            <div class="kk-hero-actions">
              <a class="kk-btn kk-btn-primary" href="${KK_DEMO}" target="_blank" rel="noopener noreferrer">打开咔卡，贴一页 ↗</a>
              <a class="kk-btn kk-btn-ghost" href="#kk-try">先试贴一页 ↓</a>
              <a class="kk-btn kk-btn-text" href="${KK_GITHUB}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
            <p class="kk-hero-tip">Demo 模式免注册 · 数据存在当前浏览器 · 请只记演示内容</p>
            <div class="kk-stats">
              <div class="kk-stat"><b>00</b><span>热量数字</span></div>
              <div class="kk-stat"><b>03</b><span>饭搭子角色</span></div>
              <div class="kk-stat"><b>12</b><span>种子贴纸</span></div>
              <div class="kk-stat"><b>24/24</b><span>端到端验收</span></div>
            </div>
          </div>

          <div class="kk-hero-stage" aria-label="咔卡的手帐页、今日页和贴纸">
            <div class="kk-stage-blob" aria-hidden="true"></div>
            <div class="kk-journal-card">
              <img src="${kkAsset('journal-page.webp')}" alt="咔咔手帐页的真实截图：沙拉、苹果、番茄炒蛋和蛋糕贴纸" width="740" height="1308">
              <span class="kk-tape" aria-hidden="true"></span>
            </div>
            <div class="kk-phone-today">
              <div class="kk-phone-screen"><img src="${kkAsset('shots/today.webp')}" alt="咔卡今日页真实截图：小番茄，今天也好好吃饭" width="390" height="844"></div>
            </div>
            <span class="kk-float-sticker kk-fs-tomato" aria-hidden="true"><img src="${stickerUrl('tomato-egg.svg')}" alt=""></span>
            <span class="kk-float-sticker kk-fs-apple" aria-hidden="true"><img src="${stickerUrl('apple.svg')}" alt=""></span>
            <span class="kk-float-sticker kk-fs-cake" aria-hidden="true"><img src="${stickerUrl('cake.svg')}" alt=""></span>
            <aside class="kk-hero-note">
              <span>KAKA'S LITTLE RULE</span>
              <p>今天吃了什么，<br>比「该不该吃」<br>更重要。</p>
            </aside>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 01 为什么 ──────────────────────────────────────── -->
    <section class="kk-sec kk-why" id="kk-why">
      <div class="kk-wrap">
        <div class="kk-why-grid">
          <div class="kk-why-copy kk-reveal">
            <span class="kk-eyebrow">01 / 起点 · 为什么做咔卡</span>
            <h2>记录一旦变成考核，<br><em>就没人愿意记了。</em></h2>
            <p>大部分饮食 App 假设你需要被管；咔卡假设你只是想留下点什么。称重、查库、填热量，三天之后，吃饭前先算数，记完还有一条「今日超标」。</p>
            <p>问题是：<strong>被数字评判的记录，很难坚持。</strong>真正能坚持的，是拍一张、贴上去、翻页时觉得「这周吃得还挺像样」。所以咔卡从设计上就拿掉了三样东西，留下拍照、抠成贴纸、自由排版、导出分享卡，再加一个只会说人话的饭搭子和一个互相见证的小队。</p>
            <div class="kk-why-quote">「只记录事实，不计算数值，不评判。」<br>这不是一句标语，是咔卡第一行代码的边界。</div>
          </div>
          <div class="kk-rules kk-reveal" style="transition-delay:80ms">
            <span class="kk-tape kk-tape--matcha kk-rules-tape" aria-hidden="true"></span>
            <div class="kk-rule-card"><span class="kk-rule-icon">✕</span><b>不算卡路里</b><span>没有热量、克数、超标提醒，也没有「今天还能吃多少」。</span></div>
            <div class="kk-rule-card"><span class="kk-rule-icon">✕</span><b>不打分</b><span>没有绿黄红评分，不把一顿饭写成「好」或「坏」。</span></div>
            <div class="kk-rule-card"><span class="kk-rule-icon">✕</span><b>不排名</b><span>小队只互相见证和鼓励，不比较体重、食量，也不做断签惩罚。</span></div>
            <p class="kk-rules-foot"><b>不是口号：</b>仓库里有文案检查脚本；界面里出现「热量 / 超标 / 胖瘦」这类词会直接报错。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 02 真实截图 ────────────────────────────────────── -->
    <section class="kk-sec kk-gallery" id="kk-look">
      <div class="kk-wrap">
        <div class="kk-gallery-head">
          <div class="kk-sechead kk-reveal">
            <span class="kk-eyebrow kk-eyebrow--matcha">02 / 翻手帐 · 真实的界面</span>
            <h2>不是概念图，<br>是能点出来的手帐。</h2>
            <p>下面每一张，都来自真实运行的咔卡 Demo：有今天的饭、贴好的手帐、搭子的回话和小队。点任意一张可以放大看细节。</p>
          </div>
          <span class="kk-stamp kk-reveal">100% 真实界面截图</span>
        </div>
        <div class="kk-shot-grid">${shotsHtml}</div>
        <p class="kk-gallery-foot">卡片里是真实截图（含演示数据）；点开任意一张，看它原本的样子。</p>
      </div>
    </section>

    <!-- ── 03 试贴一页 ────────────────────────────────────── -->
    <section class="kk-sec kk-try" id="kk-try">
      <div class="kk-wrap">
        <div class="kk-sechead kk-reveal">
          <span class="kk-eyebrow kk-eyebrow--butter">03 / 动手贴一贴 · 交互小样</span>
          <h2>别只看，<br>来贴一页试试。</h2>
          <p>点下面的食物贴纸，它们会落到右边的纸上；按住贴纸可以拖动，点右上角 × 收起。纸张也能换。这里用的是咔卡真实的种子贴纸。</p>
        </div>
        <div class="kk-try-grid">
          <div class="kk-tray kk-reveal">
            <div class="kk-tray-head">
              <h3>挑几张喜欢的贴纸</h3>
              <p>不用登录，不用上传照片。点一下，先感受把一餐饭贴进纸里的手感。</p>
            </div>
            <div class="kk-sticker-tray" role="group" aria-label="选择要贴的食物贴纸">${trayHtml}</div>
            <div class="kk-tray-actions">
              <button type="button" class="kk-btn-small" id="kk-paper-btn">换一张纸 ↻</button>
              <button type="button" class="kk-btn-small" id="kk-reset-btn">清空重贴</button>
              <span class="kk-play-count" id="kk-play-count" aria-live="polite">纸上已贴 3 张</span>
            </div>
            <p class="kk-tray-tip"><b>玩法：</b>点贴纸添加，按住纸上的贴纸拖动。这是用真实种子贴纸做的小样；完整版可以保存、换背景、贴胶带，再导出成分享卡。</p>
          </div>
          <div class="kk-play kk-reveal" style="transition-delay:80ms">
            <div class="kk-play-paper" id="kk-play-paper">
              <p class="kk-play-title">12月21日 星期一</p>
              <span class="kk-play-tape" aria-hidden="true"></span>
              <p class="kk-play-note">今天也<br>好好吃饭</p>
              <span class="kk-play-watermark">咔卡 Kaka</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 04 手帐说明书 ──────────────────────────────────── -->
    <section class="kk-sec kk-guide" id="kk-guide">
      <div class="kk-wrap">
        <div class="kk-sechead kk-reveal">
          <span class="kk-eyebrow kk-eyebrow--taro">04 / 手帐说明书 · 五分钟上手</span>
          <h2>六步，把一顿饭<br>贴进手帐。</h2>
          <p>照着做一遍，就能摸到咔卡最重要的几件事：记一餐、改一张贴纸、排一页手帐、导出一张图，再和搭子、小队说句话。</p>
        </div>
        <div class="kk-guide-grid">${guideHtml}</div>
        <div class="kk-tips kk-reveal">
          <div class="kk-tip"><b>只写文字也算记录</b><span>不想拍照时，写一句「番茄炒蛋盖饭」也能记；不必为了记录去摆盘。</span></div>
          <div class="kk-tip"><b>贴纸随时能改</b><span>认错了改个名，位置不对拖一拖；撤销键会帮你兜底，排版也会自动保存。</span></div>
          <div class="kk-tip"><b>不想聊就不聊</b><span>搭子不会追着你问，数据可以导出或清空；你的饭，只属于你。</span></div>
        </div>
      </div>
    </section>

    <!-- ── 05 背后怎么做 ──────────────────────────────────── -->
    <section class="kk-sec kk-build" id="kk-how">
      <div class="kk-wrap">
        <div class="kk-sechead kk-reveal">
          <span class="kk-eyebrow kk-eyebrow--matcha">05 / 背后的手帐 · 产品与实现</span>
          <h2>不是把饭拍下来就完了，<br>是把整条链路做轻。</h2>
          <p>从照片识别、抠图成贴纸、手帐编辑器，到搭子、小队与安全边界，这一版是我一个人从产品定义、界面、提示词到前后端实现做出来的可交互原型。</p>
        </div>
        <div class="kk-features">${featuresHtml}</div>
        <div class="kk-pipe kk-reveal">
          <div class="kk-pipe-head">
            <h3>一顿饭，变成一页手帐</h3>
            <small>ONE MEAL · EIGHT LITTLE STEPS</small>
          </div>
          <div class="kk-pipe-track">${pipeHtml}</div>
          <div class="kk-stackline">
            <em>做出来的东西</em>
            <span>Next.js</span><span>React</span><span>TypeScript</span><span>Tailwind CSS</span><span>shadcn/ui</span><span>Dexie (IndexedDB)</span><span>Zustand</span><span>react-konva</span><span>Vitest</span><span>Playwright</span><span>PWA</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 06 验收与边界 ──────────────────────────────────── -->
    <section class="kk-sec kk-proof" id="kk-proof">
      <div class="kk-wrap">
        <div class="kk-sechead kk-reveal">
          <span class="kk-eyebrow">06 / 验收与边界 · 跑过的才算</span>
          <h2>能贴，也能说清<br>现在不能做什么。</h2>
          <p>这不是几张好看的界面图：从识别、抠图、手帐编辑到导出，我都用真实接口和真实浏览器逐项跑过；不能做的，也一起写在这里。</p>
        </div>
        <div class="kk-proof-nums kk-reveal">
          <div class="kk-proof-num"><b>24<small>/24</small></b><span>端到端冒烟逐项通过（引导、记录、抠图、编辑、导出、搭子、小队）</span></div>
          <div class="kk-proof-num"><b>00</b><span>热量数字与「超标」提醒；文案检查脚本守住红线</span></div>
          <div class="kk-proof-num"><b>1080<small>×1920</small></b><span>整页 PNG 导出的实测尺寸；分享卡为 3:4</span></div>
          <div class="kk-proof-num"><b>390<small>×844</small></b><span>手机窗口跑通全流程，没有横向滚动</span></div>
        </div>
        <div class="kk-proof-grid">
          <div class="kk-check-card kk-reveal">
            <div class="kk-check-title">真的跑通了</div>
            <ul class="kk-check-list">
              <li><span><b>完整记录链路</b>：引导 → 选图 → 识别 → 确认改名 → 抠图 → 修边 → 贴纸 → 手帐 → 导出，Playwright 冒烟 24 项通过。</span></li>
              <li><span><b>识别结果都能改</b>：改名、删除、合并、手动添加；识别为空也能点「记下来」。</span></li>
              <li><span><b>手帐排版不会白排</b>：拖动、缩放、旋转、层级、复制、锁定、删除、撤销 / 重做；刷新后排版仍保留。</span></li>
              <li><span><b>导出是真的图片</b>：PNG 头校验为 1080×1920；3:4 分享卡独立导出；水印可关。</span></li>
              <li><span><b>搭子有边界</b>：三个角色语气不同；输出过滤 ≤60 字、≤1 个问题；安全词直接给出 12356 / 120 / 110。</span></li>
              <li><span><b>小队不比数字</b>：只显示打卡、鼓励和记录；体重是默认关闭的私密模块，不参与排名。</span></li>
              <li><span><b>数据在本地</b>：图片以 Blob 存 IndexedDB，结构化数据存 localStorage；设置里可导出 JSON 或清空。</span></li>
            </ul>
          </div>
          <div class="kk-bound kk-reveal" style="transition-delay:80ms">
            <div class="kk-bound-title">现在还不能做什么</div>
            <p class="kk-bound-sub">先把边界写在前面，比假装它已经完美更重要。</p>
            <ul class="kk-bound-list">
              <li><b>它是 Demo，不是云服务</b>没有账号体系和跨设备同步；示教数据只保存在当前浏览器，换设备或清除站点数据会丢，记得先导出 JSON。</li>
              <li><b>不配 Key 是 Demo 模式</b>识别和聊天会走本地兜底，效果比真实模型朴素；配了 Key 才会调用真实视觉 / 对话接口。</li>
              <li><b>抠图有许可证与网络依赖</b>浏览器抠图依赖 @imgly/background-removal（AGPL-3.0），首次使用要从 CDN 下载模型；商用前需购买授权或换成服务端方案。</li>
              <li><b>不是医疗或营养建议</b>咔卡只记录吃了什么，不判断「该不该吃」，也不计算热量或给出营养诊断；饮食或情绪困扰请找专业医生 / 心理咨询师。</li>
            </ul>
            <p class="kk-bound-foot">上线为公开产品前，还需要补：真实账号与数据权利、内容审核、未成年人模式、危机干预闭环、隐私政策与合规评估。它现在适合用来感受「不被数字评判的记录」是什么样子。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 结尾 ──────────────────────────────────────────── -->
    <section class="kk-final" id="kk-final">
      <div class="kk-wrap">
        <div class="kk-final-doodle" aria-hidden="true">
          <img src="${stickerUrl('apple.svg')}" alt="">
          <img src="${stickerUrl('tomato-egg.svg')}" alt="">
          <img src="${stickerUrl('cake.svg')}" alt="">
        </div>
        <span class="kk-eyebrow kk-eyebrow--butter">今天也好好吃饭</span>
        <h2>拍一张，<em>贴一页。</em></h2>
        <p>不用注册，打开就是 Demo 模式。先记一餐，把它剪成一张贴纸，贴进今天的手帐里。</p>
        <div class="kk-final-actions">
          <a class="kk-btn kk-btn-primary" href="${KK_DEMO}" target="_blank" rel="noopener noreferrer">打开咔卡，贴一页 ↗</a>
          <a class="kk-btn kk-btn-ghost" href="#kk-guide">再看一遍怎么用 ↑</a>
        </div>
        <p class="kk-final-note">Demo 模式 · 不计算热量 · 数据只存在当前浏览器 · 请只记演示内容</p>
        <div class="kk-final-foot">
          <span>咔卡 Kaka · 一个只记录、不评判的饮食手帐 · 作品集案例</span>
          <nav aria-label="页尾导航">
            <a href="#kk-top">↑ 回到开头</a>
            <a href="${kkEsc(backHref)}">← 返回精选项目</a>
          </nav>
        </div>
      </div>
    </section>

    <dialog class="kk-lightbox" id="kk-lightbox" aria-label="咔卡真实界面截图放大查看">
      <div class="kk-lightbox-inner">
        <button type="button" class="kk-lightbox-close" aria-label="关闭">×</button>
        <img alt="">
        <div class="kk-lightbox-cap"><b></b><span></span></div>
      </div>
    </dialog>
  </article>`;
}

function kkSetupPlay(root) {
  const paper = root.querySelector('#kk-play-paper');
  if (!paper) return;
  const countEl = root.querySelector('#kk-play-count');
  const stickerMap = Object.fromEntries(KK_STICKERS.map(s => [s.id, s]));
  const paperClasses = ['', 'paper-grid', 'paper-kraft', 'paper-pink'];
  const slots = [
    { x: 50, y: 24, r: -3 }, { x: 20, y: 45, r: 5 }, { x: 78, y: 59, r: -5 },
    { x: 42, y: 47, r: 4 }, { x: 67, y: 27, r: 7 }, { x: 80, y: 40, r: -6 },
    { x: 35, y: 66, r: -4 }, { x: 56, y: 68, r: 5 },
  ];
  const initial = [
    { id: 'apple', x: 51, y: 24, r: -5 },
    { id: 'tomato-egg', x: 20, y: 44, r: 5 },
    { id: 'cake', x: 78, y: 60, r: -4 },
  ];
  let count = 0;
  let z = 4;
  let paperIndex = 0;
  let topEl = null;

  const updateCount = () => { if (countEl) countEl.textContent = `纸上已贴 ${count} 张`; };
  const setTop = (el) => {
    if (topEl) topEl.classList.remove('is-top');
    topEl = el;
    if (el) el.classList.add('is-top');
  };

  const addSticker = (id, x, y, r, isInitial = false) => {
    const sticker = stickerMap[id];
    if (!sticker) return;
    if (x === undefined) {
      const slot = slots[count % slots.length];
      x = Math.max(12, Math.min(88, slot.x + (Math.random() * 8 - 4)));
      y = Math.max(14, Math.min(78, slot.y + (Math.random() * 6 - 3)));
      r = slot.r + (Math.random() * 8 - 4);
    }
    const el = document.createElement('div');
    el.className = 'kk-placed' + (isInitial ? '' : ' pop');
    el.dataset.id = id;
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', `${sticker.name} 贴纸，可拖动`);
    el.style.left = `${x}%`;
    el.style.top = `${y}%`;
    el.style.transform = `translate(-50%, -50%) rotate(${r}deg)`;
    el.innerHTML = `<img src="${kkAsset(`stickers/${sticker.file}`)}" alt="${sticker.name}" draggable="false"><button type="button" class="kk-remove" aria-label="收起 ${sticker.name}">×</button>`;

    let drag = null;
    el.addEventListener('pointerdown', (event) => {
      if (event.target.closest('.kk-remove')) return;
      if (event.button !== undefined && event.button !== 0) return;
      const rect = el.getBoundingClientRect();
      drag = {
        id: event.pointerId,
        ox: event.clientX - (rect.left + rect.width / 2),
        oy: event.clientY - (rect.top + rect.height / 2),
      };
      try { el.setPointerCapture(event.pointerId); } catch (_) {}
      el.style.zIndex = String(++z);
      el.classList.remove('pop');
      setTop(el);
      event.preventDefault();
    });
    el.addEventListener('pointermove', (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      const pr = paper.getBoundingClientRect();
      const er = el.getBoundingClientRect();
      const halfW = er.width / 2;
      const halfH = er.height / 2;
      const cx = event.clientX - drag.ox - pr.left;
      const cy = event.clientY - drag.oy - pr.top;
      const px = Math.max(halfW * 0.55, Math.min(pr.width - halfW * 0.55, cx));
      const py = Math.max(halfH * 0.55, Math.min(pr.height - halfH * 0.55, cy));
      el.style.left = `${(px / pr.width) * 100}%`;
      el.style.top = `${(py / pr.height) * 100}%`;
    });
    const endDrag = (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      drag = null;
      try { el.releasePointerCapture(event.pointerId); } catch (_) {}
    };
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);

    el.querySelector('.kk-remove').addEventListener('click', (event) => {
      event.stopPropagation();
      el.remove();
      count = Math.max(0, count - 1);
      if (topEl === el) topEl = null;
      updateCount();
    });

    paper.appendChild(el);
    count += 1;
    updateCount();
    if (!isInitial) setTop(el);
  };

  const reset = () => {
    paper.querySelectorAll('.kk-placed').forEach(el => el.remove());
    count = 0;
    z = 4;
    topEl = null;
    initial.forEach(s => addSticker(s.id, s.x, s.y, s.r, true));
    paper.classList.remove('paper-grid', 'paper-kraft', 'paper-pink');
    paperIndex = 0;
    updateCount();
  };

  root.querySelectorAll('[data-kk-sticker]').forEach(btn => {
    btn.addEventListener('click', () => addSticker(btn.getAttribute('data-kk-sticker')));
  });
  root.querySelector('#kk-paper-btn')?.addEventListener('click', () => {
    paper.classList.remove(...paperClasses.filter(Boolean));
    paperIndex = (paperIndex + 1) % paperClasses.length;
    if (paperClasses[paperIndex]) paper.classList.add(paperClasses[paperIndex]);
  });
  root.querySelector('#kk-reset-btn')?.addEventListener('click', reset);
  reset();
}

function kkBind(article) {
  // 截图放大
  const dialog = article.querySelector('#kk-lightbox');
  const dialogImg = dialog.querySelector('img');
  const dialogTitle = dialog.querySelector('.kk-lightbox-cap b');
  const dialogCap = dialog.querySelector('.kk-lightbox-cap span');
  const closeBtn = dialog.querySelector('.kk-lightbox-close');
  article.querySelectorAll('[data-kk-full]').forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-kk-full');
      if (!src) return;
      dialogImg.src = src;
      dialogImg.alt = btn.getAttribute('data-kk-title') || '咔卡真实界面截图';
      dialogTitle.textContent = btn.getAttribute('data-kk-title') || '';
      dialogCap.textContent = btn.getAttribute('data-kk-cap') || '';
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });
  });
  closeBtn.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => { dialogImg.removeAttribute('src'); });

  kkSetupPlay(article);

  // 滚动出现
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = article.querySelectorAll('.kk-reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -5% 0px' });
  items.forEach(el => io.observe(el));
}

function applyKaka(main, generic) {
  const backHref = generic.querySelector('.detail-back')?.getAttribute('href') || './projects.html?selected=kaka';
  main.classList.add('kaka-mode');
  document.body.classList.add('kaka-body');
  const flow = main.querySelector('.archive-flow');
  if (!flow) return;
  flow.innerHTML = kkPageTemplate(backHref);
  document.title = '咔卡 Kaka · 饮食手帐 · 精选项目';
  document.documentElement.classList.remove('kaka-loading');
  kkBind(flow.querySelector('.kk'));

  const header = main.querySelector(':scope > header');
  if (header) {
    const syncHeader = () => header.classList.toggle('kk-scrolled', window.scrollY > 8);
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }
}

function bootKaka() {
  const id = new URLSearchParams(location.search).get('id');
  if (id !== 'kaka') {
    document.documentElement.classList.remove('kaka-loading');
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
    applyKaka(main, generic);
    return true;
  };
  if (tryApply()) return;
  const observer = new MutationObserver(() => {
    if (tryApply()) observer.disconnect();
  });
  observer.observe(root, { childList: true, subtree: true });
  window.setTimeout(() => {
    if (!tryApply()) document.documentElement.classList.remove('kaka-loading');
  }, 8000);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootKaka, { once: true });
else bootKaka();
