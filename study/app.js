'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], root=$('#root'), q=$('#query'), exitFocus=$('#exit-focus');
const icons={
search:'<circle cx="10.8" cy="10.8" r="7.4"/><path d="m16 16 5 5"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
moon:'<path d="M20.5 14A9 9 0 0 1 10 3a9 9 0 1 0 10.5 11Z"/>',
time:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',date:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4m8-4v4M3 10h18"/>',
pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
arr:'<path d="M4 12h16m-6-6 6 6-6 6"/>',back:'<path d="M20 12H4m6-6-6 6 6 6"/>',
ai:'<g><circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><circle cx="12" cy="12" r="2.5"/><path d="m6.6 7.3 3.6 3.1m3.7 3.2 3.5 3.1M6.6 16.7l3.6-3.1m3.7-3.2 3.5-3.1M5 8v8m14 0V8M7 6h10M7 18h10"/></g>',
chemistry:'<path d="M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 14c4-3 6 3 10 0M11 17h.1m3 1h.1"/>',
control:'<path d="M2 12h4l3-9 5 18 3-9h5M3 5h2m14 14h2"/>',
vehicle:'<path d="m4 10 2-5h12l2 5 1 1v7H3v-7l1-1Zm0 0h16M6 14h2m8 0h2M5 18v2m14-2v2M2 9h2m16 0h2"/>',
mechanical:'<circle cx="12" cy="12" r="3.3"/><path d="M10 2h4l.7 2.4 2 .9 2.3-1.1 2.4 3.6-1.7 1.8v4.8l1.7 1.8-2.4 3.6-2.3-1.1-2 .9L14 22h-4l-.7-2.4-2-.9L5 19.8l-2.4-3.6 1.7-1.8V9.6L2.6 7.8 5 4.2l2.3 1.1 2-.9Z"/>',
play:'<path d="M7 5v14l12-7Z" fill="currentColor"/>',bookmark:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z"/>',
file:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h4"/>',
down:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',head:'<path d="M3 16v-4a9 9 0 0 1 18 0v4M3 13h4v7H5a2 2 0 0 1-2-2zm18 0h-4v7h2a2 2 0 0 0 2-2Z"/>',
open:'<path d="M14 4h6v6m0-6L9 15M9 4H4v16h16v-5"/>',
book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22zM20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5A2.5 2.5 0 0 1 20 22z"/>',
expand:'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'
};
function icon(k,s=18){return '<svg aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>'}
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const get=(k,def)=>{try{return JSON.parse(localStorage.getItem('tj.'+k))??def}catch{return def}},put=(k,v)=>{try{localStorage.setItem('tj.'+k,JSON.stringify(v))}catch{}};
const courses=LIB.courses, all=courses.flatMap(c=>c.lectures.map(l=>({...l,c}))).sort((a,b)=>b.date.localeCompare(a.date)||b.no-a.no);
const findCourse=id=>courses.find(c=>c.id===id), findLesson=id=>all.find(l=>l.id===id), saved=new Set(get('saved',[])),pos=get('pos',{});
const fmt=t=>[Math.floor(t/60),Math.floor(t%60)].map(n=>(''+n).padStart(2,'0')).join(':'),dur=t=>Math.floor(t/3600)+':'+fmt(t%3600);
const short=d=>d.slice(5).replace('-','/'), day=d=>'周'+'日一二三四五六'[new Date(d+'T12:00:00+08:00').getUTCDay()];
function left(c){const now=Date.now(),date=new Date(now+28800000).toISOString().slice(0,10),days=Math.round((Date.parse(c.date)-Date.parse(date))/86400000);return days>0?'还有 '+days+' 天':now>Date.parse(c.date+'T'+c.time.slice(6)+':00+08:00')?'已结束':'今天'}
const tag=c=>'<span class="tag '+c.key+'">'+c.short+'</span>',disc=c=>'<span class="disc '+c.key+'">'+icon(c.key,24)+'</span>';
function meta(c){return '<div class="meta"><span>'+icon('date',16)+c.date.slice(0,4)+' 年 '+Number(c.date.slice(5,7))+' 月 '+Number(c.date.slice(8))+' 日 · '+day(c.date)+'</span><span>'+icon('time',16)+c.time+'</span><span>'+icon('pin',16)+c.room+'</span></div>'}
function link(path,text,style='quiet',symbol='open'){return '<a class="'+style+'" href="'+esc(path)+'" target="_blank" rel="noopener">'+esc(text)+icon(symbol,15)+'</a>'}
const back=(where,what)=>'<a class="back link" href="#'+where+'">'+icon('back',16)+what+'</a>';
function head(text,sub='',action=''){return '<div class="line"><h2>'+esc(text)+'<small>'+esc(sub)+'</small></h2>'+action+'</div>'}
function saveBtn(l){return '<button class="square '+(saved.has(l.id)?'marked':'')+'" data-save="'+l.id+'" aria-pressed="'+saved.has(l.id)+'" title="'+(saved.has(l.id)?'取消收藏':'收藏回放')+'">'+icon('bookmark',19)+'</button>'}
function primaryApp(c){return (c.apps&&c.apps[0])||null}
function appHref(c,app){return '#learn/'+c.id+'/'+encodeURIComponent(app[0])}
function docHref(c,path,title){return '#learn/'+c.id+'/doc?u='+encodeURIComponent(path)+'&t='+encodeURIComponent(title||'文档阅读')}
function setStudioLayout(on){
 document.body.classList.toggle('studio-mode',!!on);
 if(!on){document.body.classList.remove('studio-focus');if(exitFocus)exitFocus.hidden=true;}
}
function toggleFocus(force){
 if(!document.body.classList.contains('studio-mode'))return;
 const next=force===undefined?!document.body.classList.contains('studio-focus'):!!force;
 document.body.classList.toggle('studio-focus',next);
 if(exitFocus)exitFocus.hidden=!next;
}
function row(l,desc='',sec=''){
 const resume=pos[l.id]>5&&pos[l.id]<l.length-5;
 return '<div class="row"><span class="play">'+icon(l.audio?'play':'file',16)+'</span><span class="date">'+short(l.date)+' '+day(l.date)+'</span>'+tag(l.c)+'<div class="desc"><h3><a href="#listen/'+l.id+(sec!==''?'/'+sec:'')+'">'+esc(l.title)+'</a>'+(resume?'<span class="tiny">上次听到 '+fmt(pos[l.id])+'</span>':'')+'</h3>'+(desc?'<small>'+esc(desc)+'</small>':'')+'</div><span class="dur">'+(l.exam?'考试记录':dur(l.length))+'</span>'+link(l.note,l.exam?'记录':'笔记')+saveBtn(l)+'</div>'
}
function rows(items,empty='暂无匹配的回放'){return '<div class="panel">'+(items.length?items.map(l=>row(l)).join(''):'<div class="empty">'+empty+'</div>')+'</div>'}

function home(){
 setStudioLayout(false);
 let c=courses.find(c=>left(c)!=='已结束')||courses[0], last=findLesson(get('last','')), lastStudio=get('studio',null);
 const heroApp=primaryApp(c);
 let resumeStudioHtml='';
 if(lastStudio&&findCourse(lastStudio.cid)){
  const sc=findCourse(lastStudio.cid), sa=(sc.apps||[]).find(a=>a[0]===lastStudio.appId)||primaryApp(sc);
  if(sa){
   resumeStudioHtml='<div class="resume-banner"><div><strong>继续上次精讲：'+esc(sc.name)+' · '+esc(sa[1])+'</strong><span>'+esc(sa[2])+'</span></div><a class="primary" href="'+appHref(sc,sa)+'">回到工作台 '+icon('arr',15)+'</a></div>';
  }
 }
 root.innerHTML='<section class="hero"><canvas id="wave" aria-hidden="true"></canvas><div class="label">'+icon('date',17)+(left(c)==='已结束'?'本学期考试':'下一场考试')+'<strong>'+left(c)+'</strong></div><h1>'+c.name+'</h1>'+meta(c)+'<div class="actions">'+(heroApp?'<a class="primary" href="'+appHref(c,heroApp)+'">打开精讲工作台 '+icon('arr')+'</a>':'')+'<a class="quiet" href="#course/'+c.id+'">课程主页与回放</a><a href="#files/'+c.id+'" class="quiet">'+icon('file',16)+'查看课件</a></div></section>'+
 head('五门期末课总览','按考试时间排列 · 点卡片进课程，点精讲直接站内开读','<a href="#learn">进入一站式精讲工作台 '+icon('arr',16)+'</a>')+
 '<section class="grid">'+courses.map(c=>{
  const fa=primaryApp(c);
  return '<div class="course '+c.key+'"><a href="#course/'+c.id+'"><div class="top">'+disc(c)+'<span>'+left(c)+'</span></div><h3>'+c.name+'</h3><div class="exam">'+short(c.date)+' '+day(c.date)+'<span>'+c.time+'</span></div><div class="place">'+c.room+'</div>'+(fa?'<div class="course-badge">'+icon('book',13)+esc(fa[2])+'</div>':'')+'</a><div class="course-links"><a href="#course/'+c.id+'">'+icon('head',14)+c.lectures.length+' 讲回放</a>'+(fa?'<a class="go-studio" href="'+appHref(c,fa)+'">精讲直达 →</a>':'')+'</div></div>';
 }).join('')+'</section>'+
 head('五门课交互精讲 · 一站直达','全部人话版、逐页 PPT 伴读、冲刺手册与 CheatPaper 均可在站内无缝切换','<a href="#learn">打开工作台 '+icon('arr',16)+'</a>')+
 resumeStudioHtml+
 '<section class="studio-grid">'+courses.map(c=>'<div class="studio-card '+c.key+'"><div class="studio-card-head">'+disc(c)+'<div><h3>'+esc(c.name)+'</h3><small>'+short(c.date)+' '+day(c.date)+' · '+esc(c.room)+'</small></div><a class="link" style="margin-left:auto;font-size:13px" href="#course/'+c.id+'">详情</a></div><div class="studio-chips">'+(c.apps||[]).map((a,idx)=>'<a class="studio-chip '+(idx===0?'main':'')+'" href="'+appHref(c,a)+'" title="'+esc(a[4]||a[1])+'">'+esc(a[1])+(a[2]?'<em>'+esc(a[2])+'</em>':'')+'</a>').join('')+'</div></div>').join('')+'</section>'+
 (last&&pos[last.id]>5&&pos[last.id]<last.length-5?head('继续回听')+rows([last]):'')+
 head('最近回放','LOOK 核对至 '+LIB.date,'<a href="#all">全部 '+all.length+' 场 '+icon('arr',16)+'</a>')+rows(all.filter(l=>!l.exam).slice(0,10));
 wave()
}

function learn(cid, appKey, queryStr){
 setStudioLayout(true);
 const params=new URLSearchParams(queryStr||'');
 let savedStudio=get('studio',null);
 let c=findCourse(cid)||findCourse(savedStudio?.cid)||courses.find(x=>x.id==='98314')||courses[0];
 const apps=c.apps||[];
 let activeApp=null, frameUrl='', activeTitle='', isCustomDoc=false;
 if(appKey==='doc'&&params.get('u')){
  isCustomDoc=true;
  frameUrl=params.get('u');
  activeTitle=params.get('t')||'文档阅读';
 }else{
  const targetId=appKey||(savedStudio&&savedStudio.cid===c.id?savedStudio.appId:null);
  activeApp=apps.find(a=>a[0]===targetId)||apps[0];
  if(activeApp){
   frameUrl=activeApp[3];
   activeTitle=activeApp[1];
   put('studio',{cid:c.id,appId:activeApp[0]});
  }else{
   frameUrl=c.total;
   activeTitle='总复习笔记';
  }
 }
 const existingFrame=$('#studio-iframe');
 const prevCid=root.dataset.studioCid;
 const sameCourse=existingFrame&&prevCid===c.id;

 if(!sameCourse){
  root.dataset.studioCid=c.id;
  root.innerHTML='<div class="studio-shell">'+
   '<div class="studio-bar">'+
    '<div class="studio-row courses-row">'+
     courses.map(x=>{
      const fa=primaryApp(x);
      const href=fa?appHref(x,fa):'#learn/'+x.id;
      return '<a class="studio-ctab '+x.key+(x.id===c.id?' on':'')+'" href="'+href+'">'+icon(x.key,16)+'<span>'+esc(x.short)+'</span><small>'+short(x.date)+'</small></a>';
     }).join('')+
     '<div class="studio-tools">'+
      '<a class="studio-tool" href="#course/'+c.id+'" title="返回该课回放与资料页">'+icon('head',14)+'回放/资料</a>'+
      '<a class="studio-tool" id="studio-popout" href="'+esc(frameUrl)+'" target="_blank" rel="noopener" title="在新标签页独立打开">'+icon('open',14)+'新窗口</a>'+
      '<button class="studio-tool" id="studio-focus-btn" type="button" title="隐藏顶栏，沉浸全屏复习">'+icon('expand',14)+'沉浸全屏</button>'+
     '</div>'+
    '</div>'+
    '<div class="studio-row apps-row" id="studio-apps-row"></div>'+
   '</div>'+
   '<div class="studio-frame-wrap"><iframe id="studio-iframe" class="studio-frame" src="'+esc(frameUrl)+'" title="'+esc(c.name+' · '+activeTitle)+'"></iframe></div>'+
  '</div>';
  $('#studio-focus-btn').onclick=()=>toggleFocus();
 }

 const appsRow=$('#studio-apps-row');
 if(appsRow){
  appsRow.innerHTML=apps.map(a=>'<a class="studio-atab '+(!isCustomDoc&&activeApp&&activeApp[0]===a[0]?'on':'')+'" href="'+appHref(c,a)+'" title="'+esc(a[4]||a[1])+'">'+esc(a[1])+(a[2]?'<span class="ab">'+esc(a[2])+'</span>':'')+'</a>').join('')+
   (isCustomDoc?'<span class="studio-atab on">当前文档：'+esc(activeTitle)+'</span>':'');
 }
 const pop=$('#studio-popout');
 if(pop)pop.href=frameUrl;
 const fr=$('#studio-iframe');
 if(fr&&sameCourse&&fr.getAttribute('src')!==frameUrl){
  fr.setAttribute('src',frameUrl);
  fr.setAttribute('title',c.name+' · '+activeTitle);
 }
}

function wave(){
 const canvas=$('#wave');if(!canvas)return;
 const w=canvas.clientWidth,h=canvas.clientHeight,scale=Math.min(2,devicePixelRatio);canvas.width=w*scale;canvas.height=h*scale;
 const ctx=canvas.getContext('2d');ctx.scale(w*scale/720,h*scale/276);
 const stroke=(p,c,width=1)=>{ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.strokeStyle=c;ctx.lineWidth=width;ctx.stroke()};
 for(let x=0;x<725;x+=20)for(let y=8;y<280;y+=20){ctx.fillStyle='#badcd542';ctx.fillRect(x,y,1.3,1.3)}
 const point=(u,v)=>[320+u*69-v*35,149+v*18+u*5-120*Math.exp(-((u-1.1)**2+(v+.6)**2)/3.3)+72*Math.exp(-((u+1.1)**2+(v-1)**2)/3.3)+14*Math.sin(1.7*u+v)];
 for(let v=-4;v<=4.1;v+=.18){
  const p=Array.from({length:135},(_,i)=>point(-6+i/10,v));
  ctx.beginPath();p.forEach(([x,y])=>ctx.lineTo(x,y));ctx.lineTo(p.at(-1)[0],400);ctx.lineTo(p[0][0],400);ctx.closePath();ctx.fillStyle='#103f35';ctx.fill();
  stroke(p,'rgba(151,218,185,'+(.35+.20*Math.cos(v/2))+')',.85);
  for(let u=-6;u<8;u+=.20)stroke([point(u,v),point(u,v+.18)],'#8dceb566',.85)
 }
 const pts=Array.from({length:150},(_,i)=>point(-6+i/10,.16));stroke(pts,'#fcda8c',1.8);
 for(const i of [45,72,97]){
  const [x,y]=pts[i];ctx.setLineDash([3,5]);stroke([[x,y],[x,y+135]],'#ffda8870');ctx.setLineDash([]);ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fillStyle='#ffdc87';ctx.fill();ctx.strokeStyle='#fff5cf';ctx.stroke()
 }
}
function filters(part,id){return '<div class="pills">'+[['','全部课程'],...courses.map(c=>[c.id,c.name])].map(([key,title])=>'<a class="pill '+((id||'')===key?'on':'')+'" href="#'+part+(key?'/'+key:'')+'">'+title+'</a>').join('')+'</div>'}
function resource(item, courseObj){
 const [title,path,info]=item;
 const isHtml=/\.html($|#|\?)/i.test(path);
 if(isHtml&&courseObj){
  return '<a class="resource" href="'+docHref(courseObj,path,title)+'">'+icon('book',20)+'<div>'+esc(title)+(info?'<small>'+esc(info)+' · 站内打开</small>':'<small>站内打开</small>')+'</div>'+icon('arr',16)+'</a>';
 }
 return '<a class="resource" href="'+esc(path)+'" target="_blank" rel="noopener">'+icon('file',21)+'<div>'+esc(title)+(info?'<small>'+esc(info)+'</small>':'')+'</div>'+icon('open',16)+'</a>'
}
const grid=(ls,c)=> '<div class="resources">'+ls.map(it=>resource(it,c)).join('')+'</div>';
function files(id){
 setStudioLayout(false);
 root.innerHTML='<div class="line" style="margin-top:0"><h1>课件下载</h1><a href="'+esc(LIB.pack)+'" download>'+icon('down')+'打包下载 · '+courses.reduce((n,c)=>n+c.decks.length,0)+' 份</a></div>'+filters('files',id)+courses.filter(c=>!id||id===c.id).map(c=>head(c.name,c.decks.length+' 份','<a href="#course/'+c.id+'">课程主页 '+icon('arr',16)+'</a>')+grid(c.decks)).join('')
}
const tips={
 '96526':[['1924335',4906,'期末题型和转置卷积的解答步骤'],['1924334',3720,'路口检测 10 分题，怎样取舍漏检和误报']],
 '96308':[['1920797',1570,'综合题可能怎样结合电势与平衡'],['1920797',5640,'电解分离的默认浓度界限'],['1920796',1541,'期末提醒，原电池符号怎么写']],
 '98314':[['1952511',3152,'往年考过的悬架读图，判断装前轴还是后轴'],['1952511',3460,'老师对这道读图题的提醒'],['1952511',5450,'第六章考试以平顺性为主，复习路面激励的统计特征']]
};
function course(c){
 setStudioLayout(false);
 const fa=primaryApp(c);
 root.innerHTML=back('home','复习首页')+'<section class="panel detail '+c.key+'"><h1>'+disc(c)+c.name+'</h1>'+meta(c)+'<div class="actions">'+(fa?'<a class="primary" href="'+appHref(c,fa)+'">'+icon('book',16)+'打开 '+esc(fa[1])+' '+icon('arr',15)+'</a>':link(c.total,'总复习笔记','primary','arr'))+'<a class="quiet" href="#files/'+c.id+'">课件 · '+c.decks.length+'</a>'+c.links.map(i=>'<a class="quiet" href="'+docHref(c,i[1],i[0])+'">'+esc(i[0])+'</a>').join('')+'<a class="quiet" href="'+esc(c.zip)+'" download>'+icon('down',16)+'离线笔记包</a></div>'+
 (c.apps&&c.apps.length?'<div class="course-apps-strip"><div class="strip-title">本课全部精讲网页（点击在精讲工作台内无缝打开）</div><div class="studio-chips">'+c.apps.map((a,idx)=>'<a class="studio-chip '+(idx===0?'main':'')+'" href="'+appHref(c,a)+'" title="'+esc(a[4]||a[1])+'">'+esc(a[1])+(a[2]?'<em>'+esc(a[2])+'</em>':'')+'</a>').join('')+'</div></div>':'')+
 '</section>'+
 '<details class="panel compact"><summary>全部章节笔记、逐页版与练习（点击站内打开） · '+c.more.length+'</summary>'+grid(c.more,c)+'</details>'+
 head('课堂回放','共 '+c.lectures.length+' 场 · 最近 '+c.lectures.at(-1).date,'<button id="order" class="link">最新在前 ↓</button>')+'<div id="list"></div>';
 if(tips[c.id]) $('.detail').insertAdjacentHTML('beforeend','<div class="studyTips"><strong>考前回听</strong>'+tips[c.id].map(([id,t,title])=>'<a href="#listen/'+id+'/'+t+'">'+icon('play',13)+'<b>'+short(findLesson(id).date)+'　'+fmt(t)+'</b><span>'+esc(title)+'</span></a>').join('')+'</div>');
 const items=all.filter(l=>l.c.id===c.id);$('#list').innerHTML=rows(items);
 $('#order').onclick=()=>{$('#list').innerHTML=rows(items.reverse());$('#order').textContent=items[0].no===1?'最早在前 ↑':'最新在前 ↓'}
}
function search(){
 let text=q.value.trim().toLowerCase();if(!text){route();return}
 setStudioLayout(false);
 const matches=[];const docs=[];const appHits=[];
 for(const c of courses){
  for(const a of (c.apps||[]))if((c.name+a[1]+a[2]+a[4]).toLowerCase().includes(text))appHits.push({c,a});
  for(const d of [...c.decks,...c.more])if((c.name+d[0]+(d[2]||'')).toLowerCase().includes(text))docs.push({c,d});
 }
 for(const l of all){
  const found=l.timeline.find(([s,b])=>b.toLowerCase().includes(text));
  const subtitle=l.sub.find(([s,e,b])=>b.toLowerCase().includes(text));
  const key=l.text.toLowerCase().indexOf(text);
  if(found)matches.push(row(l,fmt(found[0])+' · '+found[1],found[0]));
  else if(subtitle)matches.push(row(l,fmt(subtitle[0])+' · '+subtitle[2].slice(0,100),subtitle[0]));
  else if(key!==-1||(l.c.name+l.c.short+l.date+l.title).toLowerCase().includes(text))matches.push(row(l,key!==-1?'…'+l.text.slice(Math.max(0,key-12),key+55)+'…':''));
 }
 root.innerHTML=head('搜索结果','精讲入口 '+appHits.length+' · 回放 '+matches.length+' · 文档 '+docs.length)+
 (appHits.length?'<div class="studio-chips" style="margin-bottom:16px">'+appHits.map(({c,a})=>'<a class="studio-chip main '+c.key+'" href="'+appHref(c,a)+'">'+esc(c.short)+' · '+esc(a[1])+(a[2]?'<em>'+esc(a[2])+'</em>':'')+'</a>').join('')+'</div>':'')+
 (docs.length?'<details class="panel compact" '+(!matches.length?'open':'')+'><summary>相关课件与章节笔记 · '+docs.length+'</summary><div class="resources">'+docs.map(({c,d})=>resource(d,c)).join('')+'</div></details>':'')+
 head('课堂回放','点击一讲可定位到匹配段落')+'<section class="panel">'+(matches.join('')||'<div class="empty">没有匹配的回放，试试课程名、知识点或日期。</div>')+'</section>'
}
function listen(l,start){
 setStudioLayout(false);
 const prev=history.state?.from||'course/'+l.c.id;
 root.innerHTML=back(prev,prev.startsWith('course')?l.c.name:'返回列表')+'<section class="panel player"><div class="line" style="margin:0 0 6px"><a href="#course/'+l.c.id+'">'+tag(l.c)+l.date+'</a>'+saveBtn(l)+'</div><h1>'+esc(l.title)+'</h1><div class="range">'+esc(l.scope||l.slot)+' · LOOK '+l.id+'</div>'+
 (l.audio?'<audio controls preload="metadata" src="'+esc(l.audio)+'"></audio>':'<p class="range">'+(l.localTranscript?'本讲已整理时间轴和重点笔记，原回放见同济 LOOK。':LIB.cloud?'云端在线版已保留全部时间轴、逐句字幕、课堂投影与本讲笔记（2GB 整堂原始录音仅保留于本地电脑版）。':'可查看本场记录及时间轴。')+'</p>')+
 '<div class="actions"><a class="primary" href="'+docHref(l.c,l.note,l.title)+'">'+icon('file',15)+(l.exam?'站内看考试记录':'站内看本讲笔记')+'</a>'+link(l.note,'新窗口打开')+(l.deck?link(l.deck,'对应课件'):'')+'<a class="quiet" href="#files/'+l.c.id+'">全部课件</a>'+(l.srt?'<a class="quiet" download href="'+esc(l.srt)+'">字幕 SRT</a>':'')+(l.audio?'<select id="rate" aria-label="播放速度">'+[.75,1,1.25,1.5,1.75,2].map(n=>'<option value="'+n+'">'+n+' ×</option>').join('')+'</select><button class="quiet" id="restart">从头听</button>':'')+'</div></section>'+
 '<div class="viewer"><section class="panel"><div class="screen"></div><div class="sub"></div></section><section class="panel"><div class="trackhead"><button id="tl" class="on">时间轴</button>'+(l.sub.length?'<button id="cc">字幕</button><input id="needle" type="search" placeholder="查找本讲" aria-label="搜索本讲字幕">':'')+'</div><div class="track"></div></section></div><p class="range">课堂音频来自同济 LOOK。字幕由本机自动转写，术语和数值请对照课件与录音。</p>';
 if(l.exam) $('.viewer + .range').textContent='本场为期中考试，仅保留时间轴和考试记录。';
 else if(l.localTranscript) $('.viewer + .range').textContent='完整课堂转写保存在本地；本页提供整理后的时间轴和复习笔记。';
 else if(!l.sub.length) $('.viewer + .range').textContent='本讲可按时间轴回听。自动字幕正在本机转写。';
 let a=$('audio'),tab='tl',t=Number(start??pos[l.id]??0),pic=-1,active=null,lastSave=0;
 const indexAt=(list,time)=>list.findLastIndex(i=>i[0]<=time);
 const jump=s=>{t=Number(s);if(a){a.currentTime=t;a.play().catch(()=>{})}sync()};
 function sync(){
  if(a&&!a.isConnected)return;
  const ix=indexAt(l.shots,t),n=indexAt(l.sub,t),segment=l.sub[n];
  if(ix!==pic||!$('.screen').innerHTML){
   pic=ix;const shot=l.shots[Math.max(0,ix)];
   $('.screen').innerHTML=shot?'<a target="_blank" rel="noopener" href="'+esc(shot[1])+'"><img alt="课堂投影" src="'+esc(shot[1])+'"></a><div class="caption">'+(ix<0?'本讲预览':'课堂画面')+' · '+fmt(shot[0])+'　点击放大</div>':'<div class="caption">'+esc(l.title)+'</div>'
  }
  $('.sub').textContent=segment&&t<segment[1]+1?segment[2]:(l.timeline[indexAt(l.timeline,t)]?.[1]||l.title);
  const el=$('[data-index="'+indexAt(tab==='tl'?l.timeline:l.sub,t)+'"]');
  if(el!==active){active?.classList.remove('active');el?.classList.add('active');active=el;
   if(el&&!$('#needle')?.value){let track=$('.track');track.scrollTop=Math.max(0,el.getBoundingClientRect().top-track.getBoundingClientRect().top+track.scrollTop-80)}}
 }
 function track(kind){
  tab=kind;const text=$('#needle')?.value.toLowerCase()||'';
  $$('.trackhead button').forEach(b=>b.classList.toggle('on',b.id===kind));
  $('.track').innerHTML=(kind==='tl'?l.timeline:l.sub).map((v,i)=>{const label=v.at(-1);return (!text||label.toLowerCase().includes(text))?'<button class="cue" data-index="'+i+'" data-sec="'+v[0]+'"><b>'+fmt(v[0])+'</b><span>'+esc(label)+'</span></button>':''}).join('')||'<div class="empty">没有匹配内容</div>';
  sync()
 }
 $('.track').onclick=e=>{const el=e.target.closest('.cue');if(el)jump(el.dataset.sec)};
 $('#tl').onclick=()=>{if($('#needle'))$('#needle').value='';track('tl')};
 if($('#cc')){$('#cc').onclick=()=>track('cc');$('#needle').oninput=()=>track('cc')}
 if(a){
  const rate=$('#rate');rate.value=get('rate',1);rate.onchange=()=>{a.playbackRate=Number(rate.value);put('rate',a.playbackRate)};
  a.onloadedmetadata=()=>{a.currentTime=Math.max(0,Math.min(t,a.duration-.1));rate.onchange()};
  a.onplay=()=>put('last',l.id);
  a.ontimeupdate=()=>{t=a.currentTime;if(Math.abs(lastSave-t)>2||a.paused){pos[l.id]=Math.floor(t);put('pos',pos);lastSave=t}sync()};
  a.onerror=()=>{if(a.isConnected)$('.sub').textContent='无法加载音频，请打开本讲笔记和字幕。'};
  $('#restart').onclick=()=>jump(0)
 }
 track(tab)
}
let previous='';
function route(){
 const rawHash=location.hash.slice(1);
 const [pathPart,queryPart]=rawHash.split('?');
 const [page,id,start]=pathPart.split('/'), section=page||'home';
 q.value='';
 if(section!=='learn'){delete root.dataset.studioCid;window.scrollTo(0,0);}
 $$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+({course:'home',listen:'all'}[section]||section)));
 if(section==='learn'){
  learn(id,start?decodeURIComponent(start):'',queryPart);
 }else if(section==='all'||section==='saved'){
  setStudioLayout(false);
  let items=all.filter(l=>(!id||l.c.id===id)&&(section==='all'||saved.has(l.id)));
  root.innerHTML='<h1>'+(section==='all'?'全部回放':'我的收藏')+' <small>'+items.length+' 场</small></h1>'+filters(section,id)+rows(items,section==='all'?'暂无回放':'点回放右侧的书签，就能把这一讲放到这里。')
 }else if(section==='course'&&findCourse(id))course(findCourse(id));
 else if(section==='listen'&&findLesson(id)){
  if(previous&&/^(all|home|course|saved)/.test(previous))history.replaceState({from:previous},'');
  listen(findLesson(id),start)
 }else if(section==='files')files(id);
 else home();
 previous=rawHash||'home'
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-save]');if(b){const id=b.dataset.save;saved.has(id)?saved.delete(id):saved.add(id);put('saved',[...saved]);if(location.hash.startsWith('#saved')&&!q.value)route();else b.outerHTML=saveBtn(findLesson(id))}
 const a=e.target.closest('a');if(a&&a.getAttribute('href')?.startsWith('#')&&a.hash===location.hash&&q.value)route()
});
if(exitFocus)exitFocus.onclick=()=>toggleFocus(false);
window.addEventListener('hashchange',route);
window.addEventListener('resize',wave);
q.oninput=search;
document.onkeydown=e=>{
 if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(e.target.tagName)){e.preventDefault();q.focus()}
 if(e.key==='Escape'){
  if(document.body.classList.contains('studio-focus')){toggleFocus(false);return}
  if(q.value){q.value='';route();q.blur()}
 }
};
const mode=$('#mode');function refresh(){mode.innerHTML=icon(document.documentElement.dataset.mode==='dark'?'sun':'moon',20)}
mode.onclick=()=>{const d=document.documentElement.dataset;d.mode=d.mode==='dark'?'':'dark';try{localStorage.setItem('study-color',d.mode)}catch{}refresh()};
$('[data-icon="search"]').innerHTML=icon('search',17);refresh();route();
