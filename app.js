const $=s=>document.querySelector(s);
const main=$('#main'), viewer=$('#viewer');
const locale=()=>lang?'en':'zh-Hant';
let lang=new URLSearchParams(location.search).get('lang')==='en'?1:0;
const pick=pair=>pair[lang];
const tx=(zh,en)=>lang?en:zh;
const escapeHtml=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const e=pair=>escapeHtml(pick(pair));
const asset=file=>'./assets/'+file+'.webp';
const contact='mailto:anniez0892@gmail.com';
const showLink=(path,label)=>'<a class="action" href="'+path+'">'+label+'</a>';
const ids=Object.keys(sections);
let current='home';
function home(){
 return `<div class="home-page">
 <section class="home-hero" aria-labelledby="home-name">
 <div class="home-identity">
 <p class="home-discipline">${tx('藝術推廣 · 劇場創作','Arts Promotion · Theatre')}</p>
 <h1 id="home-name">${tx('趙安妮','Zhao Anni')}</h1>
 <p class="home-alias">${tx('Zhao Anni','趙安妮')}</p>
 <p class="home-bio">${tx('香港大學工商管理學生，具三年話劇及音樂劇演出與製作經驗，亦從事藝術推廣與內容策劃。','HKU business student with three years of experience in theatre performance and production, alongside arts promotion and editorial work.')}</p>
 <div class="home-links">${showLink(contact,'anniez0892@gmail.com')}</div>
 </div>
 <div class="home-collage">
 <img class="home-portrait" src="${asset('portrait')}" alt="${tx('趙安妮的舞台人像','Stage portrait of Zhao Anni')}" fetchpriority="high">
 <a class="home-stage-crop" href="#stage" aria-label="${tx('查看劇場與表演','Explore theatre')}"><img src="${asset('actor-2')}" alt=""></a>
 </div>
 </section>
 <section class="home-index" aria-labelledby="home-work">
 <h2 id="home-work">${tx('作品與經歷','Work & Experience')}</h2>
 <div class="home-grid">${ids.slice(1).map(id=>{
  const section=sections[id];
  return `<a class="home-card home-card-${id}" href="#${id}">
  <div class="home-card-image"><img src="${asset(section.cover)}" alt="" loading="lazy"></div>
  <h3>${e(section.title)}</h3></a>`;
 }).join('')}</div></section></div>`;
}

function gallery(work){
 const images=work.images.map(image=>typeof image==='string'?{file:image,caption:work.name,showCaption:false}:{...image,showCaption:true});
 const block=list=>`<div class="gallery ${work.verticalGallery?'vertical-gallery':work.stackedPortrait?'portrait-stack':list.length===1?'single':list.length===2?'pair':''}">${list.map(i=>`<figure class="gallery-item"><button type="button" class="photo" data-image="${i.file}" data-caption="${e(i.caption)}" aria-label="${tx('放大圖片','Enlarge image')}: ${e(i.caption)}"><img src="${asset(i.file)}" alt="${e(i.caption)}" loading="lazy"></button>${i.showCaption?`<figcaption>${e(i.caption)}</figcaption>`:''}</figure>`).join('')}</div>`;
 if(!images.length)return '';
 const visible=work.visibleImages??4;
 if(images.length<=visible)return block(images);
 return block(images.slice(0,visible))+`<details><summary>${tx('查看其餘圖片','See more images')} (${images.length-visible})</summary>${block(images.slice(visible))}</details>`;
}
function interests(items){
 if(!items)return '';
 return `<section class="stage-interests">
 <h2>${tx('舞台技能與興趣','Performance Skills & Interests')}</h2>
 ${items.map(item=>`<section class="interest">
 <h3>${e(item.title)}</h3>
 ${item.description?`<p>${e(item.description)}</p>`:''}
 ${item.images?gallery({name:item.title,images:item.images}):''}
 ${item.link?`<a class="singing-link" href="${escapeHtml(item.link)}">
 <img src="${asset(item.cover)}" alt="${e(item.title)}" loading="lazy">
 <span>${tx('在 YouTube Shorts 觀看','Watch on YouTube Shorts')}</span>
 </a>`:''}</section>`).join('')}
 </section>`;
}
function collection(section){
 return `<section class="heading"><h1>${e(section.title)}</h1></section>
 <div class="projects${(section===sections.design||section===sections.photo)?' visual-projects':''}">${section.works.map(w=>`${w.groupTitle?`<h2 class="project-group-title">${e(w.groupTitle)}</h2>`:''}<article class="project ${w.images.length?'':'text-project'}${w.featureRole?' featured-project':''}${w.largeCover?' large-cover':''}${w.verticalGallery?' editorial-project':''}">
 <div class="project-copy">${w.featureRole?`<p class="feature-title">${e(w.name)}</p><h2>${e(w.featureRole)}</h2>`:`<h2>${e(w.name)}</h2>`}<p class="credit">${e(w.role)}</p>${pick(w.description)?`<p>${e(w.description)}</p>`:''}
 ${w.quote?`<blockquote>${e(w.quote)}</blockquote>`:''}
 ${w.link&&!w.responsibilities?showLink(w.link,e(w.action)):''}</div>
 ${w.stats?`<dl class="stats">${w.stats.map(([number,label])=>`<div><dt>${e(label)}</dt><dd>${escapeHtml(lang?({'3.9萬':'39,000','2.5萬':'25,000'}[number]??number):number)}</dd></div>`).join('')}</dl>`:''}
 ${w.responsibilities?`<div class="responsibilities">${w.responsibilities.map(([name,detail])=>`<section><h3>${e(name)}</h3><p>${e(detail)}</p></section>`).join('')}</div>${w.link?showLink(w.link,e(w.action)):''}`:''}
 ${gallery(w)}</article>`).join('')}</div>${interests(section.interests)}`;
}
function experience(section){
 return `<section class="heading"><h1>${e(section.title)}</h1></section>
 <div class="experience-layout"><div class="experience-history">
 ${section.groups.map(group=>`<section class="experience-group"><h2>${e(group.title)}</h2>
 ${group.entries.map(entry=>`<article class="experience-entry">
 <header><div><h3>${e(entry.name)}</h3>${entry.role?`<p class="credit">${e(entry.role)}</p>`:''}</div>
 ${entry.date?`<p class="experience-date">${e(entry.date)}</p>`:''}</header>
 <ul>${entry.bullets.map(bullet=>`<li>${e(bullet)}</li>`).join('')}</ul>
 ${entry.video?`<figure class="experience-video">
 <figcaption>${e(entry.video.title)}</figcaption>
 <video controls playsinline preload="none" aria-label="${e(entry.video.title)}">
 <source src="./assets/${escapeHtml(entry.video.file)}" type="video/mp4">
 <a href="./assets/${escapeHtml(entry.video.file)}">${tx('開啟示範影片','Open demo video')}</a>
 </video>
 </figure>`:''}
 </article>`).join('')}</section>`).join('')}
 </div><aside class="experience-skills"><h2>${tx('專業技能','Skills')}</h2>
 <dl>${section.skills.map(([name,value])=>`<div><dt>${e(name)}</dt><dd>${e(value)}</dd></div>`).join('')}</dl>
 </aside></div>`;
}
function render(moveFocus=false){
 const requested=location.hash.slice(1);
 current=ids.includes(requested)?requested:'home';
 document.documentElement.lang=locale();
 document.title=(current==='home'?'':pick(sections[current].title)+' · ')+'Zhao Anni';
 $('#navigation').setAttribute('aria-label',tx('作品集導覽','Portfolio navigation'));
 $('#navigation').innerHTML=ids.map(id=>`<a href="#${id}"${id===current?' aria-current="page"':''}>${e(sections[id].title)}</a>`).join('');
 $('#language').textContent=tx('EN','繁中');
 $('#language').lang=tx('en','zh-Hant');
 $('#language').setAttribute('aria-label',tx('Switch to English','切換至繁體中文'));
 $('#skip').textContent=tx('跳到內容','Skip to content');
 $('.close').setAttribute('aria-label',tx('關閉圖片','Close image'));
 main.innerHTML=current==='home'?home():current==='experience'?experience(sections.experience):collection(sections[current]);
 $('#footer').innerHTML=`<span>${tx('趙安妮','Zhao Anni')} · ${tx('香港','Hong Kong')}</span><a href="${contact}">anniez0892@gmail.com</a>`;
 if(moveFocus){window.scrollTo(0,0);main.focus({preventScroll:true})}
}
$('#skip').addEventListener('click',event=>{event.preventDefault();main.focus()});
$('#language').addEventListener('click',()=>{
 lang=1-lang;
 const url=new URL(location.href);
 if(lang)url.searchParams.set('lang','en');else url.searchParams.delete('lang');
 history.replaceState(null,'',url);
 render();
});
window.addEventListener('hashchange',()=>render(true));
main.addEventListener('click',event=>{
 const button=event.target.closest('[data-image]');
 if(!button)return;
 viewer.querySelector('img').src=asset(button.dataset.image);
 viewer.querySelector('img').alt=button.dataset.caption;
 $('#viewer-caption').textContent=button.dataset.caption;
 viewer.showModal();
});
$('.close').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',event=>{if(event.target===viewer)viewer.close()});
render();
