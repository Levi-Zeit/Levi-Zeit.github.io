(function () {
  const btn = document.getElementById('lang-toggle');
  if (!btn) return;
  let lang = 'en';
  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang === 'cn' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-en][data-cn]').forEach((el) => {
      el.textContent = el.getAttribute(lang === 'cn' ? 'data-cn' : 'data-en');
    });
    btn.textContent = lang === 'cn' ? 'EN' : '中文';
  }
  btn.addEventListener('click', () => applyLang(lang === 'en' ? 'cn' : 'en'));
})();
