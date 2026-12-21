/* ─────────────────────────────────────────────────────────────
   证目 · 律所诉讼证据与策略工作台 · 专属项目详情页
   案卷 / 法条 / 朱批 风格；只作用于 project.html?id=litigation
   ───────────────────────────────────────────────────────────── */
const ZM_DEMO = 'https://qiulixiang803-web.github.io/litigation-workbench/';
const ZM_GITHUB = 'https://github.com/qiulixiang803-web/litigation-workbench';
const ZM_V = '20261222c';
const zmAsset = (path) => `./assets/litigation/${path}?v=${ZM_V}`;

const ZM_SHOTS = [
  { key: 'home', label: '案件首页', tag: '01 / 案件', title: '最近开庭：明天 09:30', desc: '首页第一屏先看最近开庭与待办；案件按律所统一归档，待质证、需补强、不利点一眼可见。' },
  { key: 'new', label: '新建案件', tag: '02 / 收案', title: '用大白话填案情，建案并上传', desc: '填案由、我方地位与目标、归档部门与团队、举证期限和案件事实。' },
  { key: 'mask', label: '本机脱敏', tag: '03 / 脱敏', title: '上传后先脱敏，默认全部遮盖', desc: '识别姓名、身份证号、手机号、住址、银行账号；支持掩码、代号、泛化，脱敏后可预览、可对照原文。' },
  { key: 'search', label: '证据库检索', tag: '04 / 证据', title: '搜「还款」，命中 3 份证据', desc: '按案件、证据类型、提交方和「仅看庭前新增」筛选；每条证据标注脱敏状态与质证状态。' },
  { key: 'timeline', label: '案件时间线', tag: '05 / 时间', title: '10 个节点，逐项挂回证据', desc: '时间线按案件生成，节点关联证据编号；陈述冲突、证据突袭会单独标记。' },
  { key: 'chain', label: '证据链', tag: '06 / 链路', title: '待证主张与证据，自动匹配', desc: '已具备 / 需补强一眼看清；缺证据给补强建议，证据目录使用同一套编号。' },
  { key: 'rush', label: '录入对方新证据', tag: '07 / 临庭', title: '对方新证据也先脱敏再录入', desc: '示例：被告补充证据（证人证言）PDF，提交方对方，收到时间 2026-11-22 18:40。' },
  { key: 'respond', label: '庭前应对方案', tag: '08 / 应对', title: '逾期 4 天 + 三性质证 + 策略影响', desc: '按举证期限自动判断逾期，生成程序应对与真实性、合法性、关联性初稿，并重算主张受影响程度。' },
  { key: 'respond2', label: '策略调整', tag: '09 / 调整', title: '策略调整，对比上一轮', desc: '逐项标出新增、调整、不变，并列出开庭前要做的事；全程标注待律师核对。' },
  { key: 'risk', label: '不利点排查', tag: '10 / 排查', title: '把不利点单独列出，不藏在最后', desc: '从已上传材料里找对己方不利的内容，标风险等级、来源证据和应对建议。' },
  { key: 'report', label: '策略报告', tag: '11 / 报告', title: '脱敏后的庭审策略报告', desc: '汇总争议焦点、攻防策略、证据链、质证意见、证据目录、时间线与不利点，供团队讨论。' },
  { key: 'web-respond', label: '网页版', tag: '12 / 网页版', title: '网页版：庭前应对同屏展开', desc: '同一套数据在网页端展开，逾期判断、三性质证、策略影响和开庭前清单都在一页。', wide: true },
];

