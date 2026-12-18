const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "data");
const DB_FILE = path.join(DATA_DIR, "database.json");

const SEED_BUSINESSES = [
  {
    id: 1,
    name: "Upwork",
    website: "https://www.upwork.com",
    phone: "N/A (Global Platform)",
    till: "N/A",
    years: "Miaka 10+ (tangu 2015 baada ya Elance-oDesk)",
    reviews: "Reviews nyingi nzuri duniani na Kenya, malipo ya uhakika kupitia Escrow.",
    asks_money_before: false,
    score: 95,
    status: "LEGIT",
    reason: "Upwork ni kampuni halisi na kubwa duniani kwa kazi za mtandaoni. Haiombi pesa yoyote kabla ya kupata kazi, badala yake wanakata asilimia ndogo tu baada ya mteja kukulipa. Ina mfumo salama wa kulinda malipo yako na Wakenya wengi wanalipwa kupitia M-Pesa/Payoneer."
  },
  {
    id: 2,
    name: "Toloka",
    website: "https://toloka.ai",
    phone: "N/A (Global App)",
    till: "N/A",
    years: "Miaka 9+ (tangu 2014)",
    reviews: "Reviews nzuri za kazi ndogo ndogo za AI data labeling, malipo madogo lakini ya kweli.",
    asks_money_before: false,
    score: 90,
    status: "LEGIT",
    reason: "Toloka ni jukwaa halisi la kazi za AI data annotation na uingizaji taarifa. Hukulipi pesa yoyote kujiunga au kuanza kazi. Malipo yanaweza kutoka kupitia Payoneer au Skrill bila ada ya awali."
  },
  {
    id: 3,
    name: "Clickworker",
    website: "https://www.clickworker.com",
    phone: "N/A (Germany Based)",
    till: "N/A",
    years: "Miaka 18+ (tangu 2005)",
    reviews: "Inaaminika sana kwa microtasks na UHRS, malipo ya kila wiki kupitia Payoneer.",
    asks_money_before: false,
    score: 88,
    status: "LEGIT",
    reason: "Clickworker ni kampuni ya Ujerumani yenye uzoefu wa zaidi ya miaka 18. Haiombi pesa kabla ya kazi na ina kazi za kweli za kuandika, kuhakiki data na tafiti. Malipo hutumwa moja kwa moja ukifikisha kiwango cha chini."
  },
  {
    id: 4,
    name: "Rev",
    website: "https://www.rev.com",
    phone: "N/A (USA Based)",
    till: "N/A",
    years: "Miaka 14+ (tangu 2010)",
    reviews: "Moja ya kampuni bora za transcription na captions duniani.",
    asks_money_before: false,
    score: 92,
    status: "LEGIT",
    reason: "Rev ni kampuni maarufu na halisi ya transcription na kutengeneza captions za video. Kujiunga ni bure kabisa na unahitaji kupita mtihani wa Kiingereza tu. Wanalipa kila wiki kupitia PayPal kwa kazi ulizokamilisha."
  },
  {
    id: 5,
    name: "Jumia",
    website: "https://www.jumia.co.ke",
    phone: "0711011011",
    till: "Paybill rasmi kwenye app ya Jumia",
    years: "Miaka 12+ nchini Kenya",
    reviews: "Duka kubwa zaidi la mtandaoni Kenya, ina ofisi na vituo vya kuchukulia mizigo.",
    asks_money_before: false,
    score: 85,
    status: "LEGIT",
    reason: "Jumia Kenya ni kampuni halisi na iliyosajiliwa nchini Kenya yenye vituo vingi vya huduma. Kumbuka kutumia website au app rasmi ya jumia.co.ke pekee na usilipe kupitia namba za watu binafsi wanaojidai ni maagent wa WhatsApp."
  },
  {
    id: 6,
    name: "TranscribeMe",
    website: "https://www.transcribeme.com",
    phone: "N/A (Global Platform)",
    till: "N/A",
    years: "Miaka 13+ (tangu 2011)",
    reviews: "Inasifiwa sana na wanaoanza transcription Kenya kwa vipande vifupi vya sauti.",
    asks_money_before: false,
    score: 91,
    status: "LEGIT",
    reason: "TranscribeMe ni tovuti halisi inayolipa watu kubadilisha sauti kuwa maandishi. Hawatozi ada yoyote ya usajili wala mafunzo. Unapita mtihani wa bure mtandaoni na unaanza kulipwa kwa kila dakika ya sauti."
  },
  {
    id: 7,
    name: "Remotasks",
    website: "https://www.remotasks.com",
    phone: "N/A (Scale AI)",
    till: "N/A",
    years: "Miaka 7+ (chini ya Scale AI)",
    reviews: "Kazi za kufundisha AI, malipo ya kila wiki kupitia PayPal/AirTM.",
    asks_money_before: false,
    score: 87,
    status: "LEGIT",
    reason: "Remotasks ni jukwaa halisi chini ya kampuni kubwa ya Scale AI. Mafunzo na usajili ni bure kabisa bila kuomba pesa. Kazi hutegemea upatikanaji wa miradi na kufaulu mitihani ya mradi husika."
  },
  {
    id: 8,
    name: "Outlier",
    website: "https://outlier.ai",
    phone: "N/A (Scale AI)",
    till: "N/A",
    years: "Miaka 3+ (chini ya Scale AI)",
    reviews: "Malipo mazuri ya saa kwa kuandika na kukagua majibu ya AI.",
    asks_money_before: false,
    score: 93,
    status: "LEGIT",
    reason: "Outlier AI ni jukwaa halisi la kufundisha akili bandia linalomilikiwa na Scale AI. Haiombi pesa yoyote kujiunga na hutoa malipo mazuri kwa saa kupitia PayPal au AirTM. Usinunue akaunti za watu kwani hiyo ni kinyume na sheria zao."
  },
  {
    id: 9,
    name: "Fiverr",
    website: "https://www.fiverr.com",
    phone: "N/A (Global Marketplace)",
    till: "N/A",
    years: "Miaka 14+ (tangu 2010)",
    reviews: "Soko kubwa la kimataifa la kuuza ujuzi kama uandishi, design na VA.",
    asks_money_before: false,
    score: 90,
    status: "LEGIT",
    reason: "Fiverr ni soko halisi na la kimataifa linalounganisha wafanyakazi wa mtandaoni na wateja. Kufungua akaunti na kutengeneza Gig ni bure kabisa. Fiverr inalinda malipo yako na unatoa pesa kupitia Payoneer moja kwa moja hadi M-Pesa."
  },
  {
    id: 10,
    name: "Freelancer",
    website: "https://www.freelancer.com",
    phone: "N/A (Australia Listed)",
    till: "N/A",
    years: "Miaka 15+ (tangu 2009)",
    reviews: "Kampuni iliyosajiliwa kwenye soko la hisa Australia, ina kazi nyingi.",
    asks_money_before: false,
    score: 86,
    status: "LEGIT",
    reason: "Freelancer.com ni kampuni halisi ya kimataifa iliyosajiliwa kisheria. Haikulipishi kupata kazi za awali na ina mfumo wa Milestone Payment kulinda mfanyakazi. Tahadhari tu na wateja ndani yake wanaokuita Telegram au kuomba pesa ya security deposit."
  },
  {
    id: 11,
    name: "GoTranscript",
    website: "https://gotranscript.com",
    phone: "N/A (UK Based)",
    till: "N/A",
    years: "Miaka 18+ (tangu 2005)",
    reviews: "Inajulikana sana Kenya kwa kazi za transcription na malipo ya Ijumaa.",
    asks_money_before: false,
    score: 88,
    status: "LEGIT",
    reason: "GoTranscript ni kampuni halisi yenye makao yake Uingereza tangu 2005. Kuomba kazi ni bure kupitia mtihani wao kwenye tovuti rasmi. Wanalipa kila wiki kupitia PayPal au Payoneer bila kuomba ada ya kufungua akaunti."
  },
  {
    id: 12,
    name: "iWriter",
    website: "https://www.iwriter.com",
    phone: "N/A (Global Platform)",
    till: "N/A",
    years: "Miaka 12+ (tangu 2011)",
    reviews: "Tovuti halisi ya uandishi wa makala, japo ushindani wa nafasi mpya ni mkubwa.",
    asks_money_before: false,
    score: 80,
    status: "LEGIT",
    reason: "iWriter ni tovuti halisi ya kuandika makala kwa Kiingereza ambayo imekuwepo kwa muda mrefu. Hawakuombi pesa za usajili, ingawa unahitaji kufaulu jaribio la uandishi. Malipo hutumwa kupitia PayPal ukishafikisha kiwango cha chini."
  },
  {
    id: 13,
    name: "Forex Lipa 5000",
    website: "Hakuna tovuti rasmi (Telegram/WhatsApp pekee)",
    phone: "Namba binafsi za WhatsApp",
    till: "Till/Paybill za watu binafsi",
    years: "Chini ya mwaka 1 (huwa wanabadilisha majina)",
    reviews: "Malalamiko mengi ya watu kupoteza pesa baada ya kutuma 5,000 KES.",
    asks_money_before: true,
    score: 10,
    status: "SCAM",
    reason: "Huu ni utapeli wa wazi (SCAM). Wanakuahidi faida ya haraka na kubwa baada ya kutuma 5,000 KES kwa WhatsApp au Telegram, kisha wanakublock au kuomba pesa zaidi ya 'withdrawal fee'. Kampuni halisi za Forex hazihitaji utume pesa kwa mtu binafsi akuinvestie."
  },
  {
    id: 14,
    name: "Pesa Haraka App",
    website: "APK links zisizo rasmi / WhatsApp",
    phone: "Namba zisizo rasmi",
    till: "N/A",
    years: "Haieleweki / Haijasajiliwa CBK",
    reviews: "Inaomba 'processing fee' kabla ya kukupa mkopo na inaiba taarifa za simu.",
    asks_money_before: true,
    score: 15,
    status: "SCAM",
    reason: "Pesa Haraka App ni utapeli unaotumia jina la mikopo ya haraka kuwaibia Wakenya. Wanakuomba utume ada ya usajili au 'loan activation fee' kabla ya kutumiwa mkopo, na baada ya kulipa hupati mkopo wowote. Mkopeshaji halali aliyesajiliwa na CBK hakati ada kabla hujapokea mkopo."
  },
  {
    id: 15,
    name: "Jumia Fake Agent",
    website: "Hakuna tovuti rasmi (WhatsApp/Facebook)",
    phone: "Namba binafsi za simu",
    till: "Till za watu binafsi",
    years: "Haipo kisheria",
    reviews: "Watu wengi wamelalamika kuombwa pesa ya 'training' au 'kufungua duka la agent'.",
    asks_money_before: true,
    score: 12,
    status: "SCAM",
    reason: "Hawa ni matapeli wanaotumia jina la Jumia kudanganya vijana kuwa watakuwa mawakala wa kupakia bidhaa au kufanya online tasks. Wanakuomba utume pesa za activation au deposit kwenye M-Pesa ya mtu binafsi. Jumia halisi huwa haiombi pesa kwa njia hii."
  },
  {
    id: 16,
    name: "KCB Fake Loan",
    website: "Tovuti feki au WhatsApp",
    phone: "07XX za matapeli",
    till: "Namba za watu binafsi",
    years: "Haipo (Utapeli wa kutumia jina la benki)",
    reviews: "Malalamiko mengi ya kuombwa pesa ya bima au CRB clearance kwa M-Pesa.",
    asks_money_before: true,
    score: 8,
    status: "SCAM",
    reason: "Huu ni utapeli hatari (SCAM) unaotumia jina la KCB Bank. Benki ya KCB haitoi mikopo kupitia WhatsApp na haiombi utume pesa za 'processing fee' au 'security deposit' kwa namba binafsi. Mikopo halali ya KCB inapatikana tu kupitia KCB App, tawi rasmi au *522#."
  },
  {
    id: 17,
    name: "Data Entry Lipa 2000",
    website: "WhatsApp / Telegram / Link fupi za uongo",
    phone: "Namba za simu za kawaida",
    till: "Till zisizosajiliwa kiofisi",
    years: "Chini ya miezi michache",
    reviews: "Ukishalipa 2,000 KES ya kufungua akaunti, hupewi kazi wala hulipwi.",
    asks_money_before: true,
    score: 14,
    status: "SCAM",
    reason: "Kazi yoyote ya Data Entry inayokuomba ulipe 2,000 KES kwanza ili upate akaunti au kazi ni SCAM asilimia 100. Waajiri halisi wanakulipa wewe kwa kazi yako, hawakutozi pesa kabla hujaanza. Usitume pesa yoyote kwa ahadi ya kazi rahisi."
  },
  {
    id: 18,
    name: "Amazon Online Job Kenya",
    website: "Tovuti zisizo rasmi / Mitandao ya kijamii",
    phone: "Namba mbalimbali za WhatsApp",
    till: "Haijulikani",
    years: "Haijulikani (Majina yanayobadilika)",
    reviews: "Baadhi ni matangazo ya affiliate yasiyo wazi, na mengi yanaomba pesa za 'task upgrade'.",
    asks_money_before: true,
    score: 35,
    status: "CAUTION",
    reason: "Kuwa makini sana (CAUTION): Amazon rasmi (amazon.jobs) haihitaji utume pesa kwa WhatsApp au M-Pesa ili ufanye kazi mtandaoni Kenya. Matangazo mengi yenye jina la 'Amazon Online Job Kenya' ni mitego ya task scams au pyramid schemes. Hakikisha unatumia tovuti rasmi ya amazon.jobs pekee na usilipe chochote."
  },
  {
    id: 19,
    name: "Crypto Double Money",
    website: "Link za Telegram / WhatsApp",
    phone: "Namba binafsi",
    till: "M-Pesa / Crypto wallets zisizojulikana",
    years: "Chini ya miezi 6",
    reviews: "Wote waliotuma pesa walipoteza fedha zao baada ya siku chache.",
    asks_money_before: true,
    score: 20,
    status: "SCAM",
    reason: "Huu ni utapeli wa wazi (Ponzi/SCAM). Hakuna uwekezaji halali duniani unaokuahidi kukuongezea pesa mara mbili ndani ya masaa au siku chache bila hatari. Ukishatuma pesa yako kwa matumaini ya faida mara mbili, hutairudisha tena."
  },
  {
    id: 20,
    name: "M-Pesa Agent Activation",
    website: "Facebook / TikTok / WhatsApp",
    phone: "Namba binafsi zinazojifanya za Safaricom",
    till: "Till zisizo za Safaricom",
    years: "Haipo kisheria",
    reviews: "Matapeli wanaomba pesa za kusajili line ya wakala kisha wanatoweka.",
    asks_money_before: true,
    score: 18,
    status: "SCAM",
    reason: "Usitume pesa kwa mtu yeyote mtandaoni anayesema atakuwashia M-Pesa Agent line au Till kwa malipo ya haraka. Kusajili M-Pesa Agent kunafanywa rasmi kupitia maduka ya Safaricom au wauzaji wakuu (Aggregators) waliohakikiwa kwa nyaraka za biashara. Huu ni utapeli wa kawaida."
  }
];

const SEED_SKILLS = [
  {
    id: 1,
    title: "Article Writing",
    description: "Jifunze kuandika makala za Kiingereza za maneno 500+ na kulipwa 500 - 2000 KES kwa makala.",
    price: 50,
    content: {
      overview: "Master freelance article writing from scratch and earn 500 - 2,000 KES per article from Kenyan and international clients.",
      lessons: [
        {
          number: 1,
          title: "Lesson 1: What is Article Writing? (Uandishi wa Makala ni Nini?)",
          summary: "Understand what clients pay for when they hire an article writer.",
          body: [
            "Article writing means creating helpful, readable written content for websites, blogs, businesses, and online magazines.",
            "Clients do NOT expect complex university English. They want clear, simple, well-structured English that solves a reader's problem.",
            "Common types of paid articles: (1) How-to Guides (e.g., 'How to Start a Poultry Farm in Kenya'), (2) Listicles (e.g., '7 Best Budget Laptops for Students'), (3) Product Reviews, and (4) SEO Blog Posts that help businesses appear on Google.",
            "Swahili Tip: Huwezi kulipwa kwa maneno magumu; unalipwa kwa kutoa maelezo yanayoeleweka kwa haraka na yaliyoandikwa kwa mpangilio mzuri."
          ]
        },
        {
          number: 2,
          title: "Lesson 2: How to Write a 500-Word Article Step by Step",
          summary: "The exact 4-part formula used by top freelance writers.",
          body: [
            "Step 1 - Catchy Title (H1): Promise a clear benefit. Example: '5 Smart Ways to Save 5,000 KES Every Month in Nairobi'.",
            "Step 2 - Hook Introduction (60-80 words): Mention the reader's pain point, promise the answer, and keep sentences short (under 20 words).",
            "Step 3 - Body with 3 to 4 Subheadings (350 words): Use H2 subheadings so readers on phones can scan easily. Under each subheading, write 2 short paragraphs (around 80-100 words each) with practical tips or bullet points.",
            "Step 4 - Strong Conclusion (50-70 words): Summarize the main takeaway in 2 sentences and add a friendly Call-To-Action (e.g., 'Start with tip #1 today!').",
            "Quick Check: Always run your finished article through Grammarly free before sending to remove typos."
          ]
        },
        {
          number: 3,
          title: "Lesson 3: Where to Get Real Writing Jobs (Upwork, Fiverr, iWriter)",
          summary: "Legit platforms that pay without asking for registration fees.",
          body: [
            "1. Upwork (upwork.com): Create a free profile titled 'SEO Blog & Article Writer'. Apply to beginner-friendly jobs ($5-$20 per 500 words). Always attach 2 sample articles you wrote yourself.",
            "2. Fiverr (fiverr.com): Create a Gig such as 'I will write an engaging 500-word SEO blog article'. Use a clean Canva thumbnail image and offer quick 48-hour delivery.",
            "3. iWriter (iwriter.com): Good for practicing paid writing. You take a short grammar & writing test for free, start at Standard level, and move up to Elite as clients rate you.",
            "4. Local Kenyan Clients: Pitch Kenyan real estate companies, SACCOs, tech startups, and digital agencies on LinkedIn with a 2-article sample portfolio.",
            "Warning: NEVER pay any Kenyan WhatsApp admin to 'give you an article writing account' or 'unlock writing tasks'. Legit sites are 100% free to join."
          ]
        },
        {
          number: 4,
          title: "Lesson 4: Full Sample 500-Word Article + Reusable Template",
          summary: "Copy this structure and study a complete working example.",
          body: [
            "=== REUSABLE TEMPLATE ===",
            "[TITLE]: X Practical Ways to [Achieve Goal] in [Year]",
            "[INTRO - 70 words]: Are you struggling with [problem]? Many people face [challenge], but you don't need [expensive thing] to fix it. In this guide, you will learn X easy steps to [result].",
            "[H2 #1]: 1. [First Actionable Tip] (100 words explaining why + how)",
            "[H2 #2]: 2. [Second Actionable Tip] (100 words explaining why + how)",
            "[H2 #3]: 3. [Third Actionable Tip] (100 words explaining why + how)",
            "[CONCLUSION - 60 words]: Improving [topic] takes small daily steps. Pick one strategy above and test it this week.",
            "=== SAMPLE ARTICLE EXCERPT (FULL MODEL) ===",
            "Title: 3 Simple Ways to Cut Food Costs in Nairobi Without Eating Less",
            "Intro: Food prices keep rising, and many households feel the pressure every time they visit the supermarket. The good news is you do not have to skip meals to save money. By changing how and where you shop, you can easily save 3,000 to 6,000 KES every month.",
            "1. Buy Dry Goods in Bulk from Wholesale Markets: Buying rice, beans, cooking oil, and maize flour in small 1kg packets every two days costs up to 30% more over a month. Instead, team up with a friend or visit wholesale shops in Muthurwa, Nyamakima, or Gikomba once a month for dry staples.",
            "2. Plan Weekly Meals Before Stepping Into the Shop: Shopping while hungry leads to impulse snacks and wasted vegetables. Spend 15 minutes every Sunday listing your 7 dinners, then write an exact shopping list and carry only the cash or M-Pesa budget needed.",
            "3. Shop Seasonal Fruits and Greens at Local Open-Air Markets: Supermarkets mark up fresh sukuma wiki, tomatoes, avocados, and mangoes significantly. Buying directly from local mama mbogas or open-air markets late afternoon often gives you fresher produce at half the price.",
            "Conclusion: Saving money on food is about smart planning, not suffering. Start with a weekly meal list this Sunday and track how much extra cash stays in your M-Pesa by month end."
          ]
        },
        {
          number: 5,
          title: "Lesson 5: How to Price 500 - 2,000 KES per Article & Get Paid",
          summary: "Set fair rates and withdraw your money safely to M-Pesa.",
          body: [
            "Beginner Rate (Month 1-2): Charge 500 - 800 KES ($4 - $6) per 500-word article while building reviews and samples.",
            "Intermediate Rate (With 3+ good samples): Charge 1,000 - 2,000 KES ($8 - $15) per 500-word article, or 2 - 4 KES per word for SEO-researched content.",
            "Package Deal Trick: Instead of selling 1 article for 700 KES, offer '4 Blog Articles per Month for 3,200 KES'—clients love monthly bundles.",
            "How to Receive Money in Kenya: Set up a free Payoneer account (links directly to Equity Bank, KCB, or M-Pesa Global) or PayPal (withdraw to M-Pesa via Thunes/safaricom M-Pesa PayPal service). Always agree on 50% deposit for direct clients before starting."
          ]
        }
      ]
    }
  },
  {
    id: 2,
    title: "Proofreading",
    description: "Jifunze kukagua na kurekebisha makosa ya sarufi (grammar) kwenye makala na vitabu.",
    price: 50,
    content: {
      overview: "Learn professional proofreading skills, master grammar tools, practice on real texts, and find steady proofreading gigs.",
      lessons: [
        {
          number: 1,
          title: "Lesson 1: What is Proofreading? (Uhakiki wa Maandishi)",
          summary: "Understand the difference between writing, editing, and proofreading.",
          body: [
            "Proofreading is the final quality check on a piece of writing BEFORE it is published, printed, or submitted.",
            "A proofreader fixes: spelling mistakes, punctuation errors (commas, full stops, apostrophes), capitalization, tense consistency, and spacing/formatting issues.",
            "Proofreading is different from heavy rewriting—you keep the writer's voice and ideas intact while making the text clean, error-free, and professional.",
            "Who hires proofreaders? Bloggers, students, book authors, NGOs, businesses preparing proposals, and translation agencies."
          ]
        },
        {
          number: 2,
          title: "Lesson 2: Top 8 Common Grammar Mistakes to Catch",
          summary: "Memorize the exact errors 90% of writers make.",
          body: [
            "1. Their / There / They're: 'Their' = belonging to them. 'There' = a place. 'They're' = they are.",
            "2. Its / It's: 'It's' ONLY means 'it is' or 'it has'. 'Its' shows possession ('The company updated its website').",
            "3. Affect / Effect: 'Affect' is usually a verb (action). 'Effect' is usually a noun (result).",
            "4. Subject-Verb Agreement: Wrong: 'The list of items are long.' Correct: 'The list of items IS long.'",
            "5. Missing Apostrophes & Wrong Plurals: Wrong: 'We sell phone's and laptop's.' Correct: 'We sell phones and laptops.'",
            "6. Run-on Sentences (Comma Splices): Wrong: 'I went to town, I bought shoes.' Correct: 'I went to town, and I bought shoes.' or use a period.",
            "7. UK vs US Consistency: Never mix 'colour/organisation' (UK) with 'color/organization' (US) in the same document.",
            "8. Double Spaces & Missing Capital Letters: Always ensure sentences start with capital letters and only one space follows a period."
          ]
        },
        {
          number: 3,
          title: "Lesson 3: Essential Free Tools (Grammarly & Hemingway)",
          summary: "Work 3x faster and catch hidden errors using smart tools.",
          body: [
            "1. Grammarly (grammarly.com - Free Plan): Paste text or install the Chrome extension/Google Docs add-on. It highlights spelling, punctuation, and missing words. Caution: Do NOT accept every Grammarly suggestion blindly—read the full sentence to be sure it keeps the writer's meaning!",
            "2. Hemingway App (hemingwayapp.com - Free Web): Highlights overly long, confusing sentences in yellow/red and passive voice in green. Helps you spot awkward phrasing.",
            "3. Google Docs 'Suggesting' Mode: Always switch from 'Editing' to 'Suggesting' mode when working for clients so they can see every correction you made in green and click Accept.",
            "4. Ctrl+F (Find) Trick: Search for double spaces ('  ') and replace all with a single space (' ') at the end of every job."
          ]
        },
        {
          number: 4,
          title: "Lesson 4: Practice Exercise with Complete Answer Key",
          summary: "Test your eyes on a real messy paragraph and check your answers.",
          body: [
            "=== PRACTICE TEXT (Find the 8 errors!) ===",
            "'Every small business in kenya need a good marketing plan. Many owners thinks posting once a month is enough, however customers forget quickly. Its important to share clear photos of you're products and reply fast to messages. When a customer trusts your brand, their more likely to buy again and refer there friends.'",
            "=== ANSWER KEY & EXPLANATIONS ===",
            "1. 'kenya' -> 'Kenya' (Country names must be capitalized).",
            "2. 'need' -> 'needs' (Singular subject 'Every small business' takes singular verb 'needs').",
            "3. 'thinks' -> 'think' (Plural 'Many owners' takes 'think').",
            "4. 'enough, however' -> 'enough; however,' or 'enough. However,' (Fix comma splice).",
            "5. 'Its' -> 'It's' (Short for 'It is important').",
            "6. 'you're' -> 'your' (Possessive 'your products', not 'you are products').",
            "7. 'their more likely' -> 'they're more likely' (Short for 'they are').",
            "8. 'there friends' -> 'their friends' (Possessive 'their friends').",
            "Corrected Paragraph: 'Every small business in Kenya needs a good marketing plan. Many owners think posting once a month is enough; however, customers forget quickly. It's important to share clear photos of your products and reply fast to messages. When a customer trusts your brand, they're more likely to buy again and refer their friends.'"
          ]
        },
        {
          number: 5,
          title: "Lesson 5: Where to Find Proofreading Jobs",
          summary: "Apply to trusted websites and local clients.",
          body: [
            "1. Fiverr & Upwork: Offer 'I will proofread and edit 1,000 words in 24 hours' starting at $5-$10. Highlight whether you proofread US or UK English.",
            "2. ProofreadingServices.com: Legit global company that hires remote proofreaders after a 20-minute skills quiz (free to apply).",
            "3. Scribendi (scribendi.com): Hires freelance editors/proofreaders who have strong English command and pass a short editing test.",
            "4. Local Market in Kenya: Offer proofreading for university project reports, CVs, business proposals, and NGO reports (charge 100 - 250 KES per page)."
          ]
        }
      ]
    }
  },
  {
    id: 3,
    title: "Graphic Design",
    description: "Tumia Canva bure kutengeneza posters, logos na flyers na uuze kwa biashara Kenya.",
    price: 50,
    content: {
      overview: "Learn practical graphic design using free Canva tools, copy proven templates, and sell flyers, posters, and logos to businesses.",
      lessons: [
        {
          number: 1,
          title: "Lesson 1: What is Graphic Design? (Misingi ya Ubunifu)",
          summary: "Learn the 4 golden rules that make any design look expensive.",
          body: [
            "Graphic design is visual communication—using images, colors, and text to grab attention and pass a clear message in 3 seconds.",
            "Rule 1 - Contrast: Never put light yellow text on a white background or dark blue text on black. Dark backgrounds need bright/white text; light backgrounds need dark text.",
            "Rule 2 - Hierarchy: The biggest text must be the main offer/headline, medium text for details, small text for phone/location.",
            "Rule 3 - Max 2 Fonts & 3 Colors: Using 5 fonts looks amateur. Pick 1 bold headline font + 1 clean body font, and stick to 1 main color + 1 accent + white/black.",
            "Rule 4 - White Space: Leave breathing room around the edges so text does not feel cramped."
          ]
        },
        {
          number: 2,
          title: "Lesson 2: How to Use Canva Free Step by Step",
          summary: "Design directly from your smartphone or laptop at zero cost.",
          body: [
            "Step 1: Go to canva.com or download the Canva App (Android/iOS) and sign up free with Google.",
            "Step 2: Tap '+' -> Choose exact size: Instagram Post/WhatsApp Status Flyer (1080x1080 px), Poster (A4), or Logo (500x500 px).",
            "Step 3: Filter out paid items! When searching Templates or Elements, tap the Filter icon and select 'Free' so you never get stuck with Canva Pro watermarks.",
            "Step 4: Replace sample text with your client's info, upload their logo/product photo via 'Uploads', and use 'Position -> Center/Tidy Up' to align neatly.",
            "Step 5: Tap Share -> Download -> choose PNG (best for WhatsApp/Instagram) or PDF Print (best for cyber printing)."
          ]
        },
        {
          number: 3,
          title: "Lesson 3: How to Design a Poster, Logo & Flyer",
          summary: "Step-by-step blueprints for the 3 most requested designs in Kenya.",
          body: [
            "1. Business Flyer (e.g., Salon, Electronics Shop): Top = Bold Logo + Business Name. Middle = Big high-quality product photo + 30-50% offer or 3 bullet services. Bottom = Green/Black bar with M-Pesa/WhatsApp number + exact street/building location.",
            "2. Event / Church Poster: Top = Theme title in large bold font. Center = Clean photo of speaker/guest (remove messy background using remove.bg free). Bottom = Date, Time, Venue, and Entry fee/Free entry badge.",
            "3. Simple Clean Logo: Keep it minimal! Pick 1 simple vector icon (e.g., leaf, house, camera) + Business Name in a strong font + tagline below. Avoid cluttered photos inside logos—a good logo must still look clear when shrunk small on a receipt or profile photo."
          ]
        },
        {
          number: 4,
          title: "Lesson 4: 5 Proven Templates to Copy & Customize",
          summary: "Save these 5 high-demand layouts and adapt them for clients.",
          body: [
            "Template 1 - Price List Card (Salons / Barbershops / Boutiques): Vertical 1080x1350 px, clean white background, 2-column table (Service on left, KES Price bold on right), WhatsApp icon at bottom.",
            "Template 2 - 'New Stock Alert' Promo (Mitumba / Phone Shops): Bright red or green corner badge 'NEW ARRIVAL', large centered product photo on soft shadow, bold KES price tag badge, 'Order via WhatsApp' button.",
            "Template 3 - Hiring / Job Vacancy Flyer: Navy blue + white, bold 'WE ARE HIRING' header, bullet list of Role + Requirements + Deadline, email/WhatsApp application box.",
            "Template 4 - Digital Business Card (850x500 px): Left side = Photo/Logo + Brand Color strip. Right side = Name, Title, Phone, Email, Website, Location.",
            "Template 5 - Educational Carousel Slide 1 (1080x1080 px): Bold question headline ('Did You Know...?'), small swipe arrow at bottom right, brand handle at top."
          ]
        },
        {
          number: 5,
          title: "Lesson 5: How to Sell Designs in Kenya (500 - 3,000 KES+)",
          summary: "Turn your Canva designs into daily M-Pesa income.",
          body: [
            "Suggested Kenya Pricing: WhatsApp Promo Flyer = 300 - 700 KES | Event Poster = 500 - 1,200 KES | Simple Business Logo = 1,000 - 2,500 KES | Monthly Social Media Pack (8 flyers) = 3,500 - 6,000 KES.",
            "How to Get Your First 5 Clients This Week: (1) Create 4 sample flyers for imaginary Kenyan shops (a salon, a cake shop, a phone shop, a church). (2) Walk or message 20 local businesses on Instagram/WhatsApp/Jiji whose current posters look blurry, and show them your clean samples.",
            "Payment Safety Rule: Always ask for 50% deposit before starting, send a screenshot/watermarked preview for approval, and ONLY send the clean HD PNG/PDF after receiving the remaining 50% via M-Pesa!",
            "Global Sales: List 'Canva Social Media Flyers & Templates' on Fiverr starting at $5-$15."
          ]
        }
      ]
    }
  },
  {
    id: 4,
    title: "Transcription",
    description: "Badilisha sauti (audio) kuwa maandishi na ulipwe kwa kila dakika kwenye Rev, TranscribeMe na GoTranscript.",
    price: 50,
    content: {
      overview: "Learn audio-to-text transcription rules, fast typing tools, practice with a real script & answer key, and pass legit site tests.",
      lessons: [
        {
          number: 1,
          title: "Lesson 1: What is Transcription? (Clean vs Full Verbatim)",
          summary: "Understand the exact formatting rules every company tests.",
          body: [
            "Transcription is listening to recorded audio or video (interviews, podcasts, meetings, lectures) and typing every word accurately.",
            "1. Clean Verbatim (Most Common): Type what is spoken accurately, BUT remove filler words like 'um', 'uh', 'you know', false starts, and stutters (unless they change meaning).",
            "2. Full Verbatim: Type EVERYTHING literally as heard, including 'uh', 'um', false starts, and laughs.",
            "Standard Tags to Memorize: Use [inaudible 00:02:14] when you cannot hear a word after 3 listens, [crosstalk] when two people speak over each other, and Speaker 1: / Speaker 2: labels."
          ]
        },
        {
          number: 2,
          title: "Lesson 2: How to Listen and Type Fast",
          summary: "Double your typing speed and catch unclear accents.",
          body: [
            "Use Good Headphones/Earphones: Never transcribe through laptop or phone speakers—in-ear earphones help you hear quiet consonants clearly.",
            "Slow Down Tough Parts: Set playback speed to 0.75x when speakers talk fast, and 1.2x during slow pauses.",
            "Do Not Pause Every 2 Words: Train yourself to listen to a full 6-8 word phrase, pause, type the whole phrase, then play again.",
            "Boost Speed Free: Practice 15 minutes daily on typingclub.com or keybr.com until you hit 45+ WPM (Words Per Minute) without looking at the keyboard.",
            "Learn Keyboard Shortcuts: Using ESC or Tab to pause/play saves hours compared to clicking the mouse."
          ]
        },
        {
          number: 3,
          title: "Lesson 3: Free Tools (oTranscribe & Express Scribe)",
          summary: "Professional transcription software that costs 0 KES.",
          body: [
            "1. oTranscribe (otranscribe.com - 100% Free Web App): Works directly in your browser. Load an MP3/MP4 file, type in the editor, and use ESC to play/pause, F1 to rewind 2 seconds, F2 to fast-forward, and Ctrl+J to insert an automatic timestamp!",
            "2. Express Scribe (Free version for Windows/Mac): Lets you control audio playback globally even while typing inside Microsoft Word or Google Docs.",
            "3. Google Docs Voice/Spell Check: Paste your finished transcript into Google Docs or Grammarly to catch homophone typos (like 'weather' vs 'whether' or 'two' vs 'too')."
          ]
        },
        {
          number: 4,
          title: "Lesson 4: Practice Exercise + Formatted Answer Key",
          summary: "Practice converting raw messy speech into Clean Verbatim.",
          body: [
            "=== RAW AUDIO SCRIPT (Transcribe in Clean Verbatim!) ===",
            "(Male voice): 'Uh, hello everyone, welcome to, um, today's call. My name is John and I'll be... I'll be sharing our Q3 sales.' (Female voice): 'Hi John, sorry to jump in, can you hear me okay?' (Male voice): 'Yes, loud and clear. So, uh, our revenue grew by fifteen percent.'",
            "=== CLEAN VERBATIM ANSWER KEY ===",
            "Speaker 1: Hello everyone, welcome to today's call. My name is John, and I'll be sharing our Q3 sales.",
            "Speaker 2: Hi John, sorry to jump in. Can you hear me okay?",
            "Speaker 1: Yes, loud and clear. So, our revenue grew by 15%.",
            "Notice Why: We removed 'Uh', 'um', and the stutter 'I'll be...'; fixed 'fifteen percent' to '15%' (standard number formatting for 10+ and percentages); and labeled speakers clearly on new lines."
          ]
        },
        {
          number: 5,
          title: "Lesson 5: Where to Get Transcription Jobs (Rev, TranscribeMe, GoTranscript)",
          summary: "Legit global companies that pay weekly via PayPal/Payoneer.",
          body: [
            "1. TranscribeMe (transcribeme.com): Pays $15 - $22 per audio hour on short 2-4 minute clips. Great for beginners in Kenya! Study their Style Guide PDF carefully BEFORE taking the entrance exam.",
            "2. GoTranscript (gotranscript.com): Pays up to $0.60/audio minute every Friday via PayPal/Payoneer. Read their strict Clean Verbatim rules (e.g., how to format numbers, times, and slang) before clicking 'Apply'.",
            "3. Rev (rev.com): Pays $0.30 - $1.10/audio minute for transcription & captioning. Very strict quality grading—never guess unclear words.",
            "4. Upwork & Fiverr: Offer podcast & YouTube video transcription ($5 per 10-15 minutes of audio). Always note: NONE of these platforms charge you money to apply!"
          ]
        }
      ]
    }
  },
  {
    id: 5,
    title: "Virtual Assistant",
    description: "Kuwa msaidizi wa mtandaoni (Email, Calendar, Data Entry) na ulipwe na kampuni za nje.",
    price: 50,
    content: {
      overview: "Become a high-value remote Virtual Assistant (VA), learn daily admin tools, build a winning CV, and apply to real remote jobs.",
      lessons: [
        {
          number: 1,
          title: "Lesson 1: What Does a Virtual Assistant (VA) Do?",
          summary: "Discover why global business owners hire VAs every day.",
          body: [
            "A Virtual Assistant is a remote professional who handles administrative, customer support, and organizational tasks for busy CEOs, coaches, realtors, and online businesses.",
            "Common daily VA tasks: replying to customer emails, booking meetings on Google Calendar, updating spreadsheets (Data Entry), posting scheduled social media updates, booking flights/hotels, and organizing Google Drive folders.",
            "Why Kenya is Great for VAs: Strong English proficiency, reliable mobile internet/fiber, and a friendly EAT time zone that overlaps well with Europe, Middle East, and US mornings.",
            "Typical Pay: Entry-level VAs earn $4 - $8/hour (500 - 1,000+ KES/hour) or $250 - $600/month part-time/full-time."
          ]
        },
        {
          number: 2,
          title: "Lesson 2: Core Skills Needed (Email, Calendar, Data Entry)",
          summary: "Master the 3 tools 95% of VA employers expect on Day 1.",
          body: [
            "1. Email Management (Gmail/Outlook): Learn to use Labels/Folders ('Urgent', 'Waiting Reply', 'Invoices'), Snooze, Canned Templates for common customer questions, and keeping the inbox clean ('Inbox Zero').",
            "2. Calendar Management (Google Calendar / Calendly): Practice converting time zones (e.g., EST / GMT / EAT using worldtimebuddy.com) so you NEVER double-book a client! Always add Zoom/Google Meet links and a 15-minute reminder.",
            "3. Data Entry & Spreadsheets (Google Sheets / Excel): Learn clean formatting, Freeze Top Row, Sort/Filter, Remove Duplicates, and basic formulas like =SUM(), =COUNTIF(), and simple clean tables.",
            "Bonus Tools to Learn Free on YouTube (15 mins each): Notion, Trello, Slack, and WhatsApp Business."
          ]
        },
        {
          number: 3,
          title: "Lesson 3: How to Set Up a Winning VA Profile",
          summary: "Stand out from 1,000 generic applicants on Upwork and LinkedIn.",
          body: [
            "Bad Headline: 'Hardworking person looking for any online job.'",
            "Winning Headline: 'Reliable Virtual Assistant | Email & Calendar Management | Data Entry & Admin Support'",
            "Profile Bio Formula (3 Short Paragraphs): (1) Who you help & what problems you solve ('I help busy founders save 10+ hours/week by keeping their inbox, calendar, and spreadsheets organized'). (2) Your 4 core skills & tools (Google Workspace, Excel, Slack, Canva, Trello). (3) Reliability promise (fast internet, backup power, clear communication).",
            "Create 2 Free Portfolio Samples: Take a screenshot of a clean mock Google Sheet expense tracker you built and a neatly color-coded weekly Google Calendar schedule—clients love visual proof!"
          ]
        },
        {
          number: 4,
          title: "Lesson 4: Full Sample Virtual Assistant CV (Copy & Edit)",
          summary: "Use this clean, ATS-friendly remote VA resume template.",
          body: [
            "=====================================",
            "[YOUR FULL NAME] — Nairobi, Kenya",
            "Phone: +254 7XX XXX XXX | Email: yourname@email.com | LinkedIn: linkedin.com/in/yourname",
            "TITLE: Detail-Oriented Virtual Assistant & Administrative Specialist",
            "PROFESSIONAL SUMMARY:",
            "Organized and proactive Virtual Assistant with strong skills in inbox management, calendar scheduling across time zones, data entry, and customer support. Skilled in Google Workspace, Microsoft Excel, Slack, and Canva, committed to helping remote teams stay productive and on schedule.",
            "CORE SKILLS:",
            "• Email & Inbox Management (Gmail, Outlook) | • Calendar Scheduling (Google Calendar, Calendly)",
            "• Data Entry & Reporting (Google Sheets, Excel) | • Task Tracking (Trello, Asana, Notion)",
            "• Customer Support (Live Chat, Email, WhatsApp) | • Basic Canva Graphics & Document Formatting",
            "EXPERIENCE (Include even internships, church/club admin, or freelance gigs):",
            "Administrative & Operations Assistant | [Company / Organization Name] | [Year - Present]",
            "• Managed daily correspondence, responding to 30+ client inquiries per day within 2 hours.",
            "• Maintained accurate client records and weekly sales spreadsheets in Excel/Google Sheets.",
            "• Coordinated meeting schedules, prepared agenda notes, and followed up on action items.",
            "EDUCATION & AVAILABILITY:",
            "[Your Degree / Diploma / Certificate] | Availability: Full-time or Part-time (Flexible EAT / GMT / EST hours)."
          ]
        },
        {
          number: 5,
          title: "Lesson 5: Where to Apply & Avoid Fake VA Scams",
          summary: "Trusted job boards and red flags to watch out for.",
          body: [
            "1. Upwork (upwork.com): Search 'Virtual Assistant', filter by 'Payment Verified' clients, and write a personalized 5-line proposal addressing the client's exact task.",
            "2. LinkedIn Jobs: Set location filter to 'Worldwide' or 'EMEA' and search 'Remote Virtual Assistant' or 'Remote Executive Assistant'.",
            "3. Legit Remote Boards: WeWorkRemotely.com, Remote.co, WorkingNomads.com, and OnlineJobs/Belay (when open to international talent).",
            "4. Red Flags (SCAM): Run away immediately if an 'employer' says: 'Pay 1,500 KES for ID badge / training software', sends you a Telegram link asking for bank details, or promises $50/hour for simple copy-pasting with no interview."
          ]
        }
      ]
    }
  }
];

function createInitialDb() {
  return {
    businesses: [...SEED_BUSINESSES],
    payments: [],
    skills: [...SEED_SKILLS],
    reports: [],
    users_checks: [],
    legit_links: []
  };
}

function ensureDbFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const initial = createInitialDb();
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, "utf8");
    const parsed = JSON.parse(raw);
    const db = {
      businesses: Array.isArray(parsed.businesses) && parsed.businesses.length ? parsed.businesses : [...SEED_BUSINESSES],
      payments: Array.isArray(parsed.payments) ? parsed.payments : [],
      skills: Array.isArray(parsed.skills) && parsed.skills.length ? parsed.skills : [...SEED_SKILLS],
      reports: Array.isArray(parsed.reports) ? parsed.reports : [],
      users_checks: Array.isArray(parsed.users_checks) ? parsed.users_checks : [],
      legit_links: Array.isArray(parsed.legit_links) ? parsed.legit_links : []
    };
    return db;
  } catch (err) {
    console.error("Database read error, restoring initial schema:", err.message);
    const initial = createInitialDb();
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
}

let dbState = ensureDbFile();

function saveDb() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = DB_FILE + ".tmp";
  fs.writeFileSync(tmpFile, JSON.stringify(dbState, null, 2), "utf8");
  fs.renameSync(tmpFile, DB_FILE);
}

function nextId(tableName) {
  const rows = dbState[tableName] || [];
  if (rows.length === 0) return 1;
  return Math.max(...rows.map((r) => Number(r.id) || 0)) + 1;
}

function normalizePhone(phone) {
  if (!phone) return "";
  let cleaned = String(phone).trim().replace(/[\s\-()+]/g, "");
  if (cleaned.startsWith("07") && cleaned.length === 10) {
    return "254" + cleaned.slice(1);
  }
  if (cleaned.startsWith("01") && cleaned.length === 10) {
    return "254" + cleaned.slice(1);
  }
  return cleaned;
}

function cleanDomainOrText(val) {
  return String(val || "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/+$/, "");
}

function findBusiness({ business_name, phone, website }) {
  const nameQ = String(business_name || "").trim().toLowerCase();
  const phoneQ = String(phone || "").trim().toLowerCase();
  const normPhoneQ = normalizePhone(phone);
  const webQ = cleanDomainOrText(website);
  const nameAsWebQ = cleanDomainOrText(business_name);

  return dbState.businesses.find((b) => {
    const bName = String(b.name || "").trim().toLowerCase();
    const bWeb = cleanDomainOrText(b.website);
    const bPhone = String(b.phone || "").trim().toLowerCase();
    const bNormPhone = normalizePhone(b.phone);
    const bTill = String(b.till || "").trim().toLowerCase();

    if (nameQ && bName === nameQ) return true;
    if (nameQ && bTill !== "n/a" && bTill === nameQ) return true;
    if (webQ && bWeb && (bWeb === webQ || bWeb.includes(webQ) || webQ.includes(bWeb))) {
      // avoid overly broad short matches like "com"
      if (webQ.length >= 4) return true;
    }
    if (nameAsWebQ && nameAsWebQ.includes(".") && bWeb && bWeb === nameAsWebQ) return true;
    if (phoneQ && bPhone !== "n/a" && (bPhone === phoneQ || (normPhoneQ && bNormPhone === normPhoneQ))) {
      return true;
    }
    return false;
  });
}

function insertBusiness(biz) {
  const record = {
    id: nextId("businesses"),
    name: String(biz.name || "Unknown Business").trim(),
    website: String(biz.website || "Haijulikani").trim(),
    phone: String(biz.phone || "Haijulikani").trim(),
    till: String(biz.till || "Haijulikani").trim(),
    years: String(biz.years || "Haijulikani").trim(),
    reviews: String(biz.reviews || "Hakuna taarifa za kutosha").trim(),
    asks_money_before: Boolean(biz.asks_money_before),
    score: Math.max(0, Math.min(100, Number(biz.score) || 50)),
    status: ["LEGIT", "CAUTION", "SCAM"].includes(biz.status) ? biz.status : "CAUTION",
    reason: String(biz.reason || "Hatuna taarifa za kutosha, usitume pesa kubwa, uliza zaidi.").trim()
  };
  dbState.businesses.push(record);
  saveDb();
  return record;
}

function insertUserCheck({ phone, business_name, result }) {
  const record = {
    id: nextId("users_checks"),
    phone: normalizePhone(phone) || String(phone || "anonymous"),
    business_name: String(business_name || ""),
    result,
    date: new Date().toISOString()
  };
  dbState.users_checks.push(record);
  saveDb();
  return record;
}

function insertPayment({ phone, amount, type, item_name, skill_category, status, checkout_id, api_ref }) {
  const record = {
    id: nextId("payments"),
    phone: normalizePhone(phone),
    raw_phone: String(phone || "").trim(),
    amount: Number(amount),
    type: String(type || "check_business"),
    item_name: String(item_name || ""),
    skill_category: String(skill_category || ""),
    status: String(status || "pending"),
    checkout_id: String(checkout_id || ""),
    api_ref: String(api_ref || ""),
    links_delivered: false,
    date: new Date().toISOString()
  };
  dbState.payments.push(record);
  saveDb();
  return record;
}

function findPaymentByRef(ref) {
  if (!ref) return null;
  return dbState.payments.find(
    (p) => p.checkout_id === ref || p.api_ref === ref || String(p.id) === String(ref)
  );
}

function updatePaymentStatus(ref, newStatus, extra = {}) {
  const payment = findPaymentByRef(ref);
  if (!payment) return null;
  payment.status = newStatus;
  if (extra.mpesa_reference) payment.mpesa_reference = extra.mpesa_reference;
  if (extra.failed_reason) payment.failed_reason = extra.failed_reason;
  if (typeof extra.links_delivered === "boolean") payment.links_delivered = extra.links_delivered;
  payment.updated_at = new Date().toISOString();
  saveDb();
  return payment;
}

function findConfirmedLegitLinksPayment({ phone, skill_category, checkout_id }) {
  const normPhone = normalizePhone(phone);
  if (checkout_id) {
    const exact = dbState.payments.find(
      (p) =>
        (p.checkout_id === checkout_id || p.api_ref === checkout_id) &&
        p.type === "legit_links" &&
        p.status === "paid" &&
        p.skill_category.toLowerCase() === String(skill_category || "").toLowerCase()
    );
    if (exact) return exact;
  }
  if (!normPhone) return null;
  // Most recent paid payment for this phone + skill
  const matches = dbState.payments.filter(
    (p) =>
      normalizePhone(p.phone) === normPhone &&
      p.type === "legit_links" &&
      p.status === "paid" &&
      p.skill_category.toLowerCase() === String(skill_category || "").toLowerCase()
  );
  return matches.length ? matches[matches.length - 1] : null;
}

function countConfirmedLegitLinksPayments(phone, skill_category) {
  const normPhone = normalizePhone(phone);
  return dbState.payments.filter(
    (p) =>
      normalizePhone(p.phone) === normPhone &&
      p.type === "legit_links" &&
      p.status === "paid" &&
      p.skill_category.toLowerCase() === String(skill_category || "").toLowerCase()
  ).length;
}

function getCachedLegitLinks(skill_category) {
  const cat = String(skill_category || "").toLowerCase();
  const matching = dbState.legit_links.filter(
    (l) => String(l.skill_category || "").toLowerCase() === cat
  );
  if (matching.length < 3) return [];
  // Take the latest set of 3
  return matching.slice(-3);
}

function saveLegitLinksSet(skill_category, links) {
  const now = new Date().toISOString();
  const saved = [];
  for (const item of links.slice(0, 3)) {
    const row = {
      id: nextId("legit_links"),
      skill_category,
      website_name: String(item.website_name || "").trim(),
      url: String(item.url || "").trim(),
      what_to_do: String(item.what_to_do || "").trim(),
      how_paid: String(item.how_paid || "").trim(),
      why_legit: String(item.why_legit || "").trim(),
      date: now
    };
    dbState.legit_links.push(row);
    saved.push(row);
  }
  saveDb();
  return saved;
}

function insertReport({ business_name, website, phone, reported_by_phone }) {
  const record = {
    id: nextId("reports"),
    business_name: String(business_name || "").trim(),
    website: String(website || "").trim(),
    phone: String(phone || "").trim(),
    reported_by_phone: normalizePhone(reported_by_phone) || String(reported_by_phone || "").trim(),
    date: new Date().toISOString(),
    status: "pending_review"
  };
  dbState.reports.push(record);
  saveDb();
  return record;
}

function getUnlockedSkillsForPhone(phone) {
  const normPhone = normalizePhone(phone);
  if (!normPhone) return [];
  const paidSkillPayments = dbState.payments.filter(
    (p) =>
      normalizePhone(p.phone) === normPhone &&
      p.type === "skill_course" &&
      p.status === "paid"
  );
  const unlockedNames = new Set(paidSkillPayments.map((p) => p.item_name.toLowerCase()));
  return dbState.skills
    .filter((s) => unlockedNames.has(s.title.toLowerCase()))
    .map((s) => s.id);
}

module.exports = {
  dbState,
  saveDb,
  normalizePhone,
  findBusiness,
  insertBusiness,
  insertUserCheck,
  insertPayment,
  findPaymentByRef,
  updatePaymentStatus,
  findConfirmedLegitLinksPayment,
  countConfirmedLegitLinksPayments,
  getCachedLegitLinks,
  saveLegitLinksSet,
  insertReport,
  getUnlockedSkillsForPhone
};