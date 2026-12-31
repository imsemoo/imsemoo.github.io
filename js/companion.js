// One companion for the portfolio, directory, CV and interactive studio.
const semooChat = (() => {
  const dock = document.querySelector('.semoo-dock');
  const el = s => dock.querySelector(s);
  const {page, root, locale} = dock.dataset;
  const ar = document.documentElement.lang === 'ar';
  const t = (a,b) => ar ? a : b;
  const endpoint = document.querySelector('meta[name="semoo-api"]')?.content;
  const enabled = endpoint === '/api/semoo';
  const launcher = el('.semoo-launch');
  const tip = el('.semoo-tip');
  const dialog = el('dialog');
  const scroller = el('.semoo-scroll');
  const form = el('form');
  const input = el('textarea');
  const log = el('.semoo-log');
  const intro = el('.semoo-hello');
  const status = el('.semoo-status');
  const stop = el('.semoo-stop');
  const clear = el('.semoo-new');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const prompts = [...dock.querySelectorAll('.semoo-prompts button')];
  const storage = enabled ? 'semoo:chat:1' : 'semoo:search:1';
  const life = 15*60*1000;
  let thread, history = [], pending, timer, lastFocus;
  let selected;
  const projectName = p => t(p.arabic,p.name);

  function currentWork() {
    const hash = location.hash.slice(1).replace(/^case-/,'');
    const active = document.querySelector('.case[id]') && [...document.querySelectorAll('.case[id]')].find(item=>{
      const rect = item.getBoundingClientRect();
      return rect.height && rect.top < innerHeight*.55 && rect.bottom > innerHeight*.35;
    });
    const id = active ? active.id.slice(5) : page==='work' ? hash : '';
    const normalized = id==='wayfind' ? 'toolora' : id;
    if (Object.hasOwn(portfolio,normalized)) return portfolio[normalized];
  }
  // Attach a short excerpt for the part of the public site that the visitor means.
  function relevantSection(q) {
    if(/متجر|تاجر|تسوق|السل[هةا]|(?:^|\s)سل[هة](?:\s|$)|كوبون|خصم|واتس|مبيعات|عملاء اشتر|whats\s?app|coupon|\bcart[s]?\b|shopper|retention|store story/i.test(q)) return 'results';
    if(/تقييم|اراء العملاء|آراء العملاء|مستقل|ابورك|أبورك|upwork|mostaql|rating|reviews?|accessibility audit/i.test(q)) return 'reviews';
    if(/طريق[هة] شغل|بيشتغل ازاي|بيستخدم.*ذكاء|how (?:does|do).*work|use ai|process/i.test(q)) return 'about';
    const active=['results','about','reviews'].find(id=>{
      const rect=document.getElementById(id)?.getBoundingClientRect();
      return rect && rect.top<innerHeight*.5 && rect.bottom>innerHeight*.45;
    });
    return active || '';
  }
  function withEvidence(question) {
    const info={results:workFacts.store,reviews:workFacts.proof,about:workFacts.methods};
    const excerpts=[];
    const last=history.at(-1);
    const follows=/\b(those|these|either|both|the two|that project|of them|what about|which one)\b|الاتنين|المشروعين|فيهم|منهم|دول|ده حصل|تقنياتهم|استخدمتوا ايه|أنهي واحد|انهي واحد|اللي فات/i.test(question);
    const projects=searchFolio.projects(question);
    let section=relevantSection(question);
    if(!projects.length && follows && last) {
      projects.push(...last.reply.projects.filter(id=>Object.hasOwn(portfolio,id)));
      if(!section && relevantSection(last.question)==='results') section='results';
    }
    if(section)excerpts.push(info[section]);
    const item=currentWork();
    if(!projects.length && item) projects.push(Object.keys(portfolio).find(id=>portfolio[id]===item));
    const ids=projects.slice(0,4);
    if(ids.length) {
      const tags=ids.map(id=>portfolio[id].name+' ('+portfolio[id].arabic+'): '+workFacts.technologies[id]);
      excerpts.push('Confirmed project tags from the public work index: '+tags.join(' | '));
      for(const id of ids) excerpts.push(portfolio[id].name+' — '+portfolio[id].en);
    }
    let text=question;
    for(const excerpt of excerpts) {
      const part='\n[Portfolio: '+excerpt+']';
      if(text.length+part.length<=700)text+=part;
    }
    return text;
  }
  function setIntro() {
    selected = currentWork();
    const title = el('.semoo-hello h3');
    if (selected) {
      const name = projectName(selected);
      title.textContent=t('نتكلم عن '+name+'؟','Curious about '+name+'?');
      prompts[0].textContent=t('إيه دور إسلام في مشروع '+name+'؟','What did Islam do on '+name+'?');
    } else if (page==='cv') {
      title.textContent=t('بتدور على حد لفريقك؟','Hiring for your team?');
      prompts[0].textContent=t('إيه خبرة إسلام في قيادة فريق؟','What teams has Islam led?');
    } else {
      title.textContent=t('إيه اللي في بالك؟','What’s on your mind?');
      prompts[0].textContent=t('وريني شغل إسلام في تطبيقات الموبايل','Show me Islam’s mobile app work');
    }
    prompts[1].textContent=t('إزاي أقلل السلات المتروكة؟','How can I reduce cart abandonment?');
    prompts[2].textContent=t('إيه خبرة إسلام في الفولستاك؟','What’s Islam’s full stack experience?');
  }

  function node(tag,text,name) {
    const item=document.createElement(tag);
    if(name) item.className=name;
    item.textContent=text;
    item.dir='auto';
    return item;
  }
  function resultLink(href,name) {
    const a=node('a',name);
    a.href=href;
    return a;
  }
  // The model can choose IDs, never an href, image or executable HTML.
  function render({question,reply}) {
    const row=document.createElement('div');
    row.append(node('p',question,'semoo-user'));
    if (reply) {
      row.append(node('strong',reply.title),node('p',reply.answer));
      if(reply.next_step) row.append(node('p',reply.next_step));
      for (const id of reply.projects) {
        if(!Object.hasOwn(portfolio,id)) continue;
        const p=portfolio[id];
        const base=new URL(locale+'think/',location.href);
        const link=resultLink(new URL(t(p.rtl,p.ltr),base),'');
        link.className='semoo-work';
        const label=node('span',projectName(p));
        const tags=node('small',workFacts.technologies[id]);
        tags.dir='ltr';
        label.append(tags);
        link.append(label);
        const img=new Image();
        img.src=root+p.img;
        img.alt='';
        link.prepend(img);
        row.append(link);
      }
      if (/^(store|app|system|book|brand|web)\/[012]$/.test(reply.example)) {
        const [topic,choice]=reply.example.split('/');
        const label=topics[topic].options[choice].name;
        row.append(resultLink(locale+'think/index.html#'+reply.example+'/mock/0',t('جرب الفكرة · ','Try it · ')+label));
      }
      if(reply.example.startsWith('store/') || (enabled && relevantSection(question)==='results' && /واتس|متجر|WhatsApp|store/i.test(reply.answer))) {
        row.append(resultLink(locale+'index.html#results',t('قصة المتجر من شغل إسلام','Read the client store story')));
      }
      if(reply.show_cv)row.append(resultLink(locale+'cv/index.html',t('السيرة الذاتية','View CV')));
      if (reply.projects.length===0 && !reply.show_cv) row.append(resultLink(locale+'work/index.html',t('كل المشاريع','Browse all projects')));
    }
    log.append(row);
    intro.hidden=true;
    clear.hidden=false;
    return row;
  }

  function save() {
    try { sessionStorage.setItem(storage,JSON.stringify({thread,history,until:Date.now()+life})); } catch {}
    clearTimeout(timer);
    timer=setTimeout(()=>{if(!pending) reset();},life);
  }
  function restore() {
    try {
      const value=JSON.parse(sessionStorage.getItem(storage));
      if(!value || !(value.until>Date.now())) { sessionStorage.removeItem(storage);return; }
      history=value.history;
      thread=value.thread;
      history.forEach(render);
      timer=setTimeout(reset,value.until-Date.now());
    } catch {reset();}
  }
  function reset() {
    pending?.abort('reset');
    thread=undefined;
    history=[];
    clearTimeout(timer);
    try {sessionStorage.removeItem(storage);} catch {}
    status.textContent='';
    log.replaceChildren();
    clear.hidden=true;
    intro.hidden=false;
    input.value='';
    setIntro();
    if(dialog.open) input.focus({preventScroll:true});
  }
  function dismissTip() {
    tip.hidden=true;
    try {sessionStorage.setItem('semoo:hint','seen');} catch {}
  }
  function openPanel() {
    if(dialog.open) return;
    dismissTip();
    setIntro();
    lastFocus=document.activeElement;
    launcher.setAttribute('aria-expanded','true');
    dialog.show();
    scroller.scrollTop=scroller.scrollHeight;
    if(innerWidth>760)input.focus({preventScroll:true});
    else el('.semoo-close').focus({preventScroll:true});
  }
  function closePanel() {
    if(!dialog.open) return;
    dialog.close();
    launcher.setAttribute('aria-expanded','false');
    (lastFocus?.isConnected && lastFocus!==document.body && !lastFocus.closest('.semoo-tip') ? lastFocus : launcher).focus({preventScroll:true});
  }
  function localResult(q) {
    const hit=searchFolio(q);
    const empty={projects:[],show_cv:false,example:'',next_step:''};
    if(!hit) return {...empty,title:t('محتاج تفصيلة كمان','A little more detail'),answer:t('البحث المحلي يقدر يدور باسم المشروع أو نوع الشغل زي موقع أو تطبيق أو هوية','Local search works best with a project name or service, like mobile apps or branding.')};
    const [topic,i]=hit;
    if(topic==='project') {
      const p=portfolio[i];
      return {...empty,title:projectName(p),answer:t(p.ar,p.en),projects:[i]};
    }
    const option=topics[topic].options[i];
    return {...empty,title:option.title,answer:option.description,
      projects:Object.hasOwn(portfolio,option.slug)?[option.slug]:[],
      example:topic==='hire'?'':topic+'/'+i, show_cv:topic==='hire'};
  }
  const errors = {
    expired:t('المحادثة السابقة انتهت جرب تبعت سؤالك تاني','This conversation expired. Please ask again.'),
    budget:t('التجربة وصلت لحد الإنفاق تقدر تكمل من أمثلة البورتفوليو','The preview spending limit is reached. The portfolio examples still work.'),
    busy:t('فيه رد بيتجهز جرب تاني بعد لحظة','A response is in progress. Try again shortly.'),
    access:t('صلاحية المفتاح أو الموديل محتاجة مراجعة','Model access or the API key needs attention.'),
    quota:t('خدمة الردود وصلت لحد الاستخدام جرب لاحقا','The API usage limit was reached. Please try later.'),
    private:t('امسح مفتاح الـ API من الرسالة قبل الإرسال','Remove the API key before sending.'),
    timeout:t('الرد أخد وقت طويل تقدر تجرب تاني','That took too long. You can try again.')
  };
  function busy(value) {
    form.querySelector('[type=submit]').hidden=value;
    stop.hidden=!value;
    input.readOnly=value;
    dock.toggleAttribute('data-thinking',value);
    log.setAttribute('aria-busy',String(value));
    if(page==='think') document.querySelector('.idea .send').disabled=value;
  }
  async function ask(question) {
    openPanel();
    if(pending || !question) return;
    if (/sk-[a-zA-Z0-9_-]{16,}/.test(question)) {status.textContent=errors.private;return;}
    const controller=new AbortController();
    pending=controller;
    busy(true);
    status.textContent=t('سيمو بيفكر…','Semoo is thinking…');
    const waiting=render({question});
    scroller.scrollTop=scroller.scrollHeight;
    input.value='';
    const cutoff=setTimeout(()=>controller.abort('timeout'),49000);
    try {
      let reply;
      if(enabled) {
        const message=withEvidence(question);
        const res=await fetch(endpoint,{method:'POST',redirect:'error',cache:'no-store',
          headers:{'Content-Type':'application/json','X-Semoo':'chat'},
          body:JSON.stringify({question:message,language:ar?'ar':'en',thread}),signal:controller.signal});
        const data=await res.json();
        if(!res.ok) throw new Error(data.error);
        reply=data.reply;
        thread=data.thread;
      } else reply=localResult(question);
      if(controller.signal.aborted)return;
      waiting.remove();
      const row=render({question,reply});
      history.push({question,reply});
      if(history.length>6) {history.shift(); log.firstElementChild.remove();}
      save();
      status.textContent='';
      scroller.scrollTop+=row.getBoundingClientRect().top-scroller.getBoundingClientRect().top-14;
    } catch(error) {
      waiting.remove();
      if(controller.signal.aborted && controller.signal.reason==='reset') return;
      if(error.message==='expired') thread=undefined;
      input.value=question;
      status.textContent=controller.signal.aborted ? (controller.signal.reason==='timeout'?errors.timeout:t('وقفت الرد','Reply stopped.'))
        : Object.hasOwn(errors,error.message) ? errors[error.message] : t('تعذر الاتصال بسيمو حاول تاني أو جرب الأمثلة','Could not reach Semoo. Try again or explore the examples.');
      if(!history.length){intro.hidden=false;clear.hidden=true;}
    } finally {
      clearTimeout(cutoff);
      pending=null;
      busy(false);
    }
  }

  form.addEventListener('submit',e=>{e.preventDefault();ask(input.value.trim());});
  input.addEventListener('keydown',e=>{
    if(e.key==='Enter' && !e.shiftKey && !e.isComposing) {e.preventDefault();form.requestSubmit();}
  });
  prompts.forEach(b=>b.addEventListener('click',()=>ask(b.textContent)));
  // Drag to either edge so the assistant never has to cover a control.
  let drag, blockClick=false;
  launcher.addEventListener('pointerdown',event=>{
    if(!event.isPrimary || event.button!==0) return;
    const rect=launcher.getBoundingClientRect();
    drag={x:event.clientX,y:event.clientY,offset:event.clientY-rect.top,h:rect.height,id:event.pointerId};
    blockClick=false;
    launcher.setPointerCapture(event.pointerId);
  });
  launcher.addEventListener('pointermove',e=>{
    if(!drag || drag.id!==e.pointerId) return;
    if(!blockClick && Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8) return;
    dismissTip();
    blockClick=true;
    const bottom=Math.max(12,Math.min(innerHeight-drag.h-12,innerHeight-e.clientY+drag.offset-drag.h));
    dock.style.bottom=bottom+'px';
    dock.toggleAttribute('data-flip',(e.clientX < innerWidth/2)!==ar);
  });
  launcher.addEventListener('lostpointercapture',()=>{drag=null;});
  window.addEventListener('resize',()=>{if(!drag)dock.style.removeProperty('bottom');});
  launcher.addEventListener('click',e=>{
    if(!blockClick || e.detail===0) openPanel();
    blockClick=false;
  });
  log.addEventListener('click',event=>{if(event.target.closest('a'))closePanel();});
  el('.semoo-prompt').addEventListener('click',openPanel);
  el('.semoo-dismiss').addEventListener('click',dismissTip);
  el('.semoo-close').addEventListener('click',closePanel);
  clear.addEventListener('click',reset);
  stop.addEventListener('click',()=>pending?.abort());
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && dialog.open) { e.preventDefault();e.stopImmediatePropagation();closePanel(); }
  },true);
  document.addEventListener('pointerdown',e=>{if(dialog.open && !dock.contains(e.target))closePanel();});
  if(enabled) el('.semoo-privacy').textContent=t('سيمو مساعد بالذكاء الاصطناعي من OpenAI بلاش تبعت بيانات حساسة','Semoo uses OpenAI. Please leave out sensitive details.');
  else el('.semoo-privacy').textContent=t('بحث محلي في المشاريع بدون اتصال بالذكاء الاصطناعي','Local portfolio search · AI is offline');
  dock.hidden=false;
  restore();
  try {
    if(!sessionStorage.getItem('semoo:hint') && page==='home') {
      tip.hidden=false;
      setTimeout(()=>{if(!tip.matches(':focus-within,:hover'))dismissTip();},7500);
    }
  } catch {}
  // Follow the pointer in screen coordinates, independent of the document's direction.
  let frame=0, lastY=scrollY, lastNod=0;
  document.addEventListener('pointermove',event=>{
    if(event.pointerType!=='mouse' || motion.matches || dialog.open) return;
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{
      const r=launcher.getBoundingClientRect();
      const x=event.clientX-r.left-r.width*.5,y=event.clientY-r.top-r.height*.55;
      const scale=4.7/Math.max(70,Math.hypot(x,y));
      launcher.style.setProperty('--dx',x*scale+'px');
      launcher.style.setProperty('--dy',y*scale+'px');
    });
  },{passive:true});
  window.addEventListener('scroll',()=>{
    const delta=scrollY-lastY;
    if(Math.abs(delta)<32)return;
    lastY=scrollY;
    if(scrollY>100 && !tip.hidden && !tip.matches(':focus-within'))dismissTip();
    if(dialog.open || drag || motion.matches || performance.now()-lastNod<650 || !launcher.animate)return;
    lastNod=performance.now();
    const swing=Math.sign(delta);
    launcher.animate([{transform:'none'},{transform:'translateY('+swing*4+'px) rotate('+swing*8+'deg)',offset:.27},{transform:'rotate('+-swing*4+'deg)',offset:.63},{transform:'none'}],{duration:535,easing:'ease-out'});
  },{passive:true});
  window.addEventListener('pagehide',()=>{pending?.abort('reset');clearTimeout(timer);});
  window.addEventListener('pageshow',e=>{if(e.persisted){resetView();restore();}});
  function resetView() {
    log.replaceChildren();history=[];thread=undefined;intro.hidden=false;clear.hidden=true;
  }
  return {enabled,ask};
})();
