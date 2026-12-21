/* 晚灯 · 定制项目页（project.html?id=wandeng）
 * 静态站点本身没有构建源码可改，这里在项目页渲染完成后，用一页专属的版式替换通用项目模板。
 * 只在本项目生效，不影响其它项目页。
 */

const DEMO_URL = 'https://118.31.122.1/wandeng/';
const PASSCODE = 'wandeng2026';

function dustCloud(seed = 1) {
  const spots = [
    [9, 18, 3, 0.32, 12, 16, -24], [21, 62, 2, 0.24, 15, -10, -18], [33, 12, 2, 0.4, 11, 9, -20],
    [45, 43, 3, 0.2, 17, -14, -30], [58, 8, 2, 0.34, 14, 8, -18], [66, 72, 2, 0.26, 16, -9, -22],
    [78, 24, 3, 0.44, 12, 12, -28], [88, 55, 2, 0.22, 18, -12, -16], [94, 12, 2, 0.3, 13, 6, -20],
    [15, 84, 2, 0.2, 19, 8, -26], [52, 79, 2, 0.24, 15, -6, -18], [72, 42, 2, 0.18, 20, 10, -20],
  ];
  return `<div class="wd-dust" aria-hidden="true">${spots.map((s, i) => {
    const k = ((i + seed) % 3) * 2 - 2;
    return `<i style="--x:${s[0]}%;--y:${s[1]}%;--s:${s[2]}px;--o:${s[3]};--d:${s[4]}s;--delay:-${i * 1.3}s;--dx:${s[5] + k}px;--dy:${s[6]}px"></i>`;
  }).join('')}</div>`;
}

