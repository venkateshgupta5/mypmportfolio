/* ============================================================
   Venkatesh Gupta · portfolio conversational assistant
   Curated, keyword-routed answers drawn from the case studies.
   Two render modes: floating bar (default) + inline column (#vc-mount).
   No backend; fully client-side.
   ============================================================ */
(function(){
  "use strict";
  if (window.__vcInit) return; window.__vcInit = true;

  var EMAIL = "mailto:venkateshgupta1800@gmail.com?subject=Hello%20from%20your%20portfolio";
  var LINKEDIN = "https://www.linkedin.com/in/vg50/";
  var CV = "/assets/venkatesh-gupta-resume.pdf";

  var ACT = {
    cv:   {label:"Open CV", href:CV, dark:true, blank:true},
    email:{label:"Email me", href:EMAIL},
    li:   {label:"LinkedIn", href:LINKEDIN, blank:true},
    sn:   {label:"ServiceNow case study", href:"/servicenow/product-manager/id-management"},
    snproto:{label:"Try the prototype", href:"/servicenow/prototype/merge-id"},
    rzp:  {label:"Razorpay case study", href:"/razorpay/product-manager/recon"},
    int:  {label:"Internshala case study", href:"/internshala/product-manager/monetisation"},
    fb:   {label:"Read the post-mortem", href:"/frontbench/product-manager/shutdown"}
  };

  var INTENTS = [
    { keys:["biggest impact","impact","best work","most proud","proud","achievement","results","highlight"],
      lead:"Measurable business outcomes across SaaS, fintech and marketplaces.",
      bullets:[
        "<b>ServiceNow:</b> self-serve identity cut support cases <b>95%</b> (2,900 to 140 a month) and avoided about <b>$3.1M a year</b>.",
        "<b>Razorpay:</b> rebuilt UPI reconciliation to <b>99.97% automated</b> at <b>99.99% accuracy</b> across <b>1.5 billion transactions a year</b>.",
        "<b>Internshala:</b> took employer monetisation from <b>₹0 to ₹2 crore ARR</b> in six months.",
        "<b>Frontbench:</b> founded and shut down a mentorship marketplace, a clear-eyed post-mortem on unit economics."
      ],
      acts:["cv","email"],
      follow:["Why did you shut down your startup Frontbench?","Why should we hire you?","B2B vs B2C: what has been more interesting for you?","Are you open to new roles?"] },

    { keys:["why should we hire","why should i hire","why hire","hire you","shortlist","should we hire","why you"],
      lead:"In the age of AI, building is no longer a differentiator.",
      bullets:[
        "The real differentiators are <b>taste</b>, <b>agency</b>, and the ability to gather <b>qualitative feedback</b>.",
        "My job as a PM is to leverage <b>7 years</b> of learning and experience to make better product decisions and drive <b>faster GTM</b>."
      ],
      acts:["cv","email"],
      follow:["What's your biggest impact?","B2B vs B2C: what has been more interesting for you?","Are you open to new roles?"] },

    { keys:["b2b vs b2c","b2c vs b2b","b2b or b2c","b2b vs","b2c vs","more interesting","b2b and b2c","b2b b2c"],
      lead:"B2B, easily.",
      bullets:[
        "I love the craft of building <b>large-scale platform products</b>.",
        "Building products <b>at scale</b> and thinking in <b>platforms</b> is what I find most interesting."
      ],
      acts:["sn","rzp"],
      follow:["Tell me about ServiceNow","What's your biggest impact?","Why should we hire you?"] },

    { keys:["servicenow","service now","identity","merge","universal profile","id management","4m","lifecycle"],
      lead:"At ServiceNow I lead user lifecycle and profile for 4M+ users.",
      bullets:[
        "Shipped <b>self-serve ID merge and email change</b> in Universal Profile over three releases.",
        "Support cases fell <b>95%</b>, from 2,900 to 140 a month.",
        "Avoided about <b>$3.1M a year</b>; the team went from <b>54 to 3</b>.",
        "<b>95% of ID requests</b> are now self-served."
      ],
      acts:["sn","snproto"],
      follow:["How did the three releases work?","Show me the prototype","What's your biggest impact?"] },

    { keys:["prototype","demo","try it","clickable","merge flow"],
      lead:"There's a live, clickable prototype of the ServiceNow Merge old ID flow.",
      bullets:[
        "Enter the old ID with real validation, verify by email, review what migrates, and submit.",
        "Built to show the shipped feature end to end."
      ],
      acts:["snproto","sn"],
      follow:["Tell me about ServiceNow","What's your biggest impact?"] },

    { keys:["razorpay","reconciliation","recon","upi","payments","fintech","genai","gen ai","finops"],
      lead:"At Razorpay I owned UPI reconciliation end to end.",
      bullets:[
        "Scaled to <b>1.5 billion transactions a year</b> at <b>99.97% automated</b>, <b>99.99% accuracy</b>.",
        "Moved all <b>7 bank gateways</b> onto a new platform and built a self-serve FinOps dashboard.",
        "Cut the reconciliation team from <b>12 to 4</b>.",
        "Shipped the company's <b>first GenAI product</b>."
      ],
      acts:["rzp"],
      follow:["What's your biggest impact?","Tell me about ServiceNow","Are you open to new roles?"] },

    { keys:["internshala","monetis","monetiz","marketplace","arr","subscription","revenue","employer","crore"],
      lead:"At Internshala I owned employer monetisation for an 11M+ job-seeker marketplace.",
      bullets:[
        "Took employer monetisation from <b>₹0 to ₹2 crore ARR</b> in six months.",
        "<b>Two-thirds</b> of new revenue came from subscriptions.",
        "Locked premium features behind a crown and launched a subscription; also launched <b>Fresher Jobs 0 to 1</b>."
      ],
      acts:["int"],
      follow:["What's your biggest impact?","Why did Frontbench shut down?","How do I reach you?"] },

    { keys:["frontbench","shut","shutdown","failure","fail","startup","founder","founded","mentorship","post-mortem","postmortem","mortem"],
      lead:"I founded Frontbench, a 1:1 mentorship marketplace, and shut it down 11 months in.",
      bullets:[
        "Hit <b>10k users in 90 days at ₹0 CAC</b>, so attention was never the problem.",
        "<b>Demand broke:</b> CAC beat LTV, mentorship read as a vitamin not a painkiller.",
        "<b>Supply broke:</b> mentor time was priced too low and quality never standardised.",
        "<b>Culture:</b> students are wired not to pay for advice."
      ],
      acts:["fb"],
      follow:["What did you learn from it?","What's your biggest impact?"] },

    { keys:["learn","lesson","takeaway","learned"],
      lead:"The questions I now ask on day one of any product:",
      bullets:[
        "Sell <b>painkillers, not vitamins</b> — people pay for outcomes.",
        "Watch <b>LTV vs CAC</b> early; rare repeat kills a marketplace.",
        "Human (homogeneous) supply is 10x harder than Uber-style supply.",
        "Traction is not a business, and knowing when to stop is a skill."
      ],
      acts:["fb"],
      follow:["What's your biggest impact?","Are you open to new roles?"] },

    { keys:["strength","skill","good at","superpower","what do you do","expertise"],
      lead:"0-to-1 product, platform thinking, and shipping with measurable outcomes.",
      bullets:[
        "Scaling high-throughput systems (1.5B transactions) to near-total automation.",
        "Monetisation that sticks (₹0 to ₹2 crore ARR).",
        "Self-serve UX that removes support load (95% fewer cases).",
        "A founder's instinct for unit economics, and I build — even the prototype on this site."
      ],
      acts:["cv","email"],
      follow:["What's your biggest impact?","Tell me about ServiceNow","How do I reach you?"] },

    { keys:["who are you","about you","about","years","experience","background","domain","profile","yourself"],
      lead:"Senior Product Manager, 7+ years across B2B SaaS, AI/ML, fintech and marketplaces.",
      bullets:[
        "<b>ServiceNow</b> — user lifecycle & profile (B2B SaaS), today.",
        "<b>Razorpay</b> — payments reconciliation (fintech).",
        "<b>Internshala</b> — employer marketplace monetisation.",
        "<b>Frontbench</b> — founder of a mentorship marketplace (1x entrepreneur)."
      ],
      acts:["cv","li"],
      follow:["What's your biggest impact?","What are your strengths?","Are you open to new roles?"] },

    { keys:["contact","reach","connect","get in touch","available","remote","relocat","open to","role","opportunit","recruit"],
      lead:"Open to senior PM roles. The easiest ways to reach me:",
      bullets:[],
      acts:["email","li","cv"],
      follow:["What's your biggest impact?","What are your strengths?"] },

    { keys:["cv","resume","download"],
      lead:"Here's my one-page resume.",
      bullets:[],
      acts:["cv","email"],
      follow:["What's your biggest impact?","How do I reach you?"] }
  ];

  var FALLBACK = {
    lead:"I can walk you through Venkatesh's work. What would you like to know?",
    bullets:[
      "ServiceNow, Razorpay and Internshala shipped products.",
      "Frontbench, the startup he founded and shut down.",
      "His strengths, or how to get in touch."
    ],
    acts:["cv","email"],
    follow:["What's your biggest impact?","Tell me about ServiceNow","Why did Frontbench shut down?","How do I reach you?"]
  };

  var INTRO = {
    lead:"Hi, I'm Venkatesh's assistant. I answer with real numbers from his case studies, ask me anything.",
    bullets:[],
    acts:[],
    follow:["What's your biggest impact?","Why did you shut down your startup Frontbench?","Why should we hire you?","B2B vs B2C: what has been more interesting for you?","Are you open to new roles?"]
  };

  var PLACEHOLDERS = [
    "What's your biggest impact?","Why did you shut down your startup Frontbench?","Why should we hire you?",
    "B2B vs B2C: what has been more interesting for you?","Are you open to new roles?"
  ];

  function route(q){
    var s = (q||"").toLowerCase();
    for (var i=0;i<INTENTS.length;i++){
      var it = INTENTS[i];
      for (var k=0;k<it.keys.length;k++){ if (s.indexOf(it.keys[k])>-1) return it; }
    }
    return FALLBACK;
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
        '<div class="vc-head"><div class="t">Screening Venkatesh?<small>Ask anything about his work</small></div>'+
        '<button class="vc-x" aria-label="Close">&#10005;</button></div>'+
        '<div class="vc-msgs"></div>'+
      '</div>'+
      '<form class="vc-bar">'+
        '<input class="vc-input" type="text" autocomplete="off" aria-label="Ask about Venkatesh\'s work" placeholder="Ask anything about my work...">'+
        '<div class="vc-tools">'+
          '<button type="button" class="vc-tbtn vc-mic" title="Voice input" aria-label="Voice input">'+ICON.mic+'</button>'+
          '<a class="vc-tbtn vc-cv" href="'+CV+'" target="_blank" rel="noopener" title="Open CV">'+ICON.cv+'CV</a>'+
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
    }
  }

  var mount = document.getElementById('vc-mount');
  if(mount){ document.documentElement.classList.add('has-inline-chat'); build({inline:true, container:mount}); }
  build({inline:false, container:document.body});
})();
