(() => {
  const button = document.querySelector('.site-header #burger');
  const menu = document.getElementById(button.getAttribute('aria-controls'));
  const mobile = matchMedia('(max-width: 1200px)');
  const expanded = () => button.getAttribute('aria-expanded') === 'true';
  function setExpanded(open, restoreFocus = false) {
    menu.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    if (restoreFocus) button.focus();
  }

  button.addEventListener('click', () => {
    const open = !expanded();
    setExpanded(open);
    if (open) menu.querySelector('a').focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && expanded()) setExpanded(false, true);
  });
  document.addEventListener('click', event => {
    if (expanded() && !event.target.closest('.site-header')) setExpanded(false);
  });
  menu.addEventListener('click', event => {
    if (event.target.closest('a') && expanded()) setExpanded(false);
  });
  mobile.addEventListener('change', () => setExpanded(false));
})();
