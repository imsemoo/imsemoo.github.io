// All matching happens in this tab. The URL only carries public project and scenario IDs.
(() => {
  const ar = document.documentElement.lang === 'ar';
  const say = (a, b) => ar ? a : b;
  const root = ar ? '../../' : '../';
  const find = selector => document.querySelector(selector);
  const form = find('.idea');
  const question = find('#question');
  const status = find('.notice');
  const drawing = find('.drawing');
  const welcome = find('.welcome');
  const response = find('.response');
  const showcase = find('.showcase');
  const heading = find('#response-title');
  const tabs = [...document.querySelectorAll('.choices button')];
  const views = [...document.querySelectorAll('[data-show]')];
  const language = find('#switch-language');
  const alternate = language.getAttribute('href');
  const brief = find('#brief');
  const dialog = find('.letter-draft');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const tint = color => {
    document.body.style.setProperty('--paper', color);
    find('meta[name="theme-color"]').content = color;
  };
  const examples = {
    store: say('العملاء بيسيبوا السلة من غير ما يكملوا الطلب', 'Customers leave items in their carts without ordering.'),
    app: say('عندي فكرة تطبيق ومحتاج أعرف أبدأ منين', 'I have an app idea. Where do I start?'),
    hire: say('بدور على حد ينضم لفريقنا', 'I’m looking for someone to join our team.')
  };
  const receipt = {
    name: 'Store automation', arabic: 'قصة المتجر', img: 'img/semoo/saved-cart.svg',
    ar: 'ربطت المتجر بواتساب عشان العميل يستلم تذكيرا حسب آخر خطوة عملها',
    en: 'I connected a store to WhatsApp so customers received follow-ups based on their last action.',
    rtl: '../index.html#results', ltr: '../index.html#results'
  };
  let topic, choice, project, step, mode;
  let size = 'M', delivery = 'tomorrow';
  const sizeButtons = [...document.querySelectorAll('.sizes button')];
  const deliveryButtons = [...document.querySelectorAll('[data-arrival]')];
  function selectSize(value) {
    size = value;
    sizeButtons.forEach(button=>button.setAttribute('aria-pressed',String(size===button.textContent)));
  }
  function selectDelivery(value) {
    delivery = value;
    deliveryButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.arrival===delivery)));
    find('.advance span').textContent = delivery==='today' ? say('اختار النهارده','Choose today') : say('اختار بكرة','Choose tomorrow');
  }
  sizeButtons.forEach(button=>button.addEventListener('click',()=>selectSize(button.textContent)));
  deliveryButtons.forEach(button=>button.addEventListener('click',()=>selectDelivery(button.dataset.arrival)));
  function transition(action) {
    if(calm.matches || !document.startViewTransition) { action(); return; }
    document.startViewTransition(action);
  }
  const animate = (el, frames) => {
    if (calm.matches || !el.animate) return;
    el.getAnimations().forEach(a => a.cancel());
    el.animate(frames, {duration:310,easing:'cubic-bezier(.2,.75,.2,1)'});
  };
  const rise = el => animate(el,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}]);
  function syncLink() {
    const state = topic ? '#' + [topic,choice,mode,step].join('/') : '';
    language.setAttribute('href', alternate + state);
    try { history.replaceState(null,'',location.pathname + location.search + state); } catch {}
  }
  function showProject(p) {
    const title = say(p.arabic,p.name);
    find('.project').setAttribute('href', say(p.rtl,p.ltr));
    find('.project h3').textContent = title;
    find('.project p').textContent = say(p.ar,p.en);
    find('.proof-peek bdi').textContent = title;
    for (const img of [find('.sample'),find('.proof-peek img')]) img.src = root + p.img;
    find('.sample').classList.toggle('illustration', p.img.endsWith('.svg'));
  }
  function showStep(number) {
    step = number;
    const screen = {...topics[topic].options[choice].steps[step]};
    const cart = topic==='store' && choice===1;
    const shipping = topic==='app' && choice===0;
    find('.cart-demo').hidden = !(cart && step===0);
    find('.shipping-demo').hidden = !(shipping && step===1);
    if(cart) {
      if(step===0) screen.detail=say('اختار مقاس وجرب تسيب السلة','Choose a size, then try leaving the cart.');
      if(step===1) screen.detail=say('طلبك بمقاس '+size+' لسه موجود وتقدر تكمل من نفس المكان','Your size '+size+' is saved. Pick up where you left off.');
      if(step===2) screen.detail=say('رجعت لنفس مقاس '+size+' والخطوة الجاية هي الدفع','Size '+size+' is still selected. You’re one step from checkout.');
    }
    if(shipping && step===2 && delivery==='today') {
      screen.title=say('توصيل النهارده','Delivery today');
      screen.detail=say('التكلفة 180 جنيه قبل تأكيد الحجز','Review the EGP 180 total before confirming.');
    }
    const art = find('.concept-art');
    art.src = root + 'img/semoo/' + screen.icon + '.svg';
    find('.mock-content h3').textContent = screen.title;
    find('.mock-content p').textContent = screen.detail;
    find('.advance span').textContent = screen.action;
    if(shipping && step===1) selectDelivery(delivery);
    animate(find('.little-eyes'),[{transform:'translate(0,0)'},{transform:'translate(2px,1px)'},{transform:'translate(0,0)'}]);
    document.querySelectorAll('.dots i').forEach((el,i) => el.classList.toggle('current', i === step));
    animate(art,[{transform:'scale(.8) rotate(-9deg)',opacity:0},{transform:'scale(1.06) rotate(3deg)',offset:.7},{transform:'none',opacity:1}]);
    rise(find('.mock-content'));
    syncLink();
  }
  function switchView(view) {
    mode = view;
    views.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.show === mode)));
    find('.sketch').hidden = mode !== 'mock';
    find('.project').hidden = mode !== 'proof';
    find('.proof-peek').hidden = mode !== 'mock';
    syncLink();
  }
  function pick(index, initialView='mock', position=0) {
    choice = index;
    step = 0;
    const direct = topic === 'project', hire = topic === 'hire';
    if (direct || hire) {
      find('.cart-demo').hidden=true;
      find('.shipping-demo').hidden=true;
    }
    const simple = direct || hire;
    const group = topics[topic];
    const option = !direct && group.options[index];
    project = direct ? portfolio[index] : option.slug === 'results' ? receipt : portfolio[option.slug];
    const role = say(project.ar,project.en);
    const name = say(project.arabic,project.name);
    tint(direct ? '#cbdcfb' : group.color);
    heading.textContent = direct ? name : group.question;
    find('.choices').hidden = direct;
    if (!direct) tabs.forEach((button,i) => {
      button.textContent = group.options[i].name;
      button.setAttribute('aria-pressed',String(i === index));
    });
    find('.reason h3').textContent = direct ? say('دوري في المشروع','My role') : option.title;
    find('.reason p').textContent = direct ? role : option.description;
    find('.project').classList.toggle('selected-work',direct || hire);
    find('.related').href = hire ? '../work/index.html#' + option.filter : '../work/index.html';
    find('.related').textContent = hire ? say('مشاريع في التخصص ده','More work in this area') : say('كل المشاريع','All work');
    find('.cv-download').hidden = !hire;
    find('.draft').hidden = hire;
    showcase.classList.toggle('evidence',simple);
    showProject(project);
    switchView(simple ? 'proof' : initialView);
    if (!simple) showStep(position);
    rise(find('.reason'));
    rise(find('.desk'));
  }
  function openTopic(id,index,view,position) {
    topic = id;
    status.textContent = '';
    drawing.hidden = welcome.hidden = true;
    response.hidden = showcase.hidden = false;
    find('.echo').textContent = question.value.trim();
    find('.echo').hidden = !question.value.trim();
    pick(index,view,position);
    window.scrollTo(0,0);
    heading.focus({preventScroll:true});
  }
  function startOver(clear) {
    if (clear) question.value = '';
    topic = null;
    syncLink();
    response.hidden = showcase.hidden = true;
    drawing.hidden = welcome.hidden = false;
    tint('#f7d663');
    question.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (question.value.trim() && semooChat.enabled) {
      semooChat.ask(question.value.trim());
      return;
    }
    const result = searchFolio(question.value);
    if (result) { transition(()=>openTopic(...result)); return; }
    status.textContent = question.value.trim()
      ? say('ممكن تحدد نوع المشروع أو اسمه؟ جرب مثلا «موقع عيادة» أو «موثق»', 'What kind of project is it? Try “clinic website” or a project name like “Muwathaq”.')
      : say('اكتب سؤالك أو اختار مثال من تحت','Type your question or pick an example below.');
    question.focus();
  });
  question.addEventListener('keydown', event => {
    if (event.key==='Enter' && !event.isComposing && !event.shiftKey) {event.preventDefault(); form.requestSubmit();}
  });
  document.querySelectorAll('[data-topic]').forEach(button => button.addEventListener('click', () => {
    const id = button.dataset.topic;
    question.value = examples[id];
    transition(()=>openTopic(id,id === 'store' ? 1 : 0));
  }));
  tabs.forEach((button,i)=>button.addEventListener('click',()=>pick(i)));
  views.forEach(button=>button.addEventListener('click',()=>switchView(button.dataset.show)));
  find('.proof-peek').addEventListener('click',()=>{
    switchView('proof');
    views[1].focus({preventScroll:true});
    showcase.scrollIntoView({block:'nearest',behavior:calm.matches?'instant':'smooth'});
  });
  find('.advance').addEventListener('click',()=>showStep((step+1)%3));
  find('.back').addEventListener('click',()=>startOver(false));
  find('.reset').addEventListener('click',()=>{
    selectSize('M'); delivery='tomorrow';
    transition(()=>startOver(true));
  });
  document.addEventListener('keydown',e=>{
    if (e.key==='Escape' && !dialog.open && topic) startOver(false);
  });

  // Review and edit before the visitor chooses a hand-off.
  const email = find('.email');
  function updateDraft() {
    const subject = say('فكرة مشروع','Project idea');
    email.href='mailto:'+email.dataset.mail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(brief.value);
    find('.letter-draft [role="status"]').textContent='';
  }
  find('.draft').addEventListener('click',()=>{
    const example=say(project.arabic,project.name);
    const title=topic==='project' ? '' : topics[topic].options[choice].title;
    brief.value = [say('أهلا إسلام','Hi Islam,'),question.value.trim(),
      say('شفت شغلك في '+example+' وعايز نناقش فكرة قريبة منه','I saw your work on '+example+' and would like to explore a similar project.'),
      title && say('خلينا نبدأ بالفكرة دي','A possible first step')+' — '+title,
      say('ممكن نتكلم عن الوقت والتكلفة؟','Could we talk about timing and cost?')].filter(Boolean).join('\n');
    updateDraft();
    dialog.showModal();
  });
  brief.addEventListener('input',updateDraft);
  find('.copy-brief').addEventListener('click',async()=>{
    const report=find('.letter-draft [role="status"]');
    try {
      await navigator.clipboard.writeText(brief.value);
      report.textContent=say('اتنسخت الرسالة','Brief copied.');
    } catch {
      brief.focus();brief.select();
      report.textContent=say('النص متحدد دلوقتي استخدم نسخ','The text is selected. Use Copy on your device.');
    }
  });

  // Keep the drawing in SVG coordinates when mirrored or resized.
  const lenses=[...document.querySelectorAll('.artist .lens')];
  let frame=0, blinkTimer, penTimer;
  function look(x,y) {
    if(calm.matches || drawing.hidden) return;
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{
      const rect=drawing.getBoundingClientRect();
      const dx=(ar?1:-1)*(x-rect.left-rect.width/2), dy=y-rect.top-rect.height*.45;
      const scale=18/Math.max(100,Math.hypot(dx,dy));
      lenses.forEach(lens=>lens.querySelector('.iris').setAttribute('transform','translate('+dx*scale+' '+Math.max(-4,dy*scale)+')'));
    });
  }
  document.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')look(e.clientX,e.clientY)},{passive:true});
  function blink(){
    drawing.classList.remove('blink');
    if(!calm.matches && !drawing.hidden && !document.hidden){
      drawing.classList.add('blink');
      setTimeout(()=>drawing.classList.remove('blink'),240);
    }
    blinkTimer=setTimeout(blink,4900);
  }
  window.addEventListener('pageshow',()=>{clearTimeout(blinkTimer);blinkTimer=setTimeout(blink,2750);});
  window.addEventListener('pagehide',()=>{clearTimeout(blinkTimer);clearTimeout(penTimer);cancelAnimationFrame(frame);});
  question.addEventListener('focus',()=>drawing.classList.add('listening'));
  question.addEventListener('blur',()=>drawing.classList.remove('listening'));
  question.addEventListener('input',()=>{
    status.textContent='';
    const rect=question.getBoundingClientRect();
    look(rect.left+rect.width/2,rect.bottom);
    drawing.classList.add('inspired');
    clearTimeout(penTimer);
    penTimer=setTimeout(()=>drawing.classList.remove('inspired'),305);
  });
  if (semooChat.enabled) {
    find('.privacy').lastChild.textContent = say(' محادثة مع مساعد OpenAI',' AI assistant powered by OpenAI');
    find('.ai-notice').hidden = false;
    question.maxLength = 700;
  }
  form.hidden = find('.ideas').hidden = false;
  function readLocation() {
    const [id,index,view,pos] = location.hash.slice(1).split('/');
    if(id==='project' && Object.hasOwn(portfolio,index)) openTopic(id,index);
    else if(Object.hasOwn(topics,id) && /^[012]$/.test(index)){
      openTopic(id,Number(index),view==='proof'?'proof':'mock',/^[012]$/.test(pos)?Number(pos):0);
    } else if(topic) startOver(true);
  }
  window.addEventListener('hashchange',readLocation);
  readLocation();
})();