const ZM_STEPS = [
  {
    no: '01', title: '案件首页与新建', sub: '先看最近开庭与待办', shot: 'home', actor: '律师', tone: 'me',
    body: '登录律所空间后，案件按「律所 → 部门 → 案件」统一归档。首页第一屏先显示最近开庭的案件、时间与法院，把待质证、需补强、不利点放在一起；点「＋ 新建」用大白话填案由、诉求、举证期限和事实，就能建案并上传材料。',
    out: '案件编号 CASE-2026-001 · 开庭提醒 · 待办数量'
  },
  {
    no: '02', title: '上传材料，先脱敏', sub: '敏感信息默认全部遮盖', shot: 'mask', actor: '系统 · 本机', tone: 'ai',
    body: '上传材料后，系统先识别姓名、身份证号、手机号、住址、银行账号等敏感信息，默认全部遮盖；可切换掩码、代号、泛化三种方式，也能逐类开关。下方是脱敏后预览，可随时切回原文对照；原文仅在本机加密留存，送入后续分析的是脱敏文本。',
    out: '识别结果 · 脱敏后预览 · 原文对照'
  },
  {
    no: '03', title: '证据库检索', sub: '按案件、类型、提交方筛选', shot: 'search', actor: '律师', tone: 'me',
    body: '证据按案件入库并自动编号，多轮上传接着往下排。证据库支持按案件、证据类型、提交方和「仅看庭前新增」筛选；名称、证明目的、原文、标签与编号都能搜，录音按转写文本定位，银行流水按摘要和金额查找。每条证据都标出脱敏状态和质证状态。',
    out: '证据编号 · 命中结果 · 脱敏 / 质证状态'
  },
  {
    no: '04', title: '案件时间线', sub: '每个节点挂回证据原文', shot: 'timeline', actor: '系统初稿', tone: 'ai',
    body: '时间线按案件独立生成，从已入库证据中抽取时间节点，并把证据挂到对应节点上；陈述冲突、时间存疑、开庭前补交的证据会单独标记。点任意证据标签可回到原文，不用再在文档里逐条对日期。',
    out: '时间线节点 · 关联证据编号 · 冲突与存疑标记'
  },
  {
    no: '05', title: '证据链与证据目录', sub: '待证主张与证据自动匹配', shot: 'chain', actor: '系统初稿', tone: 'ai',
    body: '把待证主张与证据逐项匹配，已具备、需补强一眼看清；缺证据的主张会给出补强建议，并可生成待补充材料清单。证据目录与工作台使用同一套编号，后续补交的证据进来自动回到这一步重新匹配。',
    out: '主张与证据对照 · 需补强项 · 证据目录'
  },
  {
    no: '06', title: '临庭新证据应对', sub: '先判逾期，再出三性质证', shot: 'respond', actor: '系统初稿 · 待核对', tone: 'ai',
    body: '对方临开庭补交证据时，先录入并脱敏。系统按举证期限与对方提交时间判断是否逾期（示例中 11-18 届满、11-22 提交，逾期 4 天），给出程序应对；再生成真实性、合法性、关联性的三性质证意见初稿，重算受冲击的主张，列出策略要新增、调整或保持不变的地方，以及开庭前要做的事。',
    out: '逾期判断 · 三性质证初稿 · 策略调整对比 · 开庭前清单'
  },
  {
    no: '07', title: '不利点排查与策略报告', sub: '先列不利点，再生成报告', shot: 'risk', actor: '系统初稿 · 律师核对', tone: 'ai',
    body: '系统从已上传的全部材料中单独列出对己方不利的内容、风险等级和应对建议，并标出来源证据，不藏在报告最后；律师逐条核对后生成可交给团队讨论的庭审策略报告，个人信息已脱敏，报告仍标注 AI 生成初稿、须人工核对。',
    out: '不利点清单 · 风险提示 · 庭审策略报告'
  },
];

const ZM_TRI = {
  truth: {
    tab: '真实性', en: 'AUTHENTICITY', verdict: '有异议',
    text: '证人未出庭作证，书面证言不能单独作为认定事实的依据；证人与被告系同事，存在利害关系；证言内容为「听张某说」，属传来证据，证明力极低。',
    tags: ['证人未到庭', '利害关系', '传来证据'],
    note: '判断维度：证人是否出庭、是否与当事人有利害关系、证言是亲历还是传闻。'
  },
  legality: {
    tab: '合法性', en: 'LEGALITY', verdict: '有异议',
    text: '该证据在开庭前一天提交，已超过举证期限。举证期限至 2026-11-18，对方 2026-11-22 提交，逾期 4 天；请求法庭责令对方说明逾期理由，拒不说明理由或理由不成立的，请求法庭不予采纳该证据。',
    tags: ['逾期 4 天', '超过举证期限', '请求不予采纳'],
    note: '程序应对为演示初稿；是否申请不予采纳，由承办律师按案情决定。',
    dates: [['举证期限届满', '2026-11-18'], ['对方提交', '2026-11-22'], ['结论', '逾期 4 天']]
  },
  relevance: {
    tab: '关联性', en: 'RELEVANCE', verdict: '有异议',
    text: '证人自述「听张某说」20 万元是合伙投资款，属传来证据；证言内容不是亲历，也不能直接证明款项性质，关联性与证明力均较弱。',
    tags: ['传来证据', '听张某说', '不能直接证明'],
    note: '证言内容取自 Demo 中 E06 的脱敏原文与质证初稿。'
  }
};

const ZM_GALLERY_KEYS = ['home', 'new', 'mask', 'search', 'timeline', 'chain', 'rush', 'respond2', 'risk', 'report'];

