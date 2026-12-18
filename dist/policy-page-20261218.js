function narraPolicyPage(route) {
  const blocks = narraPolicyContent[route];
  const esc = s => s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const titles = {
    'chinh-sach-thanh-toan':'CHÍNH SÁCH THANH TOÁN NARRA',
    'chinh-sach-hoan-tien':'CHÍNH SÁCH HOÀN TIỀN NARRA',
    'chinh-sach-bao-mat':'CHÍNH SÁCH BẢO MẬT VÀ XỬ LÝ DỮ LIỆU CÁ NHÂN NARRA'
  };
  const format = s => {
    const tokens = s.split(/(https?:\/\/[^\s,;]+|[\w.+-]+@[\w.-]+\.[a-zA-Z]+|Chính sách bảo mật|Chính sách thanh toán|Chính sách hoàn tiền|Điều khoản sử dụng)/gi);
    return tokens.map(t=>{
      const routes={'chính sách bảo mật':'chinh-sach-bao-mat','chính sách thanh toán':'chinh-sach-thanh-toan','chính sách hoàn tiền':'chinh-sach-hoan-tien','điều khoản sử dụng':'dieu-khoan-su-dung'};
      const key=routes[t.toLowerCase()];
      if(key) return '<a href="#/'+key+'">'+esc(t)+'</a>';
      if(/^https?:\/\//i.test(t)) return '<a href="'+esc(t)+'" target="_blank" rel="noopener noreferrer">'+esc(t)+'</a>';
      if(/^[\w.+-]+@[\w.-]+\.[a-zA-Z]+$/.test(t)) return '<a href="mailto:'+esc(t)+'">'+esc(t)+'</a>';
      return esc(t);
    }).join('');
  };
  const sections=[];
  for(const b of blocks) {
    if(b.type==='p' && b.style==='HEADING_2') sections.push({title:b.text,blocks:[]});
    else if(sections.length) sections[sections.length-1].blocks.push(b);
  }
  const body=sections.map((s,i)=>{
    let html='', list=false;
    for(const b of s.blocks) {
      if(b.list&&!list){html+='<ul>';list=true}
      if(!b.list&&list){html+='</ul>';list=false}
      if(b.type==='table'){
        const heads=b.rows[0]||[];
        html+='<div class="policy-table-wrap"><table><thead><tr>'+heads.map(h=>'<th scope="col">'+format(h)+'</th>').join('')+'</tr></thead><tbody>'+b.rows.slice(1).map(row=>'<tr>'+row.map((c,j)=>'<td data-label="'+esc(heads[j]||'')+'">'+format(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      } else if(b.list) html+='<li>'+format(b.text)+'</li>';
      else html+='<p>'+format(b.text)+'</p>';
    }
    if(list)html+='</ul>';
    return '<section id="terms-'+(i+1)+'"><h2>'+esc(s.title)+'</h2>'+html+'</section>';
  }).join('');
  const links=sections.map((s,i)=>'<a href="#/'+route+'?section=terms-'+(i+1)+'">'+esc(s.title)+'</a>').join('');
  const open=matchMedia('(max-width: 767px)').matches?'':'open';
  const heading = route === 'chinh-sach-bao-mat'
    ? '<span class="privacy-title-first">CHÍNH SÁCH BẢO MẬT</span> <span class="privacy-title-second">VÀ XỬ&nbsp;LÝ DỮ&nbsp;LIỆU CÁ&nbsp;NHÂN NARRA</span>'
    : esc(titles[route]);

  return '<div class="terms-page policy-page wrap"><div class="terms-heading"><h1>'+heading+'</h1></div><div class="terms-layout"><aside class="terms-toc"><details '+open+'><summary>Mục lục</summary><div class="terms-links" role="navigation" aria-label="Mục lục chính sách">'+links+'</div></details></aside><article class="terms-body">'+body+'</article></div></div>';
}
