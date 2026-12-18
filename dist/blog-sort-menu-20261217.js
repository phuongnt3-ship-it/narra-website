document.addEventListener('click', event => {
  const option = event.target.closest('[data-blog-sort]');
  if (option) {
    const select = document.querySelector('#blog-sort');
    const menu = option.closest('.news-sort-menu');
    if (!select || !menu) return;
    select.value = option.dataset.blogSort;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    menu.querySelector('.news-sort-current').textContent = option.textContent.replace('✓', '').trim();
    menu.querySelectorAll('[data-blog-sort]').forEach(button => {
      button.setAttribute('aria-pressed', String(button === option));
    });
    menu.open = false;
    menu.querySelector('summary').focus();
    return;
  }
  document.querySelectorAll('.news-sort-menu[open]').forEach(menu => {
    if (!menu.contains(event.target)) menu.open = false;
  });
});