function zmEsc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function zmShotIndex(key) {
  return ZM_SHOTS.findIndex((s) => s.key === key);
}

function zmStepsHtml() {
  return ZM_STEPS.map((s, i) => `
    <button type="button" class="zm-step-btn${i === 0 ? ' is-active' : ''}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}" aria-controls="zm-stage" data-zm-step="${i}">
      <span class="zm-step-num">${s.no}</span>
      <span class="zm-step-txt"><b>${zmEsc(s.title)}</b><small>${zmEsc(s.sub)}</small></span>
      <span class="zm-step-actor is-${s.tone}">${zmEsc(s.actor)}</span>
    </button>`).join('');
}

function zmGalleryHtml() {
  return ZM_GALLERY_KEYS.map((key) => {
    const idx = zmShotIndex(key);
    const s = ZM_SHOTS[idx];
    return `
      <button type="button" class="zm-rail-shot" data-zm-shot="${idx}" aria-label="放大查看：${zmEsc(s.label)} · ${zmEsc(s.title)}">
        <span class="zm-rail-phone"><img src="${zmAsset(`shots/${key}.webp`)}" alt="${zmEsc(s.title)}的真实界面" loading="lazy" decoding="async" width="390" height="844"></span>
        <span class="zm-rail-cap"><span>${zmEsc(s.label)}</span><small>${zmEsc(s.tag)}</small></span>
      </button>`;
  }).join('');
}

