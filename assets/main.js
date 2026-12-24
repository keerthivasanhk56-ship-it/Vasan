
var IMG={"sg_card":'assets/img/sg_card.webp',"sg_letter":'assets/img/sg_letter.webp',"c_ovi":'assets/img/c_ovi.webp',"c_diploma":'assets/img/c_diploma.webp',"c_sports1":'assets/img/c_sports1.webp',"c_sports2":'assets/img/c_sports2.webp',"c_merit1819":'assets/img/c_merit1819.webp',"c_merit1920":'assets/img/c_merit1920.webp',"c_cancer":'assets/img/c_cancer.webp',"c_pio":'assets/img/c_pio.webp',"c_ascent":'assets/img/c_ascent.webp',"c_abacus":'assets/img/c_abacus.webp',"c_intern":'assets/img/c_intern.webp',"c_work":'assets/img/c_work.webp',"c_appr":'assets/img/c_appr.webp',"c_techno":'assets/img/c_techno.webp',"c_saksham":'assets/img/c_saksham.webp',"c_buddy":'assets/img/c_buddy.webp',"c_surya":'assets/img/c_surya.webp',"c_nirva":'assets/img/c_nirva.webp',"cover":'assets/img/cover.webp',"tflogo":'assets/img/tflogo.webp',"aiscene":'assets/img/aiscene.webp',"splash":'assets/img/splash.webp',"me_photo":'assets/img/me_photo.webp',"blender_table":'assets/img/blender_table.webp',"blender_laptop":'assets/img/blender_laptop.webp',"blender_cookie":'assets/img/blender_cookie.webp',"salma_menu":'assets/img/salma_menu.webp',"salma_photo":'assets/img/salma_photo.webp',"resume":'assets/img/resume.webp',"s20":'assets/img/s20.webp',"s3":'assets/img/s3.webp',"s12":'assets/img/s12.webp',"g_avatar":'assets/img/g_avatar.webp',"s2":'assets/img/s2.webp',"g_tee1":'assets/img/g_tee1.webp',"prob":'assets/img/prob.webp',"after":'assets/img/after.webp',"sol":'assets/img/sol.webp',"dsys":'assets/img/dsys.webp',"sc1":'assets/img/sc1.webp',"lf2":'assets/img/lf2.webp',"s4":'assets/img/s4.webp',"s17":'assets/img/s17.webp',"g_br1":'assets/img/g_br1.webp',"g_poster":'assets/img/g_poster.webp',"pers":'assets/img/pers.webp',"lf6":'assets/img/lf6.webp',"lf10":'assets/img/lf10.webp',"s11":'assets/img/s11.webp',"before":'assets/img/before.webp',"lf8":'assets/img/lf8.webp',"lf7":'assets/img/lf7.webp',"paper":'assets/img/paper.webp',"lf9":'assets/img/lf9.webp',"s16":'assets/img/s16.webp',"s18":'assets/img/s18.webp',"s8":'assets/img/s8.webp',"g_logo":'assets/img/g_logo.webp',"dw":'assets/img/dw.webp',"g_br2":'assets/img/g_br2.webp',"icons":'assets/img/icons.webp',"s15":'assets/img/s15.webp',"s19":'assets/img/s19.webp',"g_tee2":'assets/img/g_tee2.webp',"s1":'assets/img/s1.webp',"s5":'assets/img/s5.webp',"itv":'assets/img/itv.webp',"s13":'assets/img/s13.webp',"lf0":'assets/img/lf0.webp',"lf5":'assets/img/lf5.webp',"ia":'assets/img/ia.webp',"lf4":'assets/img/lf4.webp',"s9":'assets/img/s9.webp',"sc2":'assets/img/sc2.webp',"s7":'assets/img/s7.webp',"g_card":'assets/img/g_card.webp',"lf1":'assets/img/lf1.webp',"s0":'assets/img/s0.webp',"s10":'assets/img/s10.webp',"s14":'assets/img/s14.webp',"s6":'assets/img/s6.webp',"lf3":'assets/img/lf3.webp'};
var L=["Technician list","Login","Tutorial videos","OTP verification","Profile menu","Create profile","Order summary","Service tracker","Job request detail","Select your role","Feedback","Home — products","Home — services","Technician dashboard","Tutorial video","Home maintenance","AI chat","Product detail","Technician profile","Book electrician","Payment"];
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
$('#yr').textContent=new Date().getFullYear();
if($('#gal'))$('#gal').innerHTML=L.map(function(t,i){return'<figure><div class="ph"><img data-i="s'+i+'" alt="TechFix screen '+(i+1)+'" loading="lazy"></div></figure>'}).join('');
if($('#lf'))$('#lf').innerHTML=Array.from({length:11},function(_,i){return'<img data-i="lf'+i+'" alt="Low-fidelity wireframe '+(i+1)+'" loading="lazy">'}).join('');
$$('[data-i]').forEach(function(e){if(!e.getAttribute('loading'))e.setAttribute('loading','lazy');e.src=IMG[e.dataset.i]});
$$('[data-split]').forEach(function(h){var o=[];h.childNodes.forEach(function(n){var em=n.nodeName=='EM';(n.textContent.trim().split(/\s+/)).forEach(function(w,i){if(!w)return;var s='<span class="wd"><span style="transition-delay:'+(o.length*70)+'ms">'+w+'</span></span> ';o.push(em?'<em>'+s+'</em>':s)})});h.setAttribute('aria-label',h.textContent);h.innerHTML=o.join('')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
function arm(){$$('.rv,[data-split]').forEach(function(e){io.observe(e)})}
var ind=$('.ind'),ls=$$('.links a:not(.btn)'),H=$('#home'),C=$('#case');
function mark(id){var m=null;ls.forEach(function(a){var on=(a.getAttribute('href').split('#')[1]||'')==id;a.classList.toggle('on',on);if(on)m=a});if(m){ind.style.left=m.offsetLeft+'px';ind.style.width=m.offsetWidth+'px'}else ind.style.width=0}
mark(H?'home':'work');$$('.links a').forEach(function(a){a.addEventListener('click',function(){$('#lk').classList.remove('open')})});arm();
var secs=['about','work','process','skills','certificates','contact'].map(function(i){return document.getElementById(i)}).filter(Boolean);
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&H)mark(e.target.id=='process'?'work':e.target.id)})},{rootMargin:'-45% 0px -50% 0px'});secs.forEach(function(s){so.observe(s)});
addEventListener('scroll',function(){if(H&&scrollY<200)mark('home')},{passive:true});
$('#mb').onclick=function(){var o=$('#lk').classList.toggle('open');this.setAttribute('aria-expanded',o)};
var G={logo:[["g_logo","Emblem logo","Logo"],["g_avatar","Designer Vasan","Illustration"]],card:[["g_card","DesignCraft business card","Business card"],["sg_card","Sri Ganesh Matri. Hr. Sec. School — business card","Business card"]],letter:[["sg_letter","Sri Ganesh Matri. Hr. Sec. School — letterpad","Letterpad"]],print:[["g_poster","DC — movie poster","Poster"],["g_br1","CPCL Polytechnic — brochure outside","Brochure"],["g_br2","CPCL Polytechnic — brochure inside","Brochure"]],tee:[["g_tee1","Spider-Man T-shirt","T-shirt"],["g_tee2","“Let your T-shirt do the talking”","T-shirt"]]};
Object.keys(G).forEach(function(k){var c=$('#gd-'+k);if(!c)return;c.innerHTML=G[k].map(function(g){return'<figure class="rv"><img data-i="'+g[0]+'" data-zoom alt="'+g[1]+'" loading="lazy"><figcaption><b>'+g[1]+'</b><span>'+g[2]+'</span></figcaption></figure>'}).join('');$$('[data-i]',c).forEach(function(e){e.src=IMG[e.dataset.i]})});arm();
var lb=$('#lb');lb.onclick=function(e){if(lb.classList.contains("rs")&&e.target.tagName=="IMG")return;lb.hidden=true};addEventListener('keydown',function(e){if(e.key=='Escape')lb.hidden=true});
addEventListener('scroll',function(){var m=document.documentElement;$('#pg').style.transform='scaleX('+(scrollY/Math.max(1,m.scrollHeight-innerHeight))+')'},{passive:true});
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
if(fine){document.body.classList.add('cc');var cr=$('#cr'),cn=$('#cn'),sl=$('#sel'),tg=null,mx=-99,my=-99,rx=-99,ry=-99;cr.style.display=cn.style.display=sl.style.display='block';
function box(){if(!tg){sl.classList.remove('on');return}var r=tg.getBoundingClientRect();sl.style.cssText+=';display:block;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px';sl.lastChild.textContent=Math.round(r.width)+' × '+Math.round(r.height);sl.classList.add('on')}
addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;cr.style.transform='translate('+mx+'px,'+my+'px)'});
(function t(){rx+=(mx-rx)*.22;ry+=(my-ry)*.22;cn.style.transform='translate('+rx+'px,'+ry+'px)';requestAnimationFrame(t)})();
document.addEventListener('mouseover',function(e){tg=e.target.closest('a,button,.btn,[data-cur],.pj,.chips span,.pr,img[data-zoom]');cn.textContent=tg?(tg.dataset.cur||(tg.dataset.zoom!=null?'View':'Click')):'Keerthivasan';box()});
document.addEventListener('mouseleave',function(){tg=null;box()});addEventListener('scroll',box,{passive:true});
addEventListener('mousedown',function(){var p=document.createElement('i');p.className='rp';p.style.left=mx+'px';p.style.top=my+'px';document.body.appendChild(p);setTimeout(function(){p.remove()},650)});
document.addEventListener('mousemove',function(e){var f=e.target.closest('.tilt'),all=$$('.tilt');all.forEach(function(x){if(x!==f)x.style.transform=''});if(f){var r=f.getBoundingClientRect(),a=(e.clientX-r.left)/r.width-.5,b=(e.clientY-r.top)/r.height-.5,m=f.classList.contains('pj')?3:7;f.style.transform='perspective(800px) rotateY('+a*m+'deg) rotateX('+-b*m+'deg) scale(1.02)'}
 var bt=e.target.closest('.btn');if(bt){var q=bt.getBoundingClientRect();bt.style.transform='translate('+(e.clientX-q.left-q.width/2)*.2+'px,'+(e.clientY-q.top-q.height/2)*.3+'px)'}$$('.btn').forEach(function(x){if(x!==bt&&x.style.transform.indexOf('translate(')==0)x.style.transform=''})});}
