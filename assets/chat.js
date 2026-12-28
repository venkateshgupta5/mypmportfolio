/* ============================================================
   Venkatesh Gupta · portfolio conversational assistant
   Curated, keyword-routed answers drawn from the case studies.
   Two render modes: floating bar (default) + inline column (#vc-mount).
   No backend; fully client-side.
   ============================================================ */
(function(){
  "use strict";
  if (window.__vcInit) return; window.__vcInit = true;

  var LINKEDIN = "https://www.linkedin.com/in/venkateshgupta5/";

  var ACT = {
    li:   {label:"Connect on LinkedIn", href:LINKEDIN, blank:true},
    sn:   {label:"ServiceNow case study", href:"/servicenow/product-manager/id-management"},
    snproto:{label:"Try the prototype", href:"/servicenow/prototype/merge-id"},
    rzp:  {label:"Razorpay case study", href:"/razorpay/product-manager/recon"},
    int:  {label:"Internshala monetisation case study", href:"/internshala/product-manager/monetisation"},
    atscs:{label:"Internshala ATS case study", href:"/internshala/product-manager/ats"},
    fb:   {label:"Read the post-mortem", href:"/frontbench/product-manager/shutdown"}
  };

  // Indexed knowledge base, drawn from the actual case studies on this site.
  // Each entry carries keyword terms (kw) plus the answer; the retriever below
  // scores a question against this content and answers only if something matches.
  var KB = [
    { kw:"biggest impact best work most proud achievement results highlights outcomes numbers",
      lead:"Measurable business outcomes across SaaS, fintech and marketplaces.",
      bullets:[
        "<b>ServiceNow:</b> self-serve identity cut support cases <b>95%</b> (2,900 to 140 a month), about <b>$3.1M a year</b> saved.",
        "<b>Razorpay:</b> rebuilt UPI reconciliation to <b>99.97% automated</b> at <b>99.99% accuracy</b> across <b>1.5 billion transactions a year</b>.",
        "<b>Internshala:</b> employer monetisation <b>₹0 → ₹2 crore ARR</b>, and a rebuilt hiring ATS that lifted employer retention <b>+21%</b>.",
        "<b>Frontbench:</b> founded and shut down a mentorship marketplace, a clear-eyed post-mortem on unit economics."
      ],
      acts:["li"],
      follow:["In the age of AI, what skills matter for a PM?","How did you lift employer retention at Internshala?","Tell me about ServiceNow","Are you open to new roles?"] },

    { kw:"skills matter pm age of ai why hire shortlist taste agency customer intuition judgment differentiator good pm",
      lead:"When building becomes cheap, judgment becomes expensive.",
      bullets:[
        "<b>Taste:</b> knowing what's worth building, and what isn't.",
        "<b>Agency:</b> turning ambiguity into action without waiting for permission.",
        "<b>Customer intuition:</b> uncovering latent needs and turning them into product decisions.",
        "My edge isn't building what AI can build. It's using 8 years of experience to make better bets, sharper decisions and faster GTM."
      ],
      acts:["li"],
      follow:["What's your biggest impact?","Tell me about ServiceNow","Are you open to new roles?"] },

    { kw:"servicenow identity access universal profile merge email change user lifecycle 4m users provisioning deprovisioning role management support cost releases self serve current now",
      lead:"At ServiceNow (now) I lead user lifecycle and the Universal Profile for 4M+ users.",
      bullets:[
        "Shipped <b>self-serve ID merge and email change</b> over three releases.",
        "Support cases fell <b>95%</b> (2,900 → 140 a month); about <b>$3.1M a year</b> saved; team <b>54 → 3</b>.",
        "Own provisioning, deprovisioning and role management end to end."
      ],
      acts:["sn","snproto"],
      follow:["Show me the prototype","What's your biggest impact?","Tell me about Razorpay"] },

    { kw:"prototype demo try clickable merge flow merge old id interactive",
      lead:"There's a live, clickable prototype of the ServiceNow Merge old ID flow.",
      bullets:[
        "Enter the old ID with real validation, verify by email, review what migrates, and submit.",
        "Built to show the shipped feature end to end."
      ],
      acts:["snproto","sn"],
      follow:["Tell me about ServiceNow","What's your biggest impact?"] },

    { kw:"razorpay reconciliation recon upi payments payouts fintech finops bank gateways 1.5 billion transactions automated accuracy crore utr edge amount mismatch dashboard maker checker records",
      lead:"At Razorpay I owned UPI and payouts reconciliation end to end.",
      bullets:[
        "Scaled to <b>1.5 billion transactions a year</b>, <b>99.97% automated</b> at <b>99.99% accuracy</b>.",
        "Moved all <b>7 bank gateways</b> onto a new platform, ingesting 100M+ records a day.",
        "Built a self-serve FinOps dashboard with maker-checker; team <b>12 → 4</b>, ~<b>₹1.2 crore a year</b> saved.",
        "Handled the hard edge cases: changed UTRs, one UTR with several credits, and amount mismatches."
      ],
      acts:["rzp"],
      follow:["What's your biggest impact?","Tell me about ServiceNow","Are you open to new roles?"] },

    { kw:"internshala monetisation monetization arr subscription crown premium revenue employer crore pricing free to paid marketplace students employers fresher jobs",
      lead:"At Internshala I took employer monetisation from zero to a ₹2 crore ARR pace.",
      bullets:[
        "<b>₹0 → ₹2 crore ARR (~$240K)</b> in six months; <b>two-thirds</b> from a subscription I pitched.",
        "Locked premium features behind a crown and launched the subscription.",
        "Also launched Internshala Fresher Jobs (0 → 1)."
      ],
      acts:["int"],
      follow:["How did you lift employer retention at Internshala?","Why did Frontbench shut down?","What's your biggest impact?"] },

    { kw:"internshala ats applicant tracking hiring workflow retention employer retention employers come back fulfillment internships closed hire recommendations match triage shortlist not interested assignment interview scheduler interviews chain insight applications per internship hires",
      lead:"At Internshala I rebuilt the employer ATS, and the headline result was retention: employers who hire come back.",
      bullets:[
        "Employer retention rose <b>0.39 → 0.47 internships per employer per month (+21%)</b>.",
        "The insight: retention is the end of a chain. Employers who hired at least once returned <b>~3&times;</b> as often, so I worked backwards, fix the workflow &rarr; more decisions &rarr; more closures &rarr; they return.",
        "Fulfillment rose <b>15.4% → 24.7%</b> (60% more internships closed) via recommendations, faster triage, an assignment tool and an interview scheduler.",
        "Applications per internship were unchanged, so every gain came from what employers did with the applications they already had."
      ],
      acts:["atscs"],
      follow:["Tell me about Internshala monetisation","What's your biggest impact?","Are you open to new roles?"] },

    { kw:"frontbench shut down shutdown startup founder founded mentorship marketplace post-mortem postmortem cac ltv vitamin painkiller tier students users failed",
      lead:"I founded Frontbench, a 1:1 mentorship marketplace, and shut it down 11 months in.",
      bullets:[
        "Hit <b>10k users in 90 days at ₹0 CAC</b>, so attention was never the problem.",
        "<b>Demand broke:</b> CAC beat LTV; mentorship was a vitamin, not a painkiller.",
        "<b>Supply broke:</b> mentor time was priced too low and quality never standardised."
      ],
      acts:["fb"],
      follow:["What did you learn from it?","What's your biggest impact?"] },

    { kw:"learn lesson takeaway learned learnings",
      lead:"The questions I now ask on day one of any product:",
      bullets:[
        "Sell <b>painkillers, not vitamins</b>, people pay for outcomes.",
        "Watch <b>LTV vs CAC</b> early; rare repeat kills a marketplace.",
        "Human supply is 10x harder than Uber-style supply, and knowing when to stop is a skill."
      ],
      acts:["fb"],
      follow:["What's your biggest impact?","Are you open to new roles?"] },

    { kw:"strength good at superpower expertise strong what do you do",
      lead:"0-to-1 product, platform thinking, and shipping with measurable outcomes.",
      bullets:[
        "Scaling high-throughput systems (1.5B transactions) to near-total automation.",
        "Monetisation that sticks (₹0 → ₹2 crore ARR) and retention that compounds (+21%).",
        "Self-serve UX that removes support load (95% fewer cases)."
      ],
      acts:["li"],
      follow:["What's your biggest impact?","Tell me about ServiceNow","How do I reach you?"] },

    { kw:"who are you background domain profile yourself years experience senior product manager eight years b2b b2c founder bio",
      lead:"Senior Product Manager, 8 years across B2B SaaS, AI/ML, fintech and marketplaces.",
      bullets:[
        "<b>ServiceNow</b> — user lifecycle & profile (B2B SaaS), now.",
        "<b>Razorpay</b> — payments reconciliation (fintech).",
        "<b>Internshala</b> — employer monetisation & the hiring ATS.",
        "<b>Frontbench</b> — founder of a mentorship marketplace."
      ],
      acts:["li"],
      follow:["What's your biggest impact?","What are your strengths?","Are you open to new roles?"] },

    { kw:"contact reach connect get touch available remote relocation open roles opportunity recruit hiring email linkedin new role",
      lead:"Open to senior PM roles. The best way to reach me:",
      bullets:[],
      acts:["li"],
      follow:["What's your biggest impact?","What are your strengths?"] },

    { kw:"cv resume download curriculum vitae",
      lead:"My resume isn't posted here. Connect with me on LinkedIn and I'll gladly share it.",
      bullets:[],
      acts:["li"],
      follow:["What's your biggest impact?","How do I reach you?"] }
  ];

  var NEGATIVE = {
    lead:"I don't have anything on that in Venkatesh's work on this site.",
    bullets:[
      "I only answer from what's actually written here: his work at <b>ServiceNow</b>, <b>Razorpay</b>, <b>Internshala</b> and <b>Frontbench</b>.",
      "Try impact, retention, reconciliation, monetisation, a specific company, or how he thinks about product."
    ],
    acts:["li"],
    follow:["What's your biggest impact?","How did you lift employer retention at Internshala?","Tell me about Razorpay reconciliation","Are you open to new roles?"]
  };

  var INTRO = {
    lead:"Hi, I'm Venkatesh's assistant. I answer from what's on this site, his real work, ask away.",
    bullets:[],
    acts:[],
    follow:["What's your biggest impact?","How did you lift employer retention at Internshala?","In the age of AI, what skills matter for a PM?","Tell me about ServiceNow","Are you open to new roles?"]
  };

  var PLACEHOLDERS = [
    "What's your biggest impact?","How did you lift employer retention at Internshala?","Why did you shut down Frontbench?",
    "Tell me about Razorpay reconciliation","Are you open to new roles?"
  ];

  // ---- retrieval over the indexed content above (client-side, no backend) ----
  var STOP = {the:1,a:1,an:1,and:1,or:1,of:1,to:1,in:1,on:1,for:1,is:1,are:1,was:1,were:1,be:1,it:1,its:1,as:1,at:1,by:1,"with":1,about:1,me:1,my:1,you:1,your:1,his:1,he:1,i:1,we:1,us:1,do:1,did:1,does:1,can:1,could:1,would:1,should:1,what:1,whats:1,how:1,why:1,who:1,tell:1,give:1,show:1,please:1,summarise:1,summarize:1,summary:1,"case":1,study:1,work:1,more:1,some:1,any:1,that:1,this:1,these:1,from:1,into:1,over:1,know:1,explain:1,anything:1};
  function toks(s){
    return (s||"").toLowerCase().replace(/[^a-z0-9₹%]+/g," ").split(" ")
      .filter(function(w){ return w.length>1 && !STOP[w]; });
  }
  KB.forEach(function(c){
    c._kw = " " + (c.kw||"").toLowerCase().replace(/[^a-z0-9₹%]+/g," ").replace(/\s+/g," ").trim() + " ";
    c._hay = c._kw + " " + ((c.lead||"") + " " + (c.bullets||[]).join(" ")).toLowerCase();
  });
  var THRESH = 0.6;
  function route(q){
    var qt = toks(q);
    if(!qt.length) return NEGATIVE;
    var best = NEGATIVE, bestScore = 0;
    for(var i=0;i<KB.length;i++){
      var c = KB[i], sc = 0;
      for(var j=0;j<qt.length;j++){
        var t = qt[j];
        if(c._kw.indexOf(" "+t+" ") > -1) sc += 3;      // strong: indexed keyword
        else if(c._hay.indexOf(t) > -1) sc += 1;         // weak: appears in the answer text
      }
      sc = sc / qt.length;
      if(sc > bestScore){ bestScore = sc; best = c; }
    }
    return bestScore >= THRESH ? best : NEGATIVE;
  }

  var ICON = {
    mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    cv:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V4h12v5M6 18h12v3H6zM6 18a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2"/><path d="M8 14h.01"/></svg>',
    send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>'
  };

  function build(opts){
    var inline = !!opts.inline;
    var root = document.createElement('div');
    root.className = 'vc ' + (inline ? 'vc--inline' : 'vc--float');
    root.innerHTML =
      '<div class="vc-panel" role="dialog" aria-label="Chat with Venkatesh\'s assistant">'+
        '<div class="vc-head"><div class="t"></div>'+
        '<button class="vc-x" aria-label="Close">&#10005;</button></div>'+
        '<div class="vc-msgs"></div>'+
      '</div>'+
      '<form class="vc-bar">'+
        '<input class="vc-input" type="text" autocomplete="off" aria-label="Ask about Venkatesh\'s work" placeholder="Ask anything about my work...">'+
        '<div class="vc-tools">'+
          '<button type="button" class="vc-tbtn vc-mic" title="Voice input" aria-label="Voice input">'+ICON.mic+'</button>'+
          '<button type="submit" class="vc-send" title="Send" aria-label="Send">'+ICON.send+'</button>'+
        '</div>'+
      '</form>';
    opts.container.appendChild(root);

    var panel = root.querySelector('.vc-panel');
    var msgs  = root.querySelector('.vc-msgs');
    var form  = root.querySelector('.vc-bar');
    var input = root.querySelector('.vc-input');
    var micBtn= root.querySelector('.vc-mic');
    var seeded = false;

    function scrollDown(){ msgs.scrollTop = msgs.scrollHeight; }
    function openPanel(){
      if(!root.classList.contains('open')) root.classList.add('open');
      if(!seeded){ seeded = true; renderBot(INTRO); }
    }
    function addUser(text){
      var d=document.createElement('div'); d.className='vc-msg user'; d.textContent=text;
      msgs.appendChild(d); scrollDown();
    }
    function actEl(key){
      var a=ACT[key]; if(!a) return null;
      var el=document.createElement(a.href?'a':'button');
      el.className='vc-act'+(a.dark?' vc-act--dark':''); el.textContent=a.label;
      if(a.href){ el.href=a.href; if(a.blank){el.target='_blank';el.rel='noopener';} }
      return el;
    }
    function renderBot(payload){
      var wrap=document.createElement('div'); wrap.className='vc-msg bot';
      if(payload.lead){ var p=document.createElement('p'); p.className='vc-lead'; p.textContent=payload.lead; wrap.appendChild(p); }
      if(payload.bullets && payload.bullets.length){
        var ul=document.createElement('ul'); ul.className='vc-bul';
        payload.bullets.forEach(function(b){ var li=document.createElement('li'); li.innerHTML=b; ul.appendChild(li); });
        wrap.appendChild(ul);
      }
      if(payload.acts && payload.acts.length){
        var ac=document.createElement('div'); ac.className='vc-acts';
        payload.acts.forEach(function(k){ var e=actEl(k); if(e) ac.appendChild(e); });
        wrap.appendChild(ac);
      }
      if(payload.follow && payload.follow.length){
        var fw=document.createElement('div'); fw.className='vc-follow';
        payload.follow.forEach(function(q){
          var b=document.createElement('button'); b.type='button'; b.className='vc-fq';
          b.innerHTML='<span class="i">&#9679;</span><span>'+q+'</span>';
          b.addEventListener('click',function(){ ask(q); });
          fw.appendChild(b);
        });
        wrap.appendChild(fw);
      }
      msgs.appendChild(wrap); scrollDown();
    }
    function botSay(payload){
      var t=document.createElement('div'); t.className='vc-typing'; t.innerHTML='<i></i><i></i><i></i>';
      msgs.appendChild(t); scrollDown();
      setTimeout(function(){ t.remove(); renderBot(payload); }, 520);
    }
    function ask(q){ openPanel(); addUser(q); botSay(route(q)); }

    form.addEventListener('submit', function(e){
      e.preventDefault();
      var q=input.value.trim();
      if(!q){ openPanel(); return; }
      input.value=''; ask(q);
    });
    if(!inline) input.addEventListener('focus', openPanel);
    root.querySelector('.vc-x').addEventListener('click', function(){ root.classList.remove('open'); });
    if(!inline) document.addEventListener('keydown', function(e){ if(e.key==='Escape') root.classList.remove('open'); });

    // rotating placeholder when idle
    var pi=0;
    setInterval(function(){
      if(document.activeElement===input || input.value) return;
      pi=(pi+1)%PLACEHOLDERS.length; input.placeholder=PLACEHOLDERS[pi];
    }, 3200);

    // voice input
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if(!SR){ micBtn.style.display='none'; }
    else {
      var rec=new SR(); rec.lang='en-US'; rec.interimResults=false; rec.maxAlternatives=1;
      var listening=false;
      micBtn.addEventListener('click', function(){ if(listening){rec.stop();return;} try{rec.start();}catch(e){} });
      rec.onstart=function(){ listening=true; micBtn.classList.add('rec'); openPanel(); };
      rec.onend=function(){ listening=false; micBtn.classList.remove('rec'); };
      rec.onresult=function(ev){ var t=ev.results[0][0].transcript; if(t) ask(t); };
    }

    // inline mode: always open, pre-seeded with a short sample conversation
    if(inline){
      root.classList.add('open'); seeded = true;
      renderBot(INTRO);
      // on desktop, reveal the floating chat once the hero chat scrolls out of view
      if(window.IntersectionObserver){
        var io=new IntersectionObserver(function(ents){
          document.documentElement.classList.toggle('chat-float-on', !ents[0].isIntersecting);
        },{threshold:0});
        io.observe(root);
      }
    }
  }

  var mount = document.getElementById('vc-mount');
  if(mount){ document.documentElement.classList.add('has-inline-chat'); build({inline:true, container:mount}); }
  build({inline:false, container:document.body});
})();