function zmPageTemplate(backHref) {
  const steps = zmStepsHtml();
  const gallery = zmGalleryHtml();
  const firstStep = ZM_STEPS[0];
  return `<div class="zm" id="zm-root">
  <section class="zm-hero" id="zm-top">
    <div class="zm-wrap">
      <div class="zm-topbar">
        <a class="zm-back" href="${zmEsc(backHref)}">← 返回精选项目</a>
        <span class="zm-casecode">CASE 07 / <b>证目 ZHENGMU</b></span>
      </div>
      <div class="zm-hero-grid">
        <div class="zm-hero-copy">
          <div class="zm-brandrow">
            <span class="zm-logo" aria-hidden="true">证</span>
            <div class="zm-brandtxt"><b>证目</b><small>ZHENGMU · 律所诉讼证据与策略工作台</small></div>
            <span class="zm-typepill">AI 产品 / 法律科技</span>
          </div>
          <p class="zm-kicker"><i></i>证据 · 期限 · 策略 · 案卷</p>
          <h1>
            <span>案卷有序，</span>
            <span>证据有链，</span>
            <span><em>庭上有策。</em></span>
          </h1>
          <p class="zm-lead">把案件材料、证据链和庭审策略放进同一个工作台。材料上传先在本机脱敏；对方临庭补交证据，先判逾期，再出三性质证意见、调整策略。</p>
          <div class="zm-cta-row">
            <a class="zm-btn zm-btn-primary" href="${ZM_DEMO}" target="_blank" rel="noopener noreferrer">打开在线 Demo ↗</a>
            <a class="zm-btn zm-btn-ghost" href="#zm-steps">看 7 步怎么跑 ↓</a>
            <a class="zm-textlink" href="${ZM_GITHUB}" target="_blank" rel="noopener noreferrer">GitHub 源码 ↗</a>
          </div>
          <p class="zm-hero-note">演示数据 · 虚构案件与人名 · AI 输出仅为律师初稿</p>
        </div>

        <div class="zm-hero-visual" aria-label="证目真实界面：庭前应对方案与举证期限对照">
          <div class="zm-folder" aria-hidden="true"><span>证目 · 庭前应对</span><span>第 3 轮 / 1 份</span></div>
          <div class="zm-phone-frame">
            <span class="zm-phone-notch" aria-hidden="true"></span>
            <img src="${zmAsset('shots/respond.webp')}" alt="证目真实界面：庭前应对方案，显示逾期 4 天与 E06 三性质证意见" width="390" height="844">
          </div>
          <div class="zm-summary">
            <div class="zm-summary-head"><span>举证期限对照</span><span>程序 · 待律师核对</span></div>
            <div class="zm-summary-case">李某诉张某民间借贷纠纷</div>
            <div class="zm-summary-meta">CASE-2026-001 · 开庭 2026-11-23 09:30</div>
            <div class="zm-summary-dates">
              <div><small>举证期限届满</small><b>2026-11-18</b></div>
              <div><small>对方提交</small><b>2026-11-22</b></div>
            </div>
            <div class="zm-stamp">逾期 4 天</div>
            <div class="zm-summary-ev"><b>E06</b><span>被告提交：证人李某某书面证言</span></div>
            <div class="zm-summary-tags"><span>真实性 有异议</span><span>合法性 有异议</span><span>关联性 有异议</span></div>
          </div>
          <div class="zm-hero-seal" aria-hidden="true"><b>证</b><small>ZHENGMU</small></div>
        </div>
      </div>

      <ul class="zm-meta" aria-label="项目信息">
        <li><span>项目类型</span><b>AI 法律科技 · 可运行演示</b></li>
        <li><span>我的角色</span><b>用户与场景调研 / 功能范围 / 主流程 / 页面原型 / 演示脚本</b></li>
        <li><span>产品形态</span><b>手机端 + 网页端 · 可添加到主屏幕</b></li>
        <li><span>核心能力</span><b>脱敏 · 检索 · 时间线 · 证据链 · 质证 · 报告</b></li>
      </ul>
    </div>
  </section>

  <section class="zm-section zm-why" id="zm-why">
    <div class="zm-wrap zm-why-grid">
      <div class="zm-why-copy">
        <span class="zm-tag">起点 · 为什么做</span>
        <h2>开庭前一晚，<br>对方交来<em>一叠新证据。</em></h2>
        <p>案件材料平时散在聊天记录、U 盘和各自的电脑里。真到开庭前，要把它们找齐、编号、对时间线，再判断对方新交的证据有没有逾期。</p>
        <p>这几件事本来各做各的：证据目录在 Word 里，时间线在 Excel 里，质证意见在另一个文档里。改一处，三处都要跟着改。</p>
        <p>证目把这条链路收进一个工作台：材料先在本机脱敏，再按案件入库；证据能检索、能挂到时间线和证据链；对方补交证据时，先判逾期，再出三性质证意见、提示策略要改哪几处。</p>
      </div>
      <aside class="zm-why-side" aria-label="三类现场问题">
        <div class="zm-why-head"><span>现场问题</span><span>3 个断点</span></div>
        <div class="zm-why-item">
          <span class="zm-why-no">01</span>
          <div><b>材料散在各处</b><p>聊天记录、U 盘、各自电脑，开庭前得先找齐、编号、对时间线。</p></div>
        </div>
        <div class="zm-why-item">
          <span class="zm-why-no">02</span>
          <div><b>期限靠人工比对</b><p>对方临庭补交证据，先要翻举证期限和送达记录，判断是否逾期、能不能用。</p></div>
        </div>
        <div class="zm-why-item">
          <span class="zm-why-no">03</span>
          <div><b>质证与策略不同步</b><p>目录、时间线、质证意见分在三个文档里，改一处，另外两处也要跟着改。</p></div>
        </div>
        <p class="zm-why-quote">工具可以快，判断不能代。</p>
      </aside>
    </div>
  </section>

  <section class="zm-section zm-steps" id="zm-steps">
    <div class="zm-wrap">
      <div class="zm-head zm-head-dark">
        <div>
          <span class="zm-tag zm-tag-dark">流程 · 7 步 · 真实界面</span>
          <h2>从收案到开庭，<br><em>一条线走完。</em></h2>
        </div>
        <span class="zm-head-note"><b>7</b> 步 · 每一步都是 Demo 真实截图</span>
      </div>
      <div class="zm-walk">
        <div class="zm-steplist" role="tablist" aria-label="证目庭审准备流程" aria-orientation="vertical">${steps}</div>
        <div class="zm-stage" id="zm-stage" role="tabpanel" aria-live="polite">
          <div class="zm-stage-phone">
            <div class="zm-phone-frame zm-phone-dark">
              <span class="zm-phone-notch" aria-hidden="true"></span>
              <img id="zm-step-img" src="${zmAsset(`shots/${firstStep.shot}.webp`)}" alt="${zmEsc(firstStep.title)}的真实界面" width="390" height="844">
            </div>
          </div>
          <div class="zm-stage-copy">
            <div class="zm-stage-top">
              <span class="zm-stage-no" id="zm-step-no">${firstStep.no} / 07</span>
              <span class="zm-step-actor is-${firstStep.tone}" id="zm-step-actor">${zmEsc(firstStep.actor)}</span>
            </div>
            <h3 id="zm-step-title">${zmEsc(firstStep.title)}</h3>
            <p id="zm-step-body">${zmEsc(firstStep.body)}</p>
            <div class="zm-stage-out"><b>交付</b><span id="zm-step-out">${zmEsc(firstStep.out)}</span></div>
            <button type="button" class="zm-stage-open" id="zm-step-open">放大看真实界面 ↗</button>
          </div>
        </div>
      </div>
      <div class="zm-walk-foot">
        <span>酒红 = 律师 / 外部动作 · 墨绿 = 系统初稿，须律师核对</span>
        <a href="${ZM_DEMO}" target="_blank" rel="noopener noreferrer">别只看，打开 Demo 点一遍 ↗</a>
      </div>
    </div>
  </section>

  <section class="zm-section zm-tri-sec" id="zm-tri">
    <div class="zm-wrap">
      <div class="zm-head">
        <div>
          <span class="zm-tag">交互 · 三性质证</span>
          <h2>同一份新证据，<br><em>三性逐项过。</em></h2>
        </div>
        <span class="zm-head-note">示例：Demo 中 E06 对方补充证人证言</span>
      </div>
      <div class="zm-tri-grid">
        <aside class="zm-casefile">
          <div class="zm-casefile-top"><span>案卷摘要</span><span>CASE-2026-001</span></div>
          <div class="zm-casefile-title">李某诉张某民间借贷纠纷</div>
          <div class="zm-casefile-sub">某区人民法院 · 我方原告 · 开庭 2026-11-23 09:30</div>
          <dl class="zm-casefile-list">
            <div><dt>诉讼目标</dt><dd>主张返还本金 20 万元及逾期利息</dd></div>
            <div><dt>举证期限</dt><dd>2026-11-18 届满</dd></div>
            <div><dt>对方提交</dt><dd class="is-late">2026-11-22 18:40 · 第 3 轮</dd></div>
            <div><dt>程序判断</dt><dd class="is-late">逾期 4 天</dd></div>
            <div><dt>新证据</dt><dd>E06 被告提交：证人李某某书面证言</dd></div>
            <div><dt>证明目的</dt><dd>被告拟证明 20 万元系合伙投资款而非借款</dd></div>
          </dl>
          <p class="zm-casefile-note">演示数据，人名与案号均为虚构；判断与文书初稿须承办律师核对。</p>
        </aside>

        <div class="zm-tri">
          <div class="zm-tri-head">
            <div><span>三性质证 · E06</span><b>质证意见初稿</b></div>
            <span class="zm-tri-status">待律师核对</span>
          </div>
          <div class="zm-tri-tabs" role="tablist" aria-label="三性质证维度">
            <button type="button" class="zm-tri-tab is-active" role="tab" aria-selected="true" aria-controls="zm-tri-panel" id="zm-tri-tab-truth" data-zm-tri="truth"><span>真实性</span><small>AUTHENTICITY</small><i>有异议</i></button>
            <button type="button" class="zm-tri-tab" role="tab" aria-selected="false" aria-controls="zm-tri-panel" id="zm-tri-tab-legality" data-zm-tri="legality"><span>合法性</span><small>LEGALITY</small><i>有异议</i></button>
            <button type="button" class="zm-tri-tab" role="tab" aria-selected="false" aria-controls="zm-tri-panel" id="zm-tri-tab-relevance" data-zm-tri="relevance"><span>关联性</span><small>RELEVANCE</small><i>有异议</i></button>
          </div>
          <div class="zm-tri-panel" id="zm-tri-panel" role="tabpanel" aria-live="polite"></div>
          <div class="zm-impact">
            <div class="zm-impact-head"><span>对我方主张的影响</span><span>证据链已重算</span></div>
            <div class="zm-impact-row">
              <div><b>借贷合意成立</b><small>对方用证人证言主张 20 万元是合伙投资款</small></div>
              <span class="zm-impact-move"><i>已具备</i><span>→</span><em>受冲击</em></span>
              <p>可用于反驳：E01 借条（原件扫描）· E03 微信聊天及催收记录 · E18 电话录音（方言）</p>
            </div>
            <div class="zm-impact-row">
              <div><b>款项性质为借款而非投资</b><small>需要一组证据集中证明「借」的性质</small></div>
              <span class="zm-impact-move"><i>已具备</i><span>→</span><em>需加强</em></span>
              <p>可用于反驳：E01 借条（原件扫描）· E02 银行转账凭证 · E18 电话录音（方言）</p>
            </div>
          </div>
          <p class="zm-tri-foot">以上为 Demo 中 E06 的应对方案节选；三性质证意见、策略影响均为初稿，措辞、取舍与是否申请不予采纳由承办律师决定。</p>
        </div>
      </div>
    </div>
  </section>

  <section class="zm-section zm-principles" id="zm-principles">
    <div class="zm-wrap">
      <div class="zm-head">
        <div>
          <span class="zm-tag">设计取舍 · 四条底线</span>
          <h2>先把边界讲清楚，<br><em>再谈效率。</em></h2>
        </div>
        <span class="zm-head-note"><b>4</b> 条不能越过的线</span>
      </div>
      <div class="zm-principle-list">
        <article class="zm-principle">
          <span class="zm-principle-no">01</span>
          <h3>先脱敏，再分析</h3>
          <p>姓名、身份证号、手机号、住址、银行账号在本机识别并默认全部脱敏；进入证据库、时间线、质证与策略的是脱敏后的文本，原文仅本机加密留存。</p>
        </article>
        <article class="zm-principle">
          <span class="zm-principle-no">02</span>
          <h3>AI 只出初稿，律师签字</h3>
          <p>逾期判断、三性质证、策略调整全部标「待律师核对」，不自动提交给法院或对方，也不构成胜诉承诺。证据收不收、意见怎么写、策略调不调，由承办律师决定。</p>
        </article>
        <article class="zm-principle">
          <span class="zm-principle-no">03</span>
          <h3>按律所归档，不按个人</h3>
          <p>材料按「律所 → 部门 → 案件 → 证据轮次 → 证据」归档在律所空间，按角色授权；谁上传、查看、导出都有记录，人员变动时案件跟着律所交接。</p>
        </article>
        <article class="zm-principle">
          <span class="zm-principle-no">04</span>
          <h3>同一批证据，一套编号</h3>
          <p>时间线、证据链、证据目录和质证意见挂在同一组证据编号上。新材料进来会重新匹配证据链，需补强的主张单独标出，避免三份文档各说各的。</p>
        </article>
      </div>
    </div>
  </section>

  <section class="zm-section zm-proof" id="zm-proof">
    <div class="zm-wrap">
      <div class="zm-head">
        <div>
          <span class="zm-tag">实拍存档 · 真的跑过</span>
          <h2>不是示意图，<br><em>是能点的界面。</em></h2>
        </div>
        <span class="zm-head-note">手机端 + 网页端 · 同一套演示数据</span>
      </div>

      <button type="button" class="zm-webcard" data-zm-shot="${zmShotIndex('web-respond')}" aria-label="放大查看网页版庭前应对方案真实界面">
        <span class="zm-webcard-bar"><span class="zm-webcard-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="zm-webcard-url">证目 · 网页版 / 庭前应对方案</span><span class="zm-webcard-tag">真实界面</span></span>
        <span class="zm-webcard-shot"><img src="${zmAsset('shots/web-respond.webp')}" alt="网页版庭前应对方案真实界面：逾期判断、三性质证与策略影响同屏" loading="lazy" decoding="async" width="1440" height="900"></span>
        <span class="zm-webcard-cap"><span><b>网页版 · 庭前应对方案</b><small>举证期限对照 · 逾期 4 天 · 三性质证 · 策略影响，同屏展开</small></span><span>点开看大图 ↗</span></span>
      </button>

      <div class="zm-proof-rail" aria-label="手机端真实界面截图">${gallery}</div>
      <div class="zm-proof-foot">
        <span>全部截图来自在线 Demo 的真实运行画面；人名、证件号、案号与金额均为虚构演示数据。</span>
        <button type="button" id="zm-open-first">从第一张开始看 ↗</button>
      </div>
    </div>
  </section>

  <section class="zm-boundary" id="zm-boundary">
    <div class="zm-wrap">
      <div class="zm-head zm-head-dark">
        <div>
          <span class="zm-tag zm-tag-dark">边界 · 法律工作的底线</span>
          <h2>AI 写初稿，<br><em>律师担责任。</em></h2>
        </div>
        <span class="zm-head-note">工具可以快，判断不能代</span>
      </div>
      <div class="zm-boundary-grid">
        <article class="zm-boundary-card">
          <span>01</span>
          <h3>输出是初稿，须人工核对</h3>
          <p>逾期判断、三性质证、策略建议都标「待律师核对」，不自动提交给法院或对方，也不构成胜诉承诺。</p>
        </article>
        <article class="zm-boundary-card">
          <span>02</span>
          <h3>演示数据全部虚构</h3>
          <p>页面与 Demo 中的人名、证件号、案号、金额均为演示数据，不对应任何真实案件、机构或个人。</p>
        </article>
        <article class="zm-boundary-card">
          <span>03</span>
          <h3>材料先脱敏再分析</h3>
          <p>脱敏在本机完成，进入证据库、时间线与质证流程的是脱敏后的文本；原文仅在本机加密留存。</p>
        </article>
        <article class="zm-boundary-card">
          <span>04</span>
          <h3>法规与类案仍需核对</h3>
          <p>Demo 中引用的法条为演示占位，正式使用须在权威法规库与类案库中逐条核对；如与现行规定不一致，以现行规定为准。</p>
        </article>
      </div>
      <p class="zm-boundary-note">接真实律所前，需要单独确认数据存放、角色权限、保密和归档合规要求。本页面仅作产品演示，不构成法律意见。</p>
    </div>
  </section>

  <section class="zm-cta">
    <div class="zm-wrap zm-cta-inner">
      <div class="zm-cta-copy">
        <span class="zm-tag">在线 Demo · 真实可点</span>
        <h2>自己点一遍，<br><em>比看介绍快。</em></h2>
        <p>下面是在线运行的 Demo，不是录屏。数据都是虚构演示数据，随便点。</p>
      </div>
      <div class="zm-cta-actions">
        <a class="zm-btn zm-btn-primary" href="${ZM_DEMO}" target="_blank" rel="noopener noreferrer">打开在线 Demo ↗</a>
        <a class="zm-btn zm-btn-ghost" href="${ZM_GITHUB}" target="_blank" rel="noopener noreferrer">GitHub 源码 ↗</a>
        <a class="zm-backlink" href="${zmEsc(backHref)}">← 返回精选项目</a>
      </div>
      <span class="zm-cta-seal" aria-hidden="true">证</span>
    </div>
    <div class="zm-wrap zm-foot">
      <span>CASE 07 / 证目 ZHENGMU · 2026</span>
      <span>演示数据均为虚构 · AI 输出仅为律师初稿</span>
    </div>
  </section>

  <dialog class="zm-lb" id="zm-lb" aria-label="真实界面截图">
    <div class="zm-lb-bar"><span>证目 · 真实界面存档</span><span id="zm-lb-label"></span><button type="button" class="zm-lb-close" aria-label="关闭">×</button></div>
    <div class="zm-lb-body">
      <button type="button" class="zm-lb-nav zm-lb-prev" aria-label="上一张">‹</button>
      <img id="zm-lb-img" alt="">
      <button type="button" class="zm-lb-nav zm-lb-next" aria-label="下一张">›</button>
    </div>
    <div class="zm-lb-cap"><b id="zm-lb-title"></b><span id="zm-lb-desc"></span><small id="zm-lb-idx"></small></div>
  </dialog>
</div>`;
}

