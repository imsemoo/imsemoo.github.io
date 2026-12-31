// Shared search for the offline studio and the floating guide.
const searchFolio = (() => {
  const key = text => text.toLowerCase().normalize('NFKD')
    .replace(/[\u0300-\u036f\u0640\u064b-\u065f]/g, '').replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي').replace(/[^\p{L}\p{N}+]+/gu, ' ').trim();
  const aliases = {
    habbaya: ['جوا', 'gowwa', 'gowa'], yedibasak: ['يالدي بيشاك', 'يدي بيشاك', 'يدي بشاك', 'يدي باشاق'],
    freightzone: ['فريت زون', 'freight zone'], toolora: ['واي فايند'], muwathaq: ['mowathaq'], tarjuman:['ترجمان'], taktek:['تاك تيك']
  };
  const terms = Object.entries(portfolio).flatMap(([id, p]) =>
    [id, p.name, p.arabic, ...(aliases[id] || [])].filter(Boolean).map(name => [key(name), id])
  ).filter(([name]) => name.length >= 2).sort(([a], [b]) => b.length - a.length);
  function projects(input) {
    const q=' '+key(input)+' ';
    const found=terms.filter(([name])=>q.includes(' '+name+' ') ||
      (name.length>2 && /^[ء-ي]/.test(name) && q.includes(' و'+name+' ')));
    return [...new Set(found.map(([,id])=>id))];
  }
  function match(input) {
    const q = key(input);
    if (!q) return null;
    const explicit = /مشروع|شغلك في|وريني|كلمني عن|عملت ايه|case study|show me|tell me about/.test(q);
    const named = terms.find(([name]) => q === name || ((explicit || !/^(جوا|دار|متن|سجل|connect|inside)$/.test(name)) && (' ' + q + ' ').includes(' ' + name + ' ')));
    if (named) return ['project',named[1]];
    if (/توظيف|وظيف|تعيين|نوظف|فريقنا|انضم|استخدمك|مرشح|سيره ذاتي|السيره|خبرتك|خبره اسلام|سنين خبره|(?:بدور|محتاج|مطلوب|عايز) (?:علي )?(?:مبرمج|مصمم|مطور)|\b(hir(e|ing)|recruit\w*|resume|cv|jobs?|candidate|position|skill[s]?|experience|looking for a developer)\b/.test(q))
      return ['hire',/فول|باك اند|full ?stack|backend/.test(q) ? 2 : /فرونت|واجهات ويب|front ?end|developer|programmer|مبرمج/.test(q) ? 1 : 0];
    if (/عياد|مواعيد|ميعاد|حجز|حجوز|clinic|booking|appointment|reschedul/.test(q) && !/شحن|توصيل|shipping|freight|delivery/.test(q))
      return ['book',/تغيير|تعديل|اجل|تاجيل|reschedul|change/.test(q) ? 2 : /تذكير|يفتكر|غياب|مش بييج|remind|no show/.test(q) ? 1 : 0];
    if (/هويه|شعار|لوجو|براند|موشن|فيديو|انيميشن|logo|identity|brand|motion|video/.test(q))
      return ['brand',/موشن|فيديو|انيميشن|motion|video/.test(q) ? 2 : /شعار|لوجو|logo/.test(q) ? 1 : 0];
    if (/سله|عربه|الدفع|طلبات اللي|متجر|اوردر|مبيعات|تجاره|اشتري|واتس|خصم|كوبون|يكملوا|يرجعوا|shop|cart|store|checkout|e ?commerce|sales|whats ?app|order|retention/.test(q))
      return ['store',/تاني|تكرار|يرجعوا|ولاء|repeat|retention/.test(q) ? 2 : /سله|عربه|واتس|يكملوا|متروك|cart|abandon|whats ?app/.test(q) ? 1 : 0];
    if (/لوحه|تحكم|داش|ادار|اوتوم|اتمت|تقرير|تقارير|محتوي|نشر|بيانات|احصا|سوشيال|تكرار|dashboard|admin|cms|workflow|automat|report|analytics|publish|social media/.test(q))
      return ['system',/ارقام|بيانات|تقرير|تقارير|احصا|report|analytics|data/.test(q) ? 1 : /سوشيال|اوتوم|اتمت|تكرار|social|automat/.test(q) ? 2 : 0];
    if (/تطبيق|موبايل|ابلكيشن|شحن|توصيل|تصوير|كاميرا|دواء|صيدلي|طلبات|اندرويد|تليفون|\b(app|apps|mobile|shipping|freight|deliver\w*|scan|camera|medicine|pharmacy|android|ios|flutter)\b/.test(q))
      return ['app',/كاميرا|تصوير|دواء|صيدلي|camera|scan|medicine|pharmacy/.test(q) ? 1 : /يومي|اوفلاين|بدون انترنت|offline|دفتر|daily|ledger/.test(q) ? 2 : 0];
    if (/موقع|صفحه|خدمه|برمج|ويب|ورد ?بريس|وورد ?بريس|لاندنج|شرك|زبون|عملاء|عملائي|منصه|مشروع|تصميم|تطوير|web|wordpress|landing|site|business|customer|client|design|project|development/.test(q))
      return ['web',/ورد|wordpress/.test(q) ? 1 : /خدمه|لاندنج|شرك|تعريف|service|landing|business/.test(q) ? 2 : 0];
    return null;
  }

  match.projects=projects;
  return match;
})();
