(() => {
  const launcher = document.getElementById('portfolioChatLauncher');
  const panel = document.getElementById('portfolioChatPanel');
  const closeBtn = document.getElementById('portfolioChatClose');
  const form = document.getElementById('portfolioChatForm');
  const input = document.getElementById('portfolioChatInput');
  const messages = document.getElementById('portfolioChatMessages');
  const chips = Array.from(document.querySelectorAll('.chat-chip'));
  if (!launcher || !panel || !form || !input || !messages) return;

  // Context exists only in memory while the tab is open.
  const state = { activeTopic:null, activeProject:null, activeEmployer:null, lastIntent:null };

  const portfolio = {
    projects: {
      analytics: {
        name:"PMI Manitoba Membership & Engagement Analytics",
        aliases:["analytics","dashboard","membership analytics","membership dashboard","chapter statistics","agm","strategic planning","certification","industry","social media"],
        overview:"The PMI Manitoba Membership & Engagement Analytics project created an executive current-state view of membership, certification, industry representation, and digital engagement for AGM and strategic-planning discussions.",
        problem:"Leadership needed one consolidated view of where the chapter stood before AGM and strategic-planning discussions. Membership, certification, industry, and communication-channel information had to be organized into a management-level view.",
        contribution:"Hitesh organized reporting metrics, consolidated membership, certification, industry, and communication-channel information, reviewed and structured the data, calculated KPIs and distributions, and translated the findings into an executive dashboard.",
        tools:"This project demonstrates Excel/Power Query/Power BI/ThoughtSpot-style reporting capabilities from Hitesh's broader PMI work, along with data validation, KPI analysis, and executive reporting.",
        value:"The dashboard established a current-state baseline that leadership could use to evaluate membership composition, certification representation, industry reach, and communication-channel presence during AGM and strategic-planning discussions.",
        metrics:"The June 2026 dashboard snapshot presents 1,713 active members, 1,188 certified members, and 525 non-certified members, along with certification, industry, and digital-engagement statistics.",
        link:"pmi-membership-analytics.html"
      },
      voting: {
        name:"PMI Manitoba 2026 Project of the Year Voting Platform",
        aliases:["voting","voting platform","poy","project of the year","google forms","google form","authentication","login","member access","access control"],
        overview:"The 2026 Project of the Year Voting Platform demonstrates business analysis and solution delivery. Hitesh translated stakeholder requirements into a member-gated voting experience using the chapter's internal website platform and Google Forms.",
        problem:"PMI Manitoba needed an online voting process for the 2026 Project of the Year initiative, with the voting page accessible through the chapter website after member authentication.",
        contribution:"Hitesh gathered requirements from the Project of the Year Chairperson and PMI Manitoba VP, developed functional requirements, use cases and user stories, defined login-redirection behavior, configured the page, integrated Google Forms, and tested authenticated and unauthenticated user flows.",
        tools:"The project used an internal website platform and Google Forms, supported by business-analysis methods including requirements documentation, use cases, user stories, workflow definition, UAT/functional testing, and stakeholder validation.",
        testing:"Hitesh verified that logged-out visitors were redirected to login, authenticated members could access the page, and the embedded Google Form loaded and supported the intended voting workflow.",
        value:"The project translated stakeholder requirements into a member-access flow. Hitesh redesigned the form for members-only eligibility, verified PMI IDs against membership records and removed duplicates, confirming 78 unique voters.",
        metrics:"78 unique voters confirmed after membership verification and duplicate removal.",link:"poy-voting-platform.html"
      },
      loblaw: {
        name:"Loblaw ERP/POS Training Readiness Initiative",
        aliases:["loblaw project","loblaw","erp pos","erp","pos","training readiness","implementation readiness","rollout readiness","training compliance"],
        overview:"At Loblaw Companies Limited, Hitesh supported a national ERP/POS training-readiness initiative as a Business Analyst Intern. The work focused on training completion, UAT activity, rollout issues, stakeholder reporting, and implementation readiness.",
        problem:"The implementation team needed visibility into whether users and store groups were ready for the ERP/POS rollout. Training completion, UAT activity, rollout issues, and follow-up actions had to be monitored so gaps could be addressed before launch.",
        contribution:"Hitesh tracked role-based training completion, UAT activities, and rollout issues across store groups using Excel and Power BI. He analyzed readiness data, created status reporting for stakeholders, clarified process issues, captured feedback, and supported follow-up actions.",
        tools:"The project used Excel and Power BI for readiness tracking and stakeholder reporting, supported by UAT tracking, issue follow-up, process clarification, feedback capture, and implementation-readiness coordination.",
        testing:"Hitesh supported UAT tracking and monitored rollout issues as part of implementation readiness. The published portfolio does not claim ownership of the entire testing program.",
        value:"The readiness work helped stakeholders identify gaps and follow up before launch, contributing to an increase in mandatory training completion from 56% to 95%.",
        metrics:"The resume-supported figures published for this project are an increase in mandatory training completion from 56% to 95%, or 39 percentage points.",
        link:"loblaw-erp-pos-readiness.html"
      },
      reignite:{name:"REIGNITE Workshop Attendance Tracking & PDU Email Automation",aliases:["reignite","qr code","qr","pdu","workshop","attendance","email automation","concurrent sessions"],overview:"Hitesh designed QR sign-in forms for 14 PMI Manitoba REIGNITE conference sessions. Concurrent workshops required session-specific attendance tracking and automated emails containing the relevant PDU information.",problem:"Multiple workshops ran simultaneously, so organizers needed to identify which sessions each participant attended and communicate the corresponding Professional Development Units (PDUs).",contribution:"Designed workshop-specific QR sign-in forms and incorporated automated email triggers so participants received PDU information.",tools:"QR-based digital forms and email triggers. The specific automation software is not published.",value:"The workflow supports workshop-level attendance records and reduces reliance on manual PDU communication. Measured time savings are not published.",metrics:"14 conference sessions. Attendance totals and PDU quantities are not published.",link:"reignite-qr-attendance.html"}
    },

    employers: {
      "ace project space":{aliases:["ace project space","academic project","rrc project","bpmn"],overview:"At ACE Project Space, RRC Polytechnic (Jan–Apr 2021), Hitesh worked on an academic business-analysis project.",contribution:"Led stakeholder interviews and working sessions, mapped workflows in BPMN, wrote use cases and acceptance criteria, and tracked agreed sprint tasks.",tools:"BPMN process mapping, use cases, acceptance criteria and sprint planning."},
      "canada life":{
        aliases:["canada life","customer relations","group benefits","claims"],
        overview:"At Canada Life, Hitesh works as a Customer Relations Specialist in Group Benefits. He investigates member and provider issues using claim, eligibility, payment, and historical data across multiple enterprise systems.",
        contribution:"His work includes identifying missing or incorrect information, documenting findings, coordinating with Claim Examiners and internal teams, resolving complex requests, and identifying recurring service gaps that may benefit from workflow improvement.",
        tools:"Systems referenced in his experience include BEN mainframe, SAP, Salesforce, GPAS, MyCLaw, and SharePoint."
      },
      "pmi manitoba":{
        aliases:["pmi","pmi manitoba","business data analyst","volunteer"],
        overview:"Hitesh has volunteered at PMI Manitoba since March 2025, previously as a Marketing Research Analyst and now as a Business Data Analyst. His work includes requirements gathering, reporting, UAT, workshop attendance automation and monthly board reporting using Power Query.",
        contribution:"He gathers requirements from committee leads and stakeholders, clarifies acceptance criteria, develops recurring KPI reports and dashboards, cleans and reconciles data from multiple sources, and uses UAT to confirm that forms, reports, and website changes meet business requirements.",
        tools:"His PMI work uses Excel, Power Query, Power BI, and ThoughtSpot data, along with requirements documentation, UAT, reporting, and stakeholder collaboration."
      },
      "rbc":{
        aliases:["rbc","royal bank","royal bank of canada","digital banking"],
        overview:"At RBC, Hitesh worked as a Digital Banking Advisor.",
        contribution:"He supported clients with digital banking applications, investigated access and transaction issues, documented cases, and escalated fraud or system concerns when needed.",
        tools:"This experience involved digital banking applications, customer authentication, issue investigation, documentation, and escalation processes."
      },
      "intouchcx":{
        aliases:["intouchcx","technical support","support advisor"],
        overview:"At IntouchCX, Hitesh worked as a Technical Support Advisor.",
        contribution:"He provided front-line application, software, and hardware support by troubleshooting user issues, documenting solutions, and escalating complex cases.",
        tools:"The role demonstrates structured troubleshooting, end-user support, documentation, and escalation."
      },
      "loblaw":{
        aliases:["loblaw","loblaws","business analyst intern","erp","pos","training readiness"],
        overview:"At Loblaw Companies Limited, Hitesh worked as a Business Analyst Intern supporting a national ERP/POS training-readiness initiative.",
        contribution:"He tracked role-based training completion, UAT activities, and rollout issues across store groups using Excel and Power BI. He analyzed readiness data, created stakeholder status reporting, and supported follow-up actions that helped achieve an increase in mandatory training completion from 56% to 95%.",
        tools:"The Loblaw experience used Excel and Power BI and involved UAT tracking, readiness analysis, stakeholder reporting, process clarification, feedback capture, and implementation-readiness support."
      }
    },

    summary:{
      professional:"Hitesh is an ECBA- and CAPM-certified business professional with experience in business analysis, application support, process improvement, UAT, reporting, end-user support, and project delivery. He has worked across Canada Life, PMI Manitoba, RBC, IntouchCX, and Loblaw Companies Limited.",
      skills:"Core capabilities include requirements gathering, process analysis and improvement, UAT and test cases, application support and troubleshooting, stakeholder engagement, SDLC and project delivery, KPI reporting, dashboard development, and data validation.",
      tools:"Tools and platforms represented in his experience include Microsoft 365, SharePoint, Power BI, Excel, Power Query, ThoughtSpot, SAP, Salesforce, mainframe systems, Jira/Confluence, and Visio. Oracle Database SQL SELECT queries, filtering and sorting are self-study.",
      certifications:"Hitesh holds the ECBA certification from IIBA and CAPM certification from PMI. Both credentials were earned in 2025. CCBA exam preparation is in progress; he has also completed LinkedIn Learning professional development in Excel and business process improvement.",
      education:"Hitesh completed a Diploma in Business Technology Management at Red River College Polytechnic from 2019 to 2021 and was on the Honour Roll. Relevant coursework included Business Analysis, Project Management, Process Analysis, Accounting, and Reporting.",
      contact:"You can contact Hitesh at nagpalhitesh667@gmail.com or connect with him on LinkedIn at linkedin.com/in/hitesh-nagpal-bb4987191.",
      privacy:"This assistant runs entirely in your browser. It makes no external AI or API calls, uses no cookies or persistent browser storage, and does not save or transmit your questions. Conversation context disappears when the page is refreshed or closed."
    }
  };

  const intents = {
    overview:["tell me about","overview","what is","describe","experience","background"],
    contribution:["what did","role","responsibility","responsibilities","contribution","involvement","do there"],
    tools:["tool","tools","technology","technologies","software","platform","system","systems"],
    testing:["test","testing","uat","validation","validate","verify","verification"],
    value:["impact","business value","result","results","outcome","benefit","benefits","value"],
    problem:["problem","challenge","need","issue","why was"],
    metrics:["metric","metrics","numbers","stats","statistics","how many"],
    certifications:["certification","certifications","certified","ecba","capm"],
    education:["education","college","diploma","school","coursework","honour roll"],
    contact:["contact","email","linkedin","reach","connect"],
    resume:["resume","cv","download resume","view resume"],
    skills:["skill","skills","capability","capabilities","strengths"],
    privacy:["privacy","private","chat history","tracking cookies","save messages","stored messages"]
  };

  const normalize=s=>(s||"").toLowerCase().replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim();

  function detectIntent(q){
    let best="overview",score=0;
    for(const [intent,phrases] of Object.entries(intents)){
      let s=0;
      for(const p of phrases){
        const np=normalize(p);
        if(q.includes(np)) s+=np.split(" ").length+1;
      }
      if(s>score){score=s;best=intent;}
    }
    if(score===0 && state.lastIntent && /^(and|what about|how about|what did|what tools|what was|did he|does he)\b/.test(q)) return state.lastIntent;
    return best;
  }

  function detectEntity(q){
    let best=null,bestScore=0,bestType=null;
    for(const [id,p] of Object.entries(portfolio.projects)){
      let s=0;
      for(const a of p.aliases){const na=normalize(a);if(q.includes(na)) s+=na.split(" ").length+1;}
      if(s>bestScore){best=id;bestScore=s;bestType="project";}
    }
    for(const [id,p] of Object.entries(portfolio.employers)){
      let s=0;
      for(const a of p.aliases){const na=normalize(a);if(q.includes(na)) s+=na.split(" ").length+1;}
      if(s>bestScore){best=id;bestScore=s;bestType="employer";}
    }
    if(!best && /\b(it|that|this|there|that project|this project|that role|this role|same project|same role)\b/.test(q)){
      if(state.activeProject) return {type:"project",id:state.activeProject};
      if(state.activeEmployer) return {type:"employer",id:state.activeEmployer};
    }
    return best ? {type:bestType,id:best} : null;
  }

  function addMessage(text,type,link,showContact=true){
    const div=document.createElement("div");
    div.className="chat-msg "+type;
    const t=document.createElement("div"); t.textContent=text; div.appendChild(t);

    if(link && type==="bot"){
      const a=document.createElement("a");
      a.href=link;
      a.textContent=link.toLowerCase().includes("resume") ? "View resume →" : "View related case study →";
      a.style.display="inline-block";
      a.style.marginTop="8px";
      div.appendChild(a);
    }

    if(type==="bot" && showContact){
      const contact=document.createElement("a");
      contact.href="index.html#contact";
      contact.className="chat-contact-cta";
      contact.textContent="For additional information, contact Hitesh →";
      div.appendChild(document.createElement("br"));
      div.appendChild(contact);
    }

    messages.appendChild(div); messages.scrollTop=messages.scrollHeight;
  }

  function answer(question){
    const q=normalize(question);
    if(!q) return {text:"Please enter a question about Hitesh's experience."};

    if (/\b(resume|cv)\b/.test(q)) return {text:"View or download Hitesh’s current public resume.",link:"Hitesh_Nagpal_Resume.pdf?v=202612"};
    if (/\b(contact|linkedin)\b/.test(q) || /\b(email address|reach him|reach hitesh)\b/.test(q)) return {text:portfolio.summary.contact};
    if (/\b(ecba|capm|ccba|certifications|credentials)\b/.test(q)) return {text:portfolio.summary.certifications};
    if (/\b(workflow automation|process automation)\b/.test(q)) return {text:portfolio.projects.reignite.overview,link:portfolio.projects.reignite.link};
    const entity=detectEntity(q);
    const intent=detectIntent(q);
    state.lastIntent=intent;

    if(entity){
      if(entity.type==="project"){
        state.activeProject=entity.id; state.activeEmployer=null;
        const p=portfolio.projects[entity.id];
        const map={overview:"overview",contribution:"contribution",tools:"tools",testing:"testing",value:"value",problem:"problem",metrics:"metrics"};
        const field=map[intent]||"overview";
        return {text:p[field]||p.overview,link:p.link};
      } else {
        state.activeEmployer=entity.id; state.activeProject=null;
        const e=portfolio.employers[entity.id];
        if(intent==="tools") return {text:e.tools||e.overview};
        if(intent==="contribution"||intent==="testing"||intent==="value") return {text:e.contribution||e.overview};
        return {text:e.overview};
      }
    }

    if(q==="projects"||q==="all projects"||q==="what projects has he worked on")return {text:"Four featured projects: PMI membership analytics, Project of the Year voting, Loblaw ERP/POS training readiness, and REIGNITE attendance and PDU automation.",link:"index.html#projects"};
    if(intent==="certifications") return {text:portfolio.summary.certifications};
    if(intent==="education") return {text:portfolio.summary.education};
    if(intent==="contact") return {text:portfolio.summary.contact};
    if(intent==="resume") return {text:"You can view or download Hitesh's current resume from the Resume section of this portfolio.",link:"Hitesh_Nagpal_Resume.pdf"};
    if(intent==="skills") return {text:portfolio.summary.skills};
    if(intent==="tools") return {text:portfolio.summary.tools};
    if(intent==="privacy") return {text:portfolio.summary.privacy};

    if(q.includes("business analysis")||q.includes("business analyst")){
      state.activeProject="voting";
      return {text:"Hitesh's business-analysis experience includes requirements gathering, process analysis, UAT, stakeholder engagement, reporting, and translating business needs into practical solutions. A strong project example is the 2026 Project of the Year Voting Platform, where he developed requirements, use cases, user stories, access-flow behavior, and testing scenarios.",link:"poy-voting-platform.html"};
    }
    if(q.includes("data analytics")||q.includes("dashboard")||q.includes("reporting")){
      state.activeProject="analytics";
      return {text:"Hitesh's analytics experience includes recurring KPI reporting, dashboard development, data cleaning and reconciliation, and leadership reporting. A strong portfolio example is the PMI Manitoba Membership & Engagement Analytics dashboard.",link:"pmi-membership-analytics.html"};
    }
    if(q.includes("project management")||q.includes("project delivery")||q.includes("sdlc")){
      return {text:"Hitesh's experience includes SDLC and project delivery support, stakeholder engagement, requirements clarification, UAT, status reporting, implementation-readiness work, and structured delivery of project outputs."};
    }
    if(q.includes("compare")||q.includes("difference between")||q.includes("which project")){
      return {text:"The Membership & Engagement Analytics project emphasizes data analysis, KPI reporting, visualization, and executive decision support. The Project of the Year Voting Platform emphasizes requirements gathering, user stories, stakeholder collaboration, access-flow design, implementation, and functional testing. The Loblaw ERP/POS Training Readiness project emphasizes UAT tracking, training readiness, stakeholder reporting, gap follow-up, and implementation support. REIGNITE emphasizes workshop attendance tracking and automated PDU communication."};
    }

    return {text:"I can answer questions about Hitesh's projects, work experience, tools, business-analysis background, analytics work, certifications, education, resume, and public contact information. I don't have enough published information to answer that question accurately, so I won't guess."};
  }

  function submitQuestion(q){
    const clean=(q||"").trim().slice(0,350); if(!clean) return;
    addMessage(clean,"user"); input.value="";
    const result=answer(clean);
    window.setTimeout(()=>addMessage(result.text,"bot",result.link),100);
  }

  launcher.addEventListener("click",()=>{
    const opening=!panel.classList.contains("open");
    panel.classList.toggle("open",opening);
    launcher.setAttribute("aria-expanded",String(opening));
    if(opening){
      if(!messages.children.length){
        addMessage("Hi. Ask me about Hitesh's projects, professional experience, tools, certifications, education, resume, or contact information. I can follow the current conversation while this page stays open, but I don't save it.","bot",null,false);
      }
      input.focus();
    }
  });

  closeBtn.addEventListener("click",()=>{panel.classList.remove("open");launcher.setAttribute("aria-expanded","false");launcher.focus();});
  form.addEventListener("submit",e=>{e.preventDefault();submitQuestion(input.value);});
  chips.forEach(btn=>btn.addEventListener("click",()=>submitQuestion(btn.textContent)));
})();