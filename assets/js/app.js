(function(){
  var E = window.EK, D = document, root = D.documentElement;
  var state = { lang: localStorage.getItem('ek_lang') || 'ar' };

  /* ---------- icons ---------- */
  var ICONS = {
    image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
    video:'<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M22 8l-6 4 6 4z"/>',
    pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>',
    palette:'<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9.5" cy="15" r="1"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 010 18 15 15 0 010-18"/>',
    bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    chip:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2"/>',
    cap:'<path d="M2 8l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
    list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    check:'<path d="M20 6L9 17l-5-5"/>',
    megaphone:'<path d="M3 11v2a1 1 0 001 1h2l4 4V6L6 10H4a1 1 0 00-1 1z"/><path d="M15 8a5 5 0 010 8"/>',
    box:'<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    plug:'<path d="M9 2v6M15 2v6"/><path d="M6 8h12v4a6 6 0 01-12 0z"/><path d="M12 18v4"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/>',
    brain:'<path d="M9 3a3 3 0 00-3 3 3 3 0 00-1 5.8A3 3 0 007 17a3 3 0 004 2V3z"/><path d="M15 3a3 3 0 013 3 3 3 0 011 5.8A3 3 0 0117 17a3 3 0 01-4 2V3z"/>',
    users:'<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><path d="M16 5.5a3 3 0 010 5.6M18 20a6 6 0 00-3-5.2"/>',
    tree:'<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 7v4M5 16v-2h14v2"/>',
    report:'<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'
  };
  function ic(n){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[n]||ICONS.chip)+'</svg>'; }

  /* ---------- language ---------- */
  function applyLang(){
    var ar = state.lang === 'ar';
    root.lang = state.lang; root.dir = ar ? 'rtl' : 'ltr';
    D.body.dir = root.dir;
    D.querySelectorAll('[data-en]').forEach(function(el){
      if(!el.dataset.ar) el.dataset.ar = el.textContent;
      el.textContent = ar ? el.dataset.ar : el.dataset.en;
    });
    D.querySelectorAll('[data-en-ph]').forEach(function(el){
      if(!el.dataset.arPh) el.dataset.arPh = el.placeholder;
      el.placeholder = ar ? el.dataset.arPh : el.dataset.enPh;
    });
    var lb = D.getElementById('langBtn');
    if(lb) lb.firstElementChild.textContent = ar ? 'EN' : 'ع';
    localStorage.setItem('ek_lang', state.lang);
    render();
    if(window.EKAssistant) window.EKAssistant.relang(state.lang);
  }

  /* ---------- render ---------- */
  function pick(o, k){ return state.lang === 'ar' ? o[k] : (o[k.replace(/^d/,'')] || o[k]); }
  function render(){
    var ar = state.lang === 'ar', h = '';
    var st = D.getElementById('stats');
    if(st) st.innerHTML = E.stats.map(function(s){
      return '<div class="stat"><b>'+s.n+'</b><span>'+(ar?s.ar:s.en)+'</span></div>';
    }).join('');

    var sg = D.getElementById('servicesGrid');
    if(sg) sg.innerHTML = E.services.map(function(s){
      return '<article class="card svc rv"><div class="svc-ic">'+ic(s.icon)+'</div><h3>'+(ar?s.ar:s.en)+'</h3><p>'+(ar?s.dAr:s.dEn)+
        '</p><a href="#request" data-svc="'+s.id+'">'+(ar?'اطلب الخدمة':'Request it')+' <span>←</span></a></article>';
    }).join('');

    var sp = D.getElementById('steps');
    if(sp) sp.innerHTML = E.process.map(function(s){
      return '<div class="step rv"><h3>'+(ar?s.ar:s.en)+'</h3><p>'+(ar?s.dAr:s.dEn)+'</p></div>';
    }).join('');

    var rg = D.getElementById('rolesGrid');
    if(rg) rg.innerHTML = E.roles.map(function(r){
      return '<div class="role rv"><div class="role-h"><i>'+ic(r.icon)+'</i><b>'+(ar?r.ar:r.en)+'</b></div>'+
        '<div class="role-flow"><span><em>'+(ar?'يستلم':'In')+'</em>'+(ar?r.rAr:r.rEn)+'</span>'+
        '<span><em>'+(ar?'يسلّم':'Out')+'</em>'+(ar?r.dAr:r.dEn)+'</span></div></div>';
    }).join('');

    var pg = D.getElementById('portfolioGrid');
    if(pg) pg.innerHTML = E.portfolio.map(function(p){
      return '<article class="card pf rv"><div class="pf-top"><span class="pf-tag">'+(ar?p.tag.ar:p.tag.en)+'</span></div>'+
        '<div class="pf-body"><h3>'+(ar?p.ar:p.en)+'</h3><p>'+(ar?p.dAr:p.dEn)+'</p></div></article>';
    }).join('');

    var ag = D.getElementById('academyGrid');
    if(ag) ag.innerHTML = E.academy.map(function(a){
      return '<article class="card svc aca rv"><div class="svc-ic">'+ic(a.icon)+'</div><h3>'+(ar?a.ar:a.en)+'</h3><p>'+(ar?a.dAr:a.dEn)+'</p></article>';
    }).join('');

    var tc = D.getElementById('toolChips');
    if(tc) tc.innerHTML = E.tools.map(function(t){
      return '<a class="chip" href="'+t.u+'" target="_blank" rel="noopener">'+(ar?t.ar:t.en)+'<small>'+(ar?t.d:t.dEn)+'</small></a>';
    }).join('');

    observe();
  }

  /* ---------- reveal ---------- */
  var io;
  function observe(){
    if(!('IntersectionObserver' in window)){ D.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')}); return; }
    if(!io) io = new IntersectionObserver(function(en){
      en.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } });
    },{rootMargin:'0px 0px -8% 0px',threshold:.08});
    D.querySelectorAll('.rv:not(.in)').forEach(function(e){ io.observe(e); });
  }

  /* ---------- nav ---------- */
  var nav = D.getElementById('nav'), burger = D.getElementById('burger');
  if(burger) burger.addEventListener('click', function(){
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  D.addEventListener('click', function(e){
    var a = e.target.closest('a[href^="#"]');
    if(a && nav && nav.classList.contains('open')) nav.classList.remove('open');
  });
  var secs = ['home','about','services','portfolio','tools','academy','request','contact'];
  window.addEventListener('scroll', function(){
    var y = window.scrollY + 120, cur = 'home';
    secs.forEach(function(id){ var el = D.getElementById(id); if(el && el.offsetTop <= y) cur = id; });
    D.querySelectorAll('.nav a').forEach(function(a){
      a.classList.toggle('on', a.getAttribute('href') === '#'+cur);
    });
  }, {passive:true});

  function setService(id){
    var sel = D.getElementById('fService');
    if(!sel) return;
    var opts = [].slice.call(sel.options), o = opts.filter(function(x){ return x.getAttribute('data-id') === id; })[0];
    if(o) sel.selectedIndex = o.index;
  }
  window.EKSetService = setService;

  /* ---------- request ref ---------- */
  function newRef(){
    var d = new Date(), p = function(n){ return String(n).padStart(2,'0'); };
    var r = Math.random().toString(36).slice(2,6).toUpperCase();
    return 'EK-' + p(d.getFullYear()).slice(2) + p(d.getMonth()+1) + p(d.getDate()) + '-' + r;
  }
  var refField = D.getElementById('refField');
  if(refField){
    var ref = newRef();
    refField.value = ref;
    try{ localStorage.setItem('ek_ref', ref); }catch(e){}
  }

  /* ---------- form ---------- */
  var form = D.getElementById('reqForm');
  if(form){
    var MAXF = 5*1024*1024, MAXN = 3;
    form.addEventListener('submit', function(ev){
      var files = D.getElementById('fFiles').files, bad = null;
      for(var i=0;i<files.length;i++){ if(files[i].size > MAXF){ bad = files[i].name; break; } }
      if(bad){ ev.preventDefault(); alert((state.lang==='ar'?'الملف كبير: ':'File too large: ')+bad+'\n'+(state.lang==='ar'?'الحد ٥ ميجا للملف. ابعته على الواتساب بعد الإرسال.':'Limit is 5 MB per file. Send it on WhatsApp after submitting.')); return; }
      if(files.length > MAXN){ ev.preventDefault(); alert(state.lang==='ar'?'بحد أقصى ٣ ملفات. ابعتنى الباقي على الواتساب.':'Up to 3 files. Send the rest on WhatsApp.'); return; }
      var refv = refField ? refField.value : '';
      try{ localStorage.setItem('ek_last_ref', refv); }catch(e){}
      ev.preventDefault();
      var btn = form.querySelector('button[type=submit]');
      var label = btn ? btn.textContent : '';
      if(btn){ btn.disabled = true; btn.textContent = state.lang==='ar' ? 'جارٍ الإرسال…' : 'Sending…'; }
      var jobs = [];
      for(var j=0;j<files.length;j++){
        (function(f, idx){
          jobs.push(new Promise(function(res){
            var fr = new FileReader();
            fr.onload = function(){
              var s = String(fr.result || '');
              var b64 = s.indexOf(',')>=0 ? s.slice(s.indexOf(',')+1) : s;
              var n1 = D.createElement('input'); n1.type='hidden'; n1.name='file_'+(idx+1)+'_name'; n1.value=f.name; form.appendChild(n1);
              var n2 = D.createElement('input'); n2.type='hidden'; n2.name='file_'+(idx+1)+'_data'; n2.value=b64; form.appendChild(n2);
              res();
            };
            fr.onerror = function(){ res(); };
            fr.readAsDataURL(f);
          }));
        })(files[j], j);
      }
      Promise.all(jobs).then(function(){
        try{ D.getElementById('fFiles').disabled = true; }catch(e){}
        if(!D.getElementById('ekSink')){
          var fr2 = D.createElement('iframe');
          fr2.name = 'ekSink'; fr2.id = 'ekSink'; fr2.style.display = 'none';
          D.body.appendChild(fr2);
        }
        form.target = 'ekSink';
        HTMLFormElement.prototype.submit.call(form);
        setTimeout(function(){ window.location.href = 'thanks.html'; }, 2200);
      }).catch(function(){
        if(btn){ btn.disabled = false; btn.textContent = label; }
        alert(state.lang==='ar' ? 'حصلت مشكلة في الإرسال. جرّب تاني أو ابعت على الواتساب.' : 'Something went wrong. Please try again or send on WhatsApp.');
      });
    });
  }

  /* service preselect from cards */
  D.addEventListener('click', function(e){
    var t = e.target.closest('[data-svc]');
    if(t){ setService(t.getAttribute('data-svc')); }
  });
  var aca = D.getElementById('academyCta');
  if(aca) aca.addEventListener('click', function(){ setService('training'); });

  /* ---------- track ---------- */
  var trackBtn = D.getElementById('trackBtn');
  if(trackBtn) trackBtn.addEventListener('click', function(){
    var v = (D.getElementById('trackRef').value || '').trim();
    var msg = state.lang === 'ar'
      ? 'السلام عليكم، أتابع طلب رقم ' + (v || '(اكتب الرقم)')
      : 'Hello, following up on request ' + (v || '(enter the number)');
    window.open('https://wa.me/'+E.contact.whatsapp+'?text='+encodeURIComponent(msg), '_blank');
  });

  /* ---------- contact links ---------- */
  var wa = D.getElementById('waLink');
  if(wa) wa.href = 'https://wa.me/'+E.contact.whatsapp+'?text='+encodeURIComponent('السلام عليكم، عايز أستفسر عن خدمات الخطيب AI');
  var wd = D.getElementById('waDirect');
  if(wd) wd.href = 'https://wa.me/'+E.contact.whatsapp+'?text='+encodeURIComponent('السلام عليكم، عايز أتكلم مع حد عن خدمة من الخطيب AI');
  var ml = D.getElementById('mailLink');
  if(ml) ml.href = 'mailto:'+E.contact.email+'?subject='+encodeURIComponent('استفسار عن خدمات الخطيب AI');

  /* ---------- prompt builder ---------- */
  var PB = {
    type: {product:{ar:'صورة منتج احترافية',en:'a professional product photo'},
            ad:{ar:'إعلان',en:'an ad creative'},
            post:{ar:'بوست سوشيال ميديا',en:'a social media post'},
            video:{ar:'فيديو قصير',en:'a short video'},
            logo:{ar:'شعار',en:'a logo'}},
    style:{clean:{ar:'نظيف وبسيط، إضاءة ناعمة، خلفية سادة',en:'clean and minimal, soft light, plain background'},
           luxury:{ar:'فاخر، إضاءة درامية، تفاصيل ذهبية',en:'luxurious, dramatic lighting, gold details'},
           playful:{ar:'مرح وألوان جريئة',en:'playful with bold colours'},
           tech:{ar:'تقني، أزرق داكن ولمسات نيون',en:'techy, deep blue with neon accents'}}
  };
  function buildPrompt(){
    var t = D.getElementById('pbType').value,
        subj = (D.getElementById('pbSubject').value||'').trim(),
        sty = D.getElementById('pbStyle').value,
        size = D.getElementById('pbSize').value;
    if(!subj){ subj = state.lang==='ar' ? 'منتج أو نشاط (اكتب الموضوع)' : 'a product or business (add a subject)'; }
    var arLine = 'صمّم ' + PB.type[t].ar + ' لـ: ' + subj + '. الأسلوب: ' + PB.style[sty].ar + '. المقاس: ' + size +
      '. خلفية مناسبة للنشر، مساحة فارغة للنص، بدون أي كتابة داخل الصورة، جودة عالية وتفاصيل واقعية.';
    var enLine = 'Create ' + PB.type[t].en + ' for: ' + subj + '. Style: ' + PB.style[sty].en + '. Aspect ratio ' + size +
      '. Publication-ready background, clear space for text, no text inside the image, high detail, photorealistic.';
    D.getElementById('pbOut').textContent = 'AR:\n' + arLine + '\n\nEN:\n' + enLine;
    return {ar:arLine, en:enLine};
  }
  var pbBuild = D.getElementById('pbBuild');
  if(pbBuild) pbBuild.addEventListener('click', buildPrompt);
  var pbCopy = D.getElementById('pbCopy');
  if(pbCopy) pbCopy.addEventListener('click', function(){
    var txt = D.getElementById('pbOut').textContent;
    if(!txt) txt = buildPrompt() && D.getElementById('pbOut').textContent;
    navigator.clipboard && navigator.clipboard.writeText(txt).then(function(){
      pbCopy.textContent = state.lang==='ar' ? 'تم النسخ ✓' : 'Copied ✓';
      setTimeout(function(){ pbCopy.textContent = state.lang==='ar' ? 'نسخ' : 'Copy'; }, 1800);
    });
  });
  var pbUse = D.getElementById('pbUse');
  if(pbUse) pbUse.addEventListener('click', function(){
    var p = buildPrompt();
    var svc = D.getElementById('fService'), det = D.getElementById('fDetails');
    if(svc) svc.value = 'images';
    if(det){ det.value = (state.lang==='ar' ? 'محتاج تنفيذ البرومبت ده:\n' : 'I need this prompt executed:\n') + p.ar + '\n\n---\n' + p.en; }
    document.getElementById('request').scrollIntoView({behavior:'smooth'});
    setTimeout(function(){ if(det) det.focus({preventScroll:true}); }, 600);
  });

  /* ---------- boot ---------- */
  var y = D.getElementById('yr'); if(y) y.textContent = new Date().getFullYear();
  var lb = D.getElementById('langBtn');
  if(lb) lb.addEventListener('click', function(){ state.lang = state.lang==='ar' ? 'en' : 'ar'; applyLang(); });
  applyLang();
  window.EKState = state;
})();
