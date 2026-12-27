(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=e(a);fetch(a.href,s)}})();const u=new URLSearchParams(location.search),b=u.has("static"),z=u.has("debug"),S=matchMedia("(prefers-reduced-motion: reduce)").matches,x=!b&&!S;b&&document.documentElement.classList.add("static");const E="guardianops.lv@gmail.com",w={ru:{title:"GuardianOps — 3D герой: тест",kicker:"Клининг · Ресторан · Отель",h1:"Работа есть. А денег в конце месяца меньше, чем ждали",lead:"GuardianOps показывает владельцу, где уходят деньги: накладные по фото, склад, слепая инвентаризация и недостача сразу в евро.",cta:"Напишите нам",how:"Как работает",hint:"Двигайте мышь или палец — накладная поворачивается за вами",docTitle:"Накладная № 114",docFrom:"от поставщика · сегодня 08:15",docFoot:"Остатки обновились сами",chipShort:"Недостача",chipStock:"Склад обновился",chipReport:"Отчёт владельца · 30 дней",niches:{cleaning:"Клининг",restaurant:"Ресторан",hotel:"Отель"},captions:{cleaning:"Химия и расходники по объектам: видно, где ушло больше нормы.",restaurant:"Бар и кухня: промо списывается с выручкой €0 и не считается недостачей.",hotel:"Химия, бельё и расходники по номерам: недостача видна в евро."},rows:{cleaning:[["Химия для пола","4 канистры","+4"],["Перчатки M","10 упаковок","+10"],["Мешки 120 л","6 рулонов","+6"]],restaurant:[["Вино белое 0,75","12 бутылок","+12"],["Кофе зерно","6 кг","+6"],["Лосось филе","8 кг","+8"]],hotel:[["Полотенца","40 шт","+40"],["Шампунь 30 мл","120 шт","+120"],["Химия для ванн","5 л","+5"]]},stepsTitle:"Как это работает",steps:[["Сотрудник фотографирует накладную","В приложении или в Telegram-боте. Проверять и переписывать менеджеру не надо."],["Склад обновляется сам","Остатки меняются только от накладных, списаний и инвентаризации."],["Владелец видит недостачу в евро","Сотрудник считает вслепую и не может подогнать цифру."]],testNote:"Это тест 3D-героя. Основной сайт не изменён."},lv:{title:"GuardianOps — 3D varonis: tests",kicker:"Uzkopšana · Restorāns · Viesnīca",h1:"Darba netrūkst. Bet mēneša beigās naudas mazāk, nekā gaidījāt",lead:"GuardianOps parāda īpašniekam, kur pazūd nauda: pavadzīmes no foto, noliktava, aklā inventarizācija un iztrūkums uzreiz eiro.",cta:"Rakstiet mums",how:"Kā tas strādā",hint:"Kustiniet peli vai pirkstu — pavadzīme griežas līdzi",docTitle:"Pavadzīme Nr. 114",docFrom:"no piegādātāja · šodien 08:15",docFoot:"Atlikumi atjaunojās paši",chipShort:"Iztrūkums",chipStock:"Noliktava atjaunojās",chipReport:"Īpašnieka atskaite · 30 dienas",niches:{cleaning:"Uzkopšana",restaurant:"Restorāns",hotel:"Viesnīca"},captions:{cleaning:"Ķīmija un materiāli pa objektiem: redzams, kur aizgāja vairāk par normu.",restaurant:"Bārs un virtuve: promo norakstās ar €0 ieņēmumiem un nav iztrūkums.",hotel:"Ķīmija, veļa un materiāli pa numuriem: iztrūkums redzams eiro."},rows:{cleaning:[["Grīdas ķīmija","4 kannas","+4"],["Cimdi M","10 iepakojumi","+10"],["Maisi 120 l","6 ruļļi","+6"]],restaurant:[["Baltvīns 0,75","12 pudeles","+12"],["Kafijas pupiņas","6 kg","+6"],["Laša fileja","8 kg","+8"]],hotel:[["Dvieļi","40 gab.","+40"],["Šampūns 30 ml","120 gab.","+120"],["Vannas ķīmija","5 l","+5"]]},stepsTitle:"Kā tas strādā",steps:[["Darbinieks nofotografē pavadzīmi","Lietotnē vai Telegram botā. Vadītājam nav jāpārbauda un jāpārraksta."],["Noliktava atjaunojas pati","Atlikumi mainās tikai no pavadzīmēm, norakstīšanas un inventarizācijas."],["Īpašnieks redz iztrūkumu eiro","Darbinieks skaita akli un nevar pielāgot ciparu."]],testNote:"Šis ir 3D varoņa tests. Galvenā mājaslapa nav mainīta."},en:{title:"GuardianOps — 3D hero test",kicker:"Cleaning · Restaurant · Hotel",h1:"Plenty of work. Yet less money at month end than you expected",lead:"GuardianOps shows the owner where money leaks: invoices by photo, stock, blind inventory and the shortage straight in euros.",cta:"Write to us",how:"How it works",hint:"Move your mouse or finger — the invoice turns with you",docTitle:"Invoice No. 114",docFrom:"from supplier · today 08:15",docFoot:"Stock updated itself",chipShort:"Shortage",chipStock:"Stock updated",chipReport:"Owner report · 30 days",niches:{cleaning:"Cleaning",restaurant:"Restaurant",hotel:"Hotel"},captions:{cleaning:"Chemicals and supplies by site: see where usage ran over norm.",restaurant:"Bar and kitchen: promo writes off at €0 revenue, never as shortage.",hotel:"Chemicals, linen and supplies by room: shortage visible in euros."},rows:{cleaning:[["Floor chemicals","4 canisters","+4"],["Gloves M","10 packs","+10"],["Bags 120 l","6 rolls","+6"]],restaurant:[["White wine 0.75","12 bottles","+12"],["Coffee beans","6 kg","+6"],["Salmon fillet","8 kg","+8"]],hotel:[["Towels","40 pcs","+40"],["Shampoo 30 ml","120 pcs","+120"],["Bath chemicals","5 l","+5"]]},stepsTitle:"How it works",steps:[["Employee photographs the invoice","In the app or the Telegram bot. No manager checking or retyping."],["Stock updates itself","Balances change only from invoices, write-offs and inventory."],["Owner sees the shortage in euros","The employee counts blind and cannot fit the number."]],testNote:"This is a 3D hero test. The main site is unchanged."}},v={cleaning:"#2f9e6e",restaurant:"#3976c6",hotel:"#c94f4f"},g=document.getElementById("app");let d=u.get("lang")||localStorage.getItem("go-lang")||"ru";w[d]||(d="ru");let c=u.get("niche")||"cleaning";v[c]||(c="cleaning");function f(){const t=w[d];document.title=t.title,document.documentElement.lang=d;const i=t.rows[c].map(e=>`<div class="drow"><span class="dname">${e[0]}</span><span class="dqty">${e[1]}</span><span class="dplus">${e[2]}</span></div>`).join("");g.innerHTML=`
  <header class="top">
    <a class="brand" href="./">
      <span class="mark"><i class="g"></i><i class="b"></i><i class="r"></i></span>
      <span class="word">Guardian<b>Ops</b></span>
    </a>
    <nav class="langs" aria-label="Language">
      ${["lv","ru","en"].map(e=>`<button type="button" data-lang="${e}" class="${e===d?"on":""}">${e.toUpperCase()}</button>`).join("")}
    </nav>
  </header>

  <section class="hero" id="hero" style="--accent:${v[c]}">
    <img class="bgphoto" src="./img/${c}-960.svg" srcset="./img/${c}-640.svg 640w, ./img/${c}-960.svg 960w" sizes="(max-width:900px) 100vw, 60vw" alt="" fetchpriority="low" />
    <div class="hero-in">
      <div class="hero-text">
        <p class="kicker">${t.kicker}</p>
        <h1>${t.h1}</h1>
        <p class="lead">${t.lead}</p>
        <div class="cta-row">
          <a class="btn primary" href="mailto:${E}">${t.cta}</a>
          <a class="btn" href="#how">${t.how}</a>
        </div>
        <div class="switch" role="tablist" aria-label="Niche">
          ${["cleaning","restaurant","hotel"].map(e=>`<button type="button" role="tab" data-niche="${e}" class="${e===c?"on":""}" style="--sw:${v[e]}"><i></i>${t.niches[e]}</button>`).join("")}
        </div>
        <p class="caption">${t.captions[c]}</p>
      </div>

      <div class="stage" id="stage">
        <div class="scene">
          <div class="doc">
            <div class="doc-layer back2"></div>
            <div class="doc-layer back1"></div>
            <div class="doc-face">
              <div class="doc-head">
                <span class="mark small"><i class="g"></i><i class="b"></i><i class="r"></i></span>
                <div><strong>${t.docTitle}</strong><small>${t.docFrom}</small></div>
                <span class="doc-badge">186 €</span>
              </div>
              ${i}
              <div class="doc-foot"><span class="dot"></span>${t.docFoot}</div>
              <div class="beam" aria-hidden="true"></div>
            </div>
          </div>
          <div class="chip chip-short"><small>${t.chipShort}</small><strong>−64 €</strong></div>
          <div class="chip chip-stock"><span class="dot"></span>${t.chipStock}</div>
          <div class="chip chip-report"><small>${t.chipReport}</small><strong>1 187 €</strong></div>
        </div>
        <p class="hint">${t.hint}</p>
      </div>
    </div>
  </section>

  <section class="how" id="how">
    <h2>${t.stepsTitle}</h2>
    <div class="steps">
      ${t.steps.map((e,n)=>`<article><span class="num">${n+1}</span><h3>${e[0]}</h3><p>${e[1]}</p></article>`).join("")}
    </div>
    <p class="test-note">${t.testNote}</p>
  </section>`,g.querySelectorAll("[data-lang]").forEach(e=>e.addEventListener("click",()=>{d=e.dataset.lang,localStorage.setItem("go-lang",d),f()})),g.querySelectorAll("[data-niche]").forEach(e=>e.addEventListener("click",()=>{c=e.dataset.niche,f()})),T()}function T(){const t=document.getElementById("hero"),i=document.getElementById("stage");if(!x)return;const e={x:4,y:-9};let n=e.x,a=e.y,s=e.x,r=e.y,o=0,l=!0;const p=()=>{i.style.setProperty("--rx",s.toFixed(2)+"deg"),i.style.setProperty("--ry",r.toFixed(2)+"deg"),i.style.setProperty("--px",(r/14).toFixed(3)),i.style.setProperty("--py",(-s/10).toFixed(3))};p();const k=()=>{s+=(n-s)*.09,r+=(a-r)*.09,p(),Math.abs(n-s)>.02||Math.abs(a-r)>.02?o=requestAnimationFrame(k):o=0},y=()=>{!o&&l&&(o=requestAnimationFrame(k))};t.addEventListener("pointermove",h=>{const m=t.getBoundingClientRect(),$=(h.clientX-m.left)/m.width*2-1,j=(h.clientY-m.top)/m.height*2-1;a=Math.max(-16,Math.min(16,$*16)),n=Math.max(-11,Math.min(11,-j*11)),y()}),t.addEventListener("pointerleave",()=>{n=e.x,a=e.y,y()}),new IntersectionObserver(h=>{l=h[0].isIntersecting,t.classList.toggle("inview",l),!l&&o&&(cancelAnimationFrame(o),o=0)},{threshold:.15}).observe(t)}f();if(z){const t=document.createElement("button");t.className="debug",t.type="button",document.body.appendChild(t);let i=0,e=0,n=0,a=performance.now(),s=a;t.addEventListener("click",()=>{e=0,n=0});const r=o=>{const l=o-a;if(a=o,i++,l>e&&(e=l),l>50&&n++,o-s>500){const p=Math.round(i*1e3/(o-s));t.textContent=`FPS ${p} · worst ${Math.round(e)} ms · long ${n}`,i=0,s=o}requestAnimationFrame(r)};requestAnimationFrame(r)}
