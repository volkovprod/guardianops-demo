(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const o of t)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function s(t){const o={};return t.integrity&&(o.integrity=t.integrity),t.referrerPolicy&&(o.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?o.credentials="include":t.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(t){if(t.ep)return;t.ep=!0;const o=s(t);fetch(t.href,o)}})();const f={title:"GuardianOps — kur pazūd nauda: uzkopšana, restorāni, viesnīcas",nav:{niches:"Nozares",how:"Kā strādā",pricing:"Pilots un cena",faq:"Jautājumi",cta:"Pieprasīt demo"},hero:{kicker:"Rīga. Meklējam pirmo uzņēmumu pilotam",h1a:"Darba netrūkst.",h1b:"Bet mēneša beigās naudas mazāk, nekā gaidījāt",lead:"Pieteikums vakarā atnāca WhatsApp, atbildējāt tikai no rīta. Pavadzīme guļ mapē, bet ķīmija beigusies pašā nepiemērotākajā brīdī. GuardianOps to visu saliek vienā vietā — uzkopšanai, restorānam un viesnīcai — un parāda, kur nauda palika.",cta:"Pieprasīt demo",cta2:"Kā tas strādā",note:"Nekas nav jāparaksta · Parādīsim jūsu telefonā · Atbildēsim paši, nevis pārdošanas nodaļa",scroll:"Pavadzīme → noliktava → atskaite",moneyLabel:"Jūsu nauda pēdējās 30 dienās",moneyValue:"2 915 €",moneyDelta:"−43%",moneySub:"palika pāri pēc visiem izdevumiem. Pirms mēneša bija vairāk",holesLabel:"Atrasti caurumi",holesValue:"1 187 €",holesSub:"pieteikumi bez atbildes, objekti mīnusā, tukšas stundas",invoiceTitle:"Pavadzīme Nr. 114",invoiceRows:[["Grīdas ķīmija","4 kannas"],["Cimdi M","10 iepakojumi"],["Kafijas pupiņas","6 kg"]],invoiceTotal:"Kopā 186 €",chipShortage:"Iztrūkums −64 €",chipStock:"Noliktava atjaunojās",chipReport:"Īpašnieka atskaite"},scenes:{invoice:{kicker:"Pavadzīme → noliktava",h:"Pavadzīme atbrauca — noliktava jau atjaunojusies",p:"Darbinieks nofotografē pavadzīmi lietotnē vai nosūta Telegram botam. Prece pati nostājas atlikumos: vadītājam nekas nav jāpārbauda un jāpārraksta.",points:["Foto vai bots — kā darbiniekam ērtāk","Atlikumi mainās tikai no pavadzīmēm, norakstīšanas un inventarizācijas","Vakarā neviens nepārraksta papīrus Excel"],docTitle:"Pavadzīme Nr. 128",docRows:[["Sarkanvīns","12 pudeles"],["Kafijas pupiņas","6 kg"],["Grīdas ķīmija","4 kannas"]],docTotal:"Kopā 214 €",stockTitle:"Noliktava pēc pavadzīmes",stockRows:[["Sarkanvīns","24 → 36 pudeles","+12"],["Kafijas pupiņas","9 → 15 kg","+6"],["Grīdas ķīmija","2 → 6 kannas","+4"]],chip:"Atlikumi atjaunojās paši"},blind:{kicker:"Aklā inventarizācija",h:"Darbinieks skaita aklām. Ciparu pielāgot nevar",p:"Darbinieks redz tikai plauktu un ievada, cik saskaitīja. Uzskaites atlikumu viņam nerāda — ne pirms, ne pēc nosūtīšanas. Starpību eiro redz īpašnieks un vadītājs.",points:["Uzskaites cipars darbiniekam ir aizklāts","Iztrūkums tiek skaitīts uzreiz un eiro","Vadītājs slēdz inventarizāciju — atlikums kļūst par patiesību"],empTitle:"Darbinieks skaita",empRows:[["Sarkanvīns","saskaitīja 31"],["Kafijas pupiņas","saskaitīja 14 kg"]],shutter:"uzskaites atlikums aizklāts",send:"Nosūtīt skaitīšanu",ownTitle:"Redz īpašnieks",ownRows:[["Sarkanvīns pēc uzskaites","36 pudeles"],["Saskaitīja","31 pudele"]],shortageLabel:"Iztrūkums",shortageValue:"−64 €"},losses:{kicker:"Kur palika",h:"Promo, bojājums un iztrūkums nav viena kaudze",p:"GuardianOps atdala, kur prece palika. Parastais patēriņš un promo ir uzņēmuma darbs, nevis zādzība. Atsevišķi paliek tikai tas, ko neviens nav izskaidrojis.",points:["Promo norakstās ar ieņēmumiem €0 un nekad nav iztrūkums","Korekcijas — tikai vadītājs, ar iemeslu un žurnālu","Īpašnieks tikai skatās: skaitļus maina darbinieki un vadītājs"],lanes:[{name:"Parastais patēriņš",sub:"pārdots un izlietots pēc normām",value:"4 820 €"},{name:"Promo",sub:"cienājām viesus, ieņēmumi €0 — nav iztrūkums",value:"212 €"},{name:"Bojājums un plīsums",sub:"norakstīts ar iemeslu",value:"96 €"},{name:"Korekcijas",sub:"vadītājs, ar iemeslu, žurnālā",value:"3 ieraksti"}],badName:"Neizskaidrots iztrūkums",badSub:"tas, par ko jāprasa",badValue:"−64 €"},report:{kicker:"Īpašnieka atskaite",h:"Mēneša beigās — viena atskaite, nevis papīru mape",p:"Zaudējumi periodā, piegādātāju cenu kāpums un pavadzīmju dublikāti — vienā ekrānā. Pēc pilota tā pati atskaite parādīs, vai GuardianOps pie jums atmaksājās.",points:["Piegādātāju cenas aug — redzams pa katrai pozīcijai","Pavadzīmju dublikātus divreiz neapmaksā","Dati grāmatvedim gatavi; deklarācijas paliek viņa ziņā"],cardTitle:"Atskaite par 30 dienām",rows:[["Zaudējumi periodā","1 187 €"],["Piegādātāju cenu kāpums","+12% · 6 pozīcijas"],["Atrasti pavadzīmju dublikāti","2"],["Pilots: atrasti caurumi","1 187 € pie tarifa €99"]],stamp:"Pilota atskaite"}},niches:{h:"Ar ko mēs strādājam",p:"Uzkopšana, restorāni un viesnīcas. Darbs katram savs, bet bēda viena: viss turas īpašnieka galvā, mapē ar pavadzīmēm un WhatsApp sarakstēs.",items:[{name:"Uzkopšana",scenario:"Vakarā pieteikums WhatsApp — no rīta grafiks pa objektiem un ķīmija saskaitīta.",list:["Pieteikumi un kurš tiem atbildējis","Grafiks un aizvietotāji bez zvaniem visiem pēc kārtas","Ķīmija pa objektiem: patēriņš un iztrūkums eiro"],img:"cleaning"},{name:"Restorāns un kafejnīca",scenario:"No rīta pavadzīme no foto — vakarā redzams, kas aizgāja promo un kas pazuda.",list:["Bārs un virtuve: atlikumi bez vakara pārrakstīšanas","Promo norakstās ar ieņēmumiem €0, nevis iztrūkumā","Aklā bāra un virtuves inventarizācija"],img:"restaurant"},{name:"Viesnīca un viesu nams",scenario:"Viesi izbrauc divpadsmitos, jaunie iebrauc divos — veļa un ķīmija saskaitīta pirms iebraukšanas.",list:["Veļa un dvieļi pa numuriem","Ķīmija un patēriņa preces: kas beidzas","Minibārs: iztrūkums pa numuram, nevis «kaut kur»"],img:"hotel"}]},pricing:{h:"Pilots un cena",p:"Sākam ar bezmaksas pilotu uz 30 dienām: paskatāties savus skaitļus un tikai tad izlemjat, kurš tarifs ir jūsējais.",per:"/ mēnesī",write:"Rakstiet mums",recommended:"Iesakām",plans:[{name:"Basic",price:"€49",text:"Nelielai komandai, kurai vajag kārtību pieteikumos un grafikā.",feats:["Pieteikumi no e-pasta un WhatsApp","Grafiks un kurš ir brīvs","Līdz 10 darbiniekiem"]},{name:"Pro",price:"€99",text:"Ja gribat redzēt arī noliktavu, iztrūkumus un naudu.",feats:["Viss no Basic","Pavadzīmes no foto un caur botu","Noliktava un atlikumi","Aklā inventarizācija","Īpašnieka nauda vienā ekrānā","Guardian, kurš atbild uz jautājumiem"]},{name:"Business",price:"€199",text:"Ja objektu ir vairāki un komanda aug.",feats:["Viss no Pro","Vairāki objekti","Bez darbinieku limita","Prioritārs atbalsts"]}],pilot:"Pilots 30 dienas — bez maksas. Iestatīšana €149 vienreizēji, pirmajiem trim klientiem — bez maksas."},faq:{h:"Ko parasti jautā",items:[["Mums viss ir Excel un WhatsApp. Tā ir problēma?","Nē, tā ir parastā situācija. GuardianOps saliek to vienā vietā, lai nekas nepazūd sarakstēs un mapēs."],["Vai jāmaina kasē vai viesnīcas sistēma?","Nē. GuardianOps nav jauna kase un nav viesnīcas sistēma, bet īpašnieka skats pār esošo darbu: pavadzīmes, noliktava, iztrūkumi un nauda."],["Vai GuardianOps aizvietos grāmatvedi?","Rutīnu — jā: pavadzīmes, atlikumi, norakstīšana un iztrūkumi savāksies paši, grāmatvedis saņems gatavus datus. Deklarācijas, algu un atbildību VID priekšā mēs neņemam — tas ir licencēta grāmatveža darbs."],["Kas notiek pēc pilota?","Pēc 30 dienām paši izlemjat. Ja labumu neredzēsiet — šķirsimies, un viss."]]},contact:{h:"Paņemsim vienu uzņēmumu Rīgā uz 30 dienām",p:"Nevis desmit uzreiz. Vienu. Mēs gribam paši tikt skaidrībā ar jūsu darbu, nevis atsūtīt instrukcijas un pazust.",write:"Rakstiet mums",fName:"Jūsu vārds",fContact:"Telefons vai e-pasts",fType:"Kas jums ir",fTypes:["Uzkopšana","Restorāns vai kafejnīca","Viesnīca vai viesu nams","Cits"],fMsg:"Divās vārdos par jūsu darbu (nav obligāti)",fNote:"Poga atvērs jūsu pastu ar gatavu vēstuli — nosūtiet to, un mēs atbildēsim paši.",subject:"GuardianOps — pilots"},footer:"GuardianOps · Rīga"},y={title:"GuardianOps — куда уходят деньги: клининг, рестораны, отели",nav:{niches:"Отрасли",how:"Как работает",pricing:"Пилот и цена",faq:"Вопросы",cta:"Запросить демо"},hero:{kicker:"Рига. Ищем первую компанию для пилота",h1a:"Работы хватает.",h1b:"А в конце месяца денег меньше, чем ждали",lead:"Заявка вечером пришла в WhatsApp, ответили только утром. Накладная лежит в папке, а химия закончилась в самый неподходящий момент. GuardianOps собирает всё в одном месте — для клининга, ресторана и отеля — и показывает, где остались деньги.",cta:"Запросить демо",cta2:"Как это работает",note:"Ничего подписывать не надо · Покажем в вашем телефоне · Ответим сами, а не отдел продаж",scroll:"Накладная → склад → отчёт",moneyLabel:"Ваши деньги за последние 30 дней",moneyValue:"2 915 €",moneyDelta:"−43%",moneySub:"осталось после всех расходов. Месяц назад было больше",holesLabel:"Найдено дыр",holesValue:"1 187 €",holesSub:"заявки без ответа, объекты в минусе, пустые часы",invoiceTitle:"Накладная № 114",invoiceRows:[["Химия для пола","4 канистры"],["Перчатки M","10 упаковок"],["Кофейные зёрна","6 кг"]],invoiceTotal:"Итого 186 €",chipShortage:"Недостача −64 €",chipStock:"Склад обновился",chipReport:"Отчёт владельца"},scenes:{invoice:{kicker:"Накладная → склад",h:"Накладная приехала — склад уже обновился",p:"Сотрудник фотографирует накладную в приложении или отправляет в Telegram-бот. Товар сам встаёт на остатки: менеджеру проверять и переписывать ничего не надо.",points:["Фото или бот — как удобнее сотруднику","Остатки меняются только от накладных, списаний и инвентаризации","Вечером никто не переписывает бумаги в Excel"],docTitle:"Накладная № 128",docRows:[["Вино красное","12 бутылок"],["Кофейные зёрна","6 кг"],["Химия для пола","4 канистры"]],docTotal:"Итого 214 €",stockTitle:"Склад после накладной",stockRows:[["Вино красное","24 → 36 бутылок","+12"],["Кофейные зёрна","9 → 15 кг","+6"],["Химия для пола","2 → 6 канистр","+4"]],chip:"Остатки обновились сами"},blind:{kicker:"Слепая инвентаризация",h:"Сотрудник считает вслепую. Подогнать цифру нельзя",p:"Сотрудник видит только полку и вводит, сколько насчитал. Учётный остаток ему не показывают — ни до, ни после отправки. Разницу в евро видит владелец и менеджер.",points:["Учётная цифра закрыта от сотрудника","Недостача считается сразу и в евро","Менеджер закрывает инвентаризацию — остаток становится правдой"],empTitle:"Сотрудник считает",empRows:[["Вино красное","насчитал 31"],["Кофейные зёрна","насчитал 14 кг"]],shutter:"учётный остаток скрыт",send:"Отправить подсчёт",ownTitle:"Видит владелец",ownRows:[["Вино по учёту","36 бутылок"],["Насчитали","31 бутылку"]],shortageLabel:"Недостача",shortageValue:"−64 €"},losses:{kicker:"Куда ушло",h:"Промо, порча и недостача — не одна куча",p:"GuardianOps разделяет, куда делся товар. Обычная трата и промо — это работа бизнеса, а не кража. Отдельно остаётся только то, что никто не объяснил.",points:["Промо списывается с выручкой €0 и никогда не недостача","Корректировки — только менеджер, с причиной и в журнал","Владелец только смотрит: цифры меняют сотрудники и менеджер"],lanes:[{name:"Обычная трата",sub:"продано и использовано по нормам",value:"4 820 €"},{name:"Промо",sub:"угостили гостей, выручка €0 — не недостача",value:"212 €"},{name:"Порча и бой",sub:"списано с причиной",value:"96 €"},{name:"Корректировки",sub:"менеджер, с причиной, в журнале",value:"3 записи"}],badName:"Необъяснённая недостача",badSub:"то, за что надо спросить",badValue:"−64 €"},report:{kicker:"Отчёт владельца",h:"В конце месяца — один отчёт, а не папка бумаг",p:"Потери за период, рост цен поставщиков и дубли накладных — на одном экране. После пилота такой же отчёт покажет, окупился ли GuardianOps именно у вас.",points:["Цены поставщиков растут — видно по каждой позиции","Дубли накладных не оплачиваются дважды","Данные для бухгалтера готовы; декларации остаются за ним"],cardTitle:"Отчёт за 30 дней",rows:[["Потери за период","1 187 €"],["Рост цен поставщиков","+12% · 6 позиций"],["Дублей накладных найдено","2"],["Пилот: найдено дыр","1 187 € при тарифе €99"]],stamp:"Пилотный отчёт"}},niches:{h:"С кем мы работаем",p:"Клининг, рестораны и отели. Работа у каждого своя, а беда одна: всё держится на голове владельца, папке с накладными и переписках в WhatsApp.",items:[{name:"Клининг",scenario:"Вечером заявка в WhatsApp — утром график по объектам и химия посчитана.",list:["Заявки и кто на них ответил","График и замены без звонков всем подряд","Химия по объектам: расход и недостача в евро"],img:"cleaning"},{name:"Ресторан и кафе",scenario:"Утром накладная по фото — вечером видно, что ушло в промо, а что пропало.",list:["Бар и кухня: остатки без вечерних переписываний","Промо списывается с выручкой €0, не в недостачу","Слепая инвентаризация бара и кухни"],img:"restaurant"},{name:"Отель и гостевой дом",scenario:"Гости выехали в двенадцать, новые в два — бельё и химия посчитаны до заезда.",list:["Бельё и полотенца по номерам","Химия и расходники: что заканчивается","Мини-бар: недостача по номеру, а не «где-то»"],img:"hotel"}]},pricing:{h:"Пилот и цена",p:"Начинаем с бесплатного пилота на 30 дней: посмотрите свои цифры и только потом решите, какой тариф ваш.",per:"/ месяц",write:"Напишите нам",recommended:"Рекомендуем",plans:[{name:"Basic",price:"€49",text:"Небольшой команде, которой нужен порядок в заявках и графике.",feats:["Заявки из почты и WhatsApp","График и кто свободен","Сотрудники — до 10 человек"]},{name:"Pro",price:"€99",text:"Если хотите видеть ещё склад, недостачи и деньги.",feats:["Всё из Basic","Накладные по фото и через бот","Склад и остатки","Слепая инвентаризация","Деньги владельца на одном экране","Guardian, который отвечает на вопросы"]},{name:"Business",price:"€199",text:"Если объектов несколько и команда растёт.",feats:["Всё из Pro","Несколько объектов","Без лимита сотрудников","Приоритетная поддержка"]}],pilot:"Пилот 30 дней — бесплатно. Настройка €149 один раз, первым трём клиентам — бесплатно."},faq:{h:"Что обычно спрашивают",items:[["У нас всё в Excel и WhatsApp. Это проблема?","Нет, это обычная ситуация. GuardianOps собирает всё в одном месте, чтобы ничего не терялось в переписках и папках."],["Надо менять кассовую или отельную систему?","Нет. GuardianOps — не новая касса и не отельная система, а взгляд владельца поверх существующей работы: накладные, склад, недостачи и деньги."],["GuardianOps заменит бухгалтера?","Рутину — да: накладные, остатки, списания и недостачи соберутся сами, бухгалтеру уйдут готовые данные. Декларации, зарплату и ответственность перед VID мы не берём — это работа лицензированного бухгалтера."],["Что после пилота?","Через 30 дней решаете сами. Если пользы не увидите — разойдёмся, и всё."]]},contact:{h:"Возьмём одну компанию в Риге на 30 дней",p:"Не десять сразу. Одну. Мы хотим сами разобраться в вашей работе, а не прислать инструкции и исчезнуть.",write:"Напишите нам",fName:"Ваше имя",fContact:"Телефон или почта",fType:"Что у вас",fTypes:["Клининг","Ресторан или кафе","Отель или гостевой дом","Другое"],fMsg:"Пара слов о вашей работе (не обязательно)",fNote:"Кнопка откроет вашу почту с готовым письмом — отправьте его, и мы ответим сами.",subject:"GuardianOps — пилот"},footer:"GuardianOps · Рига"},w={title:"GuardianOps — where the money goes: cleaning, restaurants, hotels",nav:{niches:"Industries",how:"How it works",pricing:"Pilot & pricing",faq:"Questions",cta:"Request a demo"},hero:{kicker:"Riga. Looking for our first pilot company",h1a:"There is plenty of work.",h1b:"But at month end there is less money than you expected",lead:"An enquiry came in on WhatsApp in the evening, you replied in the morning. The delivery note sits in a folder, and the chemicals ran out at the worst moment. GuardianOps puts it all in one place — for cleaning, restaurants and hotels — and shows where the money went.",cta:"Request a demo",cta2:"How it works",note:"Nothing to sign · We will show it on your phone · We reply ourselves, not a sales department",scroll:"Delivery note → stock → report",moneyLabel:"Your money in the last 30 days",moneyValue:"€2,915",moneyDelta:"−43%",moneySub:"left after all expenses. A month ago there was more",holesLabel:"Leaks found",holesValue:"€1,187",holesSub:"unanswered enquiries, jobs in the red, empty hours",invoiceTitle:"Delivery note No. 114",invoiceRows:[["Floor chemicals","4 canisters"],["Gloves M","10 packs"],["Coffee beans","6 kg"]],invoiceTotal:"Total €186",chipShortage:"Shortage −€64",chipStock:"Stock updated",chipReport:"Owner report"},scenes:{invoice:{kicker:"Delivery note → stock",h:"The delivery arrived — stock is already updated",p:"The employee photographs the delivery note in the app or sends it to the Telegram bot. The goods land in stock by themselves: the manager checks and retypes nothing.",points:["Photo or bot — whichever suits the employee","Stock changes only from delivery notes, write-offs and stocktaking","Nobody retypes paper into Excel in the evening"],docTitle:"Delivery note No. 128",docRows:[["Red wine","12 bottles"],["Coffee beans","6 kg"],["Floor chemicals","4 canisters"]],docTotal:"Total €214",stockTitle:"Stock after the delivery",stockRows:[["Red wine","24 → 36 bottles","+12"],["Coffee beans","9 → 15 kg","+6"],["Floor chemicals","2 → 6 canisters","+4"]],chip:"Stock updated itself"},blind:{kicker:"Blind stocktaking",h:"The employee counts blind. The number cannot be fitted",p:"The employee sees only the shelf and enters what they counted. The book balance is never shown to them — not before, not after sending. The owner and manager see the difference in euros.",points:["The book number is hidden from the employee","The shortage is calculated at once, in euros","The manager closes the count — stock becomes the truth"],empTitle:"Employee counts",empRows:[["Red wine","counted 31"],["Coffee beans","counted 14 kg"]],shutter:"book balance hidden",send:"Send the count",ownTitle:"The owner sees",ownRows:[["Red wine in the books","36 bottles"],["Counted","31 bottles"]],shortageLabel:"Shortage",shortageValue:"−€64"},losses:{kicker:"Where it went",h:"Promo, spoilage and shortage are not one pile",p:"GuardianOps separates where the goods went. Normal use and promo are the business working, not theft. What stays apart is only what nobody explained.",points:["Promo is written off at €0 revenue and is never a shortage","Corrections — manager only, with a reason and a journal","The owner only looks: employees and the manager change the numbers"],lanes:[{name:"Normal use",sub:"sold and used by the norms",value:"€4,820"},{name:"Promo",sub:"treated the guests, revenue €0 — not a shortage",value:"€212"},{name:"Spoilage and breakage",sub:"written off with a reason",value:"€96"},{name:"Corrections",sub:"manager, with a reason, in the journal",value:"3 entries"}],badName:"Unexplained shortage",badSub:"the part to ask about",badValue:"−€64"},report:{kicker:"Owner report",h:"At month end — one report, not a folder of paper",p:"Losses for the period, supplier price growth and duplicate delivery notes — on one screen. After the pilot, the same report shows whether GuardianOps paid for itself at your place.",points:["Supplier prices rising — visible item by item","Duplicate delivery notes are not paid twice","Data for the accountant is ready; declarations stay with them"],cardTitle:"Report for 30 days",rows:[["Losses for the period","€1,187"],["Supplier price growth","+12% · 6 items"],["Duplicate delivery notes found","2"],["Pilot: leaks found","€1,187 on the €99 plan"]],stamp:"Pilot report"}},niches:{h:"Who we work with",p:"Cleaning, restaurants and hotels. The work differs, the trouble is the same: everything lives in the owner head, a folder of delivery notes and WhatsApp threads.",items:[{name:"Cleaning",scenario:"An enquiry on WhatsApp in the evening — by morning the schedule by site is set and chemicals are counted.",list:["Enquiries and who answered them","Schedule and replacements without calling everyone","Chemicals by site: use and shortage in euros"],img:"cleaning"},{name:"Restaurant and café",scenario:"A delivery note by photo in the morning — by evening you see what went to promo and what vanished.",list:["Bar and kitchen stock without evening retyping","Promo written off at €0 revenue, not as shortage","Blind stocktaking for bar and kitchen"],img:"restaurant"},{name:"Hotel and guest house",scenario:"Guests check out at twelve, new ones arrive at two — linen and chemicals are counted before check-in.",list:["Linen and towels by room","Chemicals and consumables: what is running out","Minibar shortage by room, not “somewhere”"],img:"hotel"}]},pricing:{h:"Pilot and pricing",p:"We start with a free 30-day pilot: look at your own numbers first, then decide which plan is yours.",per:"/ month",write:"Write to us",recommended:"Recommended",plans:[{name:"Basic",price:"€49",text:"For a small team that needs order in enquiries and scheduling.",feats:["Enquiries from email and WhatsApp","Schedule and who is free","Up to 10 employees"]},{name:"Pro",price:"€99",text:"If you also want stock, shortages and money.",feats:["Everything in Basic","Delivery notes by photo and bot","Stock and balances","Blind stocktaking","Owner money on one screen","Guardian that answers questions"]},{name:"Business",price:"€199",text:"If you have several sites and the team is growing.",feats:["Everything in Pro","Several sites","No employee limit","Priority support"]}],pilot:"30-day pilot — free. Setup €149 one-time, free for the first three clients."},faq:{h:"What people usually ask",items:[["Everything is in Excel and WhatsApp. Is that a problem?","No, that is the usual situation. GuardianOps puts it in one place so nothing gets lost in threads and folders."],["Do we have to replace our till or hotel system?","No. GuardianOps is not a new till and not a hotel system, it is the owner view over the existing work: delivery notes, stock, shortages and money."],["Will GuardianOps replace our accountant?","The routine — yes: delivery notes, stock, write-offs and shortages collect themselves, and the accountant gets ready data. Declarations, payroll and responsibility before the tax authority we do not take — that is a licensed accountant job."],["What happens after the pilot?","After 30 days you decide. If you see no benefit, we part ways, that is all."]]},contact:{h:"We will take one company in Riga for 30 days",p:"Not ten at once. One. We want to understand your work ourselves, not send instructions and disappear.",write:"Write to us",fName:"Your name",fContact:"Phone or email",fType:"What do you run",fTypes:["Cleaning","Restaurant or café","Hotel or guest house","Other"],fMsg:"A couple of words about your work (optional)",fNote:"The button opens your mail with a ready letter — send it and we reply ourselves.",subject:"GuardianOps — pilot"},footer:"GuardianOps · Riga"},$={lv:f,ru:y,en:w},k=new URLSearchParams(location.search),m=k.has("static"),j=k.has("debug"),v=matchMedia("(prefers-reduced-motion: reduce)").matches;!m&&!v&&document.documentElement.classList.add("anim");m&&document.documentElement.classList.add("static");const l="guardianops.lv@gmail.com",u=document.getElementById("app");function z(){const e=localStorage.getItem("go-lang");if(e==="lv"||e==="ru"||e==="en")return e;const n=navigator.language.toLowerCase();return n.startsWith("ru")?"ru":(n.startsWith("lv"),"lv")}let p=z();const a=e=>e.replace(/[&<>"]/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[n]);function b(){const e=$[p];document.documentElement.lang=p,document.title=e.title,u.innerHTML=`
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
      ${["lv","ru","en"].map(s=>`<button data-lang="${s}" class="${s===p?"on":""}">${s.toUpperCase()}</button>`).join("")}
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
            ${e.hero.invoiceRows.map(([s,i])=>`<p class="inv-row"><span>${a(s)}</span><span>${a(i)}</span></p>`).join("")}
            <p class="inv-total">${a(e.hero.invoiceTotal)}</p>
            <p class="inv-stamp">GuardianOps</p>
          </div>

          <div class="chip chip-stock">${a(e.hero.chipStock)}</div>
          <div class="chip chip-shortage">${a(e.hero.chipShortage)}</div>
          <div class="chip chip-report">${a(e.hero.chipReport)}</div>
        </div>
    </section>

    <section class="section scene" id="how">
      <div class="scene-grid">
        <div class="scene-copy">
          <p class="kicker">${a(e.scenes.invoice.kicker)}</p>
          <h2>${a(e.scenes.invoice.h)}</h2>
          <p class="section-lead">${a(e.scenes.invoice.p)}</p>
          <ul class="points">${e.scenes.invoice.points.map(s=>`<li>${a(s)}</li>`).join("")}</ul>
        </div>
        <div class="scene-visual" aria-hidden="true">
          <div class="doc fly-doc">
            <p class="inv-title">${a(e.scenes.invoice.docTitle)}</p>
            ${e.scenes.invoice.docRows.map(([s,i])=>`<p class="inv-row"><span>${a(s)}</span><span>${a(i)}</span></p>`).join("")}
            <p class="inv-total">${a(e.scenes.invoice.docTotal)}</p>
          </div>
          <div class="panel stock-panel">
            <p class="panel-title">${a(e.scenes.invoice.stockTitle)}</p>
            ${e.scenes.invoice.stockRows.map(([s,i,t],o)=>`<p class="stock-row stagger" style="--d:${.45+o*.18}s"><span>${a(s)}</span><span class="stock-num">${a(i)}</span><b class="plus">${a(t)}</b></p>`).join("")}
            <p class="panel-chip stagger" style="--d:1.05s">${a(e.scenes.invoice.chip)}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section scene scene-alt" id="blind">
      <div class="scene-grid">
        <div class="scene-copy">
          <p class="kicker">${a(e.scenes.blind.kicker)}</p>
          <h2>${a(e.scenes.blind.h)}</h2>
          <p class="section-lead">${a(e.scenes.blind.p)}</p>
          <ul class="points">${e.scenes.blind.points.map(s=>`<li>${a(s)}</li>`).join("")}</ul>
        </div>
        <div class="scene-visual" aria-hidden="true">
          <div class="panel emp-panel">
            <p class="panel-title">${a(e.scenes.blind.empTitle)}</p>
            ${e.scenes.blind.empRows.map(([s,i])=>`<p class="stock-row"><span>${a(s)}</span><span class="stock-num">${a(i)}</span></p>`).join("")}
            <p class="shutter">${a(e.scenes.blind.shutter)}</p>
            <p class="send-chip">${a(e.scenes.blind.send)}</p>
          </div>
          <div class="panel own-panel fly-own">
            <p class="panel-title">${a(e.scenes.blind.ownTitle)}</p>
            ${e.scenes.blind.ownRows.map(([s,i])=>`<p class="stock-row"><span>${a(s)}</span><span class="stock-num">${a(i)}</span></p>`).join("")}
            <p class="shortage-line"><span>${a(e.scenes.blind.shortageLabel)}</span><b>${a(e.scenes.blind.shortageValue)}</b></p>
          </div>
        </div>
      </div>
    </section>

    <section class="section scene" id="losses">
      <div class="scene-grid">
        <div class="scene-copy">
          <p class="kicker">${a(e.scenes.losses.kicker)}</p>
          <h2>${a(e.scenes.losses.h)}</h2>
          <p class="section-lead">${a(e.scenes.losses.p)}</p>
          <ul class="points">${e.scenes.losses.points.map(s=>`<li>${a(s)}</li>`).join("")}</ul>
        </div>
        <div class="scene-visual" aria-hidden="true">
          <div class="lanes">
            ${e.scenes.losses.lanes.map((s,i)=>`
            <div class="lane stagger" style="--d:${.15+i*.16}s">
              <div><b>${a(s.name)}</b><small>${a(s.sub)}</small></div>
              <span class="lane-value">${a(s.value)}</span>
            </div>`).join("")}
            <div class="lane lane-bad stagger" style="--d:0.85s">
              <div><b>${a(e.scenes.losses.badName)}</b><small>${a(e.scenes.losses.badSub)}</small></div>
              <span class="lane-value">${a(e.scenes.losses.badValue)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section scene scene-alt" id="report">
      <div class="scene-grid">
        <div class="scene-copy">
          <p class="kicker">${a(e.scenes.report.kicker)}</p>
          <h2>${a(e.scenes.report.h)}</h2>
          <p class="section-lead">${a(e.scenes.report.p)}</p>
          <ul class="points">${e.scenes.report.points.map(s=>`<li>${a(s)}</li>`).join("")}</ul>
        </div>
        <div class="scene-visual" aria-hidden="true">
          <div class="panel report-panel fly-report">
            <p class="panel-title">${a(e.scenes.report.cardTitle)}</p>
            ${e.scenes.report.rows.map(([s,i],t)=>`<p class="stock-row stagger" style="--d:${.4+t*.16}s"><span>${a(s)}</span><span class="stock-num">${a(i)}</span></p>`).join("")}
            <p class="inv-stamp report-stamp stagger" style="--d:1.1s">${a(e.scenes.report.stamp)}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="niches">
      <h2>${a(e.niches.h)}</h2>
      <p class="section-lead">${a(e.niches.p)}</p>
      <div class="niches">
        ${e.niches.items.map((s,i)=>`
        <article class="card niche reveal">
          <img src="img/${s.img}-640.svg" srcset="img/${s.img}-640.svg 640w, img/${s.img}-960.svg 960w"
               sizes="(max-width: 760px) 92vw, 400px" width="960" height="640" loading="lazy" decoding="async" alt="${a(s.name)}" />
          <span class="niche-bar ${["g","b","r"][i]}"></span>
          <h3>${a(s.name)}</h3>
          <p class="niche-scenario">${a(s.scenario)}</p>
          <ul class="niche-list">${s.list.map(t=>`<li>${a(t)}</li>`).join("")}</ul>
        </article>`).join("")}
      </div>
    </section>

    <section class="section" id="pricing">
      <h2>${a(e.pricing.h)}</h2>
      <p class="section-lead">${a(e.pricing.p)}</p>
      <div class="plans">
        ${e.pricing.plans.map((s,i)=>`
        <article class="card plan reveal ${i===1?"plan-main":""}">
          ${i===1?`<span class="plan-tag">${a(e.pricing.recommended)}</span>`:""}
          <h3>${a(s.name)}</h3>
          <p class="price">${a(s.price)} <small>${a(e.pricing.per)}</small></p>
          <p>${a(s.text)}</p>
          <ul>${s.feats.map(t=>`<li>${a(t)}</li>`).join("")}</ul>
          <a class="btn ${i===1?"":"btn-ghost"}" href="mailto:${l}?subject=${encodeURIComponent("GuardianOps "+s.name)}">${a(e.pricing.write)}</a>
        </article>`).join("")}
      </div>
      <p class="pilot-line">${a(e.pricing.pilot)}</p>
    </section>

    <section class="section" id="faq">
      <h2>${a(e.faq.h)}</h2>
      <div class="faq">
        ${e.faq.items.map(([s,i])=>`<details class="card reveal"><summary>${a(s)}</summary><p>${a(i)}</p></details>`).join("")}
      </div>
    </section>

    <section class="section contact" id="contact">
      <h2>${a(e.contact.h)}</h2>
      <p class="section-lead">${a(e.contact.p)}</p>
      <form class="lead-form" id="lead-form">
        <label>${a(e.contact.fName)}<input name="name" type="text" autocomplete="name" required /></label>
        <label>${a(e.contact.fContact)}<input name="contact" type="text" autocomplete="email" required /></label>
        <label>${a(e.contact.fType)}
          <select name="type">${e.contact.fTypes.map(s=>`<option>${a(s)}</option>`).join("")}</select>
        </label>
        <label>${a(e.contact.fMsg)}<textarea name="msg" rows="3"></textarea></label>
        <button class="btn btn-big" type="submit">${a(e.contact.write)}</button>
        <p class="note">${a(e.contact.fNote)}</p>
      </form>
      <p class="note"><a href="mailto:${l}">${l}</a></p>
    </section>
  </main>

  <footer class="footer">
    <span class="mark small"><i class="g"></i><i class="b"></i><i class="r"></i></span>
    <span>${a(e.footer)}</span>
    <a href="mailto:${l}">${l}</a>
  </footer>`,u.querySelectorAll("[data-lang]").forEach(s=>{s.addEventListener("click",()=>{p=s.dataset.lang,localStorage.setItem("go-lang",p),b(),window.scrollTo(0,0)})});const n=u.querySelector("#lead-form");n==null||n.addEventListener("submit",s=>{s.preventDefault();const i=new FormData(n),t=[`${e.contact.fName}: ${i.get("name")??""}`,`${e.contact.fContact}: ${i.get("contact")??""}`,`${e.contact.fType}: ${i.get("type")??""}`,"",String(i.get("msg")??"")].join(`
`);location.href=`mailto:${l}?subject=${encodeURIComponent(e.contact.subject)}&body=${encodeURIComponent(t)}`}),T()}function T(){if(m||v)return;const e=new IntersectionObserver(n=>{for(const s of n)s.isIntersecting&&(s.target.classList.add("play"),e.unobserve(s.target))},{threshold:.25});u.querySelectorAll(".stage, .scene, .reveal").forEach(n=>e.observe(n))}function P(){if(!j)return;const e=document.createElement("div");e.className="debug-box",e.textContent="FPS …",document.body.appendChild(e);let n=performance.now(),s=0,i=0,t=0,o=0,r=0;const h=d=>{const c=d-n;if(n=d,c<1e3&&(t++,o+=c,c>s&&(s=c),c>50&&i++),d-r>500&&t>0){r=d;const g=Math.round(1e3/(o/t));e.textContent=`FPS ${g} · worst ${Math.round(s)} ms · long ${i}`,t=0,o=0}requestAnimationFrame(h)};requestAnimationFrame(h),e.addEventListener("click",()=>{s=0,i=0})}b();P();