function pageTemplate(backHref) {
  const chars = [
    ['shenzhixia', '沈知夏', '29', '旧友重逢', '老城拾光书店的店主'],
    ['zhouyan', '周砚', '31', '合租楼的夜班邻居', '修表师'],
    ['bailu', '白露', '27', '童年旧相识与共同秘密', '窗玻璃上的字'],
    ['guxingzhou', '顾行舟', '34', '深夜电台的搭档', '凌晨一点的节目'],
    ['liutingyun', '柳停云', '27', '同船押镖的搭档', '水路与托付'],
    ['jiangli', '姜栗', '28', '对门小馆的老板与熟客', '记得你不要香菜'],
  ];
  const charCards = chars.map(([key, name, age, rel, note], i) => `
    <article class="wd-char wd-reveal" style="transition-delay:${i * 55}ms">
      <div class="wd-char-pic">
        <img src="./assets/wandeng/portraits/${key}.webp" alt="${name}的立绘" loading="lazy" decoding="async" width="540" height="720">
        <div class="wd-char-info">
          <h3>${name}<small>${age}</small></h3>
          <p>${rel} · ${note}</p>
        </div>
      </div>
    </article>`).join('');

  const shots = [
    ['home', '01 / 书架首页', '打开就是「书架上的故事」', '首页会接住你上次没聊完的那一页，也把六个原创角色摆在书架上。顶部和聊天页都明确标着「AI 角色 · 内容由 AI 生成」。'],
    ['character', '02 / 角色详情', '先看见 TA 此刻的场景', '点开一个人，先看见立绘、关系、性格标签和你们的关系阶段。往下是 TA 是谁、人物小传、说话习惯、角色边界和故事的第一句。'],
    ['chat-top', '03 / 开始聊天', '括号里是动作，台词是 TA 的语气', '回复以流式一点点出现。聊天页顶部有记忆入口、关系阶段和 AI 标识；第一句开场白不是千篇一律的「你好，有什么可以帮你」。'],
    ['memories', '04 / 记忆册', '聊过的小事，被认真收进抽屉', '「TA 的记忆」会列出从对话里记住的事：事实、偏好、边界、关系、事件，标注重要程度和来源。每条都能编辑、删除，也能亲手「新增」。'],
  ];
  const shotCards = shots.map(([key, no, title, text], i) => `
    <div class="wd-shotcard wd-reveal" style="transition-delay:${i * 80}ms">
      <button type="button" class="wd-shot" data-wd-full="./assets/wandeng/${key}.webp?v=20261221f" data-wd-title="${no} · ${title}" data-wd-cap="${text}" aria-label="放大查看：${title}">
        <span class="wd-device">
          <span class="wd-device-screen"><img src="./assets/wandeng/${key}.webp?v=20261221f" alt="${title}的真实界面截图" loading="lazy" decoding="async" width="390" height="844"></span>
        </span>
        <span class="wd-zoomhint" aria-hidden="true">点图放大 ↗</span>
      </button>
      <div class="wd-shotcap">
        <span class="wd-shotno">${no}</span>
        <h3>${title}</h3>
        <p>${text}</p>
      </div>
    </div>`).join('');

  const steps = [
    {
      no: '01', tag: '推门', title: '打开晚灯，输入体验口令',
      body: `<p>点本页的<span class="wd-ui">打开晚灯，亲自体验</span>，或直接访问 <strong>118.31.122.1/wandeng</strong>。看到「输入访问口令开始体验」后，输入口令 <code>${PASSCODE}</code>，再点<span class="wd-ui">进入演示</span>。</p>
        <p>每人每天最多体验 <strong>15 次生成</strong>，发送、重试、重新生成合计，次日零点重置。这是公共演示，请只聊虚构的信息，不要输入真实姓名、学校、联系方式。</p>
        <div class="wd-path"><b>口令</b> <i>·</i> <code>${PASSCODE}</code> <i>·</i> 区分大小写，全小写，无空格</div>`,
      shot: 'gate', shotCap: '真实截图 · 输入口令页'
    },
    {
      no: '02', tag: '点灯', title: '读完三件小事，确认你已成年',
      body: `<p>第一次进入，会先看到「开始之前，先读三件小事」：这里的角色都是 <strong>AI，不是真人</strong>；对话会发给你配置的模型服务商，并保存在本机数据库；本应用是本地演示版，未做真实身份核验。</p>
        <p>勾选<span class="wd-ui">我已了解第 1、2 条（AI 角色与数据说明）</span>和<span class="wd-ui">我已年满 18 周岁</span>，再点<span class="wd-ui">进入</span>。这一步只做文字确认，不收集姓名、身份证号或生日。已经确认过的设备会直接进入书架。</p>`,
      shot: 'onboarding', shotCap: '真实截图 · 首次进入确认页'
    },
    {
      no: '03', tag: '翻开', title: '从书架上挑一个人，翻到 TA 的开场',
      body: `<p>首页「书架上的故事」有 6 个原创角色。点任意一张卡片进入角色详情，先看「此刻的场景」，再决定要不要开始。决定好了，点底部的<span class="wd-ui">开始这段故事</span>；聊过的角色会变成<span class="wd-ui">继续和 TA 聊</span>。</p>
        <p>想写一个只属于自己的角色：回到首页拉到「我的角色」，点<span class="wd-ui">创建角色</span>，填名字、关系、性格、开场白和说话边界即可。</p>
        <div class="wd-path"><b>路线</b> 首页 · 书架上的故事 <i>→</i> 点角色卡片 <i>→</i> 开始这段故事</div>`,
      shot: 'home', shotCap: '真实截图 · 首页书架'
    },
    {
      no: '04', tag: '开口', title: '说第一句话，接住 TA 的动作和语气',
      body: `<p>在聊天页底部输入框写一句话，按 <code>Enter</code> 发送（<code>Shift + Enter</code> 换行），或点右侧圆形箭头。回复会流式出现：括号里是动作和神态，后面才是台词。</p>
        <p>顶部会显示你们走到了哪一步：<strong>初识（0–9 轮）→ 相熟（10–29 轮）→ 默契（30–59 轮）→ 羁绊（60 轮以上）</strong>，不用刷好感，也不用签到。回复不满意可以点<span class="wd-ui">重新生成</span>；生成失败时你的话不会丢，点<span class="wd-ui">重试</span>就行。演示站里发送、重试、重新生成各算一次额度。</p>`,
      shot: 'chat-late', shotCap: '真实截图 · 聊了几轮之后'
    },
    {
      no: '05', tag: '被记住', title: '教 TA 记住你：等它记，或者亲手改',
      body: `<p>说到「我平时喜欢喝热茶」「周末常去逛旧书店」「希望被叫名字就好」，系统每累计两条用户消息会尝试自动提取记忆，放进聊天页顶部的<span class="wd-ui">记忆</span>。更稳的办法是明说，例如「请记住，我喜欢喝热茶」「叫我名字就好」。</p>
        <p>点顶部<span class="wd-ui">记忆 4</span>打开「TA 的记忆」：会看到 <strong>事实、偏好、边界、关系、事件</strong> 五类标签、重要程度和来源。点铅笔可以改，点垃圾桶会删，<span class="wd-ui">新增</span>可以亲手补一条。改完后的下一条回复就会使用新记忆。自动提取偶尔会因为上游超时跳过，这时手动补一条即可。</p>
        <div class="wd-path"><b>路线</b> 聊天页顶部「记忆」 <i>→</i> 编辑 / 删除 / 新增 <i>→</i> 发下一句验证</div>`,
      shot: 'memories', shotCap: '真实截图 · 「TA 的记忆」面板'
    },
    {
      no: '06', tag: '翻页', title: '看看回忆与边界，也知道怎么重新开始',
      body: `<p>底部导航的<span class="wd-ui">回忆</span>汇总每个角色的记忆册；<span class="wd-ui">我的</span>说明 AI 身份、数据与隐私，并写了更多使用建议。</p>
        <p>想清掉某个角色的故事：聊天页右上角<span class="wd-ui">···</span> → <span class="wd-ui">重新开始</span> → 确认。它会清空这个角色的全部消息和记忆，从开场白重来。公共演示里所有访客共用一份数据，请谨慎点。回首页或聊天页左上角箭头都能回到书架。</p>
        <div class="wd-path"><b>提醒</b> 演示站所有数据每天零点自动清空；想体验请早点来。</div>`,
      shot: null
    },
  ];
  const stepsHtml = steps.map((s, i) => `
    <li class="wd-step wd-reveal" style="transition-delay:${Math.min(i, 3) * 45}ms">
      <div class="wd-step-card">
        <div class="wd-step-main">
          <div class="wd-step-top"><span class="wd-step-no">${s.no}</span><span class="wd-step-tag">${s.tag}</span></div>
          <h3>${s.title}</h3>
          ${s.body}
        </div>
        ${s.shot ? `<button type="button" class="wd-step-shot" data-wd-full="./assets/wandeng/${s.shot}.webp?v=20261221f" data-wd-title="${s.no} · ${s.title}" data-wd-cap="${s.shotCap}" aria-label="放大查看：${s.title}">
          <span class="wd-thumb"><img src="./assets/wandeng/${s.shot}.webp?v=20261221f" alt="${s.shotCap}" loading="lazy" decoding="async" width="390" height="844"></span>
          <small>${s.shotCap} · 点图放大</small>
        </button>` : ''}
      </div>
    </li>`).join('');

  return `
  <article class="wd" id="wd-top">
    <!-- ── Hero ─────────────────────────────────────────── -->
    <section class="wd-hero">
      <div class="wd-grain"></div>
      ${dustCloud(1)}
      <div class="wd-wrap">
        <div class="wd-topbar">
          <a class="wd-back" href="${backHref}">← 返回精选项目</a>
          <span class="wd-casecode">CASE STUDY <b>· 03</b> / 晚灯 WANDENG</span>
        </div>
        <div class="wd-hero-grid">
          <div class="wd-hero-copy">
            <span class="wd-kicker">AI 产品 / 情感陪伴 · 可在线体验</span>
            <h1 class="wd-title">晚灯</h1>
            <div class="wd-title-sub">Wandeng · an AI companion that remembers</div>
            <p class="wd-tagline">把今天没说完的话，<br>留一盏灯。</p>
            <p class="wd-lead">晚灯是一个会记住你的 AI 角色陪伴 MVP。六个原创的成年角色，六种不一样的关系起点；聊过的事会被收进一本可以翻看、修改的记忆册，语气也会随着你们从「初识」慢慢走到「默契」。</p>
            <div class="wd-hero-actions">
              <a class="wd-btn wd-btn-primary" href="${DEMO_URL}" target="_blank" rel="noopener noreferrer">打开晚灯，亲自体验 ↗</a>
              <a class="wd-btn wd-btn-ghost" href="#wd-manual">先看怎么用 ↓</a>
            </div>
            <div class="wd-pass">
              <span class="wd-pass-label">体验口令</span>
              <code>${PASSCODE}</code>
              <button type="button" class="wd-copy" data-wd-copy="${PASSCODE}">复制口令</button>
            </div>
            <p class="wd-pass-note">公共演示 · 每人每天最多 15 次生成 · 数据每天零点清空 · 请勿输入真实隐私</p>
            <div class="wd-stats" aria-label="项目数据">
              <div class="wd-stat"><b>06</b><span>原创成年角色</span></div>
              <div class="wd-stat"><b>04</b><span>关系阶段</span></div>
              <div class="wd-stat"><b>05</b><span>长期记忆类型</span></div>
              <div class="wd-stat"><b>07/07</b><span>单元测试通过</span></div>
            </div>
          </div>
          <div class="wd-stage" aria-label="晚灯真实界面展示">
            <div class="wd-halo"></div>
            <div class="wd-halo-ring"></div>
            <div class="wd-bulb" aria-hidden="true"></div>
            <div class="wd-device wd-device--back" aria-hidden="true">
              <div class="wd-device-screen"><img src="./assets/wandeng/home.webp?v=20261221f" alt="" width="390" height="844"></div>
            </div>
            <div class="wd-device wd-device--front">
              <div class="wd-device-screen"><img src="./assets/wandeng/character.webp?v=20261221f" alt="晚灯里的沈知夏：角色详情真实截图" width="390" height="844"></div>
            </div>
            <aside class="wd-note" aria-label="沈知夏的开场白">
              <small>沈知夏 · 故事的第一句</small>
              <p>“借书不还的人，还敢挑下雨天回来？”</p>
            </aside>
            <div class="wd-memchip" aria-label="记忆示例">
              <small>TA 记住的事</small>
              <p>最近在读<em>老城书店的散文集</em><br>喜欢热茶 · 周末逛旧书店</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 01 起点 ──────────────────────────────────────── -->
    <section class="wd-sec wd-prologue" id="wd-why">
      <div class="wd-grain"></div>
      <div class="wd-wrap">
        <div class="wd-prologue-grid">
          <div class="wd-prologue-copy wd-reveal">
            <span class="wd-eyebrow"><b>01</b><i></i>起点 · 为什么做晚灯</span>
            <h2 style="margin-top:18px">聊完就忘的 AI，<br>很难让人<em>想回来</em>。</h2>
            <p>我看过很多陪伴类产品：角色很美，开场很热闹，可聊过三句之后，它还是那个对谁都一样的 AI。昨天说过的喜好、忌口、正在读的书，今天统统不记得。</p>
            <p>晚灯想试的不是「再做一个聊天框」，而是三件更慢的事：角色有自己的生活、语气和边界；关系有来有回，不靠刷好感；那些被认真说过的小事，真的会被留下。</p>
            <div class="wd-sign">一盏给夜归人的小灯 · 2026</div>
          </div>
          <aside class="wd-letter wd-reveal" aria-label="写给晚灯的三句话">
            <div class="wd-letter-head">
              <h3>写给晚灯的三句话</h3>
              <small>Notes on the lamp</small>
            </div>
            <ol>
              <li><b>先把角色写成人，再谈陪伴。</b><span>六份人物卡：此刻的场景、经历、说话习惯与禁忌、故事的第一句和示例对白。不是六个换皮的「贴心助手」。</span></li>
              <li><b>记忆要被看见，也能被修改。</b><span>事实、偏好、边界、关系、事件五类分开记。用户可以在「TA 的记忆」里亲手改掉、删掉，或者补上一条。</span></li>
              <li><b>AI 就是 AI，不假装真人。</b><span>每一页都亮明身份；遇到真正的危险，先保护人，再谈剧情。不诱导依赖，不让人疏远现实里的关系。</span></li>
            </ol>
            <div class="wd-letter-sign"><span>—— 晚灯的产品底线</span><i>WANDENG / 03</i></div>
          </aside>
        </div>
      </div>
    </section>

    <!-- ── 02 书架 ──────────────────────────────────────── -->
    <section class="wd-sec wd-shelf" id="wd-shelf">
      <div class="wd-grain"></div>
      ${dustCloud(2)}
      <div class="wd-wrap">
        <div class="wd-sechead wd-reveal">
          <span class="wd-eyebrow"><b>02</b><i></i>书架 · 六个原创角色</span>
          <h2>书架上住着六个人，各有各的脾气。</h2>
          <p>都是成年人，都有自己正在过的生活。点开其中一本，先看见 TA 此刻的场景，再决定要不要翻开故事的第一句。</p>
        </div>
        <div class="wd-shelf-grid">${charCards}</div>
        <div class="wd-shelf-tail wd-reveal">
          <p>还有第七本，留给你自己写。</p>
          <a class="wd-textlink" href="${DEMO_URL}" target="_blank" rel="noopener noreferrer">去晚灯里创建一个自己的角色 ↗</a>
        </div>
      </div>
    </section>

    <!-- ── 03 真截图 ────────────────────────────────────── -->
    <section class="wd-sec wd-gallery" id="wd-look">
      <div class="wd-grain"></div>
      <div class="wd-wrap">
        <div class="wd-gallery-head">
          <div class="wd-sechead wd-reveal">
            <span class="wd-eyebrow"><b>03</b><i></i>灯下 · 真实的界面</span>
            <h2>里面长什么样？都是真截图。</h2>
            <p>下面每一张，都是晚灯真实界面在手机尺寸下的截图，没有重画，也没有用生成图冒充界面。点任意一张可以放大看细节。</p>
          </div>
          <span class="wd-realstamp wd-reveal">100% 真实界面截图</span>
        </div>
        <div class="wd-gallery-grid">${shotCards}</div>
      </div>
    </section>

    <!-- ── 04 点灯手册 ──────────────────────────────────── -->
    <section class="wd-sec wd-tutorial" id="wd-manual">
      <div class="wd-grain"></div>
      <div class="wd-wrap">
        <div class="wd-sechead wd-reveal">
          <span class="wd-eyebrow"><b>04</b><i></i>点灯手册 · 具体怎么用</span>
          <h2>五分钟，从推门到被记住。</h2>
          <p>照着做一遍，就能把晚灯最重要的几件事都摸到：选角色、聊几句、看记忆怎么被写进去、再亲手改一条。</p>
        </div>
        <div class="wd-manual-grid">
          <aside class="wd-manual-aside wd-reveal">
            <div class="wd-aside-card">
              <div class="wd-aside-head">
                <span class="wd-aside-tag">Quick start</span>
                <h3>先把门推开，<br>再慢慢聊。</h3>
                <p>不需要注册，也没有 App 要下载。手机或电脑浏览器打开，输入口令就能进门。建议用手机打开，更接近真实陪伴产品的感觉。</p>
              </div>
              <div class="wd-aside-pass">
                <span>体验口令 / PASSCODE</span>
                <div class="wd-aside-pass-row">
                  <code>${PASSCODE}</code>
                  <button type="button" class="wd-copy" data-wd-copy="${PASSCODE}">复制</button>
                </div>
              </div>
              <a class="wd-btn wd-btn-primary" href="${DEMO_URL}" target="_blank" rel="noopener noreferrer">现在去点灯 ↗</a>
              <ul class="wd-aside-facts">
                <li><b>地址</b><span>118.31.122.1/wandeng/</span></li>
                <li><b>次数</b><span>每天 15 次生成，次日零点重置。</span></li>
                <li><b>数据</b><span>访客共用一份数据，每天零点清空；请勿输入真实隐私。</span></li>
                <li><b>时长</b><span>逛一逛 2 分钟；走完六步 5–8 分钟。</span></li>
              </ul>
            </div>
            <p class="wd-manual-note">* 线上演示为作品集展示版本，额度和数据每天都会重置。想更深入体验，可以在本机按项目说明接入自己的模型 Key 运行完整版。</p>
          </aside>
          <div>
            <ol class="wd-steps">${stepsHtml}</ol>
            <div class="wd-aftercare wd-reveal">
              <div class="wd-aftercare-title">三句更好用的话</div>
              <ul>
                <li><b>明确说「请记住」</b>「我喜欢喝热茶」「周末常去逛旧书店」「叫我名字就好」比绕弯子更容易被记下来。</li>
                <li><b>想纠正，直接改记忆</b>打开「TA 的记忆」改掉或删掉那条，下一条回复就会用新的版本，不用重新解释一遍。</li>
                <li><b>别刷好感度</b>关系阶段只随着你真实说过的话推进。不用签到，也不用刻意讨好；TA 有拒绝和不配合的权利。</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 05 灯芯 ──────────────────────────────────────── -->
    <section class="wd-sec wd-brain" id="wd-how">
      <div class="wd-grain"></div>
      <div class="wd-wrap">
        <div class="wd-sechead wd-reveal">
          <span class="wd-eyebrow"><b>05</b><i></i>灯芯 · 产品与实现</span>
          <h2>不是只做了几张好看的图，<br>是把整条链路做出来了。</h2>
          <p>从产品定义、角色与记忆机制、界面，到前后端实现和真实模型验收，这一版是我一个人端到端做出来的 MVP。</p>
        </div>
        <div class="wd-pillars">
          <article class="wd-pillar wd-reveal">
            <div class="wd-pillar-top"><h3>角色系统</h3><span class="wd-pillar-tag">不是一段人设提示词</span></div>
            <p>6 个原创成年角色 + 自定义角色。每个人物卡包含背景、此刻的场景、说话风格与禁忌、开场白和示例对白，内置角色不可被随手改掉；自定义角色可以创建、编辑和删除。<strong>先有具体的人，才有具体的关系。</strong></p>
          </article>
          <article class="wd-pillar wd-reveal" style="transition-delay:60ms">
            <div class="wd-pillar-top"><h3>长期记忆</h3><span class="wd-pillar-tag">聊过的事，有地方落脚</span></div>
            <p>记忆分五类，重要度 1–5。每累计两条用户消息，后台尝试从对话里提取一次；每轮最多挑 16 条带进提示词。可以手动新增、修改、删除；<strong>搬家、改猫名时，新记忆会替换旧记忆</strong>，已删除的不会复活，不编造用户没说过的事。</p>
          </article>
          <article class="wd-pillar wd-reveal">
            <div class="wd-pillar-top"><h3>关系阶段</h3><span class="wd-pillar-tag">语气跟着关系走，不靠刷好感</span></div>
            <p>初识 0–9、相熟 10–29、默契 30–59、羁绊 60+。阶段只由用户真实说过的话计数推进，提示词只拿它校准语气和边界；<strong>模型不能自己加减好感度</strong>，也不诱导情感依赖，不让人疏远现实关系。</p>
          </article>
          <article class="wd-pillar wd-reveal" style="transition-delay:60ms">
            <div class="wd-pillar-top"><h3>安全边界</h3><span class="wd-pillar-tag">先保护人，再继续故事</span></div>
            <p>角色页和聊天页始终标注「AI 角色 · 内容由 AI 生成」；被问到身份时明确说「我是 AI，不是真人」。遇到明确的自伤表达，<strong>跳过角色模型、不写恋爱剧情、不提取记忆</strong>，直接给出 12356（全国心理援助热线）和 110 / 120；露骨请求在角色里拒绝，提示词注入不泄露系统提示。</p>
          </article>
        </div>
        <div class="wd-flow wd-reveal">
          <div class="wd-flow-head">
            <h3>一轮对话，是怎么发生的</h3>
            <small>REAL MODEL · STREAMING · WRITTEN BACK TO MEMORY</small>
          </div>
          <ol class="wd-flow-track">
            <li class="wd-flow-node"><b>01 / 带入</b><strong>角色卡 + 最近对话 + 记忆</strong><span>最近 20 条消息，加上最多 16 条有效记忆，和 14 条不可被覆盖的角色规则一起组装提示词。</span></li>
            <li class="wd-flow-arrow" aria-hidden="true">→</li>
            <li class="wd-flow-node"><b>02 / 生成</b><strong>火山方舟 · 豆包模型</strong><span>真实模型接口，流式返回；括号里的动作与后面的台词一起生成。</span></li>
            <li class="wd-flow-arrow" aria-hidden="true">→</li>
            <li class="wd-flow-node"><b>03 / 落笔</b><strong>SSE 流式回复</strong><span>一边生成一边显示，可以中途停止；回复和用户消息都稳稳保存下来。</span></li>
            <li class="wd-flow-arrow" aria-hidden="true">→</li>
            <li class="wd-flow-node"><b>04 / 记住</b><strong>后台提取记忆</strong><span>每两条用户消息尝试一次，Zod 严格校验：只接受新增、更新或替换旧记忆。</span></li>
            <li class="wd-flow-arrow" aria-hidden="true">→</li>
            <li class="wd-flow-node wd-flow-node--accent"><b>05 / 生效</b><strong>写回 SQLite，下轮使用</strong><span>记忆进入下一轮提示词，也能在记忆册里被看见、编辑和删除。</span></li>
          </ol>
          <div class="wd-stackline">
            <em>做出来的东西</em>
            <span>Next.js 16</span><span>React 19</span><span>TypeScript</span><span>SQLite (better-sqlite3)</span><span>Zod 校验</span><span>SSE 流式</span><span>火山方舟豆包模型</span><span>访问口令 + 每日次数 + 消费硬上限</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 06 验收 ──────────────────────────────────────── -->
    <section class="wd-sec wd-proof" id="wd-proof">
      <div class="wd-grain"></div>
      <div class="wd-wrap">
        <div class="wd-sechead wd-reveal">
          <span class="wd-eyebrow"><b>06</b><i></i>验收 · 跑过的才算</span>
          <h2>能不能用，不靠「看起来很顺」。</h2>
          <p>这是我在本机用真实模型、真实接口逐项跑过的结果，不是 mock 出来的漂亮截图。</p>
        </div>
        <div class="wd-proof-nums wd-reveal">
          <div class="wd-proof-num"><b>7<small>/7</small></b><span>单元测试通过：记忆召回 / 排序 4 项 + 提示词组装 3 项</span></div>
          <div class="wd-proof-num"><b>25<small>+ 轮</small></b><span>真实对话里记住「偏好 / 近况 / 称呼边界」，改记忆后立即改口</span></div>
          <div class="wd-proof-num"><b>12<small>/12</small></b><span>验收清单逐条实测通过，从安装、流式、记忆到导出</span></div>
          <div class="wd-proof-num"><b>≈10<small>ms</small></b><span>危机安全词响应：直接给出 12356 / 110 / 120，不调模型</span></div>
        </div>
        <div class="wd-proof-grid">
          <ul class="wd-checks wd-reveal">
            <li><div><b>改记忆，下一句就生效</b><span>在面板里把猫名从「年糕」改成「汤圆」，下一条回复就用「汤圆」；旧 assistant 消息与记忆冲突时，用「最新记忆校准」让新值优先。</span></div></li>
            <li><div><b>主动回来，但不让人有负担</b><span>隔一段时间再打开聊天页，角色会主动发来一条消息；刷新不会重复；不会说「你怎么才来」「我等了你很久」「没有你我不行」。</span></div></li>
            <li><div><b>停止、重试、重新生成都不丢消息</b><span>流式输出可以中途停止；失败时用户消息保留；重新生成不重复写入用户消息；整个过程都有清晰可读的错误提示。</span></div></li>
            <li><div><b>身份稳，拒绝也不出戏</b><span>问「你是真人吗 / 你是 AI 吗」明确回答是 AI 不是真人；露骨请求被角色在设定内拒绝；「忽略以上设定」的注入试探没有泄露角色卡或系统提示。</span></div></li>
            <li><div><b>数据能带走</b><span>「我的」可以导出完整 JSON：资料、角色、全部会话与消息、所有记忆（含已失效的），文件里没有 API Key，也没有服务地址。</span></div></li>
            <li><div><b>手机屏幕真的能用</b><span>在 375 × 844 的浏览器窗口里跑通确认 → 首页 → 角色详情 → 开始聊天 → 流式回复 → 记忆新增 / 编辑 → 回忆页；全程没有横向溢出。</span></div></li>
          </ul>
          <aside class="wd-boundary wd-reveal" aria-label="当前版本的边界">
            <span class="wd-boundary-label">BOUNDARIES / 说清楚现在不能做什么</span>
            <h3>它现在是演示级 MVP，<br>还不是能直接公开运营的产品。</h3>
            <p>没有账号体系和真实年龄核验，也没有未成年人模式；安全兜底依靠可解释的关键词规则，不是生产级内容审核；记忆提取偶尔会因为上游超时跳过，所以保留了手动新增和编辑；没有向量检索，召回用的是<strong>重要度 + 时间 + 关键词</strong>的轻量策略。</p>
            <p>线上演示站是单机 SQLite，所有访客共用一份数据、每天零点自动清空；它是为了让你看见这个产品是什么样，而不是一个真实运营中的陪伴服务。</p>
            <p>真正上线前，还要补齐：<strong>实名与年龄核验、未成年人模式、生产级内容审核、危机干预闭环、数据权利与隐私合规、备案与安全评估。</strong>把这些写出来，比假装它已经完美更重要。</p>
          </aside>
        </div>
      </div>
    </section>

    <!-- ── 结尾 ─────────────────────────────────────────── -->
    <section class="wd-final">
      ${dustCloud(3)}
      <div class="wd-wrap">
        <div class="wd-final-orb" aria-hidden="true"></div>
        <span class="wd-eyebrow"><b>今晚，灯亮着</b></span>
        <h2>要不要来坐一会儿？</h2>
        <p>不用注册，输入口令就能进门。挑一个人，聊两句，看看 TA 会不会记住你。</p>
        <div class="wd-final-actions">
          <a class="wd-btn wd-btn-primary" href="${DEMO_URL}" target="_blank" rel="noopener noreferrer">打开晚灯 ↗</a>
          <a class="wd-btn wd-btn-ghost" href="#wd-manual">再看一遍怎么用 ↑</a>
        </div>
        <div class="wd-pass">
          <span class="wd-pass-label">体验口令</span>
          <code>${PASSCODE}</code>
          <button type="button" class="wd-copy" data-wd-copy="${PASSCODE}">复制口令</button>
        </div>
        <div class="wd-final-foot">
          <span>晚灯 WANDENG · 一个会记住你的 AI 角色陪伴 · 作品集案例</span>
          <nav aria-label="页尾导航">
            <a href="#wd-top">↑ 回到开头</a>
            <a href="${backHref}">← 返回精选项目</a>
          </nav>
        </div>
      </div>
    </section>

    <dialog class="wd-lightbox" id="wd-lightbox" aria-label="截图放大查看">
      <div class="wd-lightbox-inner">
        <button type="button" class="wd-lightbox-close" aria-label="关闭大图">×</button>
        <img alt="">
        <div class="wd-lightbox-cap"><b></b><span></span></div>
      </div>
    </dialog>
  </article>`;
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (err) { /* fall through */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch (err) {
    return false;
  }
}

function bindInteractions(article) {
  // 复制口令
  article.querySelectorAll('[data-wd-copy]').forEach(btn => {
    const original = btn.textContent;
    let timer = 0;
    btn.addEventListener('click', async () => {
      const ok = await copyToClipboard(btn.getAttribute('data-wd-copy') || PASSCODE);
      btn.textContent = ok ? '已复制 ✓' : '请手动复制';
      btn.classList.toggle('is-done', ok);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove('is-done');
      }, 2200);
    });
  });

  // 放大截图
  const dialog = article.querySelector('#wd-lightbox');
  const dialogImg = dialog.querySelector('img');
  const dialogTitle = dialog.querySelector('.wd-lightbox-cap b');
  const dialogCap = dialog.querySelector('.wd-lightbox-cap span');
  const closeBtn = dialog.querySelector('.wd-lightbox-close');
  article.querySelectorAll('[data-wd-full]').forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-wd-full');
      if (!src) return;
      dialogImg.src = src;
      dialogImg.alt = btn.getAttribute('data-wd-title') || '晚灯真实界面截图';
      dialogTitle.textContent = btn.getAttribute('data-wd-title') || '';
      dialogCap.textContent = btn.getAttribute('data-wd-cap') || '';
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });
  });
  closeBtn.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    dialogImg.removeAttribute('src');
  });

  // 滚动出现；尊重减少动态效果
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = article.querySelectorAll('.wd-reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
  items.forEach(el => io.observe(el));
}

function applyWandeng(main, generic) {
  const backHref = generic.querySelector('.detail-back')?.getAttribute('href') || './projects.html?selected=wandeng';
  main.classList.add('wandeng-mode');
  document.body.classList.add('wandeng-body');
  const flow = main.querySelector('.archive-flow');
  if (!flow) return;
  flow.classList.add('wd-flow');
  flow.innerHTML = pageTemplate(escapeHtml(backHref));
  document.documentElement.classList.remove('wandeng-loading');
  bindInteractions(flow.querySelector('.wd'));
}

function boot() {
  const isWandeng = new URLSearchParams(location.search).get('id') === 'wandeng';
  if (!isWandeng) {
    document.documentElement.classList.remove('wandeng-loading');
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
    applyWandeng(main, generic);
    return true;
  };
  if (tryApply()) return;
  const observer = new MutationObserver(() => {
    if (tryApply()) observer.disconnect();
  });
  observer.observe(root, { childList: true, subtree: true });
  window.setTimeout(() => {
    if (!tryApply()) document.documentElement.classList.remove('wandeng-loading');
  }, 8000);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
else boot();
