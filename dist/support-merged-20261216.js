/* FAQ and search from the merged Support sheet. */
window.renderNarraMergedSupport = function (data, contactMarkup, escapeHtml) {
  const e = escapeHtml;
  const value = (section, component) => data.find(r => r[0] === section && r[1] === component)?.[2] || '';
  const categories = ['Bắt đầu sử dụng', 'Tài khoản', 'Tính năng & AI Tutor', 'Gói học', 'Thanh toán', 'Hỗ trợ kỹ thuật'];
  const featured = new Set(['BD01', 'BD02', 'BD03', 'TN01', 'TN02', 'GH01', 'GH02', 'GH03']);
  const linkAnswer = raw => e(raw)
    .replace(/support\.narra@ican\.vn/g, '<a href="mailto:support.narra@ican.vn">support.narra@ican.vn</a>')
    .replace(/Chính sách bảo mật/g, '<a href="#/chinh-sach-bao-mat">Chính sách bảo mật</a>')
    .replace(/Chính sách thanh toán và hoàn tiền/g, '<a href="#/chinh-sach-thanh-toan">Chính sách thanh toán</a> và <a href="#/chinh-sach-hoan-tien">Chính sách hoàn tiền</a>')
    .replace(/Fanpage Narra/g, '<a href="https://www.facebook.com/narravn" target="_blank" rel="noopener noreferrer">Fanpage Narra</a>');
  const questions = data.filter(r => categories.includes(r[0]) && /^(BD|TK|TN|GH|TT|KT)\d+$/.test(r[1] || ''));
  const links = { TK04: '#/chinh-sach-bao-mat', GH02: '#/goi-hoc?section=pricing-comparison', TT04: '#/chinh-sach-hoan-tien' };
  function faqAction([, id, , label]) {
    const title = e(id === 'TT04' ? 'XEM CHÍNH SÁCH HOÀN TIỀN' : label);
    if (links[id]) return `<a class="button secondary" href="${links[id]}">${title}</a>`;
    if (id === 'TN04') return `<button type="button" class="button secondary" aria-haspopup="dialog" aria-controls="support-user-guide">${title}</button>`;
    if (id === 'TN05') return `<button type="button" class="button secondary" data-scroll-contact>${title}</button>`;
    if (id === 'BD04') return `<button type="button" class="button download">${title}</button>`;
    return '';
  }
  const faq = questions.map(r => {
    const [question, ...parts] = r[2].split('\n\n');
    const answer = parts.join('\n\n').replace('[phiên bản tối thiểu]', '[phiên bản tối thiểu chưa được xác nhận]');
    const action = faqAction(r);
    return '<details class="brief-help-item" data-faq-category="' + e(r[0]) + '" data-featured="' + featured.has(r[1]) + '"' + (featured.has(r[1]) ? '' : ' hidden') + '><summary>' + e(question) + '</summary><p>' + linkAnswer(answer) + '</p>' + action + '</details>';
  }).join('');
  const filters = ['Tất cả', ...categories].map((name, i) => '<button type="button" data-brief-filter="' + e(name) + '" class="' + (i ? '' : 'active') + '">' + e(name) + '</button>').join('');
  const keywords = value('Support Hero', 'Suggested Keywords').split(', ').map(name => '<button type="button" data-search-keyword="' + e(name) + '">' + e(name) + '</button>').join('');
  return '<div class="support-design"><section class="support-hero"><div class="wrap"><span class="support-badge">' + e(value('Support Hero', 'Section Label')) + '</span><h1>' + e(value('Support Hero', 'Headline')) + '</h1><p class="support-description">' + e(value('Support Hero', 'Description')) + '</p><div class="support-search-shell"><label><span class="sr-only">Tìm kiếm hỗ trợ</span><input id="brief-search" type="search" placeholder="Bạn cần Narra hỗ trợ điều gì?"></label><button type="button" data-support-search>TÌM KIẾM</button></div><div class="support-keywords"><span>Gợi ý:</span>' + keywords + '</div></div></section>'
    + '<section class="support-faq"><div class="wrap"><div class="support-faq-heading"><h2>' + e(value('FAQ', 'Section Label')) + '</h2><p>' + e(value('FAQ', 'Description')) + '</p></div><div class="filter-tabs brief-faq-filters">' + filters + '</div><div class="brief-question-list" id="brief-faq">' + faq + '</div><p class="support-search-empty" hidden>Chưa tìm thấy câu trả lời phù hợp.</p><div class="support-faq-more"><span>' + e(value('FAQ', 'More Questions')) + '</span><button class="button secondary" type="button" data-scroll-contact>LIÊN HỆ HỖ TRỢ</button></div></div></section>'
    + contactMarkup + '</div>';
};

document.addEventListener('click', event => {
  if (event.target.closest('[aria-controls="support-user-guide"]')) {
    const guide = document.getElementById('support-user-guide');
    guide.showModal();
    guide.scrollTop = 0;
  }
  const scroll = event.target.closest('[data-scroll-contact]');
  if (scroll) document.querySelector('#contact-form')?.scrollIntoView({behavior:'smooth', block:'start'});
  const keyword = event.target.closest('[data-search-keyword]');
  if (keyword) {
    const input = document.querySelector('#brief-search');
    if (input) { input.value = keyword.dataset.searchKeyword; input.dispatchEvent(new Event('input', {bubbles:true})); }
  }
  const search = event.target.closest('[data-support-search]');
  if (search) openSupportResult();
});
function filterSupportSearch() {
  const input = document.querySelector('#brief-search');
  if (!input) return;
  const query = input.value.trim().toLocaleLowerCase('vi');
  const items = [...document.querySelectorAll('#brief-faq details')];
  for (const item of items) {
    item.hidden = query ? !item.textContent.toLocaleLowerCase('vi').includes(query) : item.dataset.featured !== 'true';
    item.open = false;
  }
  const empty = document.querySelector('.support-search-empty');
  if (empty) empty.hidden = items.some(item => !item.hidden);
  if (query) document.querySelectorAll('[data-brief-filter]').forEach(b => b.classList.remove('active'));
}
function openSupportResult() {
  filterSupportSearch();
  const result = document.querySelector('#brief-faq details:not([hidden])');
  if (result) { result.open = true; result.scrollIntoView({behavior:'smooth', block:'center'}); }
  else document.querySelector('.support-search-empty')?.scrollIntoView({behavior:'smooth', block:'center'});
}
document.addEventListener('input', event => { if (event.target.id === 'brief-search') filterSupportSearch(); });
document.addEventListener('keydown', event => {
  if (event.target.id === 'brief-search' && event.key === 'Enter') { event.preventDefault(); openSupportResult(); }
});
