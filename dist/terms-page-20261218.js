function narraTermsPage() {
  const escape = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const format = s => escape(s)
    .replace(/(support\.narra@ican\.vn|partner\.narra@ican\.vn)/g, '<a href="mailto:$1">$1</a>')
    .replace(/https:\/\/www\.facebook\.com\/narravn/g, '<a href="https://www.facebook.com/narravn" target="_blank" rel="noopener noreferrer">https://www.facebook.com/narravn</a>')
    .replace(/Chính sách bảo mật/g, '<a href="#/chinh-sach-bao-mat">Chính sách bảo mật</a>')
    .replace(/Chính sách thanh toán/g, '<a href="#/chinh-sach-thanh-toan">Chính sách thanh toán</a>')
    .replace(/Chính sách hoàn tiền/g, '<a href="#/chinh-sach-hoan-tien">Chính sách hoàn tiền</a>');
  const sections = [];
  for (const item of narraTermsContent.slice(2)) {
    if (item.s === 'HEADING_2') sections.push({title:item.t, items:[]});
    else if (sections.length) sections[sections.length-1].items.push(item);
  }
  const body = sections.map((section,i) => {
    let content = '', list = false;
    for (const item of section.items) {
      if (item.l && !list) { content += '<ul>'; list = true; }
      if (!item.l && list) { content += '</ul>'; list = false; }
      content += item.l ? '<li>'+format(item.t)+'</li>' : '<p>'+format(item.t)+'</p>';
    }
    if (list) content += '</ul>';
    return '<section id="terms-'+(i+1)+'"><h2>'+escape(section.title)+'</h2>'+content+'</section>';
  }).join('');
  const links = sections.map((s,i) => '<a href="#/dieu-khoan-su-dung?section=terms-'+(i+1)+'">'+escape(s.title)+'</a>').join('');
  const open = matchMedia('(max-width: 767px)').matches ? '' : 'open';
  return '<div class="terms-page policy-page wrap"><div class="terms-heading"><h1>'+escape(narraTermsContent[0].t)+'</h1></div><div class="terms-layout"><aside class="terms-toc"><details '+open+'><summary>Mục lục</summary><div class="terms-links" role="navigation" aria-label="Mục lục điều khoản">'+links+'</div></details></aside><article class="terms-body">'+body+'</article></div></div>';
}

function scrollToTermsSection() {
  const hash = location.hash;
  if (!/^#\/(?:dieu-khoan-su-dung|chinh-sach-(?:bao-mat|thanh-toan|hoan-tien))\?/.test(hash)) return;
  const section = new URLSearchParams(hash.split('?')[1]).get('section');
  if (!/^terms-(?:[1-9]|1[0-6])$/.test(section || '')) return;
  requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView({block:'start', behavior:'instant'})));
}
window.addEventListener('hashchange', scrollToTermsSection);
window.addEventListener('narra:brief-ready', scrollToTermsSection);
window.addEventListener('DOMContentLoaded', scrollToTermsSection);
document.addEventListener('click', event => {
  const link = event.target.closest('.terms-links a');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const targetHash = link.getAttribute('href');
  const route = location.hash.split('?')[0];
  if (targetHash.split('?')[0] !== route) return;
  const section = new URLSearchParams(targetHash.split('?')[1]).get('section');
  const destination = document.getElementById(section);
  if (!destination) return;
  event.preventDefault();
  if (location.hash !== targetHash) history.pushState(null, '', targetHash);
  document.querySelectorAll('.terms-links a').forEach(a => {
    if (a === link) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
  if (matchMedia('(max-width: 767px)').matches) link.closest('details').open = false;
  const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  requestAnimationFrame(() => requestAnimationFrame(() => destination.scrollIntoView({block:'start', behavior})));
});
