(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const r of n.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function i(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(s){if(s.ep)return;s.ep=!0;const n=i(s);fetch(s.href,n)}})();const b={title:"GuardianOps — kur pazūd nauda: uzkopšana, restorāni, viesnīcas",nav:{niches:"Nozares",how:"Kā strādā",pricing:"Pilots un cena",faq:"Jautājumi",cta:"Pieprasīt demo"},hero:{kicker:"Rīga. Meklējam pirmo uzņēmumu pilotam",h1a:"Darba netrūkst.",h1b:"Bet mēneša beigās naudas mazāk, nekā gaidījāt",lead:"Pieteikums vakarā atnāca WhatsApp, atbildējāt tikai no rīta. Pavadzīme guļ mapē, bet ķīmija beigusies pašā nepiemērotākajā brīdī. GuardianOps to visu saliek vienā vietā — uzkopšanai, restorānam un viesnīcai — un parāda, kur nauda palika.",cta:"Pieprasīt demo",cta2:"Kā tas strādā",note:"Nekas nav jāparaksta · Parādīsim jūsu telefonā · Atbildēsim paši, nevis pārdošanas nodaļa",scroll:"Pavadzīme → noliktava → atskaite",moneyLabel:"Jūsu nauda pēdējās 30 dienās",moneyValue:"2 915 €",moneyDelta:"−43%",moneySub:"palika pāri pēc visiem izdevumiem. Pirms mēneša bija vairāk",holesLabel:"Atrasti caurumi",holesValue:"1 187 €",holesSub:"pieteikumi bez atbildes, objekti mīnusā, tukšas stundas",invoiceTitle:"Pavadzīme Nr. 114",invoiceRows:[["Grīdas ķīmija","4 kannas"],["Cimdi M","10 iepakojumi"],["Kafijas pupiņas","6 kg"]],invoiceTotal:"Kopā 186 €",chipShortage:"Iztrūkums −64 €",chipStock:"Noliktava atjaunojās",chipReport:"Īpašnieka atskaite"},how:{h:"Kā tas strādā, pa soļiem",p:"Viena diena uzņēmumā — no klienta ziņas vakarā līdz skaitļiem, kurus īpašnieks redz no rīta.",steps:[["Klients uzrakstīja vakarā","Pieteikums uzreiz ir sarakstā, nevis pazūd WhatsApp. Atbildējāt pēc četrām minūtēm — klients palika pie jums."],["Piegādātājs atveda preci","Pavadzīmi nofotografējāt — atlikumi paši atjaunojās. Nav jāpārraksta papīri vakarā Excel."],["Inventarizācija bez minēšanas","Darbinieks saskaita, neredzot uzskaites atlikumu. Starpība un iztrūkums eiro redzami uzreiz."],["Īpašnieks atver telefonu","Cik palika pāri un kur pazuda pārējais. Nevis mēneša beigās, bet tajā pašā dienā, kad vēl var ko glābt."]]},niches:{h:"Ar ko mēs strādājam",p:"Uzkopšana, restorāni un viesnīcas. Darbs katram savs, bet bēda viena: viss turas īpašnieka galvā, mapē ar pavadzīmēm un WhatsApp sarakstēs.",items:[{name:"Uzkopšana",text:"Pieteikumi, grafiks pa objektiem, ķīmija un cimdi — kas beidzas, redzams pirms objekta, nevis objektā.",img:"cleaning"},{name:"Restorāns un kafejnīca",text:"Pavadzīmes no foto, virtuves un bāra atlikumi, norakstīšana un iztrūkums pa pozīcijām, nevis mēneša beigās.",img:"restaurant"},{name:"Viesnīca un viesu nams",text:"Numuri, veļa, dvieļi, ķīmija un minibārs. Kas trūkst un kurā numurā — redzams uzreiz.",img:"hotel"}]},pricing:{h:"Pilots un cena",p:"Sākam ar bezmaksas pilotu uz 30 dienām: paskatāties savus skaitļus un tikai tad izlemjat, kurš tarifs ir jūsējais.",per:"/ mēnesī",write:"Rakstiet mums",recommended:"Iesakām",plans:[{name:"Basic",price:"€49",text:"Nelielai komandai, kurai vajag kārtību pieteikumos un grafikā.",feats:["Pieteikumi no e-pasta un WhatsApp","Grafiks un kurš ir brīvs","Līdz 10 darbiniekiem"]},{name:"Pro",price:"€99",text:"Ja gribat redzēt arī noliktavu, iztrūkumus un naudu.",feats:["Viss no Basic","Pavadzīmes no foto un caur botu","Noliktava un atlikumi","Aklā inventarizācija","Īpašnieka nauda vienā ekrānā","Guardian, kurš atbild uz jautājumiem"]},{name:"Business",price:"€199",text:"Ja objektu ir vairāki un komanda aug.",feats:["Viss no Pro","Vairāki objekti","Bez darbinieku limita","Prioritārs atbalsts"]}],pilot:"Pilots 30 dienas — bez maksas. Iestatīšana €149 vienreizēji, pirmajiem trim klientiem — bez maksas."},faq:{h:"Ko parasti jautā",items:[["Mums viss ir Excel un WhatsApp. Tā ir problēma?","Nē, tā ir parastā situācija. GuardianOps saliek to vienā vietā, lai nekas nepazūd sarakstēs un mapēs."],["Vai jāmaina kasē esošā sistēma?","Nē. GuardianOps nav jauna kase, bet īpašnieka skats pār esošo darbu: pavadzīmes, noliktava, iztrūkumi un nauda."],["Kas notiek pēc pilota?","Pēc 30 dienām paši izlemjat. Ja labumu neredzēsiet — šķirsimies, un viss."]]},contact:{h:"Paņemsim vienu uzņēmumu Rīgā uz 30 dienām",p:"Nevis desmit uzreiz. Vienu. Mēs gribam paši tikt skaidrībā ar jūsu darbu, nevis atsūtīt instrukcijas un pazust.",write:"Rakstiet mums"},footer:"GuardianOps · Rīga"},w={title:"GuardianOps — куда уходят деньги: клининг, рестораны, отели",nav:{niches:"Отрасли",how:"Как работает",pricing:"Пилот и цена",faq:"Вопросы",cta:"Запросить демо"},hero:{kicker:"Рига. Ищем первую компанию для пилота",h1a:"Работы хватает.",h1b:"А в конце месяца денег меньше, чем ждали",lead:"Заявка вечером пришла в WhatsApp, ответили только утром. Накладная лежит в папке, а химия закончилась в самый неподходящий момент. GuardianOps собирает всё в одном месте — для клининга, ресторана и отеля — и показывает, где остались деньги.",cta:"Запросить демо",cta2:"Как это работает",note:"Ничего подписывать не надо · Покажем в вашем телефоне · Ответим сами, а не отдел продаж",scroll:"Накладная → склад → отчёт",moneyLabel:"Ваши деньги за последние 30 дней",moneyValue:"2 915 €",moneyDelta:"−43%",moneySub:"осталось после всех расходов. Месяц назад было больше",holesLabel:"Найдено дыр",holesValue:"1 187 €",holesSub:"заявки без ответа, объекты в минусе, пустые часы",invoiceTitle:"Накладная № 114",invoiceRows:[["Химия для пола","4 канистры"],["Перчатки M","10 упаковок"],["Кофейные зёрна","6 кг"]],invoiceTotal:"Итого 186 €",chipShortage:"Недостача −64 €",chipStock:"Склад обновился",chipReport:"Отчёт владельца"},how:{h:"Как это работает, по шагам",p:"Один день компании — от вечернего сообщения клиента до цифр, которые владелец видит утром.",steps:[["Клиент написал вечером","Заявка сразу в списке, а не теряется в WhatsApp. Ответили через четыре минуты — клиент остался с вами."],["Поставщик привёз товар","Сфотографировали накладную — остатки обновились сами. Вечером ничего переписывать в Excel не надо."],["Инвентаризация без подгонки","Сотрудник считает, не видя учётный остаток. Разница и недостача в евро видны сразу."],["Владелец открывает телефон","Сколько осталось и куда делось остальное. Не в конце месяца, а в тот же день, когда ещё можно что-то спасти."]]},niches:{h:"С кем мы работаем",p:"Клининг, рестораны и отели. Работа у каждого своя, а беда одна: всё держится на голове владельца, папке с накладными и переписках в WhatsApp.",items:[{name:"Клининг",text:"Заявки, график по объектам, химия и перчатки — что заканчивается, видно до объекта, а не на объекте.",img:"cleaning"},{name:"Ресторан и кафе",text:"Накладные по фото, остатки кухни и бара, списания и недостача по позициям, а не в конце месяца.",img:"restaurant"},{name:"Отель и гостевой дом",text:"Номера, бельё, полотенца, химия и мини-бар. Чего не хватает и в каком номере — видно сразу.",img:"hotel"}]},pricing:{h:"Пилот и цена",p:"Начинаем с бесплатного пилота на 30 дней: посмотрите свои цифры и только потом решите, какой тариф ваш.",per:"/ месяц",write:"Напишите нам",recommended:"Рекомендуем",plans:[{name:"Basic",price:"€49",text:"Небольшой команде, которой нужен порядок в заявках и графике.",feats:["Заявки из почты и WhatsApp","График и кто свободен","Сотрудники — до 10 человек"]},{name:"Pro",price:"€99",text:"Если хотите видеть ещё склад, недостачи и деньги.",feats:["Всё из Basic","Накладные по фото и через бот","Склад и остатки","Слепая инвентаризация","Деньги владельца на одном экране","Guardian, который отвечает на вопросы"]},{name:"Business",price:"€199",text:"Если объектов несколько и команда растёт.",feats:["Всё из Pro","Несколько объектов","Без лимита сотрудников","Приоритетная поддержка"]}],pilot:"Пилот 30 дней — бесплатно. Настройка €149 один раз, первым трём клиентам — бесплатно."},faq:{h:"Что обычно спрашивают",items:[["У нас всё в Excel и WhatsApp. Это проблема?","Нет, это обычная ситуация. GuardianOps собирает всё в одном месте, чтобы ничего не терялось в переписках и папках."],["Надо менять кассовую систему?","Нет. GuardianOps — не новая касса, а взгляд владельца поверх существующей работы: накладные, склад, недостачи и деньги."],["Что после пилота?","Через 30 дней решаете сами. Если пользы не увидите — разойдёмся, и всё."]]},contact:{h:"Возьмём одну компанию в Риге на 30 дней",p:"Не десять сразу. Одну. Мы хотим сами разобраться в вашей работе, а не прислать инструкции и исчезнуть.",write:"Напишите нам"},footer:"GuardianOps · Рига"},y={title:"GuardianOps — where the money goes: cleaning, restaurants, hotels",nav:{niches:"Industries",how:"How it works",pricing:"Pilot & pricing",faq:"Questions",cta:"Request a demo"},hero:{kicker:"Riga. Looking for our first pilot company",h1a:"There is plenty of work.",h1b:"But at month end there is less money than you expected",lead:"An enquiry came in on WhatsApp in the evening, you replied in the morning. The delivery note sits in a folder, and the chemicals ran out at the worst moment. GuardianOps puts it all in one place — for cleaning, restaurants and hotels — and shows where the money went.",cta:"Request a demo",cta2:"How it works",note:"Nothing to sign · We will show it on your phone · We reply ourselves, not a sales department",scroll:"Delivery note → stock → report",moneyLabel:"Your money in the last 30 days",moneyValue:"€2,915",moneyDelta:"−43%",moneySub:"left after all expenses. A month ago there was more",holesLabel:"Leaks found",holesValue:"€1,187",holesSub:"unanswered enquiries, jobs in the red, empty hours",invoiceTitle:"Delivery note No. 114",invoiceRows:[["Floor chemicals","4 canisters"],["Gloves M","10 packs"],["Coffee beans","6 kg"]],invoiceTotal:"Total €186",chipShortage:"Shortage −€64",chipStock:"Stock updated",chipReport:"Owner report"},how:{h:"How it works, step by step",p:"One day in the company — from the client message in the evening to the numbers the owner sees in the morning.",steps:[["The client wrote in the evening","The enquiry is in the list at once, not lost in WhatsApp. You replied in four minutes — the client stayed with you."],["The supplier delivered","You photographed the delivery note — stock updated itself. Nothing to retype into Excel in the evening."],["Stocktaking without fitting","The employee counts without seeing the book balance. The difference and the shortage in euros show at once."],["The owner opens the phone","How much is left and where the rest went. Not at month end, but the same day, while something can still be saved."]]},niches:{h:"Who we work with",p:"Cleaning, restaurants and hotels. The work differs, the trouble is the same: everything lives in the owner head, a folder of delivery notes and WhatsApp threads.",items:[{name:"Cleaning",text:"Enquiries, schedule by site, chemicals and gloves — what is running out shows before the site, not at the site.",img:"cleaning"},{name:"Restaurant and café",text:"Delivery notes by photo, kitchen and bar stock, write-offs and shortage by item, not at month end.",img:"restaurant"},{name:"Hotel and guest house",text:"Rooms, linen, towels, chemicals and the minibar. What is missing and in which room — visible at once.",img:"hotel"}]},pricing:{h:"Pilot and pricing",p:"We start with a free 30-day pilot: look at your own numbers first, then decide which plan is yours.",per:"/ month",write:"Write to us",recommended:"Recommended",plans:[{name:"Basic",price:"€49",text:"For a small team that needs order in enquiries and scheduling.",feats:["Enquiries from email and WhatsApp","Schedule and who is free","Up to 10 employees"]},{name:"Pro",price:"€99",text:"If you also want stock, shortages and money.",feats:["Everything in Basic","Delivery notes by photo and bot","Stock and balances","Blind stocktaking","Owner money on one screen","Guardian that answers questions"]},{name:"Business",price:"€199",text:"If you have several sites and the team is growing.",feats:["Everything in Pro","Several sites","No employee limit","Priority support"]}],pilot:"30-day pilot — free. Setup €149 one-time, free for the first three clients."},faq:{h:"What people usually ask",items:[["Everything is in Excel and WhatsApp. Is that a problem?","No, that is the usual situation. GuardianOps puts it in one place so nothing gets lost in threads and folders."],["Do we have to replace our till system?","No. GuardianOps is not a new till, it is the owner view over the existing work: delivery notes, stock, shortages and money."],["What happens after the pilot?","After 30 days you decide. If you see no benefit, we part ways, that is all."]]},contact:{h:"We will take one company in Riga for 30 days",p:"Not ten at once. One. We want to understand your work ourselves, not send instructions and disappear.",write:"Write to us"},footer:"GuardianOps · Riga"},$={lv:b,ru:w,en:y},v=new URLSearchParams(location.search),h=v.has("static"),z=v.has("debug"),k=matchMedia("(prefers-reduced-motion: reduce)").matches;!h&&!k&&document.documentElement.classList.add("anim");h&&document.documentElement.classList.add("static");const l="guardianops.lv@gmail.com",m=document.getElementById("app");function j(){const e=localStorage.getItem("go-lang");if(e==="lv"||e==="ru"||e==="en")return e;const t=navigator.language.toLowerCase();return t.startsWith("ru")?"ru":(t.startsWith("lv"),"lv")}let p=j();const a=e=>e.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function g(){const e=$[p];document.documentElement.lang=p,document.title=e.title,m.innerHTML=`
  <header class="top">
    <a class="brand" href="#top" aria-label="GuardianOps">
      <span class="mark"><i class="g"></i><i class="b"></i><i class="r"></i></span>
      <span class="word">Guardian<b>Ops</b></span>
    </a>
    <nav class="nav">
      <a href="#niches">${a(e.nav.niches)}</a>
      <a href="#how">${a(e.nav.how)}</a>
      <a href="#pricing">${a(e.nav.pricing)}</a>
      <a href="#faq">${a(e.nav.faq)}</a>
    </nav>
    <div class="langs" role="group" aria-label="Language">
      ${["lv","ru","en"].map(t=>`<button data-lang="${t}" class="${t===p?"on":""}">${t.toUpperCase()}</button>`).join("")}
    </div>
    <a class="btn btn-small" href="#contact">${a(e.nav.cta)}</a>
  </header>

  <main id="top">
    <section class="hero" id="hero">
        <div class="hero-copy">
          <p class="kicker"><span class="dot g"></span><span class="dot b"></span><span class="dot r"></span>${a(e.hero.kicker)}</p>
          <h1>${a(e.hero.h1a)}<br /><span>${a(e.hero.h1b)}</span></h1>
          <p class="lead">${a(e.hero.lead)}</p>
          <div class="cta-row">
            <a class="btn" href="#contact">${a(e.hero.cta)}</a>
            <a class="btn btn-ghost" href="#how">${a(e.hero.cta2)}</a>
          </div>
          <p class="note">${a(e.hero.note)}</p>
          <p class="scroll-hint">${a(e.hero.scroll)} ↓</p>
        </div>

        <div class="stage" aria-hidden="true">
          <div class="money-card">
            <p class="mc-label">${a(e.hero.moneyLabel)}</p>
            <p class="mc-value">${a(e.hero.moneyValue)} <em>${a(e.hero.moneyDelta)}</em></p>
            <p class="mc-sub">${a(e.hero.moneySub)}</p>
            <div class="mc-holes">
              <span>${a(e.hero.holesLabel)}</span>
              <b>${a(e.hero.holesValue)}</b>
              <small>${a(e.hero.holesSub)}</small>
            </div>
          </div>

          <div class="invoice">
            <p class="inv-title">${a(e.hero.invoiceTitle)}</p>
            ${e.hero.invoiceRows.map(([t,i])=>`<p class="inv-row"><span>${a(t)}</span><span>${a(i)}</span></p>`).join("")}
            <p class="inv-total">${a(e.hero.invoiceTotal)}</p>
            <p class="inv-stamp">GuardianOps</p>
          </div>

          <div class="chip chip-stock">${a(e.hero.chipStock)}</div>
          <div class="chip chip-shortage">${a(e.hero.chipShortage)}</div>
          <div class="chip chip-report">${a(e.hero.chipReport)}</div>
        </div>
    </section>

    <section class="section" id="how">
      <h2>${a(e.how.h)}</h2>
      <p class="section-lead">${a(e.how.p)}</p>
      <div class="steps">
        ${e.how.steps.map(([t,i],o)=>`<article class="card step reveal"><span class="step-n">${o+1}</span><h3>${a(t)}</h3><p>${a(i)}</p></article>`).join("")}
      </div>
    </section>

    <section class="section" id="niches">
      <h2>${a(e.niches.h)}</h2>
      <p class="section-lead">${a(e.niches.p)}</p>
      <div class="niches">
        ${e.niches.items.map((t,i)=>`
        <article class="card niche reveal">
          <img src="img/${t.img}-640.svg" srcset="img/${t.img}-640.svg 640w, img/${t.img}-960.svg 960w"
               sizes="(max-width: 760px) 92vw, 400px" width="960" height="640" loading="lazy" decoding="async" alt="${a(t.name)}" />
          <span class="niche-bar ${["g","b","r"][i]}"></span>
          <h3>${a(t.name)}</h3><p>${a(t.text)}</p>
        </article>`).join("")}
      </div>
    </section>

    <section class="section" id="pricing">
      <h2>${a(e.pricing.h)}</h2>
      <p class="section-lead">${a(e.pricing.p)}</p>
      <div class="plans">
        ${e.pricing.plans.map((t,i)=>`
        <article class="card plan reveal ${i===1?"plan-main":""}">
          ${i===1?`<span class="plan-tag">${a(e.pricing.recommended)}</span>`:""}
          <h3>${a(t.name)}</h3>
          <p class="price">${a(t.price)} <small>${a(e.pricing.per)}</small></p>
          <p>${a(t.text)}</p>
          <ul>${t.feats.map(o=>`<li>${a(o)}</li>`).join("")}</ul>
          <a class="btn ${i===1?"":"btn-ghost"}" href="mailto:${l}?subject=${encodeURIComponent("GuardianOps "+t.name)}">${a(e.pricing.write)}</a>
        </article>`).join("")}
      </div>
      <p class="pilot-line">${a(e.pricing.pilot)}</p>
    </section>

    <section class="section" id="faq">
      <h2>${a(e.faq.h)}</h2>
      <div class="faq">
        ${e.faq.items.map(([t,i])=>`<details class="card reveal"><summary>${a(t)}</summary><p>${a(i)}</p></details>`).join("")}
      </div>
    </section>

    <section class="section contact" id="contact">
      <h2>${a(e.contact.h)}</h2>
      <p class="section-lead">${a(e.contact.p)}</p>
      <a class="btn btn-big" href="mailto:${l}?subject=${encodeURIComponent("GuardianOps — demo")}">${a(e.contact.write)}</a>
      <p class="note"><a href="mailto:${l}">${l}</a></p>
    </section>
  </main>

  <footer class="footer">
    <span class="mark small"><i class="g"></i><i class="b"></i><i class="r"></i></span>
    <span>${a(e.footer)}</span>
    <a href="mailto:${l}">${l}</a>
  </footer>`,m.querySelectorAll("[data-lang]").forEach(t=>{t.addEventListener("click",()=>{p=t.dataset.lang,localStorage.setItem("go-lang",p),g(),window.scrollTo(0,0)})}),P()}function P(){if(h||k)return;const e=new IntersectionObserver(t=>{for(const i of t)i.isIntersecting&&(i.target.classList.add("play"),e.unobserve(i.target))},{threshold:.25});m.querySelectorAll(".stage, .reveal").forEach(t=>e.observe(t))}function x(){if(!z)return;const e=document.createElement("div");e.className="debug-box",e.textContent="FPS …",document.body.appendChild(e);let t=performance.now(),i=0,o=0,s=0,n=0,r=0;const d=u=>{const c=u-t;if(t=u,c<1e3&&(s++,n+=c,c>i&&(i=c),c>50&&o++),u-r>500&&s>0){r=u;const f=Math.round(1e3/(n/s));e.textContent=`FPS ${f} · worst ${Math.round(i)} ms · long ${o}`,s=0,n=0}requestAnimationFrame(d)};requestAnimationFrame(d),e.addEventListener("click",()=>{i=0,o=0})}g();x();
