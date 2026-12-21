/* ===== Techbridge Internship Tasks ===== */
const TRACKS = {
    data: {
      label: "Data Analytics",
      tasks: [
        {n:1, week:"Week 1 · Days 1–4", title:"Data Cleaning Bootcamp", lvl:1,
         short:"Turn a messy real-world sales export into clean, analysis-ready data.",
         desc:"Interns receive a raw 5,000-row sales spreadsheet full of duplicates, typos and missing values — exactly like real company data. You'll profile it, apply cleaning rules and document every decision.",
         skills:["Excel / Google Sheets","Data profiling","Missing-data handling"],
         steps:["Profile the dataset and log every issue found","Standardise formats, dates and categories","Remove duplicates and handle missing values","Write a 1-page cleaning report justifying each fix"],
         deliver:"Cleaned dataset + cleaning report (mentor-reviewed)"},
        {n:2, week:"Week 1 · Days 5–7", title:"SQL Fundamentals", lvl:1,
         short:"Query a real e-commerce database and answer 10 business questions.",
         desc:"Learn to ask business questions in SQL. You'll work with a 4-table e-commerce schema (customers, orders, products, payments) and write progressively harder queries.",
         skills:["SELECT & WHERE","JOINs","Aggregation (GROUP BY)"],
         steps:["Explore the database schema","Write 20 guided warm-up queries","Answer 10 graded business questions","Peer-review a fellow intern's query set"],
         deliver:"Graded SQL script with a pass mark of 70%"},
        {n:3, week:"Week 2 · Days 8–11", title:"Exploratory Analysis in Python", lvl:2,
         short:"Find the story hiding inside a retail dataset using pandas.",
         desc:"Move from spreadsheets to code. Using Python and pandas you'll explore a retail dataset, compute key metrics and surface trends a business can act on.",
         skills:["Python","pandas","Data visualisation basics"],
         steps:["Set up your environment and load the dataset","Compute revenue, order and customer metrics","Build 3+ charts that surface key trends","Publish a notebook with 5 written insights"],
         deliver:"EDA notebook + insights summary"},
        {n:4, week:"Week 2 · Days 12–14", title:"Dashboard in Power BI", lvl:2,
         short:"Build an interactive executive dashboard from scratch.",
         desc:"Stakeholders don't read spreadsheets — they read dashboards. You'll model your data, design a KPI-first layout and ship an interactive Power BI report.",
         skills:["Power BI","Data modelling","KPI design"],
         steps:["Model and connect your cleaned data","Design a KPI-first dashboard layout","Add slicers, tooltips and drill-through","Usability-test with two fellow interns"],
         deliver:"Interactive .pbix dashboard + 2-min walkthrough video"},
        {n:5, week:"Week 3 · Days 15–18", title:"Statistics & A/B Testing", lvl:3,
         short:"Run and interpret a real A/B test like a data scientist.",
         desc:"Companies bet millions on experiments. You'll receive a real experiment dataset, test hypotheses properly and recommend a go / no-go decision.",
         skills:["Hypothesis testing","Confidence intervals","Python stats"],
         steps:["Formulate null and alternative hypotheses","Run t-test / chi-square in Python","Check assumptions and effect size","Write a decision memo for leadership"],
         deliver:"Analysis notebook + decision memo"},
        {n:6, week:"Week 3 · Days 19–21", title:"Data Storytelling", lvl:3,
         short:"Turn your analysis into a narrative executives actually act on.",
         desc:"Great analysts persuade. You'll take your best work from weeks 1–3, structure it as a story and present it the way consultants do — situation, insight, action.",
         skills:["Storytelling","Slide design","Executive summaries"],
         steps:["Select your strongest findings from weeks 1–3","Build a 5-slide storyline","Design clean, honest visuals","Record a 7-minute presentation"],
         deliver:"Slide deck + recorded presentation (mentor coaching)"},
        {n:7, week:"Week 4 · Days 22–26", title:"Capstone I — Client Analysis", lvl:4,
         short:"Run a complete end-to-end analysis for a real client brief.",
         desc:"The full pipeline, solo: scoping, cleaning, analysis, visualisation and findings — delivered to a genuine client brief from our partner network. This is QA-gated.",
         skills:["Full analytics pipeline","Client briefs","Quality control"],
         steps:["Receive a real client dataset and brief","Scope the work with your mentor","Execute the full pipeline independently","Submit draft findings for mentor QA"],
         deliver:"Full analysis + draft findings report (QA gate — must pass)"},
        {n:8, week:"Week 4 · Days 27–30", title:"Capstone II — Panel Presentation", lvl:4,
         short:"Present your capstone to a live panel of partner companies.",
         desc:"Graduation day. You'll finalise your capstone, defend your methodology in a 10-minute presentation plus Q&A, and publish the work to your portfolio.",
         skills:["Public speaking","Handling Q&A","Portfolio building"],
         steps:["Polish report and slides from QA feedback","Rehearse with your mentor","Present 10 min + 10 min panel Q&A","Publish the case study to your portfolio"],
         deliver:"Final report + panel grade + recommendation letter"}
      ]
    },
    web: {
      label: "Web Development",
      tasks: [
        {n:1, week:"Task 1 · Days 1–3", title:"Build the TechBridge Homepage", lvl:1,
         short:"Create the first version of the Techbridge website using HTML and CSS",
         desc:"Every web career starts here. You'll hand-code a semantic, accessible personal portfolio and publish it live with Git — your first real deploy.",
         skills:["HTML","CSS"],
         steps:["Set up Git and a GitHub repo","Structure the page with semantic HTML","Style it with Flexbox and CSS Grid","Deploy to GitHub Pages"],
         deliver:"Live portfolio URL + GitHub repo"},
        {n:2, week:"Task 2 · Days 4–7", title:"Build the Techbridge Programs Experience", lvl:1,
         short:"Create a programs experience that present Techbridge's available learning programs.",
         desc:"Over 60% of web traffic is mobile. You'll receive a Figma mock and rebuild it pixel-accurate across phone, tablet and desktop with clean media queries.",
         skills:["Media queries","Mobile-first design","Figma to code"],
         steps:["Study the Figma mock and asset handoff","Build the mobile layout first","Add tablet and desktop breakpoints","Pass a 95+ Lighthouse audit"],
         deliver:"Responsive live page + Lighthouse report"},
        {n:3, week:"Task 3 · Days 8–10", title:"Build the Intership Tasks Experience", lvl:2,
         short:"Create an interface that presents the Techbridge intership tasksand helps users understand the intership the intership journey.", 
         desc:"Make pages come alive. You'll build a fully interactive quiz app — scoring, timers, state — with modern ES6+ JavaScript and zero frameworks.",
         skills:["ES6+","DOM manipulation","Events & state"],
         steps:["Build the quiz UI in HTML/CSS","Implement question flow and scoring","Add a countdown timer + localStorage","Test edge cases and fix bugs"],
         deliver:"Working quiz app with tested logic"},
        {n:4, week:"Task 4· Days 11–14", title:"Build an Interactive Task Tracker", lvl:2,
         short:"Use Javascript to make the intership task experience interactive and allow progress to be tracked.",
         desc:"Real apps consume real data. You'll integrate a public weather API with async/await, handle slow networks and errors gracefully, and render dynamic UI.",
         skills:["REST APIs","fetch / async-await","Error handling"],
         steps:["Connect to a weather API with fetch","Manage loading, success and error states","Add city search and geolocation","Polish with responsive styling"],
         deliver:"Live weather app + API integration notes"},
        {n:5, week:"Task 5· Days 15–18", title:"Build the Intern Registration Experience", lvl:3,
         short:"Create a professional registration/onboarding interface for Techbridge interns.",
         desc:"Step into modern front-end. You'll break a UI into reusable React components and manage state with hooks to ship a polished single-page app.",
         skills:["React","Components & hooks","State management"],
         steps:["Scaffold the app with Vite","Design the component tree","Implement add / edit / delete flows","Add filters and dark mode"],
         deliver:"React app repo + recorded demo"},
        {n:6, week:"Task 6 · Days 19–21", title:"Build the Task Submission System", lvl:3,
         short:"Create an interface through which interns can prepare and submit their task work.",
         desc:"Half the job market is full-stack. You'll design a small REST API, persist data in a database and wire your React app to it end-to-end.",
         skills:["Node/Express","REST APIs","Database CRUD"],
         steps:["Design the data model","Build REST endpoints","Connect the React front-end","Test the complete CRUD cycle"],
         deliver:"Full-stack repo + API documentation"},
        {n:7, week:"Task 7 · Days 22–25", title:"Build the Intern Dashboard", lvl:4,
         short:"Create a dashboard where an intern can view their profile, progress,tasks,and submissions.",
         desc:"Your product, your rules. You'll pitch an idea, plan an MVP, build it full-stack and pass a strict mentor QA gate before demo day. QA-gated.",
         skills:["Project planning","Full-stack build","Testing"],
         steps:["Pitch your capstone idea for approval","Plan and build the MVP feature set","Write and run basic tests","Submit for the mentor QA gate"],
         deliver:"Working MVP repo (QA gate — must pass)"},
        {n:8, week:"Week 4 · Days 26–30", title:"Build the Complete Techbridge Internship Platform", lvl:4,
         short:"Combine the different components created during  the internship into a complete Techbridge platfrom.",
         desc:"Ship it, show it, get graded. You'll deploy your capstone to a live URL, rehearse with your mentor and present on demo day to real recruiters.",
         skills:["Deployment (Vercel/Render)","Demo skills","Portfolios"],
         steps:["Deploy the product to production","Rehearse your demo with your mentor","Present 10 min + Q&A on demo day","Publish the case study to your portfolio"],
         deliver:"Live product URL + panel grade + recommendation letter"}
      ]
    }
  };
  
  const DIFF_LABELS = ["","Beginner","Begginer-Intermediate","Intermediate","Intermediate-Advanced Beginner"];
  
  function pips(lvl, max=5){
    let h = '<span class="pips">';
    for(let i=1;i<=max;i++) h += `<span class="pip${i<=lvl?' on':''}"></span>`;
    return h + '</span>';
  }
  
  function renderTrack(key){
    const t = TRACKS[key];
    document.getElementById('trackLabel').textContent = t.label;
  
    // 8 task cards
    document.getElementById('taskGrid').innerHTML = t.tasks.map(tk => `
      <article class="task-card reveal visible" onclick="openTask(${tk.n})">
        <span class="task-num">Task ${tk.n} / 8</span>
        <h4>${tk.title}</h4>
        <p>${tk.short}</p>
        <div class="task-foot">
          <span><i class="bx bx-calendar"></i> ${tk.week.split('·')[1].trim()}</span>
          <span class="lvl">${pips(tk.lvl)} ${DIFF_LABELS[tk.lvl]}</span>
        </div>
        <span class="more">View details <i class="bx bx-right-arrow-alt"></i></span>
      </article>`).join('');
  
    // Difficulty ladder
    document.getElementById('diffLadder').innerHTML = t.tasks.map(tk => `
      <div class="diff-step reveal visible">
        <span class="task-num" style="position:static;display:inline-block">T${tk.n}</span>
        ${pips(tk.lvl)}
        <h5>${DIFF_LABELS[tk.lvl]}</h5>
        <p>${tk.title}</p>
      </div>`).join('');
  
    // Progression phases highlight
    const phases = document.querySelectorAll('.phase');
    t.tasks.forEach(tk => {
      const wk = tk.week.includes('Week 1') ? 0 : tk.week.includes('Week 2') ? 1 : tk.week.includes('Week 3') ? 2 : 3;
      phases[wk].dataset.count = (phases[wk].dataset.count || 0);
    });
    // reset & fill counts
    phases.forEach(ph => ph.querySelector('p').dataset.base = ph.querySelector('p').textContent);
    const counts = [0,0,0,0];
    t.tasks.forEach(tk => {
      const wk = tk.week.includes('Week 1') ? 0 : tk.week.includes('Week 2') ? 1 : tk.week.includes('Week 3') ? 2 : 3;
      counts[wk]++;
    });
    phases.forEach((ph,i) => {
      ph.querySelector('.phase-dot').textContent = counts[i];
      ph.querySelector('p').textContent = `${ph.querySelector('p').dataset.base} · ${counts[i]} tasks`;
    });
  
    // animate progress bar to end
    const fill = document.querySelector('.progress-fill');
    fill.style.width = '0%';
    requestAnimationFrame(() => requestAnimationFrame(() => fill.style.width = '88%'));
  
    // store active track for modal
    window.__activeTrack = key;
  }
  
  function openTask(n){
    const tk = TRACKS[window.__activeTrack].tasks.find(x => x.n === n);
    document.getElementById('modalBody').innerHTML = `
      <button class="modal-close" onclick="closeTask()" aria-label="Close"><i class="bx bx-x"></i></button>
      <span class="task-num">${tk.week}</span>
      <h3>${tk.title}</h3>
      <div class="meta-row">
        <span><i class="bx bx-signal-3"></i> Difficulty: ${DIFF_LABELS[tk.lvl]} ${pips(tk.lvl)}</span>
        <span><i class="bx bx-check-shield"></i> Mentor-reviewed</span>
      </div>
      <p style="color:var(--muted);font-size:.92rem">${tk.desc}</p>
      <h5><i class="bx bx-wrench"></i> Skills you'll use</h5>
      <ul>${tk.skills.map(s => `<li><i class="bx bx-chevron-right"></i>${s}</li>`).join('')}</ul>
      <h5><i class="bx bx-list-ol"></i> What you'll do</h5>
      <ul>${tk.steps.map(s => `<li><i class="bx bx-check-circle"></i>${s}</li>`).join('')}</ul>
      <h5><i class="bx bx-package"></i> Deliverable</h5>
      <div class="deliver"><i class="bx bx-award" style="font-size:1.3rem"></i>${tk.deliver}</div>`;
    document.getElementById('modal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeTask(){
    document.getElementById('modal').classList.remove('open');
    document.body.style.overflow = '';
  }
  document.getElementById('modal').addEventListener('click', e => { if(e.target.id === 'modal') closeTask(); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeTask(); });
  
  // Track switcher
  document.querySelectorAll('.track-switch button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.track-switch button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderTrack(btn.dataset.track);
    });
  });
  
  renderTrack('data');