/* Homepage based on the current one-page Website design.pdf. */
const pdfAsset = name => `assets/homepage-pdf/${name}`;
home = function () {
  const cards = [['Kai','THE ADVENTURER','040_Im25.png','038_Im23.png'],['Avery','THE CREATIVE','051_Im35.png','049_Im33.png'],['Maya','THE CONNECTOR','043_Im28.png','041_Im26.png'],['Leo','THE MENTOR','045_Im3.png','023_Im1.png']];
  const reviews = [
    ['Minh Anh','17 tuổi | Học sinh THPT','Trước đây mình khá ngại nói tiếng Anh vì sợ phát âm sai, nhất là khi nói trước lớp. Luyện cùng AI Tutor thì mình thấy thoải mái hơn, nói sai cũng không ngại. Những lúc bí từ còn có gợi ý câu nói nên mình dễ tiếp tục cuộc trò chuyện hơn.'],
    ['Hoàng Nam','20 tuổi | Sinh viên','Mình thích nhất tính năng Free Talk vì có thể nói về bất cứ chủ đề nào mình quan tâm, từ phim ảnh, âm nhạc đến chuyện học hành. Cảm giác giống như đang trò chuyện với một người bạn hơn là học một bài tiếng Anh vậy.'],
    ['Khánh Linh','19 tuổi | Sinh viên','Trước giờ mình học tiếng Anh khá lan man, không biết nên bắt đầu từ đâu. Narra có lộ trình chia theo từng chủ đề và trình độ nên mình dễ học hơn. Mỗi bài cũng khá ngắn, khoảng 8-10 phút là mình xong 1 bài nên thấy rất tiện!'],
    ['Đức Anh','22 tuổi | Sinh viên năm cuối','Mình đang chuẩn bị đi thực tập nên khá thích phần luyện phỏng vấn bằng tiếng Anh. AI Tutor đặt câu hỏi để mình tập trả lời, sau đó góp ý những chỗ dùng từ hoặc diễn đạt chưa tự nhiên. Nhờ vậy mình biết mình cần chuẩn bị thêm những gì.'],
    ['Phương Thảo','21 tuổi | Sinh viên','Mình hay gặp tình trạng học rất nhiều từ vựng nhưng đến lúc nói lại chẳng nhớ được từ nào. Mình thích cách Narra có tính năng giúp mình kết hợp học từ, ôn tập và thực hành nói. Thay vì chỉ nhớ nghĩa của từ, mình còn được tập sử dụng từ đó trong câu.'],
    ['Minh Phương','24 tuổi | Nhân viên văn phòng','Đi làm khá bận nên mình khó duy trì việc học tiếng Anh đều đặn. Cơ mà với Narra, mình có thể dành khoảng 10 phút mỗi ngày để luyện nói. Phần theo dõi thời gian học, điểm Speaking và chuỗi ngày luyện tập cũng tạo thêm động lực để mình duy trì thói quen.']
  ];
  return `<div class="reference-home">
    <section class="home-sky-hero"><div class="ref-wrap home-sky-copy"><span>Your voice, your story!</span><h1>Kể câu chuyện của bạn <br>bằng ngôn ngữ bạn muốn</h1><p>Luyện tập giao tiếp tiếng Anh cùng AI Tutor, khám phá những cuộc hội thoại theo sở thích và từng bước tự tin sử dụng ngôn ngữ trong cuộc sống.</p><div class="home-sky-actions"><button class="button download">TẢI NARRA MIỄN PHÍ</button><a href="#introduction" class="button secondary">KHÁM PHÁ NARRA</a></div></div><div class="home-sky-stage"><img class="home-sky-tutors-composite" src="assets/home-hero-tutors-20261214.png" alt="Bốn AI Tutor Kai, Avery, Leo và Maya của Narra"></div><img class="home-sky-narry" src="${pdfAsset('037_Im22.png')}" alt="Narry"><img class="home-sky-cloud" src="${pdfAsset('001_Im1.png')}" alt=""><img class="home-sky-accent" src="${pdfAsset('032_Im18.png')}" alt=""><img class="home-sky-speech" src="${pdfAsset('036_Im21.png')}" alt=""></section>
    <section class="ref-pain" id="introduction"><div class="ref-wrap"><h2>Học tiếng Anh đã lâu,<br>nhưng bạn đã thực sự tự tin nói chưa?</h2><div class="ref-pain-stage"><img class="ref-sitting" src="${pdfAsset('058_Im5.png')}" alt="AI Tutor Avery"><div class="ref-pain-card pain-left"><img src="${pdfAsset('060_Im7.png')}" alt=""><p>Có ý tưởng nhưng không biết diễn đạt. Bạn biết mình muốn nói gì nhưng loay hoay tìm từ và ghép câu bằng tiếng Anh.</p></div><div class="ref-pain-card pain-right"><img src="${pdfAsset('025_Im11.png')}" alt=""><p>Thiếu người đồng hành. Bạn muốn luyện nói nhưng không có ai cùng thực hành thường xuyên.</p></div><div class="ref-pain-card pain-bottom"><img src="${pdfAsset('062_Im9.png')}" alt=""><p>Ngại nói vì sợ mắc lỗi. Bạn lo lắng về phát âm, ngữ pháp hoặc việc người khác đánh giá cách nói của mình.</p></div><img class="ref-small-cloud" src="${pdfAsset('001_Im1.png')}" alt=""></div><div class="ref-bridge"><img src="${pdfAsset('030_Im16.png')}" alt="Narry"><p>Bạn không cần giỏi tiếng Anh để bắt đầu nói. Hãy tự tin mở lời cùng Narra!</p><a class="button" href="#tutors">KHÁM PHÁ NARRA</a></div></div></section>
    <section class="ref-tutors ref-tutor-story" id="tutors"><div class="ref-tutor-sticky"><div class="ref-wrap"><h2>Gặp gỡ đội ngũ AI Tutor của Narra</h2><div class="ref-cards" tabindex="0" role="region" aria-label="Chọn AI Tutor bằng cách cuộn, kéo trái, phải hoặc dùng phím mũi tên">${cards.map((c,i)=>`<article class="ref-tutor-card${i===1?' is-active':''}" data-card-index="${i}" role="button" tabindex="0" aria-label="Chọn ${c[0]}" aria-current="${i===1?'true':'false'}"><div class="ref-portrait" style="background-image:url('${pdfAsset(c[3])}')"><img src="${pdfAsset(c[2])}" alt="${c[0]}" draggable="false"></div><h3>${c[0]}</h3><div class="ref-tags"><span>${c[1]}</span><span>GIỌNG AMERICAN</span></div></article>`).join('')}</div><div class="ref-dots" aria-label="Chọn AI Tutor">${cards.map((c,i)=>`<button type="button" class="ref-tutor-dot${i===1?' is-active':''}" data-dot-index="${i}" aria-label="Chọn ${c[0]}" aria-pressed="${i===1?'true':'false'}"></button>`).join('')}</div></div></div></section>
    <section class="ref-product"><div class="ref-wrap ref-product-panel"><div class="ref-product-copy"><p>Narra là ứng dụng luyện nói tiếng Anh cùng AI Tutor, giúp bạn thực hành giao tiếp chủ động, khám phá những chủ đề yêu thích và từng bước tự tin diễn đạt bằng tiếng Anh.</p><div class="ref-features">${[['Luyện tập linh hoạt','Chủ động lựa chọn chủ đề và thời gian phù hợp với bạn.','glass-flexible-20261203.png'],['Trải nghiệm cá nhân hóa','Hội thoại tự nhiên, đa dạng theo sở thích và mục tiêu học tập.','glass-personal-20261203.png'],['Tiến bộ rõ ràng','Theo dõi kết quả và phát triển kỹ năng qua từng cuộc trò chuyện.','glass-progress-20261203.png']].map(x=>`<article><img src="assets/${x[2]}" alt=""><div><h3>${x[0]}</h3><p>${x[1]}</p></div></article>`).join('')}</div></div><div class="ref-product-devices"><span class="ref-product-device"><img src="assets/learn-tutor-20261216.jpg" alt="Màn hình hội thoại cùng AI Tutor Avery"></span><span class="ref-product-device"><img src="assets/progress-overview-20261216.jpg" alt="Màn hình tổng quan tiến bộ"></span></div><img class="ref-product-narry" src="${pdfAsset('057_Im40.png')}" alt="Narry"></div></section>
    <section class="ref-social"><div class="ref-wrap ref-social-inner"><h2>Mỗi hành trình tự tin nói tiếng Anh đều bắt đầu từ một bước nhỏ.</h2><div class="ref-reviews" tabindex="0" aria-label="Cảm nhận của người học">${reviews.map((r,i)=>`<article class="ref-review"><span class="ref-review-heart" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 20.2 4.6 13C.2 8.7 6.8 2.1 12 7.3 17.2 2.1 23.8 8.7 19.4 13Z"/></svg></span><div class="ref-review-person"><span class="ref-review-avatar" aria-hidden="true"><img src="assets/review-portraits-20261215/${['minh-anh','hoang-nam','khanh-linh','duc-anh','phuong-thao','minh-phuong'][i]}.jpg" alt="" loading="lazy"></span><div><strong>${r[0]}</strong><small>${r[1]}</small></div></div><p>${r[2]}</p><div class="ref-review-decoration" aria-hidden="true"><span><svg viewBox="0 0 24 24"><path d="M12 20.2 4.6 13C.2 8.7 6.8 2.1 12 7.3 17.2 2.1 23.8 8.7 19.4 13Z"/></svg></span><span><svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 1-8 8 9 9 0 0 1-4-.9L4 19l1-3.7A8 8 0 1 1 20 11Z"/></svg></span><span><svg viewBox="0 0 24 24"><path d="m3 11 17-7-6 16-3.5-6Z M10.5 14 20 4"/></svg></span><span class="ref-review-bookmark"><svg viewBox="0 0 24 24"><path d="M7 4h10v16l-5-3-5 3Z"/></svg></span></div></article>`).join('')}</div></div></section>
    <section class="ref-final"><div class="ref-wrap"><div class="home-plans-box">
      <h2>Bắt đầu miễn phí.<br>Mở rộng trải nghiệm theo cách của bạn.</h2>
      <div class="home-plan-summary" aria-label="Tóm tắt các gói học Narra">
        <article><h3>Narra Free</h3><p class="home-plan-price">MIỄN PHÍ</p>
          <ul class="checklist"><li>Học theo lộ trình Unit</li><li>Hội thoại cùng AI Tutor trong Unit (tối đa 5 phút/ngày)</li><li>Phản hồi ngữ pháp</li><li>Shadowing</li><li>Ôn từ vựng</li><li>Theo dõi tiến độ</li></ul>
          <button type="button" class="button download home-plan-cta">BẮT ĐẦU MIỄN PHÍ</button>
        </article>
        <article><h3>Narra Plus</h3><p class="home-plan-price">Từ 39.000 đ/tuần</p>
          <ul class="checklist"><li>Tất cả quyền lợi Free</li><li>Free Talk</li><li>Roleplay</li><li>Discussion</li><li>Debate</li><li>Interview</li><li>Tự tạo cuộc trò chuyện</li><li>Phản hồi phát âm</li><li>Flashcards</li><li>Saved Words</li></ul>
          <a class="button home-plan-cta" href="#/goi-hoc">XEM GÓI HỌC</a>
        </article>
      </div>
      </div>
      <div class="ref-download"><p>Tải Narra và bắt đầu hành trình luyện nói, tự tin diễn đạt suy nghĩ theo cách của riêng bạn.</p><div class="ref-stores"><button class="ref-store download" aria-label="Tải Narra trên App Store"><img src="assets/app-store-badge-20261217.svg" alt="App Store"></button><button class="ref-store download" aria-label="Tải Narra trên Google Play"><img src="assets/google-play-badge-20261217.svg" alt="Google Play"></button></div></div></div></section>
    <footer class="ref-footer"><div class="ref-wrap ref-footer-grid"><div><div class="ref-brand"><img src="assets/homepage-pdf/footer-brand-pdf.png" alt="Narra, a brand of Galaxy Education"></div><p>Narra tự hào là thương hiệu thuộc Galaxy Education, hệ sinh thái giáo dục trực tuyến với 19 năm phát triển, hơn 8 triệu học viên và 8.000+ giáo viên &amp; cố vấn học tập. Kế thừa nền tảng công nghệ và kinh nghiệm giáo dục của Galaxy Education, Narra hướng đến xây dựng hệ thống giải pháp luyện tập giao tiếp đa ngôn ngữ cùng AI Tutor, giúp người học tự tin kết nối, phát triển khả năng diễn đạt và thể hiện tiếng nói của chính mình.</p><div class="ref-footer-nav"><a href="#/">Trang chủ</a><a href="#/ve-narra">Về Narra</a><a href="#/giai-phap-hoc-tap">Giải pháp học tập</a><a href="#/goi-hoc">Gói học</a><a href="#/ho-tro">Hỗ trợ</a><a href="#/blog">Câu chuyện &amp; Tin tức</a></div><div class="ref-footer-download"><span>Bắt đầu trải nghiệm luyện tập cùng Narra.</span><button class="ref-store download" aria-label="Tải Narra trên App Store"><img src="assets/app-store-badge-20261217.svg" alt="App Store"></button><button class="ref-store download" aria-label="Tải Narra trên Google Play"><img src="assets/google-play-badge-20261217.svg" alt="Google Play"></button></div></div><div class="ref-footer-contact"><p class="ref-contact-email"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 5h20v14H2z"/><path class="ref-contact-line" d="m3 6 9 7 9-7"/></svg><b>Email hỗ trợ:</b> <a href="mailto:support.narra@ican.vn">support.narra@ican.vn</a><br><b>Email hợp tác:</b> <a href="mailto:partner.narra@ican.vn">partner.narra@ican.vn</a></p><p class="ref-contact-address"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C7.6 2 4 5.6 4 10c0 5.3 8 12 8 12s8-6.7 8-12c0-4.4-3.6-8-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></svg><b>VP Hà Nội:</b> Tầng 5, Tòa Diamond Plaza, 25 Lê Văn Lương, Phường Thanh Xuân, Hà Nội.</p><p><b>VP HCM:</b> Lầu 3A, tòa nhà 51-53 Võ Văn Tần, Phường Xuân Hòa, Thành phố Hồ Chí Minh.</p><div class="ref-social-icons"><a href="https://www.facebook.com/narravn" target="_blank" rel="noopener noreferrer"><img src="${pdfAsset('029_Im15.png')}" alt="Facebook Narra"></a><div class="ref-legal"><a href="#/chinh-sach-bao-mat">Chính sách bảo mật</a><a href="#/dieu-khoan-su-dung">Điều khoản sử dụng</a><a href="#/chinh-sach-thanh-toan">Chính sách thanh toán</a><a href="#/chinh-sach-hoan-tien">Chính sách hoàn tiền</a></div></div></div></div><div class="ref-wrap ref-copyright">© 2026 Narra. A brand of Galaxy Education. All rights reserved.</div></footer>
  </div>`;
};
function initTutorCarousel(){
  const track=document.querySelector('.ref-cards'); if(!track||track.dataset.initialized)return;
  track.dataset.initialized='true'; const items=[...track.querySelectorAll('.ref-tutor-card')],dots=[...track.parentElement.querySelectorAll('.ref-tutor-dot')]; let current=1,start=null,ignoreClick=false;
  function select(index){current=Math.max(0,Math.min(items.length-1,index));items.forEach((el,i)=>{const d=i-current;el.style.setProperty('--tutor-offset',d);el.style.setProperty('--tutor-distance',Math.abs(d));el.classList.toggle('is-far',Math.abs(d)>1);el.classList.toggle('is-active',d===0);el.setAttribute('aria-current',String(d===0))});dots.forEach((el,i)=>{el.classList.toggle('is-active',i===current);el.setAttribute('aria-pressed',String(i===current))})}
  track.addEventListener('pointerdown',e=>{if(e.button!==0)return;start={x:e.clientX,id:e.pointerId};track.classList.add('is-dragging')});
  track.addEventListener('pointermove',e=>{if(start&&Math.abs(e.clientX-start.x)>5&&!track.hasPointerCapture(e.pointerId))track.setPointerCapture(e.pointerId)});
  track.addEventListener('pointerup',e=>{if(!start)return;const delta=e.clientX-start.x;start=null;track.classList.remove('is-dragging');if(Math.abs(delta)>30){ignoreClick=true;select(current+(delta<0?1:-1));setTimeout(()=>ignoreClick=false,150)}});
  track.addEventListener('pointercancel',()=>{start=null;track.classList.remove('is-dragging')});
  track.addEventListener('click',e=>{if(ignoreClick)return;const card=e.target.closest('[data-card-index]');if(card)select(Number(card.dataset.cardIndex))});
  track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(current+(e.key==='ArrowRight'?1:-1))}else if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-card-index]')){e.preventDefault();select(Number(e.target.dataset.cardIndex))}});
  dots.forEach(dot=>dot.addEventListener('click',()=>select(Number(dot.dataset.dotIndex))));track._selectTutor=select;select(1);initTutorScroll();
}
function initTutorScroll(){
  const section=document.querySelector('.ref-tutor-story'),track=section?.querySelector('.ref-cards');
  if(!section||!track||section.dataset.scrollReady)return;
  section.dataset.scrollReady='true';
  const media=matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)');
  let ticking=false;
  const update=()=>{
    ticking=false;
    if(!section.isConnected){window.removeEventListener('scroll',request);window.removeEventListener('resize',request);return}
    if(!media.matches)return;
    const rect=section.getBoundingClientRect(),range=Math.max(1,section.offsetHeight-innerHeight);
    const progress=Math.max(0,Math.min(1,(88-rect.top)/range));
    const count=track.querySelectorAll('.ref-tutor-card').length;
    const index=Math.min(count-1,Math.floor(progress*count));
    track._selectTutor?.(index);
  };
  const request=()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}};
  window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request);media.addEventListener?.('change',request);request();
}
new MutationObserver(initTutorCarousel).observe(app,{childList:true});
if (!location.hash || location.hash === '#/') render();
initTutorCarousel();

function initReviewCarousel(){
 const rail=document.querySelector('.ref-reviews'); if(!rail||rail.dataset.carouselReady)return;
 rail.dataset.carouselReady='true'; const cards=[...rail.querySelectorAll('.ref-review')]; let active=2,start=null;
 const dots=document.createElement('div'); dots.className='ref-review-dots'; dots.setAttribute('role','group'); dots.setAttribute('aria-label','Chọn cảm nhận của người học');
 const dotButtons=cards.map((card,i)=>{const button=document.createElement('button');button.type='button';button.setAttribute('aria-label','Xem cảm nhận của '+card.querySelector('.ref-review-person strong').textContent);button.addEventListener('click',()=>select(i));dots.append(button);return button});
 rail.insertAdjacentElement('afterend',dots);
 function sizeRail(){if(matchMedia('(max-width: 700px)').matches && cards[active])rail.style.setProperty('--review-height',(cards[active].offsetHeight+66)+'px')}
 function render(){cards.forEach((card,i)=>{const d=i-active,dist=Math.abs(d);card.style.setProperty('--offset',d);card.style.setProperty('--distance',dist);card.style.setProperty('--scale',dist===0?1:dist===1?.78:.58);card.style.setProperty('--review-mobile-scale',dist===0?1:dist===1?.85:.65);card.style.setProperty('--opacity',dist===0?1:dist===1?.62:dist===2?.24:0);card.style.setProperty('--layer',10-dist);card.style.setProperty('--events',dist<3?'auto':'none');card.setAttribute('aria-current',dist===0?'true':'false')});dotButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===active)));sizeRail()}
 function select(i){active=Math.max(0,Math.min(cards.length-1,i));render()}
 rail.addEventListener('pointerdown',e=>{start={x:e.clientX,id:e.pointerId};rail.setPointerCapture(e.pointerId);rail.classList.add('is-dragging')});
 rail.addEventListener('pointerup',e=>{if(!start)return;const delta=e.clientX-start.x;start=null;rail.classList.remove('is-dragging');if(Math.abs(delta)>40)select(active+(delta<0?1:-1));else {const card=e.target.closest('.ref-review');if(card)select(cards.indexOf(card))}});
 rail.addEventListener('pointercancel',()=>{start=null;rail.classList.remove('is-dragging')});
 if(typeof ResizeObserver!=='undefined'){const observer=new ResizeObserver(sizeRail);cards.forEach(card=>observer.observe(card))} else window.addEventListener('resize',sizeRail);
 rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(active+(e.key==='ArrowRight'?1:-1))}});render();
}
function balanceHomeBenefits(){
 const list=app.querySelector('.home-plan-summary article + article .checklist');
 if(list)list.style.setProperty('--benefit-rows',Math.max(1,Math.ceil(list.children.length/2)));
}
new MutationObserver(()=>{initReviewCarousel();balanceHomeBenefits()}).observe(app,{childList:true,subtree:true});
initReviewCarousel();
balanceHomeBenefits();