function zmBind(article) {
  const $ = (sel) => article.querySelector(sel);
  const $$ = (sel) => [...article.querySelectorAll(sel)];

  /* ── 流程步骤：点一步，换真实截图与说明 ───────────────────── */
  let stepIdx = 0;
  const stepBtns = $$('.zm-step-btn');
  const stepImg = $('#zm-step-img');
  const stepNo = $('#zm-step-no');
  const stepActor = $('#zm-step-actor');
  const stepTitle = $('#zm-step-title');
  const stepBody = $('#zm-step-body');
  const stepOut = $('#zm-step-out');
  const stage = $('#zm-stage');
  const showStep = (idx, opts) => {
    stepIdx = ((idx % ZM_STEPS.length) + ZM_STEPS.length) % ZM_STEPS.length;
    const s = ZM_STEPS[stepIdx];
    stepBtns.forEach((b, i) => {
      const on = i === stepIdx;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    stepImg.src = zmAsset(`shots/${s.shot}.webp`);
    stepImg.alt = `${s.title}的真实界面`;
    stepNo.textContent = `${s.no} / ${String(ZM_STEPS.length).padStart(2, '0')}`;
    stepActor.textContent = s.actor;
    stepActor.className = `zm-step-actor is-${s.tone}`;
    stepTitle.textContent = s.title;
    stepBody.textContent = s.body;
    stepOut.textContent = s.out;
    if (stage) {
      stage.classList.remove('is-swap');
      void stage.offsetWidth;
      stage.classList.add('is-swap');
    }
    if (opts && opts.scroll && stepBtns[stepIdx]) {
      stepBtns[stepIdx].scrollIntoView({ block: 'nearest', inline: 'center' });
    }
  };
  stepBtns.forEach((b, i) => b.addEventListener('click', () => showStep(i, { scroll: true })));
  showStep(0);
  ZM_STEPS.forEach((s) => { const im = new Image(); im.src = zmAsset(`shots/${s.shot}.webp`); });

  /* ── 三性质证：真实性 / 合法性 / 关联性 ───────────────────── */
  const triTabs = $$('.zm-tri-tab');
  const triPanel = $('#zm-tri-panel');
  let triKey = 'truth';
  const showTri = (key) => {
    if (!ZM_TRI[key]) return;
    triKey = key;
    const d = ZM_TRI[key];
    triTabs.forEach((b) => {
      const on = b.dataset.zmTri === key;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    const dates = d.dates ? `<div class="zm-tri-dates">${d.dates.map(([k, v]) => `<div><small>${zmEsc(k)}</small><b>${zmEsc(v)}</b></div>`).join('')}</div>` : '';
    triPanel.innerHTML = `
      <div class="zm-tri-verdict"><span>结论</span><b>${zmEsc(d.verdict)}</b><small>${zmEsc(d.en)}</small></div>
      ${dates}
      <p class="zm-tri-text">${zmEsc(d.text)}</p>
      <div class="zm-tri-tags">${d.tags.map((t) => `<span>${zmEsc(t)}</span>`).join('')}</div>
      <p class="zm-tri-note">${zmEsc(d.note)}</p>`;
    triPanel.classList.remove('is-swap');
    void triPanel.offsetWidth;
    triPanel.classList.add('is-swap');
  };
  triTabs.forEach((b, i) => {
    b.addEventListener('click', () => showTri(b.dataset.zmTri));
    b.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + triTabs.length) % triTabs.length;
      triTabs[next].focus();
      showTri(triTabs[next].dataset.zmTri);
    });
  });
  showTri('truth');

  /* ── 真实截图灯箱 ─────────────────────────────────────────── */
  const dialog = $('#zm-lb');
  const lbImg = $('#zm-lb-img');
  const lbLabel = $('#zm-lb-label');
  const lbTitle = $('#zm-lb-title');
  const lbDesc = $('#zm-lb-desc');
  const lbIdx = $('#zm-lb-idx');
  let shotIndex = 0;
  const showShot = (idx) => {
    shotIndex = ((idx % ZM_SHOTS.length) + ZM_SHOTS.length) % ZM_SHOTS.length;
    const s = ZM_SHOTS[shotIndex];
    lbImg.src = zmAsset(`shots/${s.key}.webp`);
    lbImg.alt = `${s.label}真实界面`;
    lbImg.classList.toggle('is-wide', !!s.wide);
    lbLabel.textContent = s.label;
    lbTitle.textContent = s.title;
    lbDesc.textContent = s.desc;
    lbIdx.textContent = `${String(shotIndex + 1).padStart(2, '0')} / ${String(ZM_SHOTS.length).padStart(2, '0')}`;
  };
  const openShot = (idx) => {
    showShot(idx);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  };
  const openShotByKey = (key) => {
    const idx = zmShotIndex(key);
    openShot(idx < 0 ? 0 : idx);
  };
  $$('[data-zm-shot]').forEach((btn) => {
    btn.addEventListener('click', () => openShot(Number(btn.dataset.zmShot) || 0));
  });
  $('#zm-step-open').addEventListener('click', () => openShotByKey(ZM_STEPS[stepIdx].shot));
  $('#zm-open-first').addEventListener('click', () => openShot(0));
  $('.zm-lb-prev').addEventListener('click', () => showShot(shotIndex - 1));
  $('.zm-lb-next').addEventListener('click', () => showShot(shotIndex + 1));
  $('.zm-lb-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); showShot(shotIndex - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); showShot(shotIndex + 1); }
  });
}

function applyLitigation(main, generic) {
  const backHref = generic.querySelector('.detail-back')?.getAttribute('href') || './projects.html?selected=litigation';
  main.classList.add('zm-mode');
  document.body.classList.add('zm-body');
  const flow = main.querySelector('.archive-flow');
  if (!flow) return;
  flow.innerHTML = zmPageTemplate(backHref);
  document.title = '证目 · 律所诉讼证据与策略工作台 · 精选项目';
  document.documentElement.classList.remove('zm-loading');
  zmBind(flow.querySelector('.zm'));

  const header = main.querySelector(':scope > header');
  if (header) {
    const syncHeader = () => header.classList.toggle('zm-scrolled', window.scrollY > 8);
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }
}

function bootLitigation() {
  const id = new URLSearchParams(location.search).get('id');
  if (id !== 'litigation') {
    document.documentElement.classList.remove('zm-loading');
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
    applyLitigation(main, generic);
    return true;
  };
  if (tryApply()) return;
  const observer = new MutationObserver(() => {
    if (tryApply()) observer.disconnect();
  });
  observer.observe(root, { childList: true, subtree: true });
  window.setTimeout(() => {
    if (!tryApply()) document.documentElement.classList.remove('zm-loading');
  }, 8000);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootLitigation, { once: true });
else bootLitigation();