$$("[data-resume]").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();lb.firstElementChild.src=IMG.resume;lb.firstElementChild.alt="Resume of Keerthivasan";lb.classList.add("rs");lb.hidden=false;lb.scrollTop=0;$("#lk").classList.remove("open")})});
var B=[["blender_table","Table &amp; laptop"],["blender_laptop","Laptop"],["blender_cookie","Cookie"]];
if($('#bg'))$('#bg').innerHTML=B.map(function(b){return'<figure><img data-i="'+b[0]+'" data-zoom alt="Blender render: '+b[1]+'" loading="lazy"><figcaption>'+b[1]+'</figcaption></figure>'}).join('');
$$('#bg [data-i]').forEach(function(e){e.src=IMG[e.dataset.i]});
document.addEventListener('click',function(e){var f=e.target.closest('img[data-zoom]');if(f){lb.classList.remove('rs');lb.firstElementChild.src=f.src;lb.hidden=false}});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&$('.mq')){var mqd=$('.mq div');mqd.style.animation='none';
addEventListener('scroll',function(){var w=mqd.scrollWidth/2;mqd.style.transform='translateX('+(-((scrollY*.45)%w))+'px)'},{passive:true});
var po=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('act',e.isIntersecting)})},{rootMargin:'-40% 0px -40% 0px'});$$('.pr').forEach(function(e){po.observe(e)})}
if($('#stage')){(function(){var S=[["sc2","TechFix","UI/UX App","techfix"],["salma_menu","Salma Tea Stall","Client work","client",1],["g_logo","Emblem logo","Logo","logo",1],["g_card","DesignCraft business card","Business card","bcard",1],["sg_card","Sri Ganesh business card","Business card","bcard",1],["sg_letter","Sri Ganesh letterpad","Letterpad","letter",1],["g_avatar","Designer Vasan","Illustration","logo"],["g_poster","DC movie poster","Poster","print"],["g_br1","CPCL brochure — outside","Brochure","print",1],["g_br2","CPCL brochure — inside","Brochure","print",1],["g_tee1","Spider-Man T-shirt","T-shirt design","tshirt",1],["g_tee2","T-shirt design","T-shirt design","tshirt",1],["blender_table","Table & laptop","Blender 3D","blender"],["blender_laptop","Laptop","Blender 3D","blender"],["blender_cookie","Cookies","Blender 3D","blender"]],N=S.length,pos=0,stg=$('#stage'),tmr;
stg.innerHTML=S.map(function(v,i){return'<a class="sl'+(v[4]?' ct':'')+'" href="#'+(v[3]=='techfix'?'uiux':v[3])+'" draggable="false" data-cur="Go to work" aria-label="'+v[1]+' — go to '+v[2]+'"><img alt="" draggable="false" src="'+IMG[v[0]]+'"></a>'}).join('');
var sls=$$('.sl',stg);
function lay(){sls.forEach(function(e,i){var d=((i-pos)%N+N)%N;if(d>N/2)d-=N;var a=Math.abs(d);e.style.transform='translate(-50%,-50%) translateX('+d*52+'%) scale('+Math.max(.6,1-a*.13)+')';e.style.opacity=Math.max(0,Math.min(1,1-(a-1)*.5));e.style.zIndex=20-Math.round(a);e.style.visibility=a>3?'hidden':'visible'})}
function go(k){pos=Math.round(pos)+k;lay()}function auto(){clearInterval(tmr);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)tmr=setInterval(function(){go(1)},3200)}
var dn=false,x0=0,p0=0,mvd=0;
stg.addEventListener('pointerdown',function(e){if(e.button>0)return;dn=true;x0=e.clientX;p0=pos;mvd=0;clearInterval(tmr)});
addEventListener('pointermove',function(e){if(!dn)return;var dx=e.clientX-x0;mvd=Math.max(mvd,Math.abs(dx));if(mvd>6)stg.classList.add('drag');pos=p0-dx/110;lay()});
function up(){if(!dn)return;dn=false;stg.classList.remove('drag');pos=Math.round(pos);lay();auto()}
addEventListener('pointerup',up);addEventListener('pointercancel',up);
stg.addEventListener('click',function(e){if(mvd>6){e.preventDefault();e.stopPropagation()}},true);
stg.addEventListener('click',function(e){var a=e.target.closest('.sl');if(a){if(window.setF)setF('all');var id=a.getAttribute('href').slice(1);if(location.hash=='#'+id){e.preventDefault();var t=document.getElementById(id);if(t)t.scrollIntoView({behavior:'smooth'})}}});
var sh=$('.show');sh.addEventListener('mouseenter',function(){clearInterval(tmr)});sh.addEventListener('mouseleave',function(){if(!dn)auto()});lay();auto();
})();}
var cvs=$('#paint');if(fine&&cvs){var cx=cvs.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1),pt=[],rp=[],run=false,L=650,lx=null,ly=null;
function rs(){cvs.width=innerWidth*dpr;cvs.height=innerHeight*dpr;cvs.style.width=innerWidth+'px';cvs.style.height=innerHeight+'px';cx.setTransform(dpr,0,0,dpr,0,0)}rs();addEventListener('resize',rs);cvs.style.display='block';
function hs(t,a){return'hsla('+((t*.12)%360)+',65%,74%,'+a+')'}
function q(a,first){if(first)cx.moveTo(a[0].x,a[0].y);else cx.lineTo(a[0].x,a[0].y);for(var i=1;i<a.length-1;i++)cx.quadraticCurveTo(a[i].x,a[i].y,(a[i].x+a[i+1].x)/2,(a[i].y+a[i+1].y)/2);cx.lineTo(a[a.length-1].x,a[a.length-1].y)}
function dw(){var n=performance.now();cx.clearRect(0,0,innerWidth,innerHeight);pt=pt.filter(function(p){return n-p.t<L});if(pt.length>600)pt=pt.slice(-600);
if(pt.length>2){var l=[],r=[],W=15,hw=0;for(var i=0;i<pt.length;i++){var a=pt[Math.max(0,i-1)],b=pt[Math.min(pt.length-1,i+1)],dx=b.x-a.x,dy=b.y-a.y,m=Math.hypot(dx,dy)||1,nx=-dy/m,ny=dx/m,w=W/2*Math.pow(1-(n-pt[i].t)/L,1.1);hw=w;l.push({x:pt[i].x+nx*w,y:pt[i].y+ny*w});r.push({x:pt[i].x-nx*w,y:pt[i].y-ny*w})}
var A=pt[0],Z=pt[pt.length-1];cx.beginPath();q(l,1);q(r.slice().reverse(),0);cx.closePath();var g=cx.createLinearGradient(A.x,A.y,Z.x+.01,Z.y);g.addColorStop(0,hs(A.t,0));g.addColorStop(1,hs(Z.t,.95));cx.fillStyle=g;cx.fill();cx.beginPath();cx.arc(Z.x,Z.y,hw,0,6.283);cx.fillStyle=hs(Z.t,.95);cx.fill()}
rp=rp.filter(function(o){return n-o.t<700});rp.forEach(function(o){var k=(n-o.t)/700;cx.beginPath();cx.arc(o.x,o.y,8+k*48,0,6.283);cx.lineWidth=1+3*(1-k);cx.strokeStyle=hs(o.t,1-k);cx.stroke()});
if(pt.length>2||rp.length)requestAnimationFrame(dw);else run=false}
function kick(){if(!run){run=true;requestAnimationFrame(dw)}}
addEventListener('mousemove',function(e){var x=e.clientX,y=e.clientY,t=performance.now();if(lx!==null){var dx=x-lx,dy=y-ly,d=Math.hypot(dx,dy),c=Math.ceil(d/4);for(var i=1;i<=c;i++)pt.push({x:lx+dx*i/c,y:ly+dy*i/c,t:t})}else pt.push({x:x,y:y,t:t});lx=x;ly=y;kick()});
addEventListener('mousedown',function(e){rp.push({x:e.clientX,y:e.clientY,t:performance.now()});kick()});
document.addEventListener('mouseleave',function(){lx=null});
document.addEventListener('mouseover',function(e){cr.classList.toggle('big',!!e.target.closest('a,button,.btn,[data-cur],.chips span,.pr,img[data-zoom]'))})}
function rvf(){$$('.rv:not(.in)').forEach(function(e){if(e.offsetParent!==null&&e.getBoundingClientRect().top<innerHeight*.92)e.classList.add('in')})}
addEventListener('scroll',rvf,{passive:true});addEventListener('resize',rvf);setInterval(rvf,1200);
$$('.strip,.gal,.toc').forEach(function(el){var d=false,x=0,l=0,m=0;el.addEventListener('pointerdown',function(e){if(e.pointerType!='mouse'||e.button>0)return;d=true;x=e.clientX;l=el.scrollLeft;m=0;el.classList.add('dg')});addEventListener('pointermove',function(e){if(!d)return;var dx=e.clientX-x;m=Math.max(m,Math.abs(dx));el.scrollLeft=l-dx});addEventListener('pointerup',function(){if(d){d=false;el.classList.remove('dg')}});el.addEventListener('click',function(e){if(m>5){e.preventDefault();e.stopPropagation();m=0}},true)});
if($('#toc')){(function(){var toc=$('#toc'),css2=$$('#case .cs');toc.innerHTML=css2.map(function(c,i){c.id='cs-'+(i+1);return'<button data-t="cs-'+(i+1)+'">'+(i<9?'0':'')+(i+1)+' '+$('h2',c).textContent+'</button>'}).join('');
toc.addEventListener('click',function(e){var b=e.target.closest('button');if(b)document.getElementById(b.dataset.t).scrollIntoView({behavior:'smooth'})});
var tio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){$$('button',toc).forEach(function(b){b.classList.toggle('on',b.dataset.t==e.target.id)});var on=$('.on',toc);if(on&&!toc.classList.contains('dg'))toc.scrollTo({left:on.offsetLeft-24,behavior:'smooth'})}})},{rootMargin:'-35% 0px -55% 0px'});css2.forEach(function(c){tio.observe(c)});
})();}
if($('#pl'))$('#pl').addEventListener('click',function(){var U='https://www.figma.com/proto/rr8dc3YJwHcCs2FErsgKr6/TechFix?node-id=1-4&viewport=1821%2C8350%2C0.09&t=sSTFvrAv9NMVQauG-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A4&show-proto-sidebar=1&page-id=0%3A1';$('#pw').innerHTML='<div class="pframe"><iframe src="https://www.figma.com/embed?embed_host=share&url='+encodeURIComponent(U)+'" title="TechFix high-fidelity prototype" allowfullscreen></iframe></div>'});
(function(){var tabs=$('.cats');if(tabs){var cats=$$('.cat');function setF(f){$$('button',tabs).forEach(function(b){b.classList.toggle('on',b.dataset.f==f)});cats.forEach(function(c){var show=f=='all'||c.id==f;c.hidden=!show;if(show){c.classList.remove('catin');void c.offsetWidth;c.classList.add('catin')}});setTimeout(function(){if(window.rvf)rvf()},60)}window.setF=setF;tabs.addEventListener('click',function(e){var b=e.target.closest('button');if(b)setF(b.dataset.f)})}
var CT=[["c_work","Work certificate","Ashok Leyland, Ennore · 2024–2026"],["c_buddy","Supportive Buddy","Ashok Leyland"],["c_intern","Internship training","SPowerZ Solutions Pvt. Ltd. · 2023"],["c_saksham","Certification of participation","Chennai Petroleum Corporation Limited · Saksham Cycle Day 2022"],["c_surya","Certificate of appreciation","SRF Vidyalaya, Manali · Surya Namaskar Yagnam 2021–2022"],["c_merit1920","Certificate of merit — Basketball (Winner)","Zone level games & sports · 2019–2020"],["c_merit1819","Certificate of merit — Basketball (Winner)","Zone level games & sports · 2018–2019"],["c_nirva","Certificate of participation — Drawing & painting","Inter-school competition · August 2019"],["c_ascent","Winner certificate","Ascent"],["c_abacus","Abacus certificate","Macro Brain Abacus"],["c_cancer","Certificate of social work","Global Cancer Concern India"],["c_sports1","Sports certificate — First place","Don Bosco Matriculation School"],["c_sports2","Sports certificate — First place","Don Bosco Matriculation School"],["c_pio","Merit certificate","St. Pio Matriculation School"]];
var ca=$('#certall');if(ca){ca.innerHTML=CT.map(function(c){return'<figure class="cf"><img data-i="'+c[0]+'" data-zoom alt="'+c[1]+' — '+c[2]+'" loading="lazy"><figcaption><b>'+c[1]+'</b><span>'+c[2]+'</span></figcaption></figure>'}).join('');$$('[data-i]',ca).forEach(function(e){e.src=IMG[e.dataset.i]});var va=$('#va');va.addEventListener('click',function(){var o=ca.hidden;ca.hidden=!o;va.setAttribute('aria-expanded',o);va.textContent=o?'Hide certificates ↑':'View all certificates (14 more) ↓';if(o)ca.classList.add('catin')})}
var fm=$('#gt');if(fm)fm.addEventListener('submit',function(e){
  e.preventDefault();
  var st=$('#fs'),d=new FormData(fm);
  if(d.get('_honey'))return;
  var n=(d.get('name')||'').trim(),m=(d.get('email')||'').trim(),g=(d.get('message')||'').trim();
  if(!n||!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(m)||!g){
    st.textContent='Please fill in your name, a valid email and a message.';
    st.className='fs err';return;
  }
  var bt=fm.querySelector('button');
  if(!bt)return;
  bt.disabled=true;st.className='fs';st.textContent='Sending…';
  var payload={name:n,email:m,message:g,_subject:'New message from your portfolio — '+n,_replyto:m,_template:'table'};
  fetch('https://formsubmit.co/ajax/c9dcea70919966ec4cd7cbe4c89c0f18',{
    method:'POST',
    headers:{'Content-Type':'application/json',Accept:'application/json'},
    body:JSON.stringify(payload)
  }).then(function(r){
    return r.json().then(function(j){
      if(!r.ok||!j||j.success===false||j.success==='false')throw new Error((j&&j.message)||'Submission failed');
      return j;
    });
  }).then(function(){
    fm.reset();st.className='fs ok';st.textContent='Thank you! Your message has been sent.';
  }).catch(function(err){
    console.error('FormSubmit error:',err);
    st.className='fs err';
    st.textContent='Sorry, your message could not be sent. Please try again later or email keerthivasanhk56@gmail.com directly.';
  }).finally(function(){bt.disabled=false;});
});})();
(function(){var b=$('#tt');if(!b)return;var r=document.documentElement;function cur(){return r.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}function paint(){var n=cur();r.dataset.theme=n;b.setAttribute('aria-label',n=='dark'?'Switch to light theme':'Switch to dark theme');b.setAttribute('aria-pressed',n=='dark')}paint();b.addEventListener('click',function(){var n=cur()=='dark'?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}paint()})})();
(function(){var d=$('#dl');if(!d)return;d.addEventListener('click',function(e){e.stopPropagation();if(!window.RPDF)return;e.preventDefault();var bin=atob(window.RPDF),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);function fb(){var a=document.createElement('a');a.href='data:application/pdf;base64,'+window.RPDF;a.download='Keerthivasan_Resume.pdf';document.body.appendChild(a);a.click();a.remove()}
if(window.claude&&claude.use){claude.use('downloads').then(function(dn){if(!dn)return fb();return dn.save({filename:'Keerthivasan_Resume.pdf',data:u}).catch(function(){})}).catch(fb)}else fb()})})();
