// 简洁的交互：主题切换 + 平滑滚动
(function(){
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');

  // 读取并应用主题（优先 localStorage）
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (prefersDark ? 'dark' : 'light');
  if(initial === 'dark') root.setAttribute('data-theme','dark');

  function setTheme(theme){
    if(theme === 'dark'){
      root.setAttribute('data-theme','dark');
      toggle.textContent = '☀️';
    } else {
      root.removeAttribute('data-theme');
      toggle.textContent = '🌙';
    }
    localStorage.setItem('theme', theme);
  }

  toggle.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    setTheme(isDark ? 'light' : 'dark');
  });

  // 平滑滚动（对所有锚点链接生效）
  document.addEventListener('click', function(e){
    const a = e.target.closest('a[href^="#"]');
    if(!a) return;
    const id = a.getAttribute('href');
    if(id === '#' || id === '') return;
    const el = document.querySelector(id);
    if(el){
      e.preventDefault();
      el.scrollIntoView({behavior:'smooth', block:'start'});
    }
  }, false);
})();