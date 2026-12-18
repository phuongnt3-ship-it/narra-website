const narraSeoTitles = ["Vì sao học tiếng Anh nhiều năm nhưng vẫn ngại giao tiếp?","Học tiếng Anh 10 phút mỗi ngày có hiệu quả không?","Từ Yes/No đến tự tin giao tiếp, phỏng vấn bằng tiếng Anh","NARRA – App học tiếng Anh giao tiếp cùng AI Tutor","7 cách luyện nói tiếng Anh tại nhà cho người bận rộn | NARRA"];
function articleEscape(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function narraPublishedDate(value) {
  const date = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(value + 'T00:00:00Z') : null;
  const valid = date && !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  return valid ? value : '';
}
function narraSortArticles(articles, order = 'newest') {
  return [...articles].sort((a, b) => {
    const first = narraPublishedDate(a.publishedAt), second = narraPublishedDate(b.publishedAt);
    if (!first || !second) return first ? -1 : second ? 1 : 0;
    return order === 'oldest' ? first.localeCompare(second) : second.localeCompare(first);
  });
}
function narraArticleDate(article) {
  const value = narraPublishedDate(article.publishedAt);
  const date = value ? new Date(value + 'T00:00:00Z') : null;
  const valid = !!date;
  const label = valid ? `<time datetime="${value}">${new Intl.DateTimeFormat('vi-VN', {timeZone:'UTC'}).format(date)}</time>` : 'Chưa được xác nhận';
  return `<span class="blog-published"><svg class="blog-calendar" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/></svg><span>Ngày đăng: ${label}</span></span>`;
}
document.addEventListener('change', event => {
  if (event.target.id !== 'blog-sort') return;
  const grid = document.querySelector('#blog-grid');
  const filter = document.querySelector('#blog-filters .active')?.dataset.blogFilter || 'Tất cả';
  if (grid) grid.innerHTML = blogCards(filter, event.target.value);
});
function narraArticleRoute(article) { return '#/blog/' + article.slug; }
function narraArticleFigure(item) {
  const e = articleEscape;
  if (item.cover) return '';
  const group = [['avery.png','Avery'],['tutor-half-20261214/kai.png','Kai'],['tutor-half-20261214/maya.png','Maya'],['tutor-half-20261214/leo.png','Leo']];
  const visual = item.src === 'GROUP'
    ? `<div class="article-tutor-group">${group.map(([src,name]) => `<div><img src="assets/${src}" alt="" loading="lazy"><span>${name}</span></div>`).join('')}</div>`
    : `<img src="assets/${e(item.src)}" alt="${e(item.alt)}" loading="lazy">`;
  return `<figure class="article-illustration">${visual}${item.demo ? '<figcaption>Hình minh họa demo</figcaption>' : ''}</figure>`;
}
function narraArticleBlocks(blocks, images = []) {
  const e = articleEscape;
  let html = '', list = false, section = false, heading = 0;
  for (const [index, block] of blocks.entries()) {
    const figures = images.filter(item => item.at === index && !item.cover);
    if (figures.length) {
      if (list) { html += '</ul>'; list = false; }
      html += figures.map(narraArticleFigure).join('');
    }
    if (block.t !== 'li' && list) { html += '</ul>'; list = false; }
    if (block.t === 'h') {
      if (section) html += '</section>';
      const isMajor = /^\d+\.\s/.test(block.s);
      html += '<section id="muc-' + (++heading) + '"><h2 class="' + (isMajor ? 'article-heading-major' : 'article-heading-minor') + '" style="font-size:' + (isMajor ? '28px' : '21px') + ' !important">' + e(block.s) + '</h2>';
      section = true;
    } else if (block.t === 'li') {
      if (!list) { html += '<ul>'; list = true; }
      html += '<li>' + e(block.s) + '</li>';
    } else if (block.t === 'table') {
      html += '<div class="article-table-scroll"><table><thead><tr>' +
        block.rows[0].map(cell => '<th scope="col">' + e(cell) + '</th>').join('') +
        '</tr></thead><tbody>' + block.rows.slice(1).map(row => '<tr>' +
          row.map(cell => '<td>' + e(cell) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
    } else html += '<p>' + e(block.s) + '</p>';
  }
  if (list) html += '</ul>';
  html += images.filter(item => item.at === blocks.length).map(narraArticleFigure).join('');
  if (section) html += '</section>';
  return html;
}
function narraArticlePage(article) {
  const e = articleEscape;
  const headings = article.blocks.filter(b => b.t === 'h');
  const majorHeadings = headings.map((heading, index) => ({ heading, index })).filter(({ heading }) => /^\d+\.\s/.test(heading.s));
  const related = narraArticles.filter(a => a !== article);
  return `<article class="news-article wrap">
    <div class="article-breadcrumb" aria-label="Đường dẫn trang">
      <a href="#/">Trang chủ</a> / <a href="#/blog">Câu chuyện &amp; Tin tức</a> /
      <a href="#/blog?category=${encodeURIComponent(article.category)}">${e(article.category)}</a>
    </div>
    <header class="article-header">
      <span class="article-category">${e(article.category)}</span>
      <h1 style="font-size:clamp(36px, 4.9vw, 40px) !important">${e(article.title)}</h1>
      <p class="article-meta">${e(article.description)}</p>
      <div class="article-cover-frame"><img class="article-cover" src="assets/${e(article.image)}" alt=""></div>
    </header>
    <div class="article-reading-layout">
      <aside class="article-sidebar" aria-label="Chia sẻ bài viết">
        ${narraArticleDate(article)}
        <div class="article-share"><button type="button" class="button secondary" data-article-share>Chia sẻ bài viết</button><span role="status" data-article-share-status></span></div>
      </aside>
      <div class="article-body">
        ${majorHeadings.length ? `<div class="article-toc" aria-label="Mục lục"><h2 style="font-size:28px !important">Mục lục</h2><ol style="list-style:none;padding-left:0">${majorHeadings.map(({ heading, index }) => `<li><a href="#muc-${index+1}">${e(heading.s)}</a></li>`).join('')}</ol></div>` : ''}
        ${narraArticleBlocks(article.blocks, narraArticleImages[article.slug])}
      </div>
    </div>
    <section class="article-related">
      <div class="article-related-heading"><h2>Đọc thêm theo chủ đề</h2>
        <div class="article-related-controls" role="group" aria-label="Cuộn danh sách đọc thêm">
          <button type="button" data-related-scroll="-1" aria-label="Cuộn về trước">‹</button>
          <button type="button" data-related-scroll="1" aria-label="Cuộn tiếp">›</button>
        </div>
      </div>
      <div class="article-related-track">${related.map(a => `<a href="${narraArticleRoute(a)}"><img src="assets/${e(a.image)}" alt="" loading="lazy"><span>${e(a.category)}</span><strong>${e(a.title)}</strong></a>`).join('')}</div>
    </section>
    <section class="article-cta"><div><h2 style="font-size:21px !important">Sẵn sàng thực hành điều bạn vừa học?</h2><p>Đừng chỉ đọc về tiếng Anh. Hãy biến kiến thức thành phản xạ nói cùng Narra.</p></div><a class="button secondary" href="#/giai-phap-hoc-tap">Khám phá giải pháp học tập</a></section>
  </article>`;
}
