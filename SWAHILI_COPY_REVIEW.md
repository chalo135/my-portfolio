# Kiswahili copy to check

Claude wrote the Kiswahili on this site. A fluent speaker should read every
line before the site goes live. This list is made from the content files, so
it holds only strings that exist today (26 December 2026).

To change one, edit the `.sw.ts` file named above its table. `{count}`,
`{date}`, `{name}`, `{time}`, `{left}` and `{total}` are filled in by the
site: keep them as they are.

## Look at these first

- **stoku** and **hesabu** (Salio, the till, About): I used them for "stock" and
  "the accounts". Check that a shopkeeper would say the same.
- **Debiti / Krediti** on the till: bookkeeping words. Are they the ones used in Kenya?
- **kutu ya majani** (Kahawa Smart): the name for coffee leaf rust. Check it
  against what farmers or the agriculture office say.
- **msanidi programu**: "software developer". It is on the ID card and in the
  Google titles, so it matters most.
- **kazi za freelance** and **kazi ya muda wote**: "freelance work" and
  "full-time roles", in the status line.
- **mafunzo ya vitendo (attachment)**: "attachment", on About.
- **makadirio**: "rounding", on the Salio page.
- **ndara**: "slippers", for Jade Wears.
- **Zana**: used as "Built with", before each project's list of tools.

Names, brands and technical names (Salio, M-Pesa, C#, Brake pads, GitHub) are
the same in both languages on purpose and are not listed.

## Home

`src/content/home.sw.ts`

| Key | English | Kiswahili |
|---|---|---|
| `heading` | Hi, I'm Chalo. | Habari, mimi ni Chalo. |
| `intro` | I'm Charles Ndirangu, a software developer in Nairobi. I build online shops and point-of-sale systems for small Kenyan businesses. | Mimi ni Charles Ndirangu, msanidi programu jijini Nairobi. Ninatengeneza maduka ya mtandaoni na mifumo ya mauzo kwa biashara ndogo za Kenya. |
| `ctaWork` | See my projects | Tazama miradi yangu |
| `ctaContact` | Contact me | Wasiliana nami |
| `noteLaptop` | my projects live in here | miradi yangu iko humu |
| `noteMe` | that's me | huyu ni mimi |
| `noteTug` | give it a tug | ivute kidogo |
| `notebookLabel` | ideas | mawazo |
| `laptopLabel` | See my projects | Tazama miradi yangu |
| `recent.heading` | Recent work | Kazi za hivi karibuni |
| `recent.all` | See all {count} projects | Tazama miradi yote {count} |
| `card.role` | Software developer | Msanidi programu |
| `card.alt` | A photo card of Charles Ndirangu hanging from a strap. | Kadi yenye picha ya Charles Ndirangu ikining'inia kwenye kamba. |

## Menu, footer, status line and small labels

`src/content/site.sw.ts`

| Key | English | Kiswahili |
|---|---|---|
| `site.role` | Software developer | Msanidi programu |
| `site.description` | I build online shops and point-of-sale systems for small Kenyan businesses. Based in Nairobi, Kenya. | Ninatengeneza maduka ya mtandaoni na mifumo ya mauzo kwa biashara ndogo za Kenya. Niko Nairobi, Kenya. |
| `site.ogLine` | I build online shops and point-of-sale systems for small Kenyan businesses. | Ninatengeneza maduka ya mtandaoni na mifumo ya mauzo kwa biashara ndogo za Kenya. |
| `site.personDescription` | Software developer in Nairobi, Kenya, who builds online shops and point-of-sale systems for small businesses. | Msanidi programu jijini Nairobi, Kenya, anayetengeneza maduka ya mtandaoni na mifumo ya mauzo kwa biashara ndogo. |
| `site.status` | Available now for full-time roles and freelance work. | Ninapatikana sasa kwa kazi ya muda wote na kazi za freelance. |
| `ui.skipToContent` | Skip to main content | Ruka hadi maudhui |
| `ui.primaryNavLabel` | Primary | Kuu |
| `ui.footerNavLabel` | Footer | Chini |
| `ui.homeLabel` | Home | Nyumbani |
| `ui.openMenu` | Open menu | Fungua menyu |
| `ui.siteMenu` | Site menu | Menyu ya tovuti |
| `ui.close` | Close | Funga |
| `ui.themeToLight` | Switch to the light theme | Badilisha kwa mandhari ya mchana |
| `ui.themeToDark` | Switch to the night theme | Badilisha kwa mandhari ya usiku |
| `ui.themeSwitch` | Switch theme | Badilisha mandhari |
| `ui.switchTo.en` | Switch to English | Badilisha kwa Kiingereza |
| `ui.switchTo.sw` | Switch to Kiswahili | Badilisha kwa Kiswahili |
| `navItems.0.label` | Work | Kazi |
| `navItems.1.label` | About | Kuhusu |
| `navItems.2.label` | Contact | Mawasiliano |
| `footerItems.0.label` | Home | Nyumbani |
| `footerItems.1.label` | Work | Kazi |
| `footerItems.2.label` | About | Kuhusu |
| `footerItems.3.label` | Contact | Mawasiliano |

## Work

`src/content/work.sw.ts`

| Key | English | Kiswahili |
|---|---|---|
| `heading` | Work | Kazi |
| `note` | some of the things I've built | baadhi ya vitu nilivyotengeneza |
| `sticky` | {count} projects | miradi {count} |
| `visitSite` | Visit site | Tembelea tovuti |
| `opensNewTab` | (opens in a new tab) | (inafunguka kwenye kichupo kipya) |
| `builtWith` | Built with | Zana |
| `techHeading` | What I work with | Ninachotumia kazini |
| `techIntro` | What I've used on the projects above, plus what I'm learning. | Nilichotumia kwenye miradi iliyo hapo juu, pamoja na ninachojifunza sasa. |
| `till.intro` | Try it. One sale prints the receipt, takes the item out of stock and updates the accounts. | Ijaribu. Uuzaji mmoja unachapisha risiti, unapunguza stoku na kusasisha hesabu. |
| `till.button` | Sell brake pads | Uza brake pads |
| `till.note` | go on, sell a few | haya, uza chache |
| `till.saleNumber` | Sale | Uuzaji |
| `till.total` | Total | Jumla |
| `till.left` | left in stock | zimebaki |
| `till.books` | The accounts | Hesabu |
| `till.account` | Account | Akaunti |
| `till.debit` | Debit | Debiti |
| `till.credit` | Credit | Krediti |
| `till.cash` | Cash | Pesa taslimu |
| `till.sales` | Sales | Mauzo |
| `till.costOfGoods` | Cost of goods | Gharama ya bidhaa |
| `till.stockAccount` | Stock | Stoku |
| `till.balanced` | Balanced | Zimelingana |
| `till.demo` | A small demo with made-up numbers. It works the way Salio does. | Mfano mdogo wenye nambari za kubuni. Unafanya kazi kama Salio. |
| `till.announce` | Sold. {left} left in stock. Debits and credits are both {total} shillings. | Imeuzwa. Zimebaki {left}. Debiti na krediti zote mbili ni shilingi {total}. |
| `hire.heading` | Need something like this? | Unahitaji kitu kama hiki? |
| `hire.body` | Tell me what your business does and what slows it down. I reply by WhatsApp or email. | Niambie biashara yako inafanya nini na nini kinaichelewesha. Nitakujibu kwa WhatsApp au barua pepe. |
| `hire.whatsapp` | WhatsApp me | Nitumie WhatsApp |
| `hire.contact` | Write me a note | Niandikie ujumbe |
| `hire.whatsappText` | Hi Chalo, I saw your work on charlesndirangu.com. I'd like to talk about  | Habari Chalo, nimeona kazi yako kwenye charlesndirangu.com. Ningependa kuzungumza kuhusu  |
| `projects.salio.tag` | my own product | bidhaa yangu mwenyewe |
| `projects.salio.descriptor` | A point of sale for small Kenyan shops. The sale, the stock and the accounts are saved together, so there's no second set of books to keep. | Mfumo wa mauzo kwa maduka madogo ya Kenya. Uuzaji, stoku na hesabu huhifadhiwa kwa pamoja, kwa hivyo hakuna daftari la pili la hesabu la kutunza. |
| `projects.salio.imageAlt` | Salio's sales screen: a parts list on the left and a KES 5,550 cart with cash, M-Pesa and credit buttons | Skrini ya mauzo ya Salio: orodha ya vipuri upande wa kushoto na kikapu cha KES 5,550 chenye vitufe vya pesa taslimu, M-Pesa na mkopo |
| `projects.pharimz.tag` | client work | kazi ya mteja |
| `projects.pharimz.descriptor` | An online shop for hoodies and football jerseys, with M-Pesa, PayPal and card checkout. | Duka la mtandaoni la hoodie na jezi za mpira, lenye malipo ya M-Pesa, PayPal na kadi. |
| `projects.pharimz.imageAlt` | The Pharimz Creatives home page: the shop's name in large letters beside a photo of hoodies on hangers | Ukurasa wa kwanza wa Pharimz Creatives: jina la duka kwa herufi kubwa kando ya picha ya hoodie zilizotundikwa |
| `projects.jade-wears.tag` | client work | kazi ya mteja |
| `projects.jade-wears.descriptor` | An online shop for perfumes, notebooks, slippers and small gifts, sorted so shoppers can browse by category. | Duka la mtandaoni la manukato, madaftari, ndara na zawadi ndogo, lililopangwa ili wanunuzi watafute bidhaa kwa aina. |
| `projects.jade-wears.imageAlt` | The Jade Wears home page: the line "Little things that feel like you" beside a photo of perfume, a notebook and fluffy slippers | Ukurasa wa kwanza wa Jade Wears: maneno "Little things that feel like you" kando ya picha ya manukato, daftari na ndara za manyoya |
| `projects.kahawa-smart.tag` | university project | mradi wa chuo kikuu |
| `projects.kahawa-smart.descriptor` | Take a photo of a coffee leaf and it checks for leaf rust, then an AI advisor explains what to do next. | Piga picha ya jani la kahawa, nayo inaangalia kama lina kutu ya majani. Kisha mshauri wa AI anaeleza la kufanya. |
| `projects.kahawa-smart.imageAlt` | Kahawa Smart's leaf scan: a photo of a spotted coffee leaf, the result Coffee Leaf Rust, and a chat with the AI advisor | Ukaguzi wa jani katika Kahawa Smart: picha ya jani la kahawa lenye madoa, jibu la Coffee Leaf Rust, na mazungumzo na mshauri wa AI |
| `projects.car-moto.descriptor` | A website for a car dealer. Buyers browse second-hand cars and spare parts, then ask about them on WhatsApp. | Tovuti ya muuzaji wa magari. Wanunuzi huangalia magari yaliyotumika na vipuri, kisha huuliza kupitia WhatsApp. |
| `projects.car-moto.imageAlt` | The car dealer's home page: the line "Drive Your Dream. Own It Today." above buttons to browse cars and shop parts | Ukurasa wa kwanza wa muuzaji wa magari: maneno "Drive Your Dream. Own It Today." juu ya vitufe vya kutazama magari na vipuri |
| `projects.agrofert.descriptor` | A company website for a fertilizer manufacturer. | Tovuti ya kampuni inayotengeneza mbolea. |
| `projects.agrofert.imageAlt` | The fertilizer company's home page: the line "Growing stronger farms" beside a drawing of green fields | Ukurasa wa kwanza wa kampuni ya mbolea: maneno "Growing stronger farms" kando ya mchoro wa mashamba ya kijani |

## Project pages

`src/content/projects.sw.ts`

| Key | English | Kiswahili |
|---|---|---|
| `hardPart` | The hard part | Sehemu ngumu |
| `builtWith` | Built with | Zana |
| `back` | Back to all {count} projects | Rudi kwa miradi yote {count} |
| `howBuilt` | How I built it | Nilivyoitengeneza |
| `pages.salio.meta.title` | Salio, a Point of Sale for Kenyan Shops \| Charles Ndirangu | Salio, Mfumo wa Mauzo kwa Maduka ya Kenya \| Charles Ndirangu |
| `pages.salio.meta.description` | How I'm building Salio, a point of sale that saves each sale, its stock change and its accounting entry together. C#, .NET and PostgreSQL. | Ninavyotengeneza Salio, mfumo wa mauzo unaohifadhi kila uuzaji, mabadiliko ya stoku na hesabu zake kwa pamoja. C#, .NET na PostgreSQL. |
| `pages.salio.heading` | A till that keeps its own books | Mfumo wa mauzo unaojiwekea hesabu |
| `pages.salio.intro.0` | A shop that sells on one system and keeps its accounts on another has to copy numbers between them, and that's where mistakes get in. Salio has one set of books. | Duka linalouza kwa mfumo mmoja na kuweka hesabu kwenye mwingine hulazimika kunakili nambari kati yake, na hapo ndipo makosa huingia. Salio ina daftari moja tu la hesabu. |
| `pages.salio.intro.1` | When a cashier rings up a sale, Salio saves the receipt, the stock change and the accounting entry together. If one part fails, none of it is saved, so the stock and the accounts can't drift apart. | Keshia anapouza kitu, Salio huhifadhi risiti, mabadiliko ya stoku na hesabu kwa pamoja. Sehemu moja ikishindwa, hakuna kinachohifadhiwa, kwa hivyo stoku na hesabu haziwezi kutofautiana. |
| `pages.salio.hardPart.0` | Money. Salio stores every amount in whole cents, so rounding can't lose a shilling. Each accounting entry is checked before it's saved, and one that doesn't balance is refused. More than 200 automated tests guard rules like these. | Pesa. Salio huhifadhi kila kiasi kwa senti kamili, kwa hivyo hakuna shilingi inayopotea kwa sababu ya makadirio. Kila ingizo la hesabu hukaguliwa kabla ya kuhifadhiwa, na lisilolingana hukataliwa. Zaidi ya majaribio 200 ya kiotomatiki hulinda kanuni kama hizi. |
| `pages.salio.hardPart.1` | It's shaped around my family's motorcycle spare-parts shop, and it has to be easy enough for my parents to use. I'm still building it. | Inafuata jinsi duka la familia yetu la vipuri vya pikipiki linavyofanya kazi, na lazima iwe rahisi vya kutosha kwa wazazi wangu kuitumia. Bado ninaitengeneza. |
| `pages.pharimz.meta.title` | Pharimz Creatives, an Online Shop with M-Pesa \| Charles Ndirangu | Pharimz Creatives, Duka la Mtandaoni lenye M-Pesa \| Charles Ndirangu |
| `pages.pharimz.meta.description` | How I added M-Pesa, PayPal and card payments to Pharimz Creatives, an online clothing shop, and kept each customer to their own orders. | Nilivyoweka malipo ya M-Pesa, PayPal na kadi kwenye Pharimz Creatives, duka la nguo la mtandaoni, na kuhakikisha kila mteja anaona oda zake tu. |
| `pages.pharimz.heading` | An online shop that takes M-Pesa | Duka la mtandaoni linalopokea M-Pesa |
| `pages.pharimz.intro.0` | Pharimz Creatives sells hoodies and football jerseys, priced in Kenyan shillings. I connected three ways to pay: M-Pesa, PayPal and cards. With M-Pesa, the customer gets a prompt on their phone and enters their PIN there. | Pharimz Creatives huuza hoodie na jezi za mpira, kwa bei za shilingi za Kenya. Niliunganisha njia tatu za kulipa: M-Pesa, PayPal na kadi. Kwa M-Pesa, mteja hupata ombi kwenye simu yake na kuweka PIN yake hapo. |
| `pages.pharimz.hardPart.0` | Making it safe. Anyone can try sending a shop a fake "payment received" message, or changing a number in a link to open someone else's order. I added checks so neither works, and database rules so each customer can only read their own records. | Kuifanya iwe salama. Mtu yeyote anaweza kujaribu kulitumia duka ujumbe bandia wa "malipo yamepokelewa", au kubadilisha nambari kwenye kiungo ili afungue oda ya mtu mwingine. Niliweka ukaguzi unaozuia yote mawili, na kanuni za hifadhidata ili kila mteja asome rekodi zake tu. |
| `pages.kahawa-smart.meta.title` | Kahawa Smart, a Coffee Leaf Rust Checker \| Charles Ndirangu | Kahawa Smart, Kukagua Kutu ya Majani ya Kahawa \| Charles Ndirangu |
| `pages.kahawa-smart.meta.description` | How I built Kahawa Smart, a university project that checks a photo of a coffee leaf for rust and answers questions about treatment. | Nilivyotengeneza Kahawa Smart, mradi wa chuo kikuu unaokagua picha ya jani la kahawa kama lina kutu na kujibu maswali kuhusu matibabu. |
| `pages.kahawa-smart.heading` | Checking a coffee leaf with a phone camera | Kukagua jani la kahawa kwa kamera ya simu |
| `pages.kahawa-smart.intro.0` | Coffee leaf rust is a fungus that attacks coffee plants. With Kahawa Smart, a farmer takes a photo of a leaf and sees whether it looks healthy or shows signs of rust. | Kutu ya majani ya kahawa ni ugonjwa wa kuvu unaoshambulia mimea ya kahawa. Kwa Kahawa Smart, mkulima hupiga picha ya jani na kuona kama linaonekana lenye afya au lina dalili za kutu. |
| `pages.kahawa-smart.intro.1` | I trained an image model on photos of healthy and rusted leaves, and built the Python service that runs it. An AI advisor then answers questions about treatment. It searches a set of documents on coffee leaf rust before it replies. | Nilifunza modeli ya picha kwa kutumia picha za majani yenye afya na yenye kutu, na nikatengeneza huduma ya Python inayoiendesha. Kisha mshauri wa AI hujibu maswali kuhusu matibabu. Kabla ya kujibu, hutafuta kwanza kwenye nyaraka kuhusu kutu ya majani ya kahawa. |
| `pages.kahawa-smart.hardPart.0` | Farms don't always have signal. When the phone is offline, the advisor shows general advice saved on the device and says that's what it is. | Mashamba hayana mtandao kila wakati. Simu isipokuwa na mtandao, mshauri huonyesha ushauri wa jumla uliohifadhiwa kwenye simu, na husema wazi kwamba ni ushauri wa jumla. |
| `pages.kahawa-smart.hardPart.1` | This was my university project. A photo check is a first look. It doesn't replace an agricultural officer. | Huu ulikuwa mradi wangu wa chuo kikuu. Ukaguzi wa picha ni hatua ya kwanza tu. Hauchukui nafasi ya afisa wa kilimo. |

## About

`src/content/about.sw.ts`

| Key | English | Kiswahili |
|---|---|---|
| `heading` | About | Kuhusu |
| `statement` | I'm Charles Ndirangu. Most people call me | Mimi ni Charles Ndirangu. Watu wengi huniita |
| `paragraphs.0` | I've been building software for small Kenyan businesses since April 2025. Most of it is online shops and point of sale, where the money, the stock and the customer records all have to agree. | Nimekuwa nikitengeneza programu kwa biashara ndogo za Kenya tangu Aprili 2025. Nyingi ni maduka ya mtandaoni na mifumo ya mauzo, ambapo pesa, stoku na rekodi za wateja lazima zilingane. |
| `paragraphs.1` | For Pharimz Creatives, a clothing shop, I added M-Pesa, PayPal and card payments, and made sure customers can only open their own orders. In Salio, my own point of sale, each sale updates the stock and the accounts together. If an entry doesn't balance, it's refused. | Kwa Pharimz Creatives, duka la nguo, niliweka malipo ya M-Pesa, PayPal na kadi, na nikahakikisha kila mteja anaweza kufungua oda zake tu. Katika Salio, mfumo wangu mwenyewe wa mauzo, kila uuzaji unasasisha stoku na hesabu kwa pamoja. Ingizo la hesabu lisipolingana, linakataliwa. |
| `paragraphs.2` | I also know the other side of the counter. I serve customers at my family's motorcycle spare-parts shop, and Salio is shaped around how that shop works. | Ninajua pia upande wa pili wa kaunta. Ninahudumia wateja katika duka la familia yetu la vipuri vya pikipiki, na Salio inafuata jinsi duka hilo linavyofanya kazi. |
| `paragraphs.3` | I have a BSc in Computer Technology from Multimedia University of Kenya (2026), a customer service certificate from Griffin Global Bootcamp, and ALX's Data and AI Literacy certificate. In 2024 I did a network attachment at Fiberlink. | Nina Shahada ya Sayansi (BSc) katika Teknolojia ya Kompyuta kutoka Chuo Kikuu cha Multimedia cha Kenya (2026), cheti cha huduma kwa wateja kutoka Griffin Global Bootcamp, na cheti cha Data and AI Literacy kutoka ALX. Mwaka 2024 nilifanya mafunzo ya vitendo (attachment) ya mitandao ya kompyuta katika Fiberlink. |
| `photoAlt` | Charles Ndirangu in a black shirt, arms folded, against a gray wall | Charles Ndirangu akiwa amevaa shati jeusi, amekunja mikono, mbele ya ukuta wa kijivu |
| `photoCaption` | me, somewhere in Nairobi | mimi, mahali fulani Nairobi |
| `cvButton` | Download my CV | Pakua CV yangu |
| `notebookTitle` | My data | Data yangu |
| `updated` | Updated {date} | Imesasishwa {date} |
| `labels.livesIn` | Lives in | Makazi |
| `labels.buildingSince` | Building since | Nilianza |
| `labels.speaks` | Speaks | Lugha |
| `labels.learning` | Learning | Ninajifunza |
| `labels.monthsIn` | Months in | Miezi hadi sasa |
| `values.livesIn` | Nairobi and Nyeri | Nairobi na Nyeri |
| `values.buildingSince` | April 2025 | Aprili 2025 |
| `values.speaks` | English, Kiswahili | Kiingereza, Kiswahili |
| `values.learning` | C# and .NET | C# na .NET |

## Contact

`src/content/contact.sw.ts`

| Key | English | Kiswahili |
|---|---|---|
| `heading` | Let's talk | Tuzungumze |
| `intro` | Hiring, or need something built? Send me a note and I'll reply by email or WhatsApp. | Unaajiri, au unahitaji kitu kitengenezwe? Nitumie ujumbe, nami nitakujibu kwa barua pepe au WhatsApp. |
| `form.nameLabel` | Your name | Jina lako |
| `form.topicLegend` | What's it about? | Ni kuhusu nini? |
| `form.topics.job` | A job | Kazi |
| `form.topics.project` | A project | Mradi |
| `form.topics.other` | Something else | Kitu kingine |
| `form.messageLabel` | Message | Ujumbe |
| `form.messagePlaceholder` | Tell me about the role or project. | Niambie kuhusu kazi au mradi. |
| `form.submit` | Open in your email app | Fungua kwenye programu ya barua pepe |
| `form.helper` | This opens your email app with your note filled in. | Hii inafungua programu yako ya barua pepe ikiwa na ujumbe wako tayari. |
| `form.whatsapp` | Send on WhatsApp | Tuma kwa WhatsApp |
| `form.sent` | Your email app should be open now. If it isn't, send the same note on WhatsApp. | Programu yako ya barua pepe inapaswa kuwa imefunguka. Kama haijafunguka, tuma ujumbe huo huo kwa WhatsApp. |
| `form.nameError` | Add your name. | Weka jina lako. |
| `form.messageError` | Write a message. | Andika ujumbe. |
| `form.subjects.job` | Job opportunity from {name} | Nafasi ya kazi kutoka kwa {name} |
| `form.subjects.project` | Project inquiry from {name} | Ombi la mradi kutoka kwa {name} |
| `form.subjects.other` | Hello from {name} | Salamu kutoka kwa {name} |
| `address.to` | To | Kwa |
| `stamp.label` | Time in Nairobi: {time} | Saa za Nairobi: {time} |
| `stamp.labelPending` | Time in Nairobi | Saa za Nairobi |
| `direct.heading` | Or reach me directly | Au wasiliana nami moja kwa moja |
| `direct.email` | Email | Barua pepe |
| `direct.copy` | Copy email | Nakili barua pepe |
| `direct.copied` | Copied | Imenakiliwa |

## Google titles and descriptions, and error pages

`src/content/pages.sw.ts`

| Key | English | Kiswahili |
|---|---|---|
| `meta.home.title` | Charles Ndirangu (Chalo) \| Software Developer in Nairobi | Charles Ndirangu (Chalo) \| Msanidi Programu Nairobi |
| `meta.home.description` | I'm Charles Ndirangu Mwangi, a software developer in Nairobi, Kenya. I build online shops with M-Pesa checkout and point-of-sale systems. | Mimi ni Charles Ndirangu Mwangi, msanidi programu jijini Nairobi, Kenya. Ninatengeneza maduka ya mtandaoni yenye malipo ya M-Pesa na mifumo ya mauzo. |
| `meta.work.title` | Projects: POS and M-Pesa Shops \| Charles Ndirangu | Miradi: Mifumo ya Mauzo na Maduka ya M-Pesa \| Charles Ndirangu |
| `meta.work.description` | Six projects by Charles Ndirangu: the Salio point of sale, online shops with M-Pesa checkout, and an app that spots coffee leaf rust. | Miradi sita ya Charles Ndirangu: mfumo wa mauzo wa Salio, maduka ya mtandaoni yenye malipo ya M-Pesa, na programu inayotambua kutu ya majani ya kahawa. |
| `meta.about.title` | About Charles Ndirangu (Chalo), Software Developer | Kuhusu Charles Ndirangu (Chalo), Msanidi Programu |
| `meta.about.description` | Charles Ndirangu Mwangi builds software for small Kenyan businesses. BSc Computer Technology, Multimedia University of Kenya. Download my CV. | Charles Ndirangu Mwangi hutengeneza programu kwa biashara ndogo za Kenya. BSc ya Teknolojia ya Kompyuta, Chuo Kikuu cha Multimedia cha Kenya. Pakua CV yangu. |
| `meta.contact.title` | Hire a Software Developer in Nairobi \| Charles Ndirangu | Ajiri Msanidi Programu Nairobi \| Charles Ndirangu |
| `meta.contact.description` | Hiring, or need a website, online shop or point of sale in Kenya? Email or WhatsApp Charles Ndirangu in Nairobi. | Unaajiri, au unahitaji tovuti, duka la mtandaoni au mfumo wa mauzo nchini Kenya? Mwandikie Charles Ndirangu, jijini Nairobi, kwa barua pepe au WhatsApp. |
| `notFound.title` | Nothing here | Hakuna kitu hapa |
| `notFound.body` | This page doesn't exist. | Ukurasa huu haupo. |
| `notFound.back` | Back home | Rudi nyumbani |
| `error.title` | Something went wrong. | Kuna hitilafu. |
| `error.body` | The page could not load. Try again. | Ukurasa haukuweza kufunguka. Jaribu tena. |
| `error.retry` | Try again | Jaribu tena |
| `error.home` | Back home | Rudi nyumbani |
