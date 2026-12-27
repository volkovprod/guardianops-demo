(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const e of o)if(e.type==="childList")for(const i of e.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function s(o){const e={};return o.integrity&&(e.integrity=o.integrity),o.referrerPolicy&&(e.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?e.credentials="include":o.crossOrigin==="anonymous"?e.credentials="omit":e.credentials="same-origin",e}function r(o){if(o.ep)return;o.ep=!0;const e=s(o);fetch(o.href,e)}})();const B={title:"GuardianOps — kur pazūd nauda: uzkopšana, restorāni, viesnīcas",nav:{niches:"Nozares",how:"Kā strādā",pricing:"Pilots un cena",faq:"Jautājumi",cta:"Pieprasīt demo"},hero:{kicker:"Rīga. Meklējam pirmo uzņēmumu pilotam",h1a:"Darba netrūkst.",h1b:"Bet mēneša beigās naudas mazāk, nekā gaidījāt",lead:"Pieteikums vakarā atnāca WhatsApp, atbildējāt tikai no rīta. Pavadzīme guļ mapē, bet ķīmija beigusies pašā nepiemērotākajā brīdī. GuardianOps to visu saliek vienā vietā — uzkopšanai, restorānam un viesnīcai — un parāda, kur nauda palika.",cta:"Pieprasīt demo",cta2:"Kā tas strādā",note:"Nekas nav jāparaksta · Parādīsim jūsu telefonā · Atbildēsim paši, nevis pārdošanas nodaļa",scroll:"Pavadzīme → noliktava → atskaite",moneyLabel:"Jūsu nauda pēdējās 30 dienās",moneyValue:"2 915 €",moneyDelta:"−43%",moneySub:"palika pāri pēc visiem izdevumiem. Pirms mēneša bija vairāk",holesLabel:"Atrasti caurumi",holesValue:"1 187 €",holesSub:"pieteikumi bez atbildes, objekti mīnusā, tukšas stundas",invoiceTitle:"Pavadzīme Nr. 114",invoiceRows:[["Grīdas ķīmija","4 kannas"],["Cimdi M","10 iepakojumi"],["Kafijas pupiņas","6 kg"]],invoiceTotal:"Kopā 186 €",chipShortage:"Iztrūkums −64 €",chipStock:"Noliktava atjaunojās",chipReport:"Īpašnieka atskaite"},scenes:{invoice:{kicker:"Pavadzīme → noliktava",h:"Pavadzīme atbrauca — noliktava jau atjaunojusies",p:"Darbinieks nofotografē pavadzīmi lietotnē vai nosūta Telegram botam. Prece pati nostājas atlikumos: vadītājam nekas nav jāpārbauda un jāpārraksta.",points:["Foto vai bots — kā darbiniekam ērtāk","Atlikumi mainās tikai no pavadzīmēm, norakstīšanas un inventarizācijas","Vakarā neviens nepārraksta papīrus Excel"],docTitle:"Pavadzīme Nr. 128",docRows:[["Sarkanvīns","12 pudeles"],["Kafijas pupiņas","6 kg"],["Grīdas ķīmija","4 kannas"]],docTotal:"Kopā 214 €",stockTitle:"Noliktava pēc pavadzīmes",stockRows:[["Sarkanvīns","24 → 36 pudeles","+12"],["Kafijas pupiņas","9 → 15 kg","+6"],["Grīdas ķīmija","2 → 6 kannas","+4"]],chip:"Atlikumi atjaunojās paši"},blind:{kicker:"Aklā inventarizācija",h:"Darbinieks skaita aklām. Ciparu pielāgot nevar",p:"Darbinieks redz tikai plauktu un ievada, cik saskaitīja. Uzskaites atlikumu viņam nerāda — ne pirms, ne pēc nosūtīšanas. Starpību eiro redz īpašnieks un vadītājs.",points:["Uzskaites cipars darbiniekam ir aizklāts","Iztrūkums tiek skaitīts uzreiz un eiro","Vadītājs slēdz inventarizāciju — atlikums kļūst par patiesību"],empTitle:"Darbinieks skaita",empRows:[["Sarkanvīns","saskaitīja 31"],["Kafijas pupiņas","saskaitīja 14 kg"]],shutter:"uzskaites atlikums aizklāts",send:"Nosūtīt skaitīšanu",ownTitle:"Redz īpašnieks",ownRows:[["Sarkanvīns pēc uzskaites","36 pudeles"],["Saskaitīja","31 pudele"]],shortageLabel:"Iztrūkums",shortageValue:"−64 €"},losses:{kicker:"Kur palika",h:"Promo, bojājums un iztrūkums nav viena kaudze",p:"GuardianOps atdala, kur prece palika. Parastais patēriņš un promo ir uzņēmuma darbs, nevis zādzība. Atsevišķi paliek tikai tas, ko neviens nav izskaidrojis.",points:["Promo norakstās ar ieņēmumiem €0 un nekad nav iztrūkums","Korekcijas — tikai vadītājs, ar iemeslu un žurnālu","Īpašnieks tikai skatās: skaitļus maina darbinieki un vadītājs"],lanes:[{name:"Parastais patēriņš",sub:"pārdots un izlietots pēc normām",value:"4 820 €"},{name:"Promo",sub:"cienājām viesus, ieņēmumi €0 — nav iztrūkums",value:"212 €"},{name:"Bojājums un plīsums",sub:"norakstīts ar iemeslu",value:"96 €"},{name:"Korekcijas",sub:"vadītājs, ar iemeslu, žurnālā",value:"3 ieraksti"}],badName:"Neizskaidrots iztrūkums",badSub:"tas, par ko jāprasa",badValue:"−64 €"},report:{kicker:"Īpašnieka atskaite",h:"Mēneša beigās — viena atskaite, nevis papīru mape",p:"Zaudējumi periodā, piegādātāju cenu kāpums un pavadzīmju dublikāti — vienā ekrānā. Pēc pilota tā pati atskaite parādīs, vai GuardianOps pie jums atmaksājās.",points:["Piegādātāju cenas aug — redzams pa katrai pozīcijai","Pavadzīmju dublikātus divreiz neapmaksā","Dati grāmatvedim gatavi; deklarācijas paliek viņa ziņā"],cardTitle:"Atskaite par 30 dienām",rows:[["Zaudējumi periodā","1 187 €"],["Piegādātāju cenu kāpums","+12% · 6 pozīcijas"],["Atrasti pavadzīmju dublikāti","2"],["Pilots: atrasti caurumi","1 187 € pie tarifa €99"]],stamp:"Pilota atskaite"}},niches:{h:"Ar ko mēs strādājam",p:"Uzkopšana, restorāni un viesnīcas. Darbs katram savs, bet bēda viena: viss turas īpašnieka galvā, mapē ar pavadzīmēm un WhatsApp sarakstēs.",items:[{name:"Uzkopšana",scenario:"Vakarā pieteikums WhatsApp — no rīta grafiks pa objektiem un ķīmija saskaitīta.",list:["Pieteikumi un kurš tiem atbildējis","Grafiks un aizvietotāji bez zvaniem visiem pēc kārtas","Ķīmija pa objektiem: patēriņš un iztrūkums eiro"],img:"cleaning"},{name:"Restorāns un kafejnīca",scenario:"No rīta pavadzīme no foto — vakarā redzams, kas aizgāja promo un kas pazuda.",list:["Bārs un virtuve: atlikumi bez vakara pārrakstīšanas","Promo norakstās ar ieņēmumiem €0, nevis iztrūkumā","Aklā bāra un virtuves inventarizācija"],img:"restaurant"},{name:"Viesnīca un viesu nams",scenario:"Viesi izbrauc divpadsmitos, jaunie iebrauc divos — veļa un ķīmija saskaitīta pirms iebraukšanas.",list:["Veļa un dvieļi pa numuriem","Ķīmija un patēriņa preces: kas beidzas","Minibārs: iztrūkums pa numuram, nevis «kaut kur»"],img:"hotel"}]},pricing:{h:"Pilots un cena",p:"Sākam ar bezmaksas pilotu uz 30 dienām: paskatāties savus skaitļus un tikai tad izlemjat, kurš tarifs ir jūsējais.",per:"/ mēnesī",write:"Rakstiet mums",recommended:"Iesakām",plans:[{name:"Basic",price:"€49",text:"Nelielai komandai, kurai vajag kārtību pieteikumos un grafikā.",feats:["Pieteikumi no e-pasta un WhatsApp","Grafiks un kurš ir brīvs","Līdz 10 darbiniekiem"]},{name:"Pro",price:"€99",text:"Ja gribat redzēt arī noliktavu, iztrūkumus un naudu.",feats:["Viss no Basic","Pavadzīmes no foto un caur botu","Noliktava un atlikumi","Aklā inventarizācija","Īpašnieka nauda vienā ekrānā","Guardian, kurš atbild uz jautājumiem"]},{name:"Business",price:"€199",text:"Ja objektu ir vairāki un komanda aug.",feats:["Viss no Pro","Vairāki objekti","Bez darbinieku limita","Prioritārs atbalsts"]}],pilot:"Pilots 30 dienas — bez maksas. Iestatīšana €149 vienreizēji, pirmajiem trim klientiem — bez maksas."},faq:{h:"Ko parasti jautā",items:[["Mums viss ir Excel un WhatsApp. Tā ir problēma?","Nē, tā ir parastā situācija. GuardianOps saliek to vienā vietā, lai nekas nepazūd sarakstēs un mapēs."],["Vai jāmaina kasē vai viesnīcas sistēma?","Nē. GuardianOps nav jauna kase un nav viesnīcas sistēma, bet īpašnieka skats pār esošo darbu: pavadzīmes, noliktava, iztrūkumi un nauda."],["Vai GuardianOps aizvietos grāmatvedi?","Rutīnu — jā: pavadzīmes, atlikumi, norakstīšana un iztrūkumi savāksies paši, grāmatvedis saņems gatavus datus. Deklarācijas, algu un atbildību VID priekšā mēs neņemam — tas ir licencēta grāmatveža darbs."],["Kas notiek pēc pilota?","Pēc 30 dienām paši izlemjat. Ja labumu neredzēsiet — šķirsimies, un viss."]]},contact:{h:"Paņemsim vienu uzņēmumu Rīgā uz 30 dienām",p:"Nevis desmit uzreiz. Vienu. Mēs gribam paši tikt skaidrībā ar jūsu darbu, nevis atsūtīt instrukcijas un pazust.",write:"Rakstiet mums",fName:"Jūsu vārds",fContact:"Telefons vai e-pasts",fType:"Kas jums ir",fTypes:["Uzkopšana","Restorāns vai kafejnīca","Viesnīca vai viesu nams","Cits"],fMsg:"Divās vārdos par jūsu darbu (nav obligāti)",fNote:"Poga atvērs jūsu pastu ar gatavu vēstuli — nosūtiet to, un mēs atbildēsim paši.",subject:"GuardianOps — pilots"},footer:"GuardianOps · Rīga"},K={title:"GuardianOps — куда уходят деньги: клининг, рестораны, отели",nav:{niches:"Отрасли",how:"Как работает",pricing:"Пилот и цена",faq:"Вопросы",cta:"Запросить демо"},hero:{kicker:"Рига. Ищем первую компанию для пилота",h1a:"Работы хватает.",h1b:"А в конце месяца денег меньше, чем ждали",lead:"Заявка вечером пришла в WhatsApp, ответили только утром. Накладная лежит в папке, а химия закончилась в самый неподходящий момент. GuardianOps собирает всё в одном месте — для клининга, ресторана и отеля — и показывает, где остались деньги.",cta:"Запросить демо",cta2:"Как это работает",note:"Ничего подписывать не надо · Покажем в вашем телефоне · Ответим сами, а не отдел продаж",scroll:"Накладная → склад → отчёт",moneyLabel:"Ваши деньги за последние 30 дней",moneyValue:"2 915 €",moneyDelta:"−43%",moneySub:"осталось после всех расходов. Месяц назад было больше",holesLabel:"Найдено дыр",holesValue:"1 187 €",holesSub:"заявки без ответа, объекты в минусе, пустые часы",invoiceTitle:"Накладная № 114",invoiceRows:[["Химия для пола","4 канистры"],["Перчатки M","10 упаковок"],["Кофейные зёрна","6 кг"]],invoiceTotal:"Итого 186 €",chipShortage:"Недостача −64 €",chipStock:"Склад обновился",chipReport:"Отчёт владельца"},scenes:{invoice:{kicker:"Накладная → склад",h:"Накладная приехала — склад уже обновился",p:"Сотрудник фотографирует накладную в приложении или отправляет в Telegram-бот. Товар сам встаёт на остатки: менеджеру проверять и переписывать ничего не надо.",points:["Фото или бот — как удобнее сотруднику","Остатки меняются только от накладных, списаний и инвентаризации","Вечером никто не переписывает бумаги в Excel"],docTitle:"Накладная № 128",docRows:[["Вино красное","12 бутылок"],["Кофейные зёрна","6 кг"],["Химия для пола","4 канистры"]],docTotal:"Итого 214 €",stockTitle:"Склад после накладной",stockRows:[["Вино красное","24 → 36 бутылок","+12"],["Кофейные зёрна","9 → 15 кг","+6"],["Химия для пола","2 → 6 канистр","+4"]],chip:"Остатки обновились сами"},blind:{kicker:"Слепая инвентаризация",h:"Сотрудник считает вслепую. Подогнать цифру нельзя",p:"Сотрудник видит только полку и вводит, сколько насчитал. Учётный остаток ему не показывают — ни до, ни после отправки. Разницу в евро видит владелец и менеджер.",points:["Учётная цифра закрыта от сотрудника","Недостача считается сразу и в евро","Менеджер закрывает инвентаризацию — остаток становится правдой"],empTitle:"Сотрудник считает",empRows:[["Вино красное","насчитал 31"],["Кофейные зёрна","насчитал 14 кг"]],shutter:"учётный остаток скрыт",send:"Отправить подсчёт",ownTitle:"Видит владелец",ownRows:[["Вино по учёту","36 бутылок"],["Насчитали","31 бутылку"]],shortageLabel:"Недостача",shortageValue:"−64 €"},losses:{kicker:"Куда ушло",h:"Промо, порча и недостача — не одна куча",p:"GuardianOps разделяет, куда делся товар. Обычная трата и промо — это работа бизнеса, а не кража. Отдельно остаётся только то, что никто не объяснил.",points:["Промо списывается с выручкой €0 и никогда не недостача","Корректировки — только менеджер, с причиной и в журнал","Владелец только смотрит: цифры меняют сотрудники и менеджер"],lanes:[{name:"Обычная трата",sub:"продано и использовано по нормам",value:"4 820 €"},{name:"Промо",sub:"угостили гостей, выручка €0 — не недостача",value:"212 €"},{name:"Порча и бой",sub:"списано с причиной",value:"96 €"},{name:"Корректировки",sub:"менеджер, с причиной, в журнале",value:"3 записи"}],badName:"Необъяснённая недостача",badSub:"то, за что надо спросить",badValue:"−64 €"},report:{kicker:"Отчёт владельца",h:"В конце месяца — один отчёт, а не папка бумаг",p:"Потери за период, рост цен поставщиков и дубли накладных — на одном экране. После пилота такой же отчёт покажет, окупился ли GuardianOps именно у вас.",points:["Цены поставщиков растут — видно по каждой позиции","Дубли накладных не оплачиваются дважды","Данные для бухгалтера готовы; декларации остаются за ним"],cardTitle:"Отчёт за 30 дней",rows:[["Потери за период","1 187 €"],["Рост цен поставщиков","+12% · 6 позиций"],["Дублей накладных найдено","2"],["Пилот: найдено дыр","1 187 € при тарифе €99"]],stamp:"Пилотный отчёт"}},niches:{h:"С кем мы работаем",p:"Клининг, рестораны и отели. Работа у каждого своя, а беда одна: всё держится на голове владельца, папке с накладными и переписках в WhatsApp.",items:[{name:"Клининг",scenario:"Вечером заявка в WhatsApp — утром график по объектам и химия посчитана.",list:["Заявки и кто на них ответил","График и замены без звонков всем подряд","Химия по объектам: расход и недостача в евро"],img:"cleaning"},{name:"Ресторан и кафе",scenario:"Утром накладная по фото — вечером видно, что ушло в промо, а что пропало.",list:["Бар и кухня: остатки без вечерних переписываний","Промо списывается с выручкой €0, не в недостачу","Слепая инвентаризация бара и кухни"],img:"restaurant"},{name:"Отель и гостевой дом",scenario:"Гости выехали в двенадцать, новые в два — бельё и химия посчитаны до заезда.",list:["Бельё и полотенца по номерам","Химия и расходники: что заканчивается","Мини-бар: недостача по номеру, а не «где-то»"],img:"hotel"}]},pricing:{h:"Пилот и цена",p:"Начинаем с бесплатного пилота на 30 дней: посмотрите свои цифры и только потом решите, какой тариф ваш.",per:"/ месяц",write:"Напишите нам",recommended:"Рекомендуем",plans:[{name:"Basic",price:"€49",text:"Небольшой команде, которой нужен порядок в заявках и графике.",feats:["Заявки из почты и WhatsApp","График и кто свободен","Сотрудники — до 10 человек"]},{name:"Pro",price:"€99",text:"Если хотите видеть ещё склад, недостачи и деньги.",feats:["Всё из Basic","Накладные по фото и через бот","Склад и остатки","Слепая инвентаризация","Деньги владельца на одном экране","Guardian, который отвечает на вопросы"]},{name:"Business",price:"€199",text:"Если объектов несколько и команда растёт.",feats:["Всё из Pro","Несколько объектов","Без лимита сотрудников","Приоритетная поддержка"]}],pilot:"Пилот 30 дней — бесплатно. Настройка €149 один раз, первым трём клиентам — бесплатно."},faq:{h:"Что обычно спрашивают",items:[["У нас всё в Excel и WhatsApp. Это проблема?","Нет, это обычная ситуация. GuardianOps собирает всё в одном месте, чтобы ничего не терялось в переписках и папках."],["Надо менять кассовую или отельную систему?","Нет. GuardianOps — не новая касса и не отельная система, а взгляд владельца поверх существующей работы: накладные, склад, недостачи и деньги."],["GuardianOps заменит бухгалтера?","Рутину — да: накладные, остатки, списания и недостачи соберутся сами, бухгалтеру уйдут готовые данные. Декларации, зарплату и ответственность перед VID мы не берём — это работа лицензированного бухгалтера."],["Что после пилота?","Через 30 дней решаете сами. Если пользы не увидите — разойдёмся, и всё."]]},contact:{h:"Возьмём одну компанию в Риге на 30 дней",p:"Не десять сразу. Одну. Мы хотим сами разобраться в вашей работе, а не прислать инструкции и исчезнуть.",write:"Напишите нам",fName:"Ваше имя",fContact:"Телефон или почта",fType:"Что у вас",fTypes:["Клининг","Ресторан или кафе","Отель или гостевой дом","Другое"],fMsg:"Пара слов о вашей работе (не обязательно)",fNote:"Кнопка откроет вашу почту с готовым письмом — отправьте его, и мы ответим сами.",subject:"GuardianOps — пилот"},footer:"GuardianOps · Рига"},H={title:"GuardianOps — where the money goes: cleaning, restaurants, hotels",nav:{niches:"Industries",how:"How it works",pricing:"Pilot & pricing",faq:"Questions",cta:"Request a demo"},hero:{kicker:"Riga. Looking for our first pilot company",h1a:"There is plenty of work.",h1b:"But at month end there is less money than you expected",lead:"An enquiry came in on WhatsApp in the evening, you replied in the morning. The delivery note sits in a folder, and the chemicals ran out at the worst moment. GuardianOps puts it all in one place — for cleaning, restaurants and hotels — and shows where the money went.",cta:"Request a demo",cta2:"How it works",note:"Nothing to sign · We will show it on your phone · We reply ourselves, not a sales department",scroll:"Delivery note → stock → report",moneyLabel:"Your money in the last 30 days",moneyValue:"€2,915",moneyDelta:"−43%",moneySub:"left after all expenses. A month ago there was more",holesLabel:"Leaks found",holesValue:"€1,187",holesSub:"unanswered enquiries, jobs in the red, empty hours",invoiceTitle:"Delivery note No. 114",invoiceRows:[["Floor chemicals","4 canisters"],["Gloves M","10 packs"],["Coffee beans","6 kg"]],invoiceTotal:"Total €186",chipShortage:"Shortage −€64",chipStock:"Stock updated",chipReport:"Owner report"},scenes:{invoice:{kicker:"Delivery note → stock",h:"The delivery arrived — stock is already updated",p:"The employee photographs the delivery note in the app or sends it to the Telegram bot. The goods land in stock by themselves: the manager checks and retypes nothing.",points:["Photo or bot — whichever suits the employee","Stock changes only from delivery notes, write-offs and stocktaking","Nobody retypes paper into Excel in the evening"],docTitle:"Delivery note No. 128",docRows:[["Red wine","12 bottles"],["Coffee beans","6 kg"],["Floor chemicals","4 canisters"]],docTotal:"Total €214",stockTitle:"Stock after the delivery",stockRows:[["Red wine","24 → 36 bottles","+12"],["Coffee beans","9 → 15 kg","+6"],["Floor chemicals","2 → 6 canisters","+4"]],chip:"Stock updated itself"},blind:{kicker:"Blind stocktaking",h:"The employee counts blind. The number cannot be fitted",p:"The employee sees only the shelf and enters what they counted. The book balance is never shown to them — not before, not after sending. The owner and manager see the difference in euros.",points:["The book number is hidden from the employee","The shortage is calculated at once, in euros","The manager closes the count — stock becomes the truth"],empTitle:"Employee counts",empRows:[["Red wine","counted 31"],["Coffee beans","counted 14 kg"]],shutter:"book balance hidden",send:"Send the count",ownTitle:"The owner sees",ownRows:[["Red wine in the books","36 bottles"],["Counted","31 bottles"]],shortageLabel:"Shortage",shortageValue:"−€64"},losses:{kicker:"Where it went",h:"Promo, spoilage and shortage are not one pile",p:"GuardianOps separates where the goods went. Normal use and promo are the business working, not theft. What stays apart is only what nobody explained.",points:["Promo is written off at €0 revenue and is never a shortage","Corrections — manager only, with a reason and a journal","The owner only looks: employees and the manager change the numbers"],lanes:[{name:"Normal use",sub:"sold and used by the norms",value:"€4,820"},{name:"Promo",sub:"treated the guests, revenue €0 — not a shortage",value:"€212"},{name:"Spoilage and breakage",sub:"written off with a reason",value:"€96"},{name:"Corrections",sub:"manager, with a reason, in the journal",value:"3 entries"}],badName:"Unexplained shortage",badSub:"the part to ask about",badValue:"−€64"},report:{kicker:"Owner report",h:"At month end — one report, not a folder of paper",p:"Losses for the period, supplier price growth and duplicate delivery notes — on one screen. After the pilot, the same report shows whether GuardianOps paid for itself at your place.",points:["Supplier prices rising — visible item by item","Duplicate delivery notes are not paid twice","Data for the accountant is ready; declarations stay with them"],cardTitle:"Report for 30 days",rows:[["Losses for the period","€1,187"],["Supplier price growth","+12% · 6 items"],["Duplicate delivery notes found","2"],["Pilot: leaks found","€1,187 on the €99 plan"]],stamp:"Pilot report"}},niches:{h:"Who we work with",p:"Cleaning, restaurants and hotels. The work differs, the trouble is the same: everything lives in the owner head, a folder of delivery notes and WhatsApp threads.",items:[{name:"Cleaning",scenario:"An enquiry on WhatsApp in the evening — by morning the schedule by site is set and chemicals are counted.",list:["Enquiries and who answered them","Schedule and replacements without calling everyone","Chemicals by site: use and shortage in euros"],img:"cleaning"},{name:"Restaurant and café",scenario:"A delivery note by photo in the morning — by evening you see what went to promo and what vanished.",list:["Bar and kitchen stock without evening retyping","Promo written off at €0 revenue, not as shortage","Blind stocktaking for bar and kitchen"],img:"restaurant"},{name:"Hotel and guest house",scenario:"Guests check out at twelve, new ones arrive at two — linen and chemicals are counted before check-in.",list:["Linen and towels by room","Chemicals and consumables: what is running out","Minibar shortage by room, not “somewhere”"],img:"hotel"}]},pricing:{h:"Pilot and pricing",p:"We start with a free 30-day pilot: look at your own numbers first, then decide which plan is yours.",per:"/ month",write:"Write to us",recommended:"Recommended",plans:[{name:"Basic",price:"€49",text:"For a small team that needs order in enquiries and scheduling.",feats:["Enquiries from email and WhatsApp","Schedule and who is free","Up to 10 employees"]},{name:"Pro",price:"€99",text:"If you also want stock, shortages and money.",feats:["Everything in Basic","Delivery notes by photo and bot","Stock and balances","Blind stocktaking","Owner money on one screen","Guardian that answers questions"]},{name:"Business",price:"€199",text:"If you have several sites and the team is growing.",feats:["Everything in Pro","Several sites","No employee limit","Priority support"]}],pilot:"30-day pilot — free. Setup €149 one-time, free for the first three clients."},faq:{h:"What people usually ask",items:[["Everything is in Excel and WhatsApp. Is that a problem?","No, that is the usual situation. GuardianOps puts it in one place so nothing gets lost in threads and folders."],["Do we have to replace our till or hotel system?","No. GuardianOps is not a new till and not a hotel system, it is the owner view over the existing work: delivery notes, stock, shortages and money."],["Will GuardianOps replace our accountant?","The routine — yes: delivery notes, stock, write-offs and shortages collect themselves, and the accountant gets ready data. Declarations, payroll and responsibility before the tax authority we do not take — that is a licensed accountant job."],["What happens after the pilot?","After 30 days you decide. If you see no benefit, we part ways, that is all."]]},contact:{h:"We will take one company in Riga for 30 days",p:"Not ten at once. One. We want to understand your work ourselves, not send instructions and disappear.",write:"Write to us",fName:"Your name",fContact:"Phone or email",fType:"What do you run",fTypes:["Cleaning","Restaurant or café","Hotel or guest house","Other"],fMsg:"A couple of words about your work (optional)",fNote:"The button opens your mail with a ready letter — send it and we reply ourselves.",subject:"GuardianOps — pilot"},footer:"GuardianOps · Riga"},U={lv:B,ru:K,en:H},Y={stats:[{value:1187,suffix:" €",label:"caurumi, ko atrada vienā mēnesī"},{value:64,suffix:" €",label:"viens neizskaidrots iztrūkums inventarizācijā"},{value:30,suffix:"",label:"dienas bezmaksas pilots vienā punktā"}],statsNote:"Skaitļi šeit ir izdomāti, tikai piemēram. Pilotā liksim iekšā jūsu pasūtījumus, pavadzīmes un izdevumus.",day:{kicker:"Kā tas strādā, pa soļiem",h:"Viena diena uzņēmumā — no klienta ziņas vakarā līdz skaitļiem no rīta",p:"Pieteikums, grafiks, pavadzīme, noliktava un īpašnieka nauda vienā ķēdē. Nekas nepazūd WhatsApp sarakstē un mapē ar papīriem.",steps:[{time:"21:47",title:"Klients uzrakstīja vakarā",text:"Pieteikums uzreiz ir sarakstā, nevis pazūd WhatsApp. Atbildējāt pēc četrām minūtēm — klients palika pie jums.",card:["Jauns pieteikums · WhatsApp","«Vajag uzkopšanu birojam, divas reizes nedēļā»","Atbildēts pēc 4 minūtēm"]},{time:"09:00",title:"No rīta viss salikts pa cilvēkiem",text:"Kurš kurp brauc un cikos. Anna saslima? Aizvietotājs redzams uzreiz, nevis jāzvana visiem pēc kārtas.",card:["Anna · Birojs, Brīvības iela","Māris · Dzīvoklis, Tērbatas iela","Anna + Līga · Māja Mārupē"]},{time:"11:30",title:"Piegādātājs atveda preci",text:"Darbinieks nofotografēja pavadzīmi — atlikumi paši atjaunojās. Nav jāpārraksta papīri vakarā Excel.",card:["Pavadzīme Nr. 114","Grīdas ķīmija · 4 kannas","Kopā 186 €"]},{time:"15:10",title:"Redzams, kas beidzas",text:"Ķīmija beigsies pēc pāris dienām. Pasūtījāt tagad, nevis braucāt uz veikalu darba vidū.",card:["Grīdas ķīmija · palikušas 2 kannas","Cimdi M · 1 iepakojums","Pasūtīt tagad, kamēr vēl ir laiks?"]},{time:"08:15",title:"Īpašnieks atver telefonu",text:"Cik palika pāri un kur pazuda pārējais. Nevis mēneša beigās, bet tajā pašā dienā, kad vēl var ko glābt.",card:["Palika pāri · 2 915 €","Atrasti caurumi · 1 187 €","Sāciet ar pieteikumiem bez atbildes"]}]},modules:{kicker:"Iespējas",h:"Seši moduļi, viena sistēma",p:"Nav jāpērk sešas programmas un vakaros tās jāsavieno Excel. Pieteikumi, cilvēki, pavadzīmes, noliktava un īpašnieka nauda dzīvo vienā vietā — un Guardian to visu redz kopumā.",items:[{name:"Pieteikumi",text:"Klients vakarā uzrakstīja WhatsApp, piezvanīja vai atstāja pieteikumu mājaslapā — viss krīt vienā sarakstā.",list:["Atbilde minūtēs, nevis nākamajā rītā","Atbildes melnraksts gatavs, sūtāt jūs","Neviens pieteikums nenoslīkst sarakstē"]},{name:"Grafiks un darbinieki",text:"Kurš šodien ir objektos, kurš brīvs, kurš saslimis. Darbinieks savus uzdevumus redz telefonā.",list:["Grafiks pa cilvēkiem un objektiem","Uzdevumi, adreses un foto telefonā","Tukšās apmaksātās stundas redzamas uzreiz"]},{name:"Pavadzīmes",text:"Piegādātājs atveda preci — nofotografējāt pavadzīmi, atlikumi atjaunojās paši. Mape ar papīriem vairs nav vajadzīga.",list:["Pavadzīmes no foto un caur Telegram botu","Piegādātāju cenas redzamas vēsturē","Dublikātus divreiz neapmaksā"]},{name:"Noliktava un inventarizācija",text:"Ķīmija, produkti, alkohols, veļa, dvieļi. Redzams, kas beidzas, pirms tas beidzies pavisam.",list:["Atlikumi un brīdinājumi «beidzas»","Norakstīšana: sabojāts, sasists, pazudis","Aklā inventarizācija, iztrūkums eiro"]},{name:"Īpašnieka nauda",text:"Cik ienāca, cik aizgāja algās un precē, un kuri objekti velk uz leju. Nevis tabula ar 40 lapām — viens ekrāns.",list:["Peļņa 30 dienās un kas mainījies","Katrs mīnuss atsevišķi: kur un kāpēc","Objekti un maiņas, kas strādā mīnusā"]},{name:"Guardian",text:"Var pajautāt tieši: «Kur mēs zaudējam visvairāk?» Guardian paskatīsies jūsu datus un atbildēs parastos vārdos, ar skaitļiem.",list:["Atbildes no jūsu datiem, nevis izdomātas","Padoms, ar ko sākt, nevis 20 punktu saraksts","Klientiem pats neraksta: sūtāt jūs"]}]},roles:{kicker:"Ko redz katrs",h:"Īpašnieks skatās. Vadītājs un darbinieki strādā",p:"Īpašniekam nav jālien svešās sarakstēs, darbiniekam jūsu skaitļi nav vajadzīgi. Tāpēc ekrāni ir dažādi — un skaitļus mainīt var tikai tie, kam tas pienākas.",items:[{role:"Īpašnieks",title:"Atverat telefonu un redzat naudu",text:"Nevis tabulu ar 40 lapām. Cik ienāca, cik aizgāja un kuri objekti velk uz leju. Pats neko nerediģē — tikai skatās.",rows:[["Palika pāri","2 915 €"],["Zaudējumi","1 187 €"],["Algas","9 100 €"]],foot:"Ko darīt vispirms: atbildiet diviem klientiem, kuri gaida kopš vakardienas."},{role:"Vadītājs",title:"Pieteikumi nepazūd WhatsApp",text:"No mājaslapas, e-pasta, pa telefonu — viss vienā sarakstā. Ja pieteikums stāv bez atbildes, to redz uzreiz.",rows:[["Birojs Vecrīgā","pirms 12 minūtēm"],["Dzīvoklis Āgenskalnā","gaida 2 stundas"],["Māja Jūrmalā","atbildējām, gaidām"]],foot:"Grafiks pa objektiem un aizvietotāji bez zvanīšanas visiem pēc kārtas."},{role:"Darbinieks",title:"Nav jāmeklē adrese sarakstē",text:"No rīta atvēra telefonu: kur braukt, cikos, kur atslēgas un kas jādara. Svešas algas un peļņu viņam nerāda.",rows:[["09:00–11:00","Birojs, Brīvības iela 21"],["14:00–16:30","Māja Mārupē, divatā"],["Ķīmija objektā","beidzas — paziņots"]],foot:"Atzīmēja izdarīto un atsūtīja foto. Nav ķīmijas? Nospieda pogu — jūs uzzinājāt uzreiz."}]},guardian:{kicker:"Guardian",h:"Var pajautāt tieši: «Kur palika nauda?»",p:"Guardian paskatīsies jūsu pasūtījumus, pavadzīmes, algas un pieteikumus un atbildēs parastos vārdos. Ar skaitļiem, lai var pārbaudīt.",q:"Kāpēc šomēnes palika tik maz?",a:"Bija 5 114 €, palika 2 915 €. Algas pieauga no 7 400 € līdz 9 100 €, bet klienti samaksāja tikai par 320 € vairāk. Cenas jūs necēlāt, bet cilvēkiem maksāt sākāt vairāk. Vēl 1 187 € pazuda pieteikumos bez atbildes, objektos mīnusā un tukšās stundās.",note:"Skaitļus Guardian ņem no jūsu datiem, nevis izdomā. Klientiem pats neko neraksta: vispirms jūs paskatāties un nospiežat «nosūtīt»."},causes:{kicker:"Kur pazūd nauda",h:"Parasti nauda nepazūd vienā vietā",p:"Un uzreiz to neredz. Te klientam neatbildēja. Tur objekts izrādījās dārgāks, nekā domāja. Citur cilvēks sēdēja bez darba, bet stundas viņam apmaksāja. Pa vienam sīkums, mēnesī sanāk daudz.",items:[{title:"Klientam atbildēja par vēlu",text:"9 pieteikumi nostāvēja ilgāk par diennakti. Cilvēks uzrakstīja vakarā, no rīta jau bija sarunājis ar citiem. Reti kāds gaida.",value:612,valueLabel:"varēja nopelnīt, ja atbildētu laikus"},{title:"Objekts paņemts, bet tas ir mīnusā",text:"Tādu sanāca 6. Cena it kā normāla, bet ceļš, ķīmija, lieka pusstunda un alga visu apēda. Uzzina par to parasti tad, kad mainīt jau par vēlu.",value:347,valueLabel:"tik daudz aizgāja mīnusā šajos objektos"},{title:"Cilvēkiem maksā, bet darba nav",text:"14 apmaksātas stundas bez objekta. Caurumi grafikā, braukāšana pāri visai pilsētai, kāds atbrauca par agru un gaidīja atslēgas.",value:228,valueLabel:"samaksāts par tukšām stundām"}],total:"Kopā mēnesī: 1 187 € garām kasei. Ja to redz tajā pašā dienā, daļu vēl var glābt. Pēc mēneša atliek tikai saskaitīt."},pilot:{kicker:"Pilots",h:"Paņemsim vienu uzņēmumu Rīgā uz 30 dienām",p:"Nevis desmit uzreiz. Vienu. Mēs gribam paši tikt skaidrībā ar jūsu darbu, nevis atsūtīt instrukcijas un pazust. Ja mēnesī labumu neredzēsiet — šķirsimies, un viss.",steps:[{title:"Vispirms vienkārši parādīsim",text:"15 minūtes jūsu telefonā, uz piemēra augšā. Bez prezentācijām ar 50 slaidiem. Nepatiks — tā arī pateiksiet."},{title:"Pēc tam pieslēgsim jūsu darbu",text:"Jūsu klientus, darbiniekus un grafiku. Iestatīsim mēs, no jums vajag tikai datus un pusstundu, lai visu pārbaudītu."},{title:"Mēnesi skatāties savus skaitļus",text:"Katru rītu redzams, ko nopelnījāt un kur zaudējāt. Pēc 30 dienām paši izlemsiet, vajag jums to vai ne."}]}},J={stats:[{value:1187,suffix:" €",label:"дыр нашли за один месяц"},{value:64,suffix:" €",label:"одна необъяснённая недостача при инвентаризации"},{value:30,suffix:"",label:"дней бесплатный пилот на одной точке"}],statsNote:"Цифры здесь выдуманные, только для примера. В пилоте поставим ваши заказы, накладные и расходы.",day:{kicker:"Как это работает, по шагам",h:"Один день компании — от сообщения клиента вечером до цифр утром",p:"Заявка, график, накладная, склад и деньги владельца одной цепочкой. Ничего не тонет в переписке WhatsApp и папке с бумагами.",steps:[{time:"21:47",title:"Клиент написал вечером",text:"Заявка сразу в списке, а не тонет в WhatsApp. Ответили через четыре минуты — клиент остался с вами.",card:["Новая заявка · WhatsApp","«Нужна уборка офиса, два раза в неделю»","Отвечено через 4 минуты"]},{time:"09:00",title:"Утром всё разложено по людям",text:"Кто куда едет и во сколько. Анна заболела? Замена видна сразу, а не обзванивать всех по очереди.",card:["Анна · Офис, улица Бривибас","Марис · Квартира, улица Тербатас","Анна + Лига · Дом в Марупе"]},{time:"11:30",title:"Поставщик привёз товар",text:"Сотрудник сфотографировал накладную — остатки обновились сами. Вечером никто не переписывает бумаги в Excel.",card:["Накладная № 114","Химия для пола · 4 канистры","Итого 186 €"]},{time:"15:10",title:"Видно, что заканчивается",text:"Химия закончится через пару дней. Заказали сейчас, а не поехали в магазин посреди работы.",card:["Химия для пола · осталось 2 канистры","Перчатки M · 1 упаковка","Заказать сейчас, пока есть время?"]},{time:"08:15",title:"Владелец открывает телефон",text:"Сколько осталось и куда делось остальное. Не в конце месяца, а в тот же день, когда ещё можно что-то спасти.",card:["Осталось · 2 915 €","Найдено дыр · 1 187 €","Начните с заявок без ответа"]}]},modules:{kicker:"Возможности",h:"Шесть модулей, одна система",p:"Не надо покупать шесть программ и вечерами сводить их в Excel. Заявки, люди, накладные, склад и деньги владельца живут в одном месте — и Guardian видит всё целиком.",items:[{name:"Заявки",text:"Клиент вечером написал в WhatsApp, позвонил или оставил заявку на сайте — всё падает в один список.",list:["Ответ за минуты, а не на следующее утро","Черновик ответа готов, отправляете вы","Ни одна заявка не тонет в переписке"]},{name:"График и сотрудники",text:"Кто сегодня на объектах, кто свободен, кто заболел. Сотрудник видит свои задания в телефоне.",list:["График по людям и объектам","Задания, адреса и фото в телефоне","Пустые оплаченные часы видны сразу"]},{name:"Накладные",text:"Поставщик привёз товар — сфотографировали накладную, остатки обновились сами. Папка с бумагами больше не нужна.",list:["Накладные по фото и через Telegram-бот","Цены поставщиков видны в истории","Дубли второй раз не оплачиваются"]},{name:"Склад и инвентаризация",text:"Химия, продукты, алкоголь, бельё, полотенца. Видно, что заканчивается, до того как закончилось совсем.",list:["Остатки и предупреждения «заканчивается»","Списания: испорчено, разбито, пропало","Слепая инвентаризация, недостача в евро"]},{name:"Деньги владельца",text:"Сколько пришло, сколько ушло на зарплаты и товар и какие объекты тянут вниз. Не таблица на 40 листов — один экран.",list:["Прибыль за 30 дней и что изменилось","Каждый минус отдельно: где и почему","Объекты и смены, работающие в минус"]},{name:"Guardian",text:"Можно спросить прямо: «Где мы теряем больше всего?» Guardian посмотрит ваши данные и ответит обычными словами, с цифрами.",list:["Ответы из ваших данных, а не выдуманные","Совет, с чего начать, а не список из 20 пунктов","Клиентам сам не пишет: отправляете вы"]}]},roles:{kicker:"Что видит каждый",h:"Владелец смотрит. Менеджер и сотрудники работают",p:"Владельцу не надо лезть в чужие переписки, сотруднику ваши цифры не нужны. Поэтому экраны разные — и менять цифры могут только те, кому положено.",items:[{role:"Владелец",title:"Открываете телефон и видите деньги",text:"Не таблицу на 40 листов. Сколько пришло, сколько ушло и какие объекты тянут вниз. Сам ничего не редактирует — только смотрит.",rows:[["Осталось","2 915 €"],["Потери","1 187 €"],["Зарплаты","9 100 €"]],foot:"Что сделать первым: ответьте двум клиентам, которые ждут со вчера."},{role:"Менеджер",title:"Заявки не тонут в WhatsApp",text:"С сайта, почты, по телефону — всё в одном списке. Если заявка стоит без ответа, это видно сразу.",rows:[["Офис в Вецриге","12 минут назад"],["Квартира в Агенскалнсе","ждёт 2 часа"],["Дом в Юрмале","ответили, ждём"]],foot:"График по объектам и замены без обзвона всех по очереди."},{role:"Сотрудник",title:"Не надо искать адрес в переписке",text:"Утром открыл телефон: куда ехать, во сколько, где ключи и что делать. Чужие зарплаты и прибыль ему не показывают.",rows:[["09:00–11:00","Офис, улица Бривибас 21"],["14:00–16:30","Дом в Марупе, вдвоём"],["Химия на объекте","заканчивается — сообщено"]],foot:"Отметил сделанное и прислал фото. Нет химии? Нажал кнопку — вы узнали сразу."}]},guardian:{kicker:"Guardian",h:"Можно спросить прямо: «Куда делись деньги?»",p:"Guardian посмотрит ваши заказы, накладные, зарплаты и заявки и ответит обычными словами. С цифрами, чтобы можно было проверить.",q:"Почему в этом месяце осталось так мало?",a:"Было 5 114 €, осталось 2 915 €. Зарплаты выросли с 7 400 € до 9 100 €, а клиенты заплатили только на 320 € больше. Цены вы не поднимали, а людям платить стали больше. Ещё 1 187 € пропало в заявках без ответа, объектах в минус и пустых часах.",note:"Цифры Guardian берёт из ваших данных, а не выдумывает. Клиентам сам ничего не пишет: сначала вы смотрите и нажимаете «отправить»."},causes:{kicker:"Куда уходят деньги",h:"Обычно деньги пропадают не в одном месте",p:"И сразу этого не видно. Тут клиенту не ответили. Там объект оказался дороже, чем думали. Где-то человек сидел без работы, а часы ему оплатили. По одному мелочь, за месяц набегает много.",items:[{title:"Клиенту ответили слишком поздно",text:"9 заявок простояли больше суток. Человек написал вечером, утром уже договорился с другими. Редко кто ждёт.",value:612,valueLabel:"можно было заработать, ответив вовремя"},{title:"Объект взяли, а он в минус",text:"Таких набралось 6. Цена вроде нормальная, но дорога, химия, лишние полчаса и зарплата всё съели. Узнают об этом обычно, когда менять уже поздно.",value:347,valueLabel:"столько ушло в минус на этих объектах"},{title:"Людям платят, а работы нет",text:"14 оплаченных часов без объекта. Дыры в графике, езда через весь город, кто-то приехал рано и ждал ключи.",value:228,valueLabel:"заплачено за пустые часы"}],total:"Итого за месяц: 1 187 € мимо кассы. Если видеть это в тот же день, часть ещё можно спасти. Через месяц остаётся только подсчитать."},pilot:{kicker:"Пилот",h:"Возьмём одну компанию в Риге на 30 дней",p:"Не десять сразу. Одну. Мы хотим сами разобраться в вашей работе, а не прислать инструкции и исчезнуть. Если за месяц пользы не увидите — разойдёмся, и всё.",steps:[{title:"Сначала просто покажем",text:"15 минут в вашем телефоне, на примере выше. Без презентаций на 50 слайдов. Не понравится — так и скажете."},{title:"Потом подключим вашу работу",text:"Ваших клиентов, сотрудников и график. Настроим мы, от вас нужны только данные и полчаса, чтобы всё проверить."},{title:"Месяц смотрите свои цифры",text:"Каждое утро видно, что заработали и где потеряли. Через 30 дней сами решите, нужно вам это или нет."}]}},X={stats:[{value:1187,suffix:" €",label:"of holes found in one month"},{value:64,suffix:" €",label:"one unexplained shortage at stocktake"},{value:30,suffix:"",label:"days of free pilot at one location"}],statsNote:"The numbers here are made up, just as an example. In the pilot we will put in your orders, invoices and expenses.",day:{kicker:"How it works, step by step",h:"One day in the company — from a client message in the evening to numbers in the morning",p:"Enquiries, schedule, invoices, stock and the owner’s money in one chain. Nothing drowns in a WhatsApp thread or a folder of papers.",steps:[{time:"21:47",title:"A client wrote in the evening",text:"The enquiry is in the list at once, not lost in WhatsApp. You replied in four minutes — the client stayed with you.",card:["New enquiry · WhatsApp","“We need office cleaning, twice a week”","Answered in 4 minutes"]},{time:"09:00",title:"In the morning everything is assigned",text:"Who goes where and when. Anna is sick? The replacement is visible at once, no calling everyone in turn.",card:["Anna · Office, Brīvības street","Māris · Flat, Tērbatas street","Anna + Līga · House in Mārupe"]},{time:"11:30",title:"The supplier delivered",text:"An employee photographed the invoice — stock updated itself. Nobody retypes papers into Excel in the evening.",card:["Invoice No. 114","Floor chemicals · 4 canisters","Total 186 €"]},{time:"15:10",title:"You see what is running out",text:"Chemicals will run out in a couple of days. You ordered now instead of driving to a shop mid-shift.",card:["Floor chemicals · 2 canisters left","Gloves M · 1 pack","Order now, while there is time?"]},{time:"08:15",title:"The owner opens the phone",text:"How much is left and where the rest went. Not at month’s end, but the same day, while something can still be saved.",card:["Left over · 2 915 €","Holes found · 1 187 €","Start with unanswered enquiries"]}]},modules:{kicker:"Features",h:"Six modules, one system",p:"No buying six programs and stitching them together in Excel at night. Enquiries, people, invoices, stock and the owner’s money live in one place — and Guardian sees it all together.",items:[{name:"Enquiries",text:"A client wrote on WhatsApp in the evening, called, or left a request on the website — it all lands in one list.",list:["Answers in minutes, not next morning","A draft reply is ready, you send it","No enquiry drowns in a chat thread"]},{name:"Schedule and staff",text:"Who is on sites today, who is free, who is sick. Employees see their tasks on the phone.",list:["Schedule by people and sites","Tasks, addresses and photos on the phone","Empty paid hours are visible at once"]},{name:"Invoices",text:"The supplier delivered — you photographed the invoice and stock updated itself. The paper folder is no longer needed.",list:["Invoices by photo and via Telegram bot","Supplier prices visible in history","Duplicates are not paid twice"]},{name:"Stock and stocktaking",text:"Chemicals, food, alcohol, linen, towels. You see what is running out before it is gone completely.",list:["Balances and “running out” warnings","Write-offs: spoiled, broken, missing","Blind stocktaking, shortage in euros"]},{name:"Owner’s money",text:"How much came in, how much went to wages and goods, and which sites drag you down. Not a 40-sheet table — one screen.",list:["Profit over 30 days and what changed","Every minus separately: where and why","Sites and shifts working at a loss"]},{name:"Guardian",text:"Ask directly: “Where do we lose the most?” Guardian looks at your data and answers in plain words, with numbers.",list:["Answers from your data, not invented","Advice on where to start, not a 20-point list","Never writes to clients itself: you send"]}]},roles:{kicker:"Who sees what",h:"The owner watches. The manager and staff work",p:"The owner does not need to dig through other people’s chats, and staff do not need your numbers. So the screens differ — and only those who should can change the figures.",items:[{role:"Owner",title:"Open the phone and see the money",text:"Not a 40-sheet table. How much came in, how much went out, and which sites drag you down. Edits nothing — only watches.",rows:[["Left over","2 915 €"],["Losses","1 187 €"],["Wages","9 100 €"]],foot:"First move: answer the two clients waiting since yesterday."},{role:"Manager",title:"Enquiries do not drown in WhatsApp",text:"From the website, email, by phone — all in one list. If an enquiry sits unanswered, you see it at once.",rows:[["Office in Old Riga","12 minutes ago"],["Flat in Āgenskalns","waiting 2 hours"],["House in Jūrmala","answered, waiting"]],foot:"Schedule by sites and replacements without calling everyone in turn."},{role:"Employee",title:"No hunting for an address in chats",text:"Opened the phone in the morning: where to go, when, where the keys are and what to do. Other people’s wages and profit are not shown.",rows:[["09:00–11:00","Office, Brīvības street 21"],["14:00–16:30","House in Mārupe, in a pair"],["Chemicals on site","running out — reported"]],foot:"Marked the work done and sent a photo. No chemicals? One tap — and you knew at once."}]},guardian:{kicker:"Guardian",h:"Ask directly: “Where did the money go?”",p:"Guardian looks at your orders, invoices, wages and enquiries and answers in plain words. With numbers, so you can check.",q:"Why is so little left this month?",a:"There was 5 114 €, and 2 915 € is left. Wages rose from 7 400 € to 9 100 €, but clients paid only 320 € more. You did not raise prices, but started paying people more. Another 1 187 € vanished in unanswered enquiries, loss-making sites and empty hours.",note:"Guardian takes the numbers from your data, it does not invent them. It never writes to clients itself: you look first and press “send”."},causes:{kicker:"Where the money goes",h:"Money usually does not vanish in one place",p:"And you do not see it at once. Here a client was not answered. There a site turned out pricier than thought. Somewhere a person sat idle while their hours were paid. Small one by one, a lot in a month.",items:[{title:"The client was answered too late",text:"9 enquiries sat for over a day. The person wrote in the evening; by morning they had agreed with someone else. Few people wait.",value:612,valueLabel:"could have been earned by answering in time"},{title:"A site taken on, but it loses money",text:"There were 6 of those. The price looked fine, but travel, chemicals, an extra half hour and wages ate it all. You usually learn this when it is too late to change.",value:347,valueLabel:"went into minus on those sites"},{title:"People are paid, but there is no work",text:"14 paid hours with no site. Gaps in the schedule, driving across the city, someone arrived early and waited for keys.",value:228,valueLabel:"paid for empty hours"}],total:"Total for the month: 1 187 € past the till. Seen the same day, some of it can still be saved. A month later all that is left is to count it."},pilot:{kicker:"Pilot",h:"We will take one company in Riga for 30 days",p:"Not ten at once. One. We want to understand your work ourselves, not send instructions and disappear. If you see no benefit in a month — we part ways, and that is it.",steps:[{title:"First we simply show you",text:"15 minutes on your phone, using the example above. No 50-slide presentations. If you do not like it, say so."},{title:"Then we connect your work",text:"Your clients, staff and schedule. We set it up; from you we need only the data and half an hour to check everything."},{title:"For a month you watch your numbers",text:"Every morning you see what you earned and where you lost. After 30 days you decide whether you need it or not."}]}},Q={lv:Y,ru:J,en:X},V=["cleaning","restaurant","hotel"],L={cleaning:"#2f9e6e",restaurant:"#3976c6",hotel:"#c94f4f"},M={ru:{kicker:"Клининг · Ресторан · Отель",h1:"Работа есть. А денег в конце месяца меньше, чем ждали",lead:"GuardianOps показывает владельцу, где уходят деньги: накладные по фото, склад, слепая инвентаризация и недостача сразу в евро.",cta:"Напишите нам",how:"Как работает",hint:"Двигайте мышь или палец — накладная поворачивается за вами",docTitle:"Накладная № 114",docFrom:"от поставщика · сегодня 08:15",docFoot:"Остатки обновились сами",chipShort:"Недостача",chipStock:"Склад обновился",chipReport:"Отчёт владельца · 30 дней",niches:{cleaning:"Клининг",restaurant:"Ресторан",hotel:"Отель"},captions:{cleaning:"Химия и расходники по объектам: видно, где ушло больше нормы.",restaurant:"Бар и кухня: промо списывается с выручкой €0 и не считается недостачей.",hotel:"Химия, бельё и расходники по номерам: недостача видна в евро."},rows:{cleaning:[["Химия для пола","4 канистры","+4"],["Перчатки M","10 упаковок","+10"],["Мешки 120 л","6 рулонов","+6"]],restaurant:[["Вино белое 0,75","12 бутылок","+12"],["Кофе зерно","6 кг","+6"],["Лосось филе","8 кг","+8"]],hotel:[["Полотенца","40 шт","+40"],["Шампунь 30 мл","120 шт","+120"],["Химия для ванн","5 л","+5"]]}},lv:{kicker:"Uzkopšana · Restorāns · Viesnīca",h1:"Darba netrūkst. Bet mēneša beigās naudas mazāk, nekā gaidījāt",lead:"GuardianOps parāda īpašniekam, kur pazūd nauda: pavadzīmes no foto, noliktava, aklā inventarizācija un iztrūkums uzreiz eiro.",cta:"Rakstiet mums",how:"Kā tas strādā",hint:"Kustiniet peli vai pirkstu — pavadzīme griežas līdzi",docTitle:"Pavadzīme Nr. 114",docFrom:"no piegādātāja · šodien 08:15",docFoot:"Atlikumi atjaunojās paši",chipShort:"Iztrūkums",chipStock:"Noliktava atjaunojās",chipReport:"Īpašnieka atskaite · 30 dienas",niches:{cleaning:"Uzkopšana",restaurant:"Restorāns",hotel:"Viesnīca"},captions:{cleaning:"Ķīmija un materiāli pa objektiem: redzams, kur aizgāja vairāk par normu.",restaurant:"Bārs un virtuve: promo norakstās ar €0 ieņēmumiem un nav iztrūkums.",hotel:"Ķīmija, veļa un materiāli pa numuriem: iztrūkums redzams eiro."},rows:{cleaning:[["Grīdas ķīmija","4 kannas","+4"],["Cimdi M","10 iepakojumi","+10"],["Maisi 120 l","6 ruļļi","+6"]],restaurant:[["Baltvīns 0,75","12 pudeles","+12"],["Kafijas pupiņas","6 kg","+6"],["Laša fileja","8 kg","+8"]],hotel:[["Dvieļi","40 gab.","+40"],["Šampūns 30 ml","120 gab.","+120"],["Vannas ķīmija","5 l","+5"]]}},en:{kicker:"Cleaning · Restaurant · Hotel",h1:"Plenty of work. Yet less money at month end than you expected",lead:"GuardianOps shows the owner where money leaks: invoices by photo, stock, blind inventory and the shortage straight in euros.",cta:"Write to us",how:"How it works",hint:"Move your mouse or finger — the invoice turns with you",docTitle:"Invoice No. 114",docFrom:"from supplier · today 08:15",docFoot:"Stock updated itself",chipShort:"Shortage",chipStock:"Stock updated",chipReport:"Owner report · 30 days",niches:{cleaning:"Cleaning",restaurant:"Restaurant",hotel:"Hotel"},captions:{cleaning:"Chemicals and supplies by site: see where usage ran over norm.",restaurant:"Bar and kitchen: promo writes off at €0 revenue, never as shortage.",hotel:"Chemicals, linen and supplies by room: shortage visible in euros."},rows:{cleaning:[["Floor chemicals","4 canisters","+4"],["Gloves M","10 packs","+10"],["Bags 120 l","6 rolls","+6"]],restaurant:[["White wine 0.75","12 bottles","+12"],["Coffee beans","6 kg","+6"],["Salmon fillet","8 kg","+8"]],hotel:[["Towels","40 pcs","+40"],["Shampoo 30 ml","120 pcs","+120"],["Bath chemicals","5 l","+5"]]}}};function Z(a,n){if(!n)return;const s=a.querySelector(".h3-stage"),r={x:4,y:-9};let o=r.x,e=r.y,i=r.x,l=r.y,c=0,u=!0;const k=()=>{s.style.setProperty("--rx",i.toFixed(2)+"deg"),s.style.setProperty("--ry",l.toFixed(2)+"deg"),s.style.setProperty("--px",(l/14).toFixed(3)),s.style.setProperty("--py",(-i/10).toFixed(3))};k();const h=()=>{i+=(o-i)*.09,l+=(e-l)*.09,k(),Math.abs(o-i)>.02||Math.abs(e-l)>.02?c=requestAnimationFrame(h):c=0},g=()=>{!c&&u&&(c=requestAnimationFrame(h))};a.addEventListener("pointermove",f=>{const y=a.getBoundingClientRect(),p=(f.clientX-y.left)/y.width*2-1,b=(f.clientY-y.top)/y.height*2-1;e=Math.max(-16,Math.min(16,p*16)),o=Math.max(-11,Math.min(11,-b*11)),g()}),a.addEventListener("pointerleave",()=>{o=r.x,e=r.y,g()}),new IntersectionObserver(f=>{u=f[0].isIntersecting,a.classList.toggle("inview",u),!u&&c&&(cancelAnimationFrame(c),c=0)},{threshold:.15}).observe(a)}const O={lv:{title:"GuardianOps bots",online:"tiešsaistē",typing:"raksta…",empName:"Anna · darbiniece",photoCaption:"Pavadzīme no piegādātāja",photoRows:[["Grīdas ķīmija","4 kannas"],["Cimdi M","10 iepakojumi"]],photoTotal:"Kopā 186 €",botMsg:"Pavadzīme Nr. 114 pieņemta, noliktava atjaunota. Pārbaudīt neko nevajag.",stockRows:[["Grīdas ķīmija","+4"],["Cimdi M","+10"],["Kafijas pupiņas","+6 kg"]],ownerQ:"Kur mēs zaudējam visvairāk?",guardianName:"Guardian",guardianA:"Neizskaidrots iztrūkums — {64 €}. Promo {212 €} stāv atsevišķi, tā nav zādzība. Piegādātāju cenas mēnesī +{12%}: to pašu ķīmiju tagad pērkat dārgāk.",alert:"Aklā inventarizācija slēgta. Iztrūkums −64 €. Darbinieks skaitli neredzēja.",replay:"Atkārtot"},ru:{title:"GuardianOps бот",online:"в сети",typing:"печатает…",empName:"Анна · сотрудник",photoCaption:"Накладная от поставщика",photoRows:[["Химия для пола","4 канистры"],["Перчатки M","10 упаковок"]],photoTotal:"Итого 186 €",botMsg:"Накладная № 114 принята, склад обновлён. Проверять ничего не надо.",stockRows:[["Химия для пола","+4"],["Перчатки M","+10"],["Кофе в зёрнах","+6 кг"]],ownerQ:"Где мы теряем больше всего?",guardianName:"Guardian",guardianA:"Необъяснённая недостача — {64 €}. Промо {212 €} стоит отдельно, это не кража. Цены поставщиков за месяц +{12%}: ту же химию теперь покупаете дороже.",alert:"Слепая инвентаризация закрыта. Недостача −64 €. Сотрудник цифру не видел.",replay:"Повторить"},en:{title:"GuardianOps bot",online:"online",typing:"typing…",empName:"Anna · employee",photoCaption:"Invoice from the supplier",photoRows:[["Floor chemicals","4 canisters"],["Gloves M","10 packs"]],photoTotal:"Total 186 €",botMsg:"Invoice No. 114 accepted, stock updated. Nothing to check.",stockRows:[["Floor chemicals","+4"],["Gloves M","+10"],["Coffee beans","+6 kg"]],ownerQ:"Where do we lose the most?",guardianName:"Guardian",guardianA:"Unexplained shortage — {64 €}. Promo {212 €} stands apart, that is not theft. Supplier prices are up {12%} this month: the same chemicals cost you more now.",alert:"Blind stocktake closed. Shortage −64 €. The employee never saw the number.",replay:"Replay"}},z=a=>a.replace(/[&<>"]/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[n]),_=a=>z(a).replace(/\{([^}]+)\}/g,'<b class="chat-num">$1</b>');function ee(a){return`
  <div class="phone" data-livechat>
    <div class="phone-head">
      <span class="mark small"><i class="g"></i><i class="b"></i><i class="r"></i></span>
      <div class="phone-title"><strong>${z(a.title)}</strong><small data-chat-status>${z(a.online)}</small></div>
      <button type="button" class="chat-replay" data-chat-replay>${z(a.replay)}</button>
    </div>
    <div class="phone-body">
      <div class="msg msg-out" data-step>
        <small class="msg-name">${z(a.empName)}</small>
        <div class="photo-card">
          <p class="photo-title">${z(a.photoCaption)}</p>
          ${a.photoRows.map(([n,s])=>`<p class="photo-row"><span>${z(n)}</span><span>${z(s)}</span></p>`).join("")}
          <p class="photo-total">${z(a.photoTotal)}</p>
        </div>
        <span class="msg-meta">11:30 <span class="ticks">✓✓</span></span>
      </div>
      <div class="msg msg-in" data-step>
        <p>${z(a.botMsg)}</p>
        <div class="chat-stock">
          ${a.stockRows.map(([n,s])=>`<p><span>${z(n)}</span><b>${z(s)}</b></p>`).join("")}
        </div>
        <span class="msg-meta">11:30</span>
      </div>
      <div class="msg msg-out" data-step>
        <p>${z(a.ownerQ)}</p>
        <span class="msg-meta">11:32 <span class="ticks">✓✓</span></span>
      </div>
      <div class="msg msg-in" data-step>
        <small class="msg-name guardian-name">${z(a.guardianName)}</small>
        <p>${_(a.guardianA)}</p>
        <span class="msg-meta">11:32</span>
      </div>
      <div class="msg msg-in msg-alert" data-step>
        <p>${z(a.alert)}</p>
        <span class="msg-meta">18:04</span>
      </div>
      <div class="msg msg-in msg-typing" data-typing aria-hidden="true"><span></span><span></span><span></span></div>
    </div>
  </div>`}const W=[["next",500],["typing-on",900],["typing-off",1100],["next",60],["next",1500],["typing-on",900],["typing-off",1400],["next",60],["next",1900]];function ae(a,n,s){const r=a.querySelector("[data-livechat]");if(!r)return;const o=[...r.querySelectorAll("[data-step]")],e=r.querySelector("[data-typing]"),i=r.querySelector("[data-chat-status]"),l=r.querySelector("[data-chat-replay]");if(!s){o.forEach(p=>p.classList.add("show")),l.hidden=!0;return}let c=0,u=0,k=0,h=!1,g=!1;const d=p=>{e.classList.toggle("show",p),i.textContent=p?n.typing:n.online},f=()=>{if(!h||g||!r.isConnected)return;const[p,b]=W[c];k=window.setTimeout(()=>{var m;if(r.isConnected){if(p==="typing-on"?d(!0):p==="typing-off"?d(!1):((m=o[u])==null||m.classList.add("show"),u++),c++,c>=W.length){g=!0,d(!1);return}f()}},b)};new IntersectionObserver(p=>{for(const b of p)h=b.isIntersecting,h?f():window.clearTimeout(k)},{threshold:.3}).observe(r),l.addEventListener("click",()=>{window.clearTimeout(k),c=0,u=0,g=!1,d(!1),o.forEach(p=>p.classList.remove("show")),r.offsetHeight,h=!0,f()})}const te={ru:{kicker:"Один кадр",h:"Недостача видна сразу. Как в кино — крупным планом",p:"Накладная прилетает в склад, остатки обновляются сами, а владелец видит цифру в евро. Без папок, таблиц и «разберёмся в конце месяца».",frameTag:"GuardianOps · склад",shelfTitle:"Склад · остатки",chipShort:"Недостача",chipReport:"Отчёт владельца · 30 дней",title:"Недостача −64 €. Видно сразу",titleSub:"Сотрудник считал вслепую и цифру не видел.",pilot:"Пилот 30 дней бесплатно",replay:"Смотреть ещё раз"},lv:{kicker:"Viens kadrs",h:"Iztrūkums redzams uzreiz. Kā kino — tuvplānā",p:"Pavadzīme ielido noliktavā, atlikumi atjaunojas paši, un īpašnieks redz skaitli eiro. Bez mapēm, tabulām un «mēneša beigās tiksim galā».",frameTag:"GuardianOps · noliktava",shelfTitle:"Noliktava · atlikumi",chipShort:"Iztrūkums",chipReport:"Īpašnieka atskaite · 30 dienas",title:"Iztrūkums −64 €. Redzams uzreiz",titleSub:"Darbinieks skaitīja aklā un skaitli neredzēja.",pilot:"Pilots 30 dienas bez maksas",replay:"Skatīties vēlreiz"},en:{kicker:"One shot",h:"The shortage shows at once. Like cinema — in close-up",p:"The invoice flies into stock, balances update themselves, and the owner sees the number in euros. No folders, spreadsheets or “we will sort it out at month end”.",frameTag:"GuardianOps · stock",shelfTitle:"Stock · balances",chipShort:"Shortage",chipReport:"Owner report · 30 days",title:"Shortage −64 €. Visible at once",titleSub:"The employee counted blind and never saw the number.",pilot:"30-day pilot, free",replay:"Watch again"}},v=a=>a.replace(/[&<>"]/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[n]);function se(a,n){const s=te[a],r=M[a];return`
  <section class="band cinema-band"><div class="section cinema" id="film">
    <p class="kicker">${v(s.kicker)}</p>
    <h2>${v(s.h)}</h2>
    <p class="section-lead">${v(s.p)}</p>

    <div class="film" data-film style="--accent:${L[n]}">
      <img class="film-bg" data-film-bg src="img/${n}-640.svg"
           srcset="img/${n}-640.svg 640w, img/${n}-960.svg 960w"
           sizes="(max-width: 760px) 94vw, 1320px" width="960" height="640"
           loading="lazy" decoding="async" alt="" />
      <div class="film-shade" aria-hidden="true"></div>

      <div class="film-world" aria-hidden="true">
        <div class="film-shelf">
          <p class="film-shelf-title">${v(s.shelfTitle)}</p>
          <div data-film-shelf>
            ${r.rows[n].map(o=>`<p class="film-shelf-row"><span>${v(o[0])}</span><span>${v(o[1])}</span><b>${v(o[2])}</b></p>`).join("")}
          </div>
          <p class="film-shelf-foot"><span class="h3-dot"></span>${v(r.docFoot)}</p>
        </div>

        <div class="film-doc">
          <div class="film-doc-back film-doc-back2"></div>
          <div class="film-doc-back film-doc-back1"></div>
          <div class="film-doc-face">
            <div class="film-doc-head">
              <span class="mark small"><i class="g"></i><i class="b"></i><i class="r"></i></span>
              <div><strong>${v(r.docTitle)}</strong><small>${v(r.docFrom)}</small></div>
              <span class="film-badge">186 €</span>
            </div>
            <div data-film-rows>
              ${r.rows[n].map(o=>`<div class="film-row"><span class="film-name">${v(o[0])}</span><span class="film-qty">${v(o[1])}</span><span class="film-plus">${v(o[2])}</span></div>`).join("")}
            </div>
            <div class="film-doc-foot"><span class="h3-dot"></span>${v(r.docFoot)}</div>
            <div class="film-beam"></div>
          </div>
        </div>

        <div class="film-chip film-chip-short"><small>${v(s.chipShort)}</small><strong>−64 €</strong></div>
        <div class="film-chip film-chip-report"><small>${v(s.chipReport)}</small><strong>1 187 €</strong></div>
        <div class="film-light"></div>
      </div>

      <div class="film-bar film-bar-top">
        <span class="mark small"><i class="g"></i><i class="b"></i><i class="r"></i></span>
        <span class="film-tag">${v(s.frameTag)}</span>
        <span class="film-niche-name" data-film-niche>${v(r.niches[n])}</span>
      </div>
      <div class="film-bar film-bar-bottom"></div>

      <div class="film-title">
        <p class="film-title-main">${v(s.title)}</p>
        <p class="film-title-sub">${v(s.titleSub)}</p>
        <a class="btn film-pilot" href="#pilot">${v(s.pilot)}</a>
      </div>
    </div>

    <div class="film-controls">
      <div class="h3-switch film-switch" role="tablist" aria-label="Niche">
        ${V.map(o=>`<button type="button" role="tab" data-film-niche-btn="${o}" class="${o===n?"on":""}" style="--sw:${L[o]}"><i></i>${v(r.niches[o])}</button>`).join("")}
      </div>
      <button type="button" class="chat-replay film-replay" data-film-replay>${v(s.replay)}</button>
    </div>
  </div></section>`}function ie(a,n,s){const r=a.querySelector("[data-film]");if(!r)return;const o=M[n];r.style.setProperty("--accent",L[s]);const e=r.querySelector("[data-film-bg]");e.src=`img/${s}-640.svg`,e.srcset=`img/${s}-640.svg 640w, img/${s}-960.svg 960w`,r.querySelector("[data-film-niche]").textContent=o.niches[s],r.querySelector("[data-film-rows]").innerHTML=o.rows[s].map(i=>`<div class="film-row"><span class="film-name">${v(i[0])}</span><span class="film-qty">${v(i[1])}</span><span class="film-plus">${v(i[2])}</span></div>`).join(""),r.querySelector("[data-film-shelf]").innerHTML=o.rows[s].map(i=>`<p class="film-shelf-row"><span>${v(i[0])}</span><span>${v(i[1])}</span><b>${v(i[2])}</b></p>`).join(""),a.querySelectorAll("[data-film-niche-btn]").forEach(i=>i.classList.toggle("on",i.dataset.filmNicheBtn===s))}function ne(a,n,s){const r=a.querySelector("[data-film]");if(!r)return;const o=a.querySelector("[data-film-replay]");if(a.querySelectorAll("[data-film-niche-btn]").forEach(m=>{m.addEventListener("click",()=>s(m.dataset.filmNicheBtn))}),!n){o.hidden=!0;return}let e=!1,i=!1;const l=()=>{r.classList.remove("play"),r.offsetHeight,r.classList.add("play"),i=!0};new IntersectionObserver(m=>{for(const w of m)e=w.isIntersecting,r.classList.toggle("inview",e),e&&!i&&l(),e||b()},{threshold:.35}).observe(r),o.addEventListener("click",l);let u=0,k=0,h=0,g=0,d=0;const f=()=>{r.style.setProperty("--cx",h.toFixed(3)),r.style.setProperty("--cy",g.toFixed(3))},y=()=>{h+=(u-h)*.08,g+=(k-g)*.08,f(),Math.abs(u-h)>.002||Math.abs(k-g)>.002?d=requestAnimationFrame(y):d=0},p=()=>{!d&&e&&(d=requestAnimationFrame(y))};function b(){d&&cancelAnimationFrame(d),d=0}r.addEventListener("pointermove",m=>{const w=r.getBoundingClientRect();u=(m.clientX-w.left)/w.width*2-1,k=(m.clientY-w.top)/w.height*2-1,p()}),r.addEventListener("pointerleave",()=>{u=0,k=0,p()})}const S=a=>a.replace(/[&<>"]/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[n]),E={ru:{cubeHint:"Тяните куб мышью или пальцем — или нажмите точку",cubeReport:"Отчёт владельца",cubeReportSub:"все шесть граней одним взглядом",cubeReportValue:"1 187 €",carouselPrev:"Предыдущая отрасль",carouselNext:"Следующая отрасль",carouselHint:"Листайте стрелками или свайпом"},lv:{cubeHint:"Velciet kubu ar peli vai pirkstu — vai nospiediet punktu",cubeReport:"Īpašnieka atskaite",cubeReportSub:"visas sešas skaldnes vienā skatā",cubeReportValue:"1 187 €",carouselPrev:"Iepriekšējā nozare",carouselNext:"Nākamā nozare",carouselHint:"Šķirstiet ar bultiņām vai velkot"},en:{cubeHint:"Drag the cube with mouse or finger — or tap a dot",cubeReport:"Owner report",cubeReportSub:"all six faces at one glance",cubeReportValue:"€1,187",carouselPrev:"Previous industry",carouselNext:"Next industry",carouselHint:"Use the arrows or swipe"}};function oe(a,n){const s=E[a],r=["front","right","back","left","top","bottom"];return`
  <div class="cube-wrap">
    <div class="cube-scene" data-cube>
      <div class="cube">
        ${n.map((o,e)=>`
        <div class="cube-face cube-${r[e]} tone-${o.tone}">
          <span class="cube-face-name">${S(o.name)}</span>
          <span class="cube-face-value">${S(o.value)}</span>
          <span class="cube-face-sub">${S(o.sub)}</span>
        </div>`).join("")}
      </div>
    </div>
    <div class="cube-dots" role="group" aria-label="Cube faces">
      ${n.map((o,e)=>`<button type="button" data-face="${e}" class="${e===0?"on":""}" aria-label="${S(o.name)}"></button>`).join("")}
    </div>
    <p class="cube-hint">${S(s.cubeHint)}</p>
  </div>`}const I=[[0,0],[0,-90],[0,-180],[0,-270],[-90,0],[90,0]];function re(a,n){const s=a.querySelector("[data-cube]");if(!s)return;const r=s.querySelector(".cube"),o=[...a.querySelectorAll("[data-face]")];let e=-14,i=-24,l=e,c=i,u=!1,k=!1,h=0,g=0,d=0;const f=()=>{r.style.transform=`rotateX(${e.toFixed(2)}deg) rotateY(${i.toFixed(2)}deg)`};f();const y=()=>{let m=0,w=1e9;I.forEach(([P,q],T)=>{const C=Math.abs((e-P+540)%360-180)+Math.abs((i-q+540)%360-180);C<w&&(w=C,m=T)}),o.forEach((P,q)=>P.classList.toggle("on",q===m))},p=m=>{if(g=0,!u)return;const w=Math.min(50,m-d);d=m,!k&&m>h&&(c+=w*.008,l+=(-14-l)*.01),e+=(l-e)*(k?.35:.07),i+=(c-i)*(k?.35:.07),f(),y(),g=requestAnimationFrame(p)},b=()=>{!g&&u&&n&&(d=performance.now(),g=requestAnimationFrame(p))};if(o.forEach(m=>{m.addEventListener("click",()=>{const[w,P]=I[Number(m.dataset.face)],q=Math.round((i-P)/360);l=w,c=P+q*360,h=performance.now()+6e3,n||(e=l,i=c,f(),y()),b()})}),n){let m=0,w=0;s.addEventListener("pointerdown",T=>{k=!0,m=T.clientX,w=T.clientY,s.setPointerCapture(T.pointerId),b()}),s.addEventListener("pointermove",T=>{k&&(c+=(T.clientX-m)*.45,l=Math.max(-72,Math.min(72,l-(T.clientY-w)*.35)),m=T.clientX,w=T.clientY,h=performance.now()+6e3,b())});const P=()=>{k=!1,h=performance.now()+6e3};s.addEventListener("pointerup",P),s.addEventListener("pointercancel",P),new IntersectionObserver(T=>{u=T[0].isIntersecting,u?b():g&&(cancelAnimationFrame(g),g=0)},{threshold:.3}).observe(s)}}function le(a,n){const s=E[a],r=["g","b","r"];return`
  <div class="car-wrap" data-carousel>
    <div class="car-stage">
      ${n.map((o,e)=>`
      <article class="card niche car-card" data-car="${e}">
        <img src="img/${o.img}-640.svg" srcset="img/${o.img}-640.svg 640w, img/${o.img}-960.svg 960w"
             sizes="(max-width: 760px) 86vw, 560px" width="960" height="640" loading="lazy" decoding="async" alt="${S(o.name)}" />
        <span class="niche-bar ${r[e]}"></span>
        <h3>${S(o.name)}</h3>
        <p class="niche-scenario">${S(o.scenario)}</p>
        <ul class="niche-list">${o.list.map(i=>`<li>${S(i)}</li>`).join("")}</ul>
      </article>`).join("")}
    </div>
    <div class="car-controls">
      <button type="button" class="car-arrow" data-car-prev aria-label="${S(s.carouselPrev)}">←</button>
      <div class="cube-dots car-dots">
        ${n.map((o,e)=>`<button type="button" data-car-dot="${e}" class="${e===0?"on":""}" aria-label="${S(o.name)}"></button>`).join("")}
      </div>
      <button type="button" class="car-arrow" data-car-next aria-label="${S(s.carouselNext)}">→</button>
    </div>
    <p class="cube-hint">${S(s.carouselHint)}</p>
  </div>`}function ce(a,n){var f,y;const s=a.querySelector("[data-carousel]");if(!s)return;const r=[...s.querySelectorAll(".car-card")],o=[...s.querySelectorAll("[data-car-dot]")],e=r.length;let i=0,l=!1,c=0,u=0;const k=()=>{r.forEach((p,b)=>{let m=b-i;m>e/2&&(m-=e),m<-e/2&&(m+=e),p.dataset.off=String(m),p.setAttribute("aria-hidden",m===0?"false":"true")}),o.forEach((p,b)=>p.classList.toggle("on",b===i))};k();const h=(p,b)=>{i=(p%e+e)%e,b&&(u=performance.now()+9e3),k()};(f=s.querySelector("[data-car-prev]"))==null||f.addEventListener("click",()=>h(i-1,!0)),(y=s.querySelector("[data-car-next]"))==null||y.addEventListener("click",()=>h(i+1,!0)),o.forEach(p=>p.addEventListener("click",()=>h(Number(p.dataset.carDot),!0))),r.forEach((p,b)=>p.addEventListener("click",()=>{b!==i&&h(b,!0)}));let g=null;const d=s.querySelector(".car-stage");d.addEventListener("pointerdown",p=>{g=p.clientX}),d.addEventListener("pointerup",p=>{if(g===null)return;const b=p.clientX-g;g=null,Math.abs(b)>42&&h(i+(b<0?1:-1),!0)}),d.addEventListener("pointercancel",()=>{g=null}),n&&new IntersectionObserver(b=>{l=b[0].isIntersecting,l&&!c?c=window.setInterval(()=>{l&&performance.now()>u&&!document.hidden&&h(i+1,!1)},4600):!l&&c&&(clearInterval(c),c=0)},{threshold:.35}).observe(s)}function pe(a,n){n&&a.querySelectorAll("[data-tilt]").forEach(s=>{const r=document.createElement("span");r.className="tilt-glare",r.setAttribute("aria-hidden","true"),s.appendChild(r);let o=0,e=0,i=0,l=0,c=0;const u=()=>{s.style.transform=`perspective(900px) rotateX(${i.toFixed(2)}deg) rotateY(${l.toFixed(2)}deg)`,s.style.setProperty("--gx",`${50+l*4}%`),s.style.setProperty("--gy",`${50-i*4}%`)},k=()=>{i+=(o-i)*.14,l+=(e-l)*.14,u(),Math.abs(o-i)>.03||Math.abs(e-l)>.03?c=requestAnimationFrame(k):(c=0,o===0&&e===0&&(s.style.transform=""))},h=()=>{c||(c=requestAnimationFrame(k))},g=(d,f)=>{const y=s.getBoundingClientRect(),p=(d-y.left)/y.width*2-1,b=(f-y.top)/y.height*2-1;e=Math.max(-7,Math.min(7,p*7)),o=Math.max(-6,Math.min(6,-b*6)),h()};s.addEventListener("pointermove",d=>{s.classList.add("tilt-live"),(d.pointerType==="mouse"||d.pointerType==="pen")&&g(d.clientX,d.clientY)}),s.addEventListener("pointerleave",()=>{o=0,e=0,h()}),s.addEventListener("pointerdown",d=>{s.classList.add("tilt-live"),d.pointerType==="touch"&&(g(d.clientX,d.clientY),window.setTimeout(()=>{o=0,e=0,h()},650))})})}function de(){if(A||N)return;const a=new IntersectionObserver(n=>{for(const s of n){if(!s.isIntersecting)continue;a.unobserve(s.target);const r=s.target,o=Number(r.dataset.to||0),e=r.dataset.suffix||"",i=performance.now(),l=900,c=u=>{const k=Math.min(1,(u-i)/l),h=Math.round(o*(1-Math.pow(1-k,3)));r.textContent=h.toLocaleString("ru-RU").replace(/\u00a0/g," ")+e,k<1&&requestAnimationFrame(c)};requestAnimationFrame(c)}},{threshold:.4});x.querySelectorAll(".count").forEach(n=>a.observe(n))}const G=new URLSearchParams(location.search),A=G.has("static"),ue=G.has("debug"),N=matchMedia("(prefers-reduced-motion: reduce)").matches;!A&&!N&&document.documentElement.classList.add("anim");A&&document.documentElement.classList.add("static");const R="guardianops.lv@gmail.com",x=document.getElementById("app");function me(){const a=localStorage.getItem("go-lang");if(a==="lv"||a==="ru"||a==="en")return a;const n=navigator.language.toLowerCase();return n.startsWith("ru")?"ru":(n.startsWith("lv"),"lv")}let j=me();function he(){const a=G.get("niche");if(a==="cleaning"||a==="restaurant"||a==="hotel")return a;const n=localStorage.getItem("go-niche");return n==="cleaning"||n==="restaurant"||n==="hotel"?n:"cleaning"}let $=he();const t=a=>a.replace(/[&<>"]/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[n]);function D(){const a=U[j],n=Q[j],s=M[j];document.documentElement.lang=j,document.title=a.title,x.innerHTML=`
  <header class="top">
    <a class="brand" href="#top" aria-label="GuardianOps">
      <span class="mark"><i class="g"></i><i class="b"></i><i class="r"></i></span>
      <span class="word">Guardian<b>Ops</b></span>
    </a>
    <nav class="nav">
      <a href="#niches">${t(a.nav.niches)}</a>
      <a href="#how">${t(a.nav.how)}</a>
      <a href="#pricing">${t(a.nav.pricing)}</a>
      <a href="#faq">${t(a.nav.faq)}</a>
    </nav>
    <div class="langs" role="group" aria-label="Language">
      ${["lv","ru","en"].map(e=>`<button data-lang="${e}" class="${e===j?"on":""}">${e.toUpperCase()}</button>`).join("")}
    </div>
    <a class="btn btn-small" href="#contact">${t(a.nav.cta)}</a>
  </header>

  <main id="top">
    <section class="h3-hero" id="hero" style="--accent:${L[$]}">
      <img class="h3-bg" src="img/${$}-640.svg" srcset="img/${$}-640.svg 640w, img/${$}-960.svg 960w" sizes="(max-width:900px) 100vw, 60vw" alt="" fetchpriority="low" />
      <div class="h3-in">
        <div class="hero-copy">
          <p class="h3-kicker">${t(s.kicker)}</p>
          <h1>${t(s.h1)}</h1>
          <p class="lead">${t(s.lead)}</p>
          <div class="cta-row">
            <a class="btn h3-cta" href="#contact">${t(s.cta)}</a>
            <a class="btn btn-ghost" href="#how">${t(s.how)}</a>
          </div>
          <div class="h3-switch" role="tablist" aria-label="Niche">
            ${V.map(e=>`<button type="button" role="tab" data-niche="${e}" class="${e===$?"on":""}" style="--sw:${L[e]}"><i></i>${t(s.niches[e])}</button>`).join("")}
          </div>
          <p class="h3-caption">${t(s.captions[$])}</p>
          <p class="note h3-note">${t(a.hero.note)}</p>
        </div>

        <div class="h3-stage">
          <div class="h3-scene">
            <div class="h3-doc">
              <div class="h3-layer h3-back2"></div>
              <div class="h3-layer h3-back1"></div>
              <div class="h3-face">
                <div class="h3-doc-head">
                  <span class="mark small"><i class="g"></i><i class="b"></i><i class="r"></i></span>
                  <div><strong>${t(s.docTitle)}</strong><small>${t(s.docFrom)}</small></div>
                  <span class="h3-badge">186 €</span>
                </div>
                <div class="h3-rows">
                  ${s.rows[$].map(e=>`<div class="h3-row"><span class="h3-name">${t(e[0])}</span><span class="h3-qty">${t(e[1])}</span><span class="h3-plus">${t(e[2])}</span></div>`).join("")}
                </div>
                <div class="h3-doc-foot"><span class="h3-dot"></span>${t(s.docFoot)}</div>
                <div class="h3-beam" aria-hidden="true"></div>
              </div>
            </div>
            <div class="h3-chip h3-chip-short"><small>${t(s.chipShort)}</small><strong>−64 €</strong></div>
            <div class="h3-chip h3-chip-stock"><span class="h3-dot"></span>${t(s.chipStock)}</div>
            <div class="h3-chip h3-chip-report"><small>${t(s.chipReport)}</small><strong>1 187 €</strong></div>
          </div>
          <p class="h3-hint">${t(s.hint)}</p>
        </div>
      </div>
    </section>


    <section class="stats-band reveal">
      <div class="stats">
        ${n.stats.map((e,i)=>`<div class="stat stagger" style="--d:${.1+i*.15}s"><b class="count" data-to="${e.value}" data-suffix="${t(e.suffix)}">${e.value}${t(e.suffix)}</b><span>${t(e.label)}</span></div>`).join("")}
      </div>
      <p class="note stats-note">${t(n.statsNote)}</p>
    </section>

    <section class="section scene" id="how">
      <div class="scene-grid">
        <div class="scene-copy">
          <p class="kicker">${t(a.scenes.invoice.kicker)}</p>
          <h2>${t(a.scenes.invoice.h)}</h2>
          <p class="section-lead">${t(a.scenes.invoice.p)}</p>
          <ul class="points">${a.scenes.invoice.points.map(e=>`<li>${t(e)}</li>`).join("")}</ul>
        </div>
        <div class="scene-visual" aria-hidden="true">
          <div class="doc fly-doc">
            <p class="inv-title">${t(a.scenes.invoice.docTitle)}</p>
            ${a.scenes.invoice.docRows.map(([e,i])=>`<p class="inv-row"><span>${t(e)}</span><span>${t(i)}</span></p>`).join("")}
            <p class="inv-total">${t(a.scenes.invoice.docTotal)}</p>
          </div>
          <div class="panel stock-panel">
            <p class="panel-title">${t(a.scenes.invoice.stockTitle)}</p>
            ${a.scenes.invoice.stockRows.map(([e,i,l],c)=>`<p class="stock-row stagger" style="--d:${.45+c*.18}s"><span>${t(e)}</span><span class="stock-num">${t(i)}</span><b class="plus">${t(l)}</b></p>`).join("")}
            <p class="panel-chip stagger" style="--d:1.05s">${t(a.scenes.invoice.chip)}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section scene scene-alt" id="blind">
      <div class="scene-grid">
        <div class="scene-copy">
          <p class="kicker">${t(a.scenes.blind.kicker)}</p>
          <h2>${t(a.scenes.blind.h)}</h2>
          <p class="section-lead">${t(a.scenes.blind.p)}</p>
          <ul class="points">${a.scenes.blind.points.map(e=>`<li>${t(e)}</li>`).join("")}</ul>
        </div>
        <div class="scene-visual" aria-hidden="true">
          <div class="panel emp-panel">
            <p class="panel-title">${t(a.scenes.blind.empTitle)}</p>
            ${a.scenes.blind.empRows.map(([e,i])=>`<p class="stock-row"><span>${t(e)}</span><span class="stock-num">${t(i)}</span></p>`).join("")}
            <p class="shutter">${t(a.scenes.blind.shutter)}</p>
            <p class="send-chip">${t(a.scenes.blind.send)}</p>
          </div>
          <div class="panel own-panel fly-own">
            <p class="panel-title">${t(a.scenes.blind.ownTitle)}</p>
            ${a.scenes.blind.ownRows.map(([e,i])=>`<p class="stock-row"><span>${t(e)}</span><span class="stock-num">${t(i)}</span></p>`).join("")}
            <p class="shortage-line"><span>${t(a.scenes.blind.shortageLabel)}</span><b>${t(a.scenes.blind.shortageValue)}</b></p>
          </div>
        </div>
      </div>
    </section>

    <section class="section scene" id="losses">
      <div class="scene-grid">
        <div class="scene-copy">
          <p class="kicker">${t(a.scenes.losses.kicker)}</p>
          <h2>${t(a.scenes.losses.h)}</h2>
          <p class="section-lead">${t(a.scenes.losses.p)}</p>
          <ul class="points">${a.scenes.losses.points.map(e=>`<li>${t(e)}</li>`).join("")}</ul>
        </div>
        <div class="scene-visual">
          ${oe(j,[...a.scenes.losses.lanes.map((e,i)=>({...e,tone:["green","blue","amber","grey"][i]})),{name:a.scenes.losses.badName,sub:a.scenes.losses.badSub,value:a.scenes.losses.badValue,tone:"red"},{name:E[j].cubeReport,sub:E[j].cubeReportSub,value:E[j].cubeReportValue,tone:"report"}])}
        </div>
      </div>
    </section>

    <section class="section scene scene-alt" id="report">
      <div class="scene-grid">
        <div class="scene-copy">
          <p class="kicker">${t(a.scenes.report.kicker)}</p>
          <h2>${t(a.scenes.report.h)}</h2>
          <p class="section-lead">${t(a.scenes.report.p)}</p>
          <ul class="points">${a.scenes.report.points.map(e=>`<li>${t(e)}</li>`).join("")}</ul>
        </div>
        <div class="scene-visual" aria-hidden="true">
          <div class="panel report-panel fly-report">
            <p class="panel-title">${t(a.scenes.report.cardTitle)}</p>
            ${a.scenes.report.rows.map(([e,i],l)=>`<p class="stock-row stagger" style="--d:${.4+l*.16}s"><span>${t(e)}</span><span class="stock-num">${t(i)}</span></p>`).join("")}
            <p class="inv-stamp report-stamp stagger" style="--d:1.1s">${t(a.scenes.report.stamp)}</p>
          </div>
        </div>
      </div>
    </section>


    <section class="band"><div class="section" id="day">
      <p class="kicker">${t(n.day.kicker)}</p>
      <h2>${t(n.day.h)}</h2>
      <p class="section-lead">${t(n.day.p)}</p>
      <div class="day-grid">
        ${n.day.steps.map((e,i)=>`
        <article class="card day-step reveal" style="--d:${i*.12}s">
          <span class="day-time">${t(e.time)}</span>
          <h3>${t(e.title)}</h3>
          <p>${t(e.text)}</p>
          <div class="mini-card">${e.card.map(l=>`<p>${t(l)}</p>`).join("")}</div>
        </article>`).join("")}
      </div>
    </div></section>

    <section class="section" id="modules">
      <p class="kicker">${t(n.modules.kicker)}</p>
      <h2>${t(n.modules.h)}</h2>
      <p class="section-lead">${t(n.modules.p)}</p>
      <div class="modules">
        ${n.modules.items.map((e,i)=>`
        <article class="card module reveal" data-tilt style="--d:${i%3*.12}s">
          <span class="step-n">${i+1}</span>
          <h3>${t(e.name)}</h3>
          <p>${t(e.text)}</p>
          <ul class="niche-list module-list">${e.list.map(l=>`<li>${t(l)}</li>`).join("")}</ul>
        </article>`).join("")}
      </div>
    </section>

    <section class="band"><div class="section" id="roles">
      <p class="kicker">${t(n.roles.kicker)}</p>
      <h2>${t(n.roles.h)}</h2>
      <p class="section-lead">${t(n.roles.p)}</p>
      <div class="roles">
        ${n.roles.items.map((e,i)=>`
        <article class="role reveal" style="--d:${i*.15}s">
          <span class="role-tag ${["b","g","r"][i]}-tag">${t(e.role)}</span>
          <h3>${t(e.title)}</h3>
          <p>${t(e.text)}</p>
          <div class="panel role-panel">
            ${e.rows.map(([l,c])=>`<p class="stock-row"><span>${t(l)}</span><span class="stock-num">${t(c)}</span></p>`).join("")}
            <p class="role-foot">${t(e.foot)}</p>
          </div>
        </article>`).join("")}
      </div>

      <div class="guardian-box reveal">
        <div class="guardian-copy">
          <p class="kicker">${t(n.guardian.kicker)}</p>
          <h2>${t(n.guardian.h)}</h2>
          <p class="section-lead">${t(n.guardian.p)}</p>
          <p class="note">${t(n.guardian.note)}</p>
        </div>
        ${ee(O[j])}
      </div>
    </div></section>

    <section class="section" id="causes">
      <p class="kicker">${t(n.causes.kicker)}</p>
      <h2>${t(n.causes.h)}</h2>
      <p class="section-lead">${t(n.causes.p)}</p>
      <div class="causes">
        ${n.causes.items.map((e,i)=>`
        <article class="card cause reveal" style="--d:${i*.15}s">
          <h3>${t(e.title)}</h3>
          <p>${t(e.text)}</p>
          <p class="cause-value"><b class="count" data-to="${e.value}" data-suffix=" €">${e.value} €</b><span>${t(e.valueLabel)}</span></p>
        </article>`).join("")}
      </div>
      <p class="pilot-line">${t(n.causes.total)}</p>
    </section>

    <section class="section band-in" id="niches">
      <h2>${t(a.niches.h)}</h2>
      <p class="section-lead">${t(a.niches.p)}</p>
      ${le(j,a.niches.items)}
    </section>


    ${se(j,$)}

    <section class="band"><div class="section" id="pilot">
      <p class="kicker">${t(n.pilot.kicker)}</p>
      <h2>${t(n.pilot.h)}</h2>
      <p class="section-lead">${t(n.pilot.p)}</p>
      <div class="steps pilot-steps">
        ${n.pilot.steps.map((e,i)=>`
        <article class="card reveal" style="--d:${i*.15}s">
          <span class="step-n big">${i+1}</span>
          <h3>${t(e.title)}</h3>
          <p>${t(e.text)}</p>
        </article>`).join("")}
      </div>
    </div></section>

    <section class="section" id="pricing">
      <h2>${t(a.pricing.h)}</h2>
      <p class="section-lead">${t(a.pricing.p)}</p>
      <div class="plans">
        ${a.pricing.plans.map((e,i)=>`
        <article class="card plan reveal ${i===1?"plan-main":""}" data-tilt style="--d:${i*.15}s">
          ${i===1?`<span class="plan-tag">${t(a.pricing.recommended)}</span>`:""}
          <h3>${t(e.name)}</h3>
          <p class="price">${t(e.price)} <small>${t(a.pricing.per)}</small></p>
          <p>${t(e.text)}</p>
          <ul>${e.feats.map(l=>`<li>${t(l)}</li>`).join("")}</ul>
          <a class="btn ${i===1?"":"btn-ghost"}" href="mailto:${R}?subject=${encodeURIComponent("GuardianOps "+e.name)}">${t(a.pricing.write)}</a>
        </article>`).join("")}
      </div>
      <p class="pilot-line">${t(a.pricing.pilot)}</p>
    </section>

    <section class="section" id="faq">
      <h2>${t(a.faq.h)}</h2>
      <div class="faq">
        ${a.faq.items.map(([e,i])=>`<details class="card reveal"><summary>${t(e)}</summary><p>${t(i)}</p></details>`).join("")}
      </div>
    </section>

    <section class="section contact" id="contact">
      <h2>${t(a.contact.h)}</h2>
      <p class="section-lead">${t(a.contact.p)}</p>
      <form class="lead-form" id="lead-form">
        <label>${t(a.contact.fName)}<input name="name" type="text" autocomplete="name" required /></label>
        <label>${t(a.contact.fContact)}<input name="contact" type="text" autocomplete="email" required /></label>
        <label>${t(a.contact.fType)}
          <select name="type">${a.contact.fTypes.map(e=>`<option>${t(e)}</option>`).join("")}</select>
        </label>
        <label>${t(a.contact.fMsg)}<textarea name="msg" rows="3"></textarea></label>
        <button class="btn btn-big" type="submit">${t(a.contact.write)}</button>
        <p class="note">${t(a.contact.fNote)}</p>
      </form>
      <p class="note"><a href="mailto:${R}">${R}</a></p>
    </section>
  </main>

  <footer class="footer">
    <span class="mark small"><i class="g"></i><i class="b"></i><i class="r"></i></span>
    <span>${t(a.footer)}</span>
    <a href="mailto:${R}">${R}</a>
  </footer>`,x.querySelectorAll("[data-lang]").forEach(e=>{e.addEventListener("click",()=>{j=e.dataset.lang,localStorage.setItem("go-lang",j),D(),window.scrollTo(0,0)})});const r=x.querySelector("#lead-form");r==null||r.addEventListener("submit",e=>{e.preventDefault();const i=new FormData(r),l=[`${a.contact.fName}: ${i.get("name")??""}`,`${a.contact.fContact}: ${i.get("contact")??""}`,`${a.contact.fType}: ${i.get("type")??""}`,"",String(i.get("msg")??"")].join(`
`);location.href=`mailto:${R}?subject=${encodeURIComponent(a.contact.subject)}&body=${encodeURIComponent(l)}`});const o=x.querySelector(".h3-hero");o&&(o.querySelectorAll("[data-niche]").forEach(e=>{e.addEventListener("click",()=>{$=e.dataset.niche,localStorage.setItem("go-niche",$),o.style.setProperty("--accent",L[$]);const i=o.querySelector(".h3-bg");i.src=`img/${$}-640.svg`,i.srcset=`img/${$}-640.svg 640w, img/${$}-960.svg 960w`,o.querySelector(".h3-caption").textContent=s.captions[$],o.querySelector(".h3-rows").innerHTML=s.rows[$].map(l=>`<div class="h3-row"><span class="h3-name">${t(l[0])}</span><span class="h3-qty">${t(l[1])}</span><span class="h3-plus">${t(l[2])}</span></div>`).join(""),o.querySelectorAll("[data-niche]").forEach(l=>l.classList.toggle("on",l===e)),ie(x,j,$)})}),Z(o,!A&&!N)),ae(x,O[j],!A&&!N),re(x,!A&&!N),ce(x,!A&&!N),pe(x,!A&&!N),ne(x,!A&&!N,e=>{var i;(i=x.querySelector(`.h3-hero [data-niche="${e}"]`))==null||i.click()}),ke()}function ke(){if(A||N)return;const a=new IntersectionObserver(n=>{for(const s of n)s.isIntersecting&&(s.target.classList.add("play"),a.unobserve(s.target))},{threshold:.25});x.querySelectorAll(".scene, .reveal").forEach(n=>a.observe(n)),de()}function ve(){if(!ue)return;const a=document.createElement("div");a.className="debug-box",a.textContent="FPS …",document.body.appendChild(a);let n=performance.now(),s=0,r=0,o=0,e=0,i=0;const l=c=>{const u=c-n;if(n=c,u<1e3&&(o++,e+=u,u>s&&(s=u),u>50&&r++),c-i>500&&o>0){i=c;const k=Math.round(1e3/(e/o));a.textContent=`FPS ${k} · worst ${Math.round(s)} ms · long ${r}`,o=0,e=0}requestAnimationFrame(l)};requestAnimationFrame(l),a.addEventListener("click",()=>{s=0,r=0})}D();var F;location.hash&&((F=document.querySelector(location.hash))==null||F.scrollIntoView());ve();
