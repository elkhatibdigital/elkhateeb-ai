(function(){
  var E = window.EK, D = document;
  var panel = D.getElementById('aiPanel'), fab = D.getElementById('aiFab'),
      body = D.getElementById('aiBody'), quick = D.getElementById('aiQuick'),
      form = D.getElementById('aiForm'), input = D.getElementById('aiInput');
  if(!panel || !form) return;

  var lang = 'ar';
  var st = { mode:'idle', svc:null, promptStep:0, promptData:{}, ideasBiz:null, lastSummary:null, name:null };

  /* ---------- copy ---------- */
  var T = {
    ar: {
      hello: 'أهلًا بيك في شركة الخطيب 👋\nأنا مساعد الشركة. أقدر أساعدك في حاجة من دول:\n\n• أقولك أنسب خدمة لاحتياجك\n• أكتبلك برومبت جاهز للصور أو الفيديو\n• أديك أفكار تسويقية لنشاطك\n• أجهّز طلبك وتبعته في دقيقة',
      ask: 'قولي نشاطك أو اللي محتاجه بالظبط.',
      services: 'الخدمات الثمانية عندنا:\n1) تصميم الصور والإعلانات بالذكاء الاصطناعي\n2) صناعة الفيديوهات والمونتاج\n3) كتابة المحتوى والمنشورات التسويقية\n4) تصميم الشعارات والهويات التجارية\n5) إنشاء المواقع والمتاجر الإلكترونية\n6) أتمتة الأعمال والمهام المتكررة\n7) حلول ذكاء اصطناعي للشركات والمحلات\n8) التدريب وتعليم أدوات الذكاء الاصطناعي\n\nأنسب حاجة لإيه فيهم؟',
      price: 'السعر بيتحدد بعد ما نشوف الطلب، لأن كل شغل مختلف. اللي بيحصل: تبعت الطلب بالتفاصيل والملفات، نراجعه، ويرجعلك عرض سعر مكتوب بالمدة والتسليمات قبل أي شغل يبدأ — مفيش دفع مقدّم قبل العرض.\n\nتحب أجهّزلك الطلب دلوقتي؟',
      how: 'الشغل ماشي على ٤ خطوات: تطلب → عرض سعر → تنفيذ على مراحل → تسليم ملفات وتقرير ومتابعة. وكل مرحلة بتشوفها قبل اللي بعدها.',
      time: 'المدة بتتحدد حسب الخدمة وحجم الشغل، وبتكتب في عرض السعر نفسه. الشغل الصغير (بوست أو صورة أو نص) بيبدأ غالبًا في نفس اليوم أو اللي بعده، والمشروعات الأكبر بتتقسم مراحل.',
      files: 'تقدر ترفع صور وملفات PDF وWord وExcel وZIP لحد ٨ ميجا للملف جوه نموذج الطلب. أي ملف أكبر ابعته على الواتساب بعد الإرسال وبنربطه بالطلب.',
      train: 'الأكاديمية فيها ٤ مسارات: أساسيات الذكاء الاصطناعي، كتابة البرومبت، AI للتجارة الإلكترونية، والأتمتة بدون كود. التسجيل بيفتح مع أول مجموعة — سجّل اهتمامك ونبلغك بالميعاد والسعر الأول.',
      track: 'عندك رقم طلب بيبدأ بـ EK؟ ابعتهولي وأنا أجهزلك رسالة متابعة على الواتساب على طول.',
      promptStart: 'تمام، هنساعدك تكتب برومبت شغال. الأول: عايز برومبت لإيه — صورة منتج، إعلان، بوست، فيديو، ولا شعار؟',
      promptSubject: 'اكتب الموضوع: المنتج أو النشاط اللي البرومبت ليه.',
      promptStyle: 'الأسلوب؟ اكتب: نظيف / فاخر / مرح / تقني.',
      promptDone: 'البرومبت جاهز. انسخه واستخدمه في أي أداة، أو دوس "استخدمه في طلب" وأنا أجهز الطلب.',
      ideasAsk: 'أفكار تسويقية لنشاط إيه؟ اكتب نوع النشاط (مطعم، متجر ملابس، عيادة، متجر إلكتروني…).',
      fallback: 'مش متأكد إني فهمت قصدك بالظبط. تحب أقولك الخدمات، أكتبلك برومبت، أديك أفكار تسويقية، ولا أجهّز طلب؟',
      summaryHead: 'ده ملخص طلبك:',
      openForm: 'افتح نموذج الطلب',
      trackWa: 'متابعة على واتساب'
    },
    en: {
      hello: "Welcome to El Khatib 👋\nI'm the company assistant. I can help you with:\n\n• Finding the right service for your need\n• Writing a ready prompt for images or video\n• Marketing ideas for your business\n• Preparing your request in a minute",
      ask: 'Tell me your business or exactly what you need.',
      services: 'Our eight services:\n1) AI image and ad design\n2) Video production and editing\n3) Content and marketing copy\n4) Logos and brand identity\n5) Websites and online stores\n6) Business and task automation\n7) AI solutions for companies and shops\n8) Training on AI tools\n\nWhich one fits?',
      price: 'Pricing is set after we see the request, because every job is different. You send the request with details and files, we review it, and you get a written quote with the timeline and deliverables before any work starts. No payment before the quote.\n\nWant me to prepare the request now?',
      how: 'Four steps: request → quote → build in stages → delivery with files, a report and follow-up. You see each stage before the next.',
      time: 'Timing depends on the service and the size of the job, and it is written in the quote. Small jobs (a post, an image, copy) usually start the same or next day; larger projects are split into stages.',
      files: 'You can attach images, PDF, Word, Excel and ZIP in the request form, up to 8 MB per file. Anything bigger, send it on WhatsApp after submitting and we link it to the request.',
      train: 'The academy has four tracks: AI basics, prompt writing, AI for e-commerce, and no-code automation. Registration opens with the first group — register interest and you hear the date and price first.',
      track: 'Do you have a request number starting with EK? Send it and I will prepare a WhatsApp follow-up for you.',
      promptStart: 'Let us write a prompt that works. First: what is it for — a product image, an ad, a post, a video, or a logo?',
      promptSubject: 'Write the subject: the product or business the prompt is for.',
      promptStyle: 'Style? Type: clean / luxury / playful / tech.',
      promptDone: 'Your prompt is ready. Copy it into any tool, or press "Use in a request" and I will prepare the request.',
      ideasAsk: 'Marketing ideas for which business? Type the type (restaurant, clothing store, clinic, online store…).',
      fallback: "I'm not sure I got that. Want the services, a prompt, marketing ideas, or to prepare a request?",
      summaryHead: 'Here is your request summary:',
      openForm: 'Open the request form',
      trackWa: 'Follow up on WhatsApp'
    }
  };
  function t(k){ return (T[lang]||T.ar)[k] || T.ar[k]; }

  /* ---------- helpers ---------- */
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function scrollDown(){ body.scrollTop = body.scrollHeight; }
  function add(text, who, actions){
    var el = D.createElement('div');
    el.className = 'msg ' + (who === 'user' ? 'user' : 'bot');
    el.textContent = text;
    if(actions && actions.length){
      var box = D.createElement('div');
      box.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin-top:10px';
      actions.forEach(function(a){
        var b = D.createElement('button');
        b.textContent = a.label;
        b.style.cssText = 'background:linear-gradient(180deg,#F3D98B,#C9A227);color:#1A1305;border:0;border-radius:8px;padding:7px 12px;font:700 .8rem Cairo,sans-serif;cursor:pointer';
        b.onclick = a.fn;
        box.appendChild(b);
      });
      el.appendChild(box);
    }
    body.appendChild(el);
    scrollDown();
    return el;
  }
  function chips(list){
    quick.innerHTML = '';
    list.forEach(function(c){
      var b = D.createElement('button');
      b.textContent = c.label;
      b.onclick = c.fn ? c.fn : function(){ push(c.send || c.label); };
      quick.appendChild(b);
    });
  }
  function typing(cb){
    var el = D.createElement('div');
    el.className = 'msg bot';
    el.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
    body.appendChild(el); scrollDown();
    setTimeout(function(){ el.remove(); cb(); }, 420);
  }

  /* ---------- knowledge ---------- */
  var SVC = {
    images: ['صورة','صور','تصميم صور','بوسترات','اعلان','إعلان','اعلانات','إعلانات','product image','image','photo','ad creative','banner','poster'],
    video: ['فيديو','مونتاج','ريلز','ريل','reel','video','edit','مونتاج','محتوى فيديو'],
    copy: ['محتوى','كتابة','نص','نصوص','منشور','منشورات','كابشن','copy','content','caption','description'],
    brand: ['شعار','لوجو','هوية','هويه','براند','logo','brand','identity'],
    web: ['موقع','متجر','سلة','زد','ووكومرس','website','store','ecommerce','shopify','salla'],
    automation: ['اتمتة','أتمتة','اوتوميشن','automation','ربط','تكامل','n8n','make','zapier'],
    solutions: ['حل','نظام','مساعد','شات بوت','chatbot','ai solution','crm','محل','شركة','business'],
    training: ['تدريب','كورس','دورة','دوره','تعليم','academy','course','training','learn']
  };
  function detect(text){
    var low = ' ' + text.toLowerCase() + ' ', best = null, score = 0;
    Object.keys(SVC).forEach(function(k){
      var s = 0;
      SVC[k].forEach(function(w){ if(low.indexOf(w.toLowerCase()) > -1) s += w.length > 4 ? 2 : 1; });
      if(s > score){ score = s; best = k; }
    });
    return score ? best : null;
  }
  function svcName(id){
    var s = E.services.filter(function(x){ return x.id === id; })[0];
    return s ? (lang === 'ar' ? s.ar : s.en) : '';
  }

  var IDEAS = {
    restaurant: { ar:['ريلز ١٥ ثانية لأشهر طبق كل يوم','قائمة QR بصورة لكل طبق','عرض غداء محدود الساعة ١٢–٢','فيديو داخل المطبخ يبني ثقة','تعاون مع ٣ حسابات محلية صغيرة'], en:['15-second reels of the signature dish daily','A QR menu with one photo per dish','A limited lunch offer 12–2','A kitchen video that builds trust','Partner with 3 small local accounts'] },
    clothing: { ar:['صور المنتج على موديل + على خلفية سادة','ريل «٣ طرق للبس نفس القطعة»','إعلان إعادة استهداف لمن شاف المنتج','مقاسات ومرتجعات واضحة في البايو','حساب يرد على الأسئلة بنفس السرعة اللي بيبيع بيها'], en:['Product shots on a model and on plain background','A "3 ways to wear it" reel','A retargeting ad for product viewers','Clear sizes and returns in the bio','Replies as fast as you sell'] },
    clinic: { ar:['محتوى توعوي قصير لكل خدمة','فيديو تعريفي بالدكتور والمكان','نظام تذكير مواعيد تلقائي','رد آلي على أكثر ١٠ أسئلة متكررة','تقييمات مرضى موثقة بعد الزيارة'], en:['Short educational content per service','An intro video of the doctor and the place','Automatic appointment reminders','Auto-replies to your top 10 questions','Verified patient reviews after the visit'] },
    store: { ar:['صور موحدة لكل المنتجات','وصف منتج بيفرق عن المنافس','سلة متروكة: رسالة تذكير واحدة','صفحة هبوط لعرض واحد','تقرير أسبوعي: أكثر منتج بيتشاف وأقل واحد بيتباع'], en:['Consistent images for every product','A product description that differs from competitors','Abandoned cart: one reminder message','A landing page for one offer','A weekly report: most viewed and worst selling'] },
    generic: { ar:['حدد الجمهور في جملة واحدة قبل أي إعلان','٣ صور منتج موحدة تكفي للبداية','بوست واحد قوي أسبوعيًا أفضل من ٧ ضعيفة','رد آلي على الأسئلة المتكررة يحرر وقتك','تقرير شهري بأرقام بسيطة يوريك إيه اللي بيجيب'], en:['Define the audience in one sentence before any ad','Three consistent product images are enough to start','One strong post a week beats seven weak ones','Auto-replies to common questions free your time','A simple monthly report shows what actually works'] }
  };

  /* ---------- flow ---------- */
  var hist = [], remoteOk = true, busy = false, API_URL = 'https://elkhateeb-ai.pages.dev/api/chat';
  function typingNode(){
    var el = D.createElement('div');
    el.className = 'msg bot';
    el.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
    body.appendChild(el); scrollDown(); return el;
  }
  function remoteReply(msgs){
    if(!remoteOk) return Promise.resolve(null);
    var ctrl = new AbortController();
    var t = setTimeout(function(){ ctrl.abort(); }, 12000);
    return fetch(API_URL, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ messages: msgs }), signal: ctrl.signal
    }).then(function(r){
      clearTimeout(t);
      if(!r.ok){ if(r.status === 503) remoteOk = false; return null; }
      return r.json().then(function(d){ return d && d.text ? d.text : null; });
    }).catch(function(){ clearTimeout(t); return null; });
  }
  function push(text){
    if(!text || busy) return;
    add(text, 'user');
    hist.push({role:'user', text:text});
    if(hist.length > 12) hist = hist.slice(-12);
    busy = true;
    var node = typingNode();
    remoteReply(hist).then(function(reply){
      if(node && node.parentNode) node.remove();
      busy = false;
      if(reply){
        add(reply);
        hist.push({role:'model', text:reply});
      } else {
        respond(text.trim());
      }
    });
  }

  function respond(msg){
    var low = msg.toLowerCase();

    if(/^(hi|hello|hey|السلام|سلام|هاي|اهلا|أهلا)/.test(low)){
      add(t('hello'));
      chips([{label: lang==='ar'?'عايز خدمة':'I need a service', send: lang==='ar'?'عايز خدمة':'I need a service'},
             {label: lang==='ar'?'اكتبلي برومبت':'Write me a prompt', send: lang==='ar'?'اكتبلي برومبت':'write me a prompt'},
             {label: lang==='ar'?'أفكار تسويقية':'Marketing ideas', send: lang==='ar'?'أفكار تسويقية':'marketing ideas'},
             {label: lang==='ar'?'السعر':'Price', send: lang==='ar'?'السعر كام؟':'price'}]);
      return;
    }

    if(/(سعر|السعر|كام|تكلفة|price|cost|how much|budget)/.test(low)){
      add(t('price'));
      chips([{label:t('openForm'), fn:openForm},{label: lang==='ar'?'إزاي بتشتغلوا؟':'How do you work?', send: lang==='ar'?'إزاي بتشتغلوا؟':'how do you work'}]);
      return;
    }

    if(/(مده|المدة|امتى|وقت|وقت التسليم|time|how long|when|deadline)/.test(low)){ add(t('time')); chips([{label:t('openForm'), fn:openForm}]); attachOpen(); return; }
    if(/(ملف|ملفات|صور ارفع|upload|file|attach)/.test(low)){ add(t('files')); return; }
    if(/(تدريب|كورس|دورة|دوره|academy|course|training)/.test(low)){ add(t('train')); chips([{label: lang==='ar'?'سجّل اهتمامي':'Register interest', fn:function(){ pickService('training'); }}]); return; }
    if(/(متابعة|طلب رقم|track|follow up|status)/.test(low)){ add(t('track')); return; }
    if(/^(ek-|ek\s)/i.test(low)){ var r = msg.toUpperCase(); add((lang==='ar'?'جهزت لك متابعة للطلب ':'Prepared a follow-up for ')+r, 'bot', [{label:t('trackWa'), fn:function(){ window.open('https://wa.me/'+E.contact.whatsapp+'?text='+encodeURIComponent((lang==='ar'?'السلام عليكم، أتابع طلب رقم ':'Hello, following up on request ')+r),'_blank'); }}]); return; }

    if(/(برومبت|prompt)/.test(low)){ st.mode='prompt'; st.promptStep=1; add(t('promptStart')); chips([{label: lang==='ar'?'صورة منتج':'Product image', send: lang==='ar'?'صورة منتج':'product image'},{label: lang==='ar'?'إعلان':'Ad', send:'إعلان'},{label: lang==='ar'?'بوست':'Post', send:'بوست'},{label: lang==='ar'?'فيديو':'Video', send:'فيديو'},{label: lang==='ar'?'شعار':'Logo', send:'شعار'}]); return; }

    if(/(افكار|أفكار|ideas|idea)/.test(low)){ st.mode='ideas'; add(t('ideasAsk')); chips([{label: lang==='ar'?'مطعم':'مطعم'},{label: lang==='ar'?'متجر ملابس':'متجر ملابس'},{label: lang==='ar'?'عيادة':'عيادة'},{label: lang==='ar'?'متجر إلكتروني':'متجر إلكتروني'}]); return; }

    if(/(الخدمات|خدمات|services|what do you do|بتعملوا ايه|بتعملوا إيه)/.test(low)){ add(t('services')); return; }
    if(/(ازاي بتشتغل|إزاي بتشتغل|how do you work|steps|خطوات)/.test(low)){ add(t('how')); return; }

    /* prompt wizard steps */
    if(st.mode === 'prompt'){
      if(st.promptStep === 1){
        st.promptData.type = /صور|صورة|product|image/.test(low) ? 'product' : /اعلان|إعلان|ad/.test(low) ? 'ad' : /بوست|post/.test(low) ? 'post' : /فيديو|video/.test(low) ? 'video' : /شعار|logo/.test(low) ? 'logo' : 'product';
        st.promptStep = 2; add(t('promptSubject')); return;
      }
      if(st.promptStep === 2){ st.promptData.subject = msg; st.promptStep = 3; add(t('promptStyle')); return; }
      if(st.promptStep === 3){
        st.promptData.style = /فاخر|luxury/.test(low) ? 'luxury' : /مرح|playful/.test(low) ? 'playful' : /تقني|tech/.test(low) ? 'tech' : 'clean';
        var p = makePrompt(st.promptData);
        st.mode='idle'; st.promptStep=0;
        add(p.ar + '\n\n' + p.en);
        add(t('promptDone'), 'bot', [{label: lang==='ar'?'استخدمه في طلب':'Use in a request', fn:function(){ usePrompt(p); }}]);
        return;
      }
    }

    /* ideas */
    if(st.mode === 'ideas'){
      st.mode='idle';
      var biz = /مطعم|restaurant/.test(low) ? 'restaurant' : /ملابس|clothes|clothing|fashion/.test(low) ? 'clothing'
              : /عياد|clinic|doctor|طبيب/.test(low) ? 'clinic' : /متجر|store|shop|تجارة|ecommerce/.test(low) ? 'store' : 'generic';
      var list = IDEAS[biz][lang] || IDEAS[biz].ar;
      add((lang==='ar'?'٥ أفكار تنفذها الأسبوع ده:\n':'5 ideas you can run this week:\n') + list.map(function(x,i){ return (i+1)+'. '+x; }).join('\n'));
      chips([{label:t('openForm'), fn:openForm},{label: lang==='ar'?'اكتبلي برومبت':'Write me a prompt', send: lang==='ar'?'اكتبلي برومبت':'write me a prompt'}]);
      return;
    }

    /* service detection */
    var svc = detect(msg);
    if(svc){
      st.svc = svc;
      var name = svcName(svc);
      add((lang==='ar'?'أنسب حاجة ليك: ':'Best fit for you: ')+name+'\n'+(lang==='ar'
        ? 'عشان أقدر أجهّز عرض سعر دقيق، محتاج أعرف: نوع نشاطك، اللي محتاجه بالظبط، والميعاد اللي محتاجه فيه.'
        : 'To prepare an accurate quote I need: your business type, exactly what you need, and when you need it.'));
      add((lang==='ar'?'اكتب التفاصيل هنا، أو دوس الزرار وأنا أفتحلك النموذج بالخدمة مختارة.':'Write the details here, or press the button and I will open the form with the service selected.'), 'bot', [{label:t('openForm'), fn:openForm}]);
      return;
    }

    /* long text = likely a request brief */
    if(msg.length > 40){
      st.lastSummary = msg;
      var s2 = detect(msg);
      if(s2) st.svc = s2;
      add(t('summaryHead') + '\n• ' + (lang==='ar'?'الخدمة: ':'Service: ') + (st.svc ? svcName(st.svc) : (lang==='ar'?'تتحدد بعد المراجعة':'to be confirmed')) +
          '\n• ' + (lang==='ar'?'التفاصيل: ':'Details: ') + msg.slice(0, 180) + (msg.length > 180 ? '…' : '') +
          '\n• ' + (lang==='ar'?'الخطوة الجاية: عرض سعر مكتوب قبل أي شغل':'Next: a written quote before any work'));
      add((lang==='ar'?'أفتحلك النموذج مليان بالكلام ده، وتضيف رقمك وملفاتك وتبعته؟':'Shall I open the form filled with this, so you add your number and files and send it?'), 'bot', [{label:t('openForm'), fn:function(){ openForm(msg); }}]);
      return;
    }

    add(t('fallback'));
    chips([{label: lang==='ar'?'الخدمات':'Services', send: lang==='ar'?'الخدمات':'services'},
           {label: lang==='ar'?'برومبت':'Prompt', send: lang==='ar'?'اكتبلي برومبت':'write me a prompt'},
           {label: lang==='ar'?'أفكار':'Ideas', send: lang==='ar'?'أفكار تسويقية':'marketing ideas'},
           {label: lang==='ar'?'السعر':'Price', send: lang==='ar'?'السعر كام؟':'price'}]);
  }

  function attachOpen(){
    var last = body.lastElementChild;
    if(!last || last.querySelector('button')) return;
    var b = D.createElement('button');
    b.textContent = t('openForm');
    b.style.cssText = 'background:linear-gradient(180deg,#F3D98B,#C9A227);color:#1A1305;border:0;border-radius:8px;padding:7px 12px;font:700 .8rem Cairo,sans-serif;cursor:pointer;margin-top:10px';
    b.onclick = function(){ openForm(); };
    last.appendChild(b);
  }

  function makePrompt(d){
    var typeAr = {product:'صورة منتج احترافية',ad:'إعلان',post:'بوست سوشيال ميديا',video:'فيديو قصير',logo:'شعار'}[d.type] || 'صورة';
    var typeEn = {product:'a professional product photo',ad:'an ad creative',post:'a social media post',video:'a short video',logo:'a logo'}[d.type] || 'an image';
    var stAr = {clean:'نظيف وبسيط، إضاءة ناعمة، خلفية سادة',luxury:'فاخر، إضاءة درامية، تفاصيل ذهبية',playful:'مرح وألوان جريئة',tech:'تقني، أزرق داكن ولمسات نيون'}[d.style] || 'نظيف';
    var stEn = {clean:'clean and minimal, soft light, plain background',luxury:'luxurious, dramatic lighting, gold details',playful:'playful with bold colours',tech:'techy, deep blue with neon accents'}[d.style] || 'clean';
    return {
      ar:'صمّم '+typeAr+' لـ: '+d.subject+'. الأسلوب: '+stAr+'. خلفية مناسبة للنشر، مساحة فارغة للنص، بدون كتابة داخل الصورة، جودة عالية وتفاصيل واقعية.',
      en:'Create '+typeEn+' for: '+d.subject+'. Style: '+stEn+'. Publication-ready background, clear space for text, no text inside the image, high detail, photorealistic.'
    };
  }

  function openForm(details){
    var sel = D.getElementById('fService'), det = D.getElementById('fDetails');
    if(window.EKSetService && st.svc) window.EKSetService(st.svc);
    if(det && details) det.value = details;
    D.getElementById('request').scrollIntoView({behavior:'smooth'});
    if(window.innerWidth < 640) panel.classList.remove('open');
    setTimeout(function(){ if(det) det.focus({preventScroll:true}); }, 700);
  }
  function pickService(id){
    if(window.EKSetService) window.EKSetService(id);
    D.getElementById('request').scrollIntoView({behavior:'smooth'});
    panel.classList.remove('open');
  }
  function usePrompt(p){
    var det = D.getElementById('fDetails');
    if(window.EKSetService) window.EKSetService('images');
    if(det) det.value = (lang==='ar'?'محتاج تنفيذ البرومبت ده:\n':'I need this prompt executed:\n') + p.ar + '\n\n---\n' + p.en;
    openForm();
  }

  /* ---------- boot ---------- */
  function open(){
    panel.classList.add('open');
    if(!body.dataset.init){
      body.dataset.init = '1';
      add(t('hello'));
      chips([{label: lang==='ar'?'عايز خدمة':'I need a service', send: lang==='ar'?'عايز خدمة':'I need a service'},
             {label: lang==='ar'?'برومبت':'Prompt', send: lang==='ar'?'اكتبلي برومبت':'write me a prompt'},
             {label: lang==='ar'?'أفكار تسويقية':'Marketing ideas', send: lang==='ar'?'أفكار تسويقية':'marketing ideas'},
             {label: lang==='ar'?'السعر':'Price', send: lang==='ar'?'السعر كام؟':'price'}]);
    }
    setTimeout(function(){ input.focus({preventScroll:true}); }, 120);
  }
  fab.addEventListener('click', open);
  D.getElementById('aiClose').addEventListener('click', function(){ panel.classList.remove('open'); });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var v = input.value.trim();
    if(!v) return;
    input.value = '';
    push(v);
  });

  window.EKAssistant = {
    relang: function(l){ lang = l; if(body.dataset.init){ body.dataset.init=''; body.innerHTML=''; quick.innerHTML=''; if(panel.classList.contains('open')) open(); } }
  };
})();
