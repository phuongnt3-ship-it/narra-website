const demoArticleRoute = '#/blog/luyen-noi-tieng-anh-5-phut';
const demoArticleTitle = '5 phút luyện nói tiếng Anh: kể một chuyện nhỏ mỗi ngày';

function demoArticle() {
  const related = [
    ['Phương pháp học', 'Xây thói quen luyện nói', 'narry'],
    ['Câu chuyện người học', 'Khám phá hành trình luyện nói', 'narry-end'],
    ['Tin tức Narra', 'Xem tin tức và cập nhật từ Narra', 'narry-icon']
  ];
  return `<article class="news-article wrap">
    <div class="article-breadcrumb" aria-label="Đường dẫn trang">
      <a href="#/">Trang chủ</a> / <a href="#/blog">Câu chuyện &amp; Tin tức</a> /
      <a href="#/blog?category=B%C3%AD%20quy%E1%BA%BFt%20luy%E1%BB%87n%20n%C3%B3i">Bí quyết luyện nói</a> /
      <span aria-current="page">${demoArticleTitle}</span>
    </div>
    <header class="article-header">
      <span class="article-category">Bí quyết luyện nói</span>
      <h1>${demoArticleTitle}</h1>
      <p class="article-meta">Ban biên tập Narra · <time datetime="2026-12-14">14/12/2026</time> · Khoảng 5 phút đọc · Bài demo</p>
      <div class="article-cover-frame"><img class="article-cover" src="assets/about-story-origin-v1.png" alt="Narry mở sách và khám phá những câu chuyện"></div>
    </header>
    <div class="article-reading-layout">
      <aside class="article-sidebar" aria-label="Thông tin và chia sẻ bài viết">
        <p class="article-date"><span>Ngày đăng bài</span><time datetime="2026-12-14">14/12/2026</time></p>
        <div class="article-share"><button type="button" class="button secondary" data-article-share>Chia sẻ bài viết</button><span role="status" data-article-share-status></span></div>
      </aside>
      <div class="article-body">
      <p>Bạn có thể hiểu một câu tiếng Anh khi đọc, nhưng đến lúc tự nói lại không biết bắt đầu từ đâu. Thử chọn một chuyện vừa xảy ra hôm nay, chẳng hạn một lần lỡ xe buýt hay một món bạn mới ăn. Dành năm phút để kể chuyện đó thành tiếng bằng những câu bạn đã biết.</p>
      <div class="article-toc">
        <h2>Mục lục</h2>
        <ol>
          <li><a href="#chon-chuyen">Chọn một chuyện nhỏ</a></li>
          <li><a href="#ke-thanh-tieng">Kể thành tiếng và nghe lại</a></li>
          <li><a href="#noi-lan-hai">Nói lần hai với một thay đổi</a></li>
          <li><a href="#vi-du-ke-chuyen">Một câu chuyện qua hai lần kể</a></li>
          <li><a href="#khi-bi-tu">Làm gì khi đang nói thì bí từ?</a></li>
          <li><a href="#lich-bay-ngay">Lịch luyện nói 7 ngày</a></li>
        </ol>
      </div>
      <section id="chon-chuyen">
        <h2>1. Chọn một chuyện nhỏ</h2>
        <p>Dùng phút đầu để trả lời ba câu hỏi: chuyện gì xảy ra, bạn đã làm gì và bạn cảm thấy thế nào? Ghi vài từ khóa thôi. Ví dụ: <em>missed the bus · walked to class · felt tired</em>.</p>
      </section>
      <section id="ke-thanh-tieng">
        <h2>2. Kể thành tiếng và nghe lại</h2>
        <p>Dành một phút để nói, rồi một phút nghe lại. Nếu bí một từ, thử diễn đạt bằng từ đơn giản hơn hoặc chuyển sang câu tiếp theo.</p>
        <blockquote lang="en">I missed my bus this morning, so I walked to class. I felt tired when I arrived, but I still got there on time.</blockquote>
      </section>
      <section id="noi-lan-hai">
        <h2>3. Nói lần hai với một thay đổi</h2>
        <p>Trong hai phút cuối, chọn đúng một chỗ để sửa. Nếu hai câu nghe rời rạc, thử nối chúng bằng <em>so</em> hoặc <em>because</em>. Nếu đoạn kết chưa rõ, thêm một chi tiết: <em lang="en">Next time, I’ll leave ten minutes earlier.</em> Kể lại từ đầu để nghe câu chuyện đã thay đổi thế nào.</p>
        <figure class="article-timer">
          <div><strong>1 phút</strong><span>Chọn chuyện và ghi từ khóa</span></div>
          <div><strong>2 phút</strong><span>Kể thành tiếng và nghe lại</span></div>
          <div><strong>2 phút</strong><span>Sửa một chi tiết rồi kể lại</span></div>
          <figcaption>Lịch luyện nói 5 phút</figcaption>
        </figure>
      </section>
      <section id="vi-du-ke-chuyen">
        <h2>4. Một câu chuyện qua hai lần kể</h2>
        <p>Giả sử hôm nay bạn gọi một món ở quán cà phê nhưng nhận nhầm đồ uống. Bạn có thể kể lần đầu bằng ba câu ngắn. Mỗi câu nói một việc để bạn dễ nhớ thứ tự:</p>
        <blockquote lang="en">I ordered an iced coffee. The barista gave me a hot coffee. I asked for an iced one.</blockquote>
        <p>Khi nghe lại, bạn nhận ra người nghe chưa biết chuyện kết thúc thế nào. Lần hai, giữ sự việc cũ và thêm một câu về kết quả. Bạn cũng có thể dùng <em lang="en">but</em> để nối điều mình mong đợi với điều đã xảy ra:</p>
        <blockquote lang="en">I ordered an iced coffee, but the barista gave me a hot one. I said, “Sorry, I ordered an iced coffee.” She checked my order and made me a new one.</blockquote>
        <p>Để luyện thêm với chính câu chuyện này, thử kể từ góc nhìn của nhân viên quán. Bắt đầu bằng <em lang="en">A customer ordered an iced coffee…</em> rồi nói tiếp điều bạn sẽ làm. Đổi người kể giúp bạn dùng lại cùng nhóm từ trong một câu chuyện mới.</p>
      </section>
      <section id="khi-bi-tu">
        <h2>5. Làm gì khi đang nói thì bí từ?</h2>
        <p>Thay vì dừng ngay để tra từ, thử nói tiếp bằng một trong ba cách dưới đây. Sau khi kể xong, ghi lại cụm từ đã làm bạn khựng để tra và dùng thử trong lần sau.</p>
        <ul>
          <li><strong>Mô tả công dụng.</strong> Nếu quên từ <em lang="en">receipt</em>, thử nói <em lang="en">the paper that shows what I paid</em>.</li>
          <li><strong>Dùng một từ quen hơn.</strong> Nếu chưa nhớ <em lang="en">exhausted</em>, <em lang="en">very tired</em> vẫn diễn đạt được ý.</li>
          <li><strong>Xin một nhịp để nghĩ.</strong> Trong hội thoại, câu <em lang="en">Let me think for a second</em> cho bạn thêm thời gian trước khi nói tiếp.</li>
        </ul>
        <p>Khi nghe lại bản thu, chọn một câu bạn thấy khó nói nhất. Rút câu đó xuống còn một ý, nói lại chậm và rõ, sau đó đặt nó trở lại câu chuyện. Ví dụ, thay vì gom thời gian, địa điểm và lý do vào một câu, hãy bắt đầu bằng <em lang="en">I got to work late</em>, rồi giải thích ở câu kế tiếp.</p>
      </section>
      <section id="lich-bay-ngay">
        <h2>6. Lịch luyện nói 7 ngày</h2>
        <p>Mỗi ngày chọn một đề bên dưới. Nếu một đề khó, kể lại chuyện hôm trước và đổi một chi tiết như thời gian, địa điểm hoặc kết quả.</p>
        <ol>
          <li><strong>Ngày 1:</strong> Kể một việc bạn làm ngay sau khi thức dậy.</li>
          <li><strong>Ngày 2:</strong> Kể về một món bạn vừa ăn và lý do bạn thích hoặc không thích món đó.</li>
          <li><strong>Ngày 3:</strong> Kể một lần kế hoạch thay đổi vào phút chót. Bạn đã làm gì tiếp theo?</li>
          <li><strong>Ngày 4:</strong> Giới thiệu một nơi bạn hay ghé và chỉ đường đến đó từ một địa điểm quen thuộc.</li>
          <li><strong>Ngày 5:</strong> Kể lại một cuộc trò chuyện ngắn. Dùng <em lang="en">I asked…</em> và <em lang="en">They said…</em>.</li>
          <li><strong>Ngày 6:</strong> Kể một việc bạn định làm ngày mai và lý do.</li>
          <li><strong>Ngày 7:</strong> Kể lại chuyện ngày đầu rồi nghe hai bản thu. Để ý một câu giờ dễ nói hơn và một chỗ bạn vẫn hay dừng.</li>
        </ol>
        <p>Nếu luyện cùng AI Tutor, bạn có thể nói ngay từ đầu mình muốn tập gì: <em lang="en">I’ll tell you a short story. Please ask me one follow-up question.</em> Khi được hỏi thêm, thử trả lời bằng một câu đầy đủ trước khi bổ sung chi tiết.</p>
      </section>
      </div>
    </div>
    <section class="article-related">
      <div class="article-related-heading">
        <h2>Đọc thêm theo chủ đề</h2>
        <div class="article-related-controls" role="group" aria-label="Cuộn danh sách đọc thêm">
          <button type="button" data-related-scroll="-1" aria-label="Cuộn về trước">‹</button>
          <button type="button" data-related-scroll="1" aria-label="Cuộn tiếp">›</button>
        </div>
      </div>
      <div class="article-related-track">${related.map(([category,title,asset])=>`<a href="#/blog?category=${encodeURIComponent(category)}"><img src="assets/${asset}.png" alt="" loading="lazy"><span>${category}</span><strong>${title}</strong></a>`).join('')}</div>
    </section>
    <section class="article-cta"><div><h2>Sẵn sàng thực hành điều bạn vừa học?</h2><p>Đừng chỉ đọc về tiếng Anh. Hãy biến kiến thức thành phản xạ nói cùng Narra.</p></div><a class="button secondary" href="#/giai-phap-hoc-tap">Khám phá giải pháp học tập</a></section>
  </article>`;
}

document.addEventListener('click', async event => {
  const relatedControl = event.target.closest('[data-related-scroll]');
  if (relatedControl) {
    const track = relatedControl.closest('.article-related').querySelector('.article-related-track');
    const card = track.firstElementChild;
    if (card) {
      const distance = card.getBoundingClientRect().width + 18;
      track.scrollBy({ left: distance * Number(relatedControl.dataset.relatedScroll), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
    return;
  }
  const jump = event.target.closest('.article-toc a');
  if (jump) {
    const heading = document.getElementById(jump.hash.slice(1));
    if (heading) {
      event.preventDefault();
      heading.scrollIntoView();
    }
    return;
  }
  const button = event.target.closest('[data-article-share]');
  if (!button) return;
  const status = button.parentElement.querySelector('[data-article-share-status]');
  const url = location.href;
  const title = document.querySelector('.news-article h1')?.textContent || demoArticleTitle;
  try {
    if (navigator.share) {
      await navigator.share({ title, url });
    } else {
      await navigator.clipboard.writeText(url);
      status.textContent = 'Đã sao chép liên kết.';
    }
  } catch (error) {
    if (error.name !== 'AbortError') status.textContent = 'Hãy sao chép liên kết từ thanh địa chỉ.';
  }
});
