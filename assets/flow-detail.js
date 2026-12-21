/* ─────────────────────────────────────────────────────────────
   项目详情 · 其它项目的「流程页」直接作为项目详情展示
   不再单独放「在线看流程」按钮，点项目详情就能看完整内容。
   ───────────────────────────────────────────────────────────── */
const FLOW_PAGES = {
  shangxin: {
    src: './flow-pages/06-shangxin.html',
    title: '上新工坊 · 电商上新素材本地生成',
  },
  cutflow: {
    src: './flow-pages/05-cutflow.html',
    title: '剪流 CUTFLOW · 本地视频剪辑工作流',
  },
  uav: {
    src: './flow-pages/01-uav.html',
    title: '无人机飞行培训 · AI 动作评估',
  },
  kaka: {
    src: './flow-pages/02-kaka.html',
    title: '咔卡 Kaka · 饮食手帐',
  },
  titaijing: {
    src: './flow-pages/03-titaijing.html',
    title: '体态镜 · AI 体态评估',
  },
  litigation: {
    src: './flow-pages/04-litigation.html',
    title: '证目 · 律所诉讼证据与策略工作台',
  },
};

function applyFlow(main, flow, cfg, id) {
  main.classList.add('flow-mode', `flow-${id}`);
  document.body.classList.add('flow-body');
  const backHref = `./projects.html?v=bc9781ea-b30&selected=${encodeURIComponent(id)}`;
  flow.innerHTML = `
    <div class="flow-shell">
      <div class="flow-bar">
        <a class="flow-back" href="${backHref}">← 返回精选项目</a>
        <span class="flow-bar-title">${cfg.title}</span>
      </div>
      <iframe
        src="${cfg.src}"
        title="${cfg.title}"
        loading="eager"
        referrerpolicy="same-origin"
      ></iframe>
    </div>`;
  document.title = `${cfg.title} · 精选项目`;
  document.documentElement.classList.remove('flow-loading');

  const header = main.querySelector(':scope > header');
  const syncHeaderHeight = () => {
    const h = header ? Math.round(header.getBoundingClientRect().height) : 78;
    document.documentElement.style.setProperty('--flow-head-h', `${h || 78}px`);
  };
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight);
  window.addEventListener('orientationchange', () => window.setTimeout(syncHeaderHeight, 120));
  if (header && 'ResizeObserver' in window) {
    new ResizeObserver(syncHeaderHeight).observe(header);
  }
}

function bootFlow() {
  const id = new URLSearchParams(location.search).get('id') || '';
  const cfg = FLOW_PAGES[id];
  if (!cfg) {
    document.documentElement.classList.remove('flow-loading');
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
    const flow = main.querySelector('.archive-flow');
    if (!flow) return false;
    done = true;
    applyFlow(main, flow, cfg, id);
    return true;
  };
  if (tryApply()) return;

  const observer = new MutationObserver(() => {
    if (tryApply()) observer.disconnect();
  });
  observer.observe(root, { childList: true, subtree: true });
  window.setTimeout(() => {
    if (!tryApply()) document.documentElement.classList.remove('flow-loading');
  }, 8000);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootFlow, { once: true });
else bootFlow();
