/* Professor Jay Foundation — Interactive Experience & Bilingual Engine (EN / SW) */

(() => {
    const STORAGE_KEY = 'pjf_lang';

    const TRANSLATIONS = {
        en: {
            'meta.title': 'Professor Jay Foundation — Health, Edutainment & Empowerment',
            'utility.reg': 'REG NO. 00NGO/00003234 · EST. 2009 · DAR ES SALAAM',
            'nav.about': 'ABOUT',
            'nav.focus': 'FOCUS',
            'nav.programs': 'PROGRAMS',
            'nav.people': 'LEADERSHIP',
            'nav.partners': 'PARTNERS',
            'nav.involved': 'GET INVOLVED',
            'nav.donate': 'DONATE',
            'nav.menuOpen': 'Open navigation menu',
            'nav.menuClose': 'Close navigation menu',
            'brand.tagline': 'Better Society For Everyone',

            /* Hero */
            'hero.eyebrow': 'TANZANIAN HUMANITARIAN FOUNDATION · SINCE 2009',
            'hero.title': 'Creating a better community <em>for</em> everyone.',
            'hero.lead': 'Founded by Joseph Haule (Professor Jay), we combine sustainable healthcare support, community education, and the power of art to transform lives where privilege ends.',
            'hero.ctaPrimary': 'Support Kidney Patients',
            'hero.ctaSecondary': 'Explore Our Work',
            'hero.stat1.value': '2,000+',
            'hero.stat1.label': 'Patients Reached',
            'hero.stat2.value': '16+',
            'hero.stat2.label': 'Years of Impact',
            'hero.stat3.value': '6',
            'hero.stat3.label': 'Partner Hospitals',
            'hero.stat4.value': '21',
            'hero.stat4.label': 'Coalition Partners',
            'hero.slide.prev': 'Previous slide',
            'hero.slide.next': 'Next slide',
            'hero.slide.pause': 'Pause slideshow',
            'hero.slide.play': 'Play slideshow',

            /* Marquee */
            'marquee.1': 'HEALTH EQUITY',
            'marquee.2': 'EDUTAINMENT',
            'marquee.3': 'EDUCATION',
            'marquee.4': 'EMPOWERMENT',
            'marquee.5': 'JAY ANAKUZIMIA',
            'marquee.6': 'HUMANITARIAN AWARDS',
            'marquee.7': 'INDOOR HEALTH AWARENESS',
            'marquee.8': 'LISHE+',

            /* About */
            'about.index': '01 / ABOUT US',
            'about.heading': 'Rooted in humanity. Built for <em>lasting</em> change.',
            'about.foundedLabel': 'ESTABLISHED',
            'about.foundedValue': '24 June 2009',
            'about.regLabel': 'REGISTRATION',
            'about.founderLabel': 'FOUNDER',
            'about.p1': 'Professor Jay Foundation was founded on 24th June 2009 by Joseph Haule with registration number <strong>00NGO/00003234</strong>. Our main areas of focus are Health, Edutainment, Education, and Empowerment.',
            'about.p2': 'We are deeply concerned with and focused on the health sector and edutainment. Understanding the importance of health to the nation and its people—and the wideness and crucial role of this sector for every human being—we intend to make healthcare sustainable and accessible to each and everyone at a humanitarian level of privilege.',
            'about.visionTitle': 'Our Vision',
            'about.visionText': 'Creating a better society for each and everyone.',
            'about.missionTitle': 'Our Mission',
            'about.missionText': 'Using various knowledge and skills in innovative ways to help society transform from developing to developed stages of living.',

            /* Core Values */
            'values.eyebrow': 'OUR CORE VALUES',
            'values.v1.title': 'Collaboration',
            'values.v1.desc': 'Working hand in hand with institutions, artists, doctors, and citizens.',
            'values.v2.title': 'Integrity',
            'values.v2.desc': 'Guided by honesty, ethics, and trust in every shilling and decision.',
            'values.v3.title': 'Accountability',
            'values.v3.desc': 'Transparent stewardship of community resources and partner support.',
            'values.v4.title': 'Humanity',
            'values.v4.desc': 'Putting dignity, compassion, and human life above every barrier.',
            'values.v5.title': 'Research Driven',
            'values.v5.desc': 'Grounding awareness, nutrition, and advocacy in medical evidence.',

            /* Focus */
            'focus.index': '02 / AREAS OF FOCUS',
            'focus.heading': 'Four pillars of action, one shared <em>purpose</em>.',
            'focus.sub': 'From covering life-saving dialysis bills to turning iconic Tanzanian music into public health education.',
            'focus.f1.title': 'HEALTH',
            'focus.f1.tag': 'CARE & PREVENTION',
            'focus.f1.desc': 'Impacting lives in the community through health initiatives—facilitating medical bill payments for groups facing difficulties affording healthcare, conducting awareness campaigns that emphasize prevention over cure, and helping shape health policies for the betterment of society.',
            'focus.f1.meta': 'Financial Aid · Awareness · Policy',
            'focus.f2.title': 'EDUTAINMENT',
            'focus.f2.tag': 'ART FOR CHANGE',
            'focus.f2.desc': 'Using music, film, drawings, animations, and other forms of entertainment as a powerful platform to educate and transform lives. Past works include <em>Calling</em> (Professor Jay ft. Alikiba) on child rights, <em>Starehe</em> (Ferooz ft. Professor Jay) on HIV/AIDS, and <em>Siku 462</em> on NCDs—alongside ongoing initiatives like Afya na Muziki, Afya na Filamu, and Sanaa na Afya.',
            'focus.f2.highlights': 'Featured Works & Campaigns',
            'focus.f3.title': 'EDUCATION',
            'focus.f3.tag': 'ACCESS & OPPORTUNITY',
            'focus.f3.desc': 'Believing in proper education services for everyone, we conduct initiatives that promote better learning environments, provide educational materials to students and schools in need, initiate scholarships driven by community demand, and contribute to education policies that lift performance and impact.',
            'focus.f3.meta': 'Materials · Scholarships · Policy',
            'focus.f4.title': 'EMPOWERMENT',
            'focus.f4.tag': 'GROWTH & SUSTAINABILITY',
            'focus.f4.desc': 'Creating a better community for everyone through initiating various programs which lead to empowering others—especially Youth, Women, Orphans, and other underserved groups. We believe creating opportunities for others to scale from one step to another is important for individual growth and national sustainability, empowering through job creation, capital empowerment, trainings, capacity building, and other initiatives.',
            'focus.f4.highlights': 'Key Pathways',
            'focus.f4.p1': 'Job Creation',
            'focus.f4.p2': 'Capital Empowerment',
            'focus.f4.p3': 'Trainings',
            'focus.f4.p4': 'Capacity Building',
            'focus.empowermentNote': 'Together, these four pillars turn <strong>compassion into sustainable opportunity</strong>—bridging urgent healthcare, cultural education, learning access, and economic independence across Tanzania.',

            /* Programs */
            'programs.index': '03 / FLAGSHIP PROGRAMS',
            'programs.heading': 'Stories from the <em>frontline</em> of care.',
            'programs.sub': 'Browse every program gallery below. Click any photograph to inspect it in full screen.',
            'programs.viewPhoto': 'Open photo in gallery viewer',

            'prog1.badge': 'PROGRAM 01 · KIDNEY CARE FUNDRAISING',
            'prog1.title': 'JAY ANAKUZIMIA',
            'prog1.desc': 'Conducted to support patients suffering from kidney problems through a dedicated fundraising launch at Mlimani City in December 2023. Initially targeting 500 patients, the need grew to more than 2,000 patients across Tanzania. We impacted lives by paying medical bills for patients receiving treatment at Muhimbili National Hospital, Bugando, Baraka Dialysis Center, Cardinal Rugambwa Dialysis Center, Ashifa, and KCMC.',
            'prog1.targetLabel': 'Initial Goal (Dec 2023)',
            'prog1.reachedLabel': 'Patients Identified Nationwide',
            'prog1.hospitalsLabel': 'TREATING HOSPITALS & CENTERS',

            'prog2.badge': 'PROGRAM 02 · RECOGNIZING HEROES',
            'prog2.title': 'HUMANITARIAN AWARDS',
            'prog2.desc': 'Initiated by the CEO of the Foundation and launched on 14th February 2024 at the Ummy Mwalimu Conference Hall in Muhimbili National Hospital. The awards honor individuals and organizations in the health industry—doctors, nurses, pharmacists, practitioners, and partner institutions—creating extraordinary impact. Honorees include Muhimbili National Hospital, Young Africans SC, NMB, CRDB, Ministry of Water, Ministry of Health, Office of the Prime Minister, Simba SC, Gifted Hearts Foundation, and Baraka Dialysis Center.',
            'prog2.dateLabel': 'LAUNCHED',
            'prog2.dateValue': '14 Feb 2024',
            'prog2.venueLabel': 'VENUE',
            'prog2.venueValue': 'Ummy Mwalimu Hall, MNH',

            'prog3.badge': 'PROGRAM 03 · PREVENTIVE EDUCATION',
            'prog3.title': 'INDOOR HEALTH AWARENESS',
            'prog3.desc': 'Delivering vital health education to communities using qualified doctors focused on prevention as the key. Run in collaboration with Wasafi Media, these forums bring together citizens, organizations, and university students—featuring keynote lectures from Prof. Swai (Chair, NCD Alliance), Dr. Jonathan Mgumi, and Dr. Shoo from the Kidney Department at Muhimbili National Hospital, alongside powerful patient testimonies including Professor Jay himself.',
            'prog3.partnerLabel': 'MEDIA PARTNER',
            'prog3.partnerValue': 'Wasafi Media',
            'prog3.speakersLabel': 'KEY SPEAKERS',
            'prog3.speakersValue': 'Prof. Swai · Dr. Mgumi · Dr. Shoo',

            'prog4.badge': 'PROGRAM 04 · HOME & PHONE NUTRITION OUTREACH',
            'prog4.title': 'LISHE+',
            'prog4.desc': 'Born directly from findings of the JAY ANAKUZIMIA program, LISHE+ addresses the critical gap in nutrition awareness among patients living with Non-Communicable Diseases including kidney disease. Over five dedicated months, our volunteers visited patients in their homes and delivered direct nutrition education via phone outreach—working to reduce disease severity caused by limited access to dietary knowledge.',
            'prog4.durValue': '5 Months',
            'prog4.durLabel': 'Volunteer Outreach',
            'prog4.modeValue': 'Home Visits + Calls',
            'prog4.modeLabel': 'Support Model',
            'prog4.focusValue': 'NCD & Kidney Nutrition',
            'prog4.focusLabel': 'Core Focus',

            /* Target Groups */
            'target.index': '04 / WHO WE SERVE',
            'target.heading': 'Communities at the <em>center</em> of our mission.',
            'target.filterAll': 'All Groups (12)',
            'target.filterHealth': 'Health & Care',
            'target.filterYouth': 'Youth & Family',
            'target.filterInclusion': 'Inclusion & Protection',

            'tg.1.title': 'Children',
            'tg.1.desc': 'Need education, healthcare, protection, and proper care.',
            'tg.2.title': 'Youth',
            'tg.2.desc': 'Need employment opportunities, education, guidance, and skills development.',
            'tg.3.title': 'Women',
            'tg.3.desc': 'Need empowerment, equal opportunities, healthcare, and protection against gender-based violence.',
            'tg.4.title': 'Older People (Elderly)',
            'tg.4.desc': 'Need healthcare, social support, and compassionate care.',
            'tg.5.title': 'People with Disabilities',
            'tg.5.desc': 'Need accessibility, inclusion, education, and equal opportunities.',
            'tg.6.title': 'People Living with HIV/AIDS',
            'tg.6.desc': 'Need healthcare, counselling, and protection against stigma.',
            'tg.7.title': 'Orphans & Vulnerable Children',
            'tg.7.desc': 'Need shelter, education, food, and parental or community care.',
            'tg.8.title': 'People Living in Poverty',
            'tg.8.desc': 'Need economic support, employment, food, and basic services.',
            'tg.9.title': 'Refugees & Displaced People',
            'tg.9.desc': 'Need shelter, food, and social protection.',
            'tg.10.title': 'People with Chronic Illness',
            'tg.10.desc': 'Need continuous medical care and sustained support.',
            'tg.11.title': 'Street-Connected Children & Adults',
            'tg.11.desc': 'Need rehabilitation, shelter, education, and social support.',
            'tg.12.title': 'Widows & Widowers',
            'tg.12.desc': 'Need emotional, social, and economic support.',

            /* People */
            'people.index': '05 / LEADERSHIP & GOVERNANCE',
            'people.heading': 'The people stewarding the <em>mission</em>.',
            'people.tabBoard': 'Board Members',
            'people.tabAdvisory': 'Advisory Board',
            'people.tabTeam': 'Our Team',
            'role.chairperson': 'Board Chairperson',
            'role.secretary': 'Board Secretary',
            'role.boardMember': 'Board Member',
            'role.advisoryMember': 'Advisory Board Member',
            'role.chairman': 'Chairman',
            'role.ceo': 'Chief Executive Officer',
            'role.strategy': 'Director of Strategy & Programs',
            'role.research': 'Director of Research & Development',
            'role.technology': 'Director of Technology & Innovation',
            'role.products': 'Products & ICT Manager',
            'role.events': 'Events Coordinator',
            'role.wellness': 'Health & Wellness Coordinator',

            /* Donate */
            'donate.index': '06 / JOIN OUR FUNDRAISING',
            'donate.heading': 'Stand with kidney patients & families <em>today</em>.',
            'donate.sub': 'Every contribution goes directly toward supporting healthcare bills, nutrition outreach, and preventive community awareness. Tap any number to copy instantly.',
            'donate.accountLabel': 'ACCOUNT NUMBER',
            'donate.paymentLabel': 'LIPA NAMBA',
            'donate.nameLabel': 'ACCOUNT NAME',
            'donate.copyBtn': 'Copy Number',
            'donate.copied': 'Copied to clipboard!',
            'donate.crdbTag': 'BANK TRANSFER',
            'donate.vodacomTag': 'M-PESA · LIPA KWA SIMU',
            'donate.yasTag': 'MIXX BY YAS · LIPA NAMBA',
            'donate.postersTitle': 'Official Payment Cards & QR Codes',
            'donate.postersSub': 'Click any card to enlarge or scan directly from your phone.',

            /* Get Involved */
            'involved.index': '07 / GET INVOLVED',
            'involved.heading': 'Four ways to build a <em>stronger</em> society together.',
            'involved.in1.title': 'INTERNSHIP',
            'involved.in1.desc': 'Human resources are the major workforce behind every activity we deliver each day. Guided by teamwork and results-driven core values, we welcome aspiring changemakers to apply for internship opportunities and grow as part of our succession.',
            'involved.in1.cta': 'Apply for Internship',
            'involved.in2.title': 'CONSULTATION',
            'involved.in2.desc': 'In today’s corporate world, diverse minds come together to build something strong and everlasting. We welcome individuals, institutions, organizations, companies, and societies to consult us on strategic partnerships and initiatives.',
            'involved.in2.cta': 'Request Consultation',
            'involved.in3.title': 'VOLUNTEER',
            'involved.in3.desc': 'Our foundation thrives on community solidarity. We welcome dedicated volunteers from all walks of life to participate in projects, health awareness outreach, nutrition home visits, and foundation programs aligned with our mission.',
            'involved.in3.cta': 'Become a Volunteer',
            'involved.in4.title': 'COLLABORATION',
            'involved.in4.desc': 'We invite individuals, organizations, and corporate partners to collaborate with us under our objectives and strategic plan. Guided by proper ethics and shared values, together we can create, inspire, and leave lasting impact.',
            'involved.in4.cta': 'Propose Collaboration',

            /* Partners */
            'partners.index': '08 / OUR PARTNERS',
            'partners.heading': 'Trusted institutions standing <em>with</em> us.',
            'partners.toggleAll': 'View All 21 Partners',
            'partners.toggleMarquee': 'Back to Showcase Reel',

            /* Footer */
            'footer.about': 'A Tanzanian non-governmental organization founded in 2009 to advance Health, Edutainment, Education, and Empowerment for every citizen.',
            'footer.navTitle': 'Navigation',
            'footer.programsTitle': 'Programs',
            'footer.contactTitle': 'Contact Us',
            'footer.address': 'Mikocheni A, Regent Estate<br>Dar es Salaam, Tanzania',
            'footer.rights': '© 2026 Professor Jay Foundation. All rights reserved.',
            'footer.reg': 'Registration No. 00NGO/00003234',

            /* Modal */
            'modal.eyebrow': 'CONNECT WITH US',
            'modal.title': 'Get Involved',
            'modal.desc': 'Send us a short introduction and we will open your email client ready to send—or copy our contact details directly.',
            'modal.nameLabel': 'Full Name',
            'modal.namePlaceholder': 'e.g. Amina Hassan',
            'modal.emailLabel': 'Email Address',
            'modal.emailPlaceholder': 'you@example.com',
            'modal.topicLabel': 'Pathway',
            'modal.msgLabel': 'Message',
            'modal.msgPlaceholder': 'Tell us how you would like to participate or partner with Professor Jay Foundation...',
            'modal.submit': 'Send Inquiry via Email',
            'modal.copyPhone': 'Copy Phone',
            'modal.close': 'Close dialog',
            'toast.emailOpened': 'Opening your email client…',
            'toast.phoneCopied': 'Phone number copied!',
            'toast.emailCopied': 'Email address copied!'
        },
        sw: {
            'meta.title': 'Professor Jay Foundation — Afya, Burudani ya Elimu na Uwezeshaji',
            'utility.reg': 'USAJILI NA. 00NGO/00003234 · TANGU 2009 · DAR ES SALAAM',
            'nav.about': 'KUHUSU SISI',
            'nav.focus': 'MISINGI YETU',
            'nav.programs': 'MIRADI',
            'nav.people': 'UONGOZI',
            'nav.partners': 'WADAU',
            'nav.involved': 'SHIRIKI NASI',
            'nav.donate': 'CHANGIA',
            'nav.menuOpen': 'Fungua menyu',
            'nav.menuClose': 'Funga menyu',
            'brand.tagline': 'Jamii Bora Kwa Kila Mmoja',

            /* Hero */
            'hero.eyebrow': 'TAASISI YA KIBINADAMU YA TANZANIA · TANGU 2009',
            'hero.title': 'Kuunda jamii bora <em>kwa</em> kila mtu.',
            'hero.lead': 'Ilianzishwa na Joseph Haule (Professor Jay), tunaunganisha msaada endelevu wa afya, elimu kwa jamii na nguvu ya sanaa kubadilisha maisha ya wahitaji.',
            'hero.ctaPrimary': 'Changia Wagonjwa wa Figo',
            'hero.ctaSecondary': 'Tazama Kazi Zetu',
            'hero.stat1.value': '2,000+',
            'hero.stat1.label': 'Wagonjwa Waliofikiwa',
            'hero.stat2.value': '16+',
            'hero.stat2.label': 'Miaka ya Huduma',
            'hero.stat3.value': '6',
            'hero.stat3.label': 'Hospitali Washirika',
            'hero.stat4.value': '21',
            'hero.stat4.label': 'Wadau Washirika',
            'hero.slide.prev': 'Picha iliyopita',
            'hero.slide.next': 'Picha inayofuata',
            'hero.slide.pause': 'Sitisha slaidi',
            'hero.slide.play': 'Endeleza slaidi',

            /* Marquee */
            'marquee.1': 'USAWA WA AFYA',
            'marquee.2': 'BURUDANI YA ELIMU',
            'marquee.3': 'ELIMU',
            'marquee.4': 'UWEZESHAJI',
            'marquee.5': 'JAY ANAKUZIMIA',
            'marquee.6': 'TUZO ZA KIBINADAMU',
            'marquee.7': 'ELIMU YA AFYA YA NDANI',
            'marquee.8': 'LISHE+',

            /* About */
            'about.index': '01 / KUHUSU SISI',
            'about.heading': 'Msingi wa utu. Imejengwa kwa mabadiliko ya <em>kudumu</em>.',
            'about.foundedLabel': 'ILIANZISHWA',
            'about.foundedValue': '24 Juni 2009',
            'about.regLabel': 'USAJILI',
            'about.founderLabel': 'MWANZILISHI',
            'about.p1': 'Professor Jay Foundation ilianzishwa tarehe 24 Juni 2009 na Joseph Haule kwa namba ya usajili <strong>00NGO/00003234</strong>. Maeneo yetu makuu ya kazi ni Afya, Burudani ya Elimu (Edutainment), Elimu na Uwezeshaji.',
            'about.p2': 'Taasisi imejikita kwa dhati katika sekta ya afya na burudani ya elimu. Kwa kutambua umuhimu wa afya kwa taifa na watu wake, ukubwa wake na mchango wake kwa kila mwanadamu, tunadhamiria kuifanya sekta hii iwe endelevu na yenye msaada kwa kila mmoja kwa misingi ya ubinadamu.',
            'about.visionTitle': 'Dira Yetu',
            'about.visionText': 'Kuunda jamii bora kwa kila mmoja.',
            'about.missionTitle': 'Dhamira Yetu',
            'about.missionText': 'Kutumia maarifa na ujuzi mbalimbali kwa njia za kibunifu kusaidia jamii kubadilika kutoka hatua zinazoendelea hadi hatua zilizoendelea za maisha.',

            /* Core Values */
            'values.eyebrow': 'MAADILI YETU YA MSINGI',
            'values.v1.title': 'Ushirikiano',
            'values.v1.desc': 'Kufanya kazi bega kwa bega na taasisi, wasanii, madaktari na wananchi.',
            'values.v2.title': 'Uadilifu',
            'values.v2.desc': 'Kuongozwa na ukweli, maadili na uaminifu katika kila shilingi na uamuzi.',
            'values.v3.title': 'Uwajibikaji',
            'values.v3.desc': 'Usimamizi wa uwazi wa rasilimali za jamii na michango ya wadau.',
            'values.v4.title': 'Ubinadamu',
            'values.v4.desc': 'Kuweka utu, huruma na uhai wa mwanadamu juu ya kila kikwazo.',
            'values.v5.title': 'Kuzingatia Utafiti',
            'values.v5.desc': 'Kujenga uhamasishaji, lishe na sera juu ya ushahidi wa kitaalamu.',

            /* Focus */
            'focus.index': '02 / MAENEO YA MSINGI',
            'focus.heading': 'Nguzo nne za utendaji, lengo <em>moja</em> la pamoja.',
            'focus.sub': 'Kuanzia kusaidia gharama za matibabu ya figo hadi kutumia muziki wa Tanzania kuelimisha jamii.',
            'focus.f1.title': 'AFYA',
            'focus.f1.tag': 'MATIBABU NA KINGA',
            'focus.f1.desc': 'Kugusa maisha ya wananchi kupitia miradi ya afya—kusaidia malipo ya matibabu kwa makundi yenye changamoto za kifedha, kuendesha kampeni za uelewa zinazosisitiza kinga kuliko tiba, na kushiriki katika uanzishaji wa sera bora za afya.',
            'focus.f1.meta': 'Msaada wa Fedha · Uelewa · Sera',
            'focus.f2.title': 'BURUDANI NA ELIMU',
            'focus.f2.tag': 'SANAA KWA MABADILIKO',
            'focus.f2.desc': 'Tunatumia muziki, filamu, michoro, katuni na sanaa nyingine kuelimisha na kugusa maisha. Tumefanya hivyo kupitia wimbo <em>Calling</em> (Professor Jay ft. Alikiba) kuhusu haki za mtoto, <em>Starehe</em> (Ferooz ft. Professor Jay) kuhusu VVU/UKIMWI, na <em>Siku 462</em> kuhusu magonjwa yasiyoambukiza—pamoja na miradi ya Afya na Muziki, Afya na Filamu, na Sanaa na Afya.',
            'focus.f2.highlights': 'Kazi na Kampeni Maarufu',
            'focus.f3.title': 'ELIMU',
            'focus.f3.tag': 'FURSA NA MAARIFA',
            'focus.f3.desc': 'Tunaamini katika huduma bora za elimu kwa kila mtu. Tunaendesha miradi ya kuboresha mazingira ya kujifunzia, kutoa vifaa vya shule kwa wanafunzi wahitaji, kuanzisha ufadhili wa masomo (scholarships), na kuchangia sera zinazoinua ufaulu na tija kwa jamii.',
            'focus.f3.meta': 'Vifaa · Ufadhili · Sera',
            'focus.f4.title': 'UWEZESHAJI',
            'focus.f4.tag': 'UKUAJI NA UENDELEVU',
            'focus.f4.desc': 'Kuunda jamii bora kwa kila mmoja kupitia kuanzisha miradi mbalimbali inayolenga kuwawezesha wengine—hasa Vijana, Wanawake, Yatima na makundi mengine yenye uhitaji. Tunaamini kuwa kutengeneza fursa zinazowasaidia watu kupiga hatua kutoka ngazi moja kwenda nyingine ni muhimu kwa ukuaji binafsi na maendeleo endelevu ya taifa, kupitia uundaji wa ajira, uwezeshaji wa mitaji, mafunzo, kuwajengea uwezo na mipango mingine ya uwezeshaji.',
            'focus.f4.highlights': 'Njia Kuu',
            'focus.f4.p1': 'Uundaji wa Ajira',
            'focus.f4.p2': 'Uwezeshaji wa Mitaji',
            'focus.f4.p3': 'Mafunzo',
            'focus.f4.p4': 'Kujenga Uwezo',
            'focus.empowermentNote': 'Kwa pamoja, nguzo hizi nne hubadilisha <strong>huruma kuwa fursa endelevu</strong>—zikiunganisha huduma za haraka za afya, elimu kupitia sanaa, fursa za masomo na kujitegemea kiuchumi kote Tanzania.',

            /* Programs */
            'programs.index': '03 / MIRADI YETU MIKUU',
            'programs.heading': 'Matukio kutoka <em>mstari wa mbele</em> wa huduma.',
            'programs.sub': 'Pitia picha za kila mradi hapa chini. Bofya picha yoyote kuiona kwa ukubwa kamili.',
            'programs.viewPhoto': 'Fungua picha kwa ukubwa kamili',

            'prog1.badge': 'MRADI 01 · HARAMBEE YA MATIBABU YA FIGO',
            'prog1.title': 'JAY ANAKUZIMIA',
            'prog1.desc': 'Mradi ulioendeshwa kusaidia wagonjwa wenye matatizo ya figo kupitia harambee iliyofanyika Mlimani City Desemba 2023. Lengo la awali lilikuwa kusaidia wagonjwa 500, lakini mahitaji yalifikia zaidi ya wagonjwa 2,000 nchi nzima. Tumegusa maisha kwa kulipia bili za matibabu katika Hospitali ya Taifa Muhimbili, Bugando, Baraka Dialysis Center, Cardinal Rugambwa Dialysis Center, Ashifa na KCMC.',
            'prog1.targetLabel': 'Lengo la Awali (Des 2023)',
            'prog1.reachedLabel': 'Wagonjwa Waliotambuliwa Nchini',
            'prog1.hospitalsLabel': 'HOSPITALI NA VITUO SHIRIKI',

            'prog2.badge': 'MRADI 02 · KUTAMBUA MASHUJAA WA AFYA',
            'prog2.title': 'TUZO ZA MISAADA YA KIBINADAMU',
            'prog2.desc': 'Tuzo hizi zilianzishwa na Afisa Mtendaji Mkuu wa Taasisi na kuzinduliwa tarehe 14 Februari 2024 katika Ukumbi wa Ummy Mwalimu, Hospitali ya Taifa Muhimbili. Zinawatambua madaktari, wauguzi, wafamasia, wataalamu wengine wa afya na taasisi zilizotoa mchango wa kipekee. Washindi ni pamoja na Muhimbili, Young Africans SC, NMB, CRDB, Wizara ya Maji, Wizara ya Afya, Ofisi ya Waziri Mkuu, Simba SC, Gifted Hearts Foundation na Baraka Dialysis Center.',
            'prog2.dateLabel': 'ILIZINDULIWA',
            'prog2.dateValue': '14 Feb 2024',
            'prog2.venueLabel': 'UKUMBI',
            'prog2.venueValue': 'Ummy Mwalimu, Muhimbili',

            'prog3.badge': 'MRADI 03 · ELIMU YA KINGA',
            'prog3.title': 'UHAMASISHAJI WA AFYA YA NDANI',
            'prog3.desc': 'Mradi wa kutoa elimu ya afya kwa jamii kupitia madaktari bingwa wanaosisitiza kinga kama msingi mkuu. Ukishirikiana na Wasafi Media, unakutanisha wananchi, taasisi na wanafunzi wa vyuo vikuu—ukiongozwa na Prof. Swai (Mwenyekiti, NCD Alliance), Dkt. Jonathan Mgumi na Dkt. Shoo wa kitengo cha Figo Muhimbili, pamoja na shuhuda za wagonjwa akiwemo Professor Jay mwenyewe.',
            'prog3.partnerLabel': 'MSHIRIKA WA HABARI',
            'prog3.partnerValue': 'Wasafi Media',
            'prog3.speakersLabel': 'WAZUNGUMZAJI WAKUU',
            'prog3.speakersValue': 'Prof. Swai · Dkt. Mgumi · Dkt. Shoo',

            'prog4.badge': 'MRADI 04 · ELIMU YA LISHE MAJUMBANI',
            'prog4.title': 'LISHE+',
            'prog4.desc': 'Kutokana na matokeo ya mradi wa JAY ANAKUZIMIA, tulibaini umuhimu mkubwa wa elimu ya lishe kwa wagonjwa wa magonjwa yasiyoambukiza (NCDs) yakiwemo matatizo ya figo. Wajitolea wetu walifanya kazi kwa miezi mitano kutembelea wagonjwa majumbani mwao na kutoa elimu kupitia simu, kwa lengo la kupunguza ukubwa wa madhara yanayosababishwa na ukosefu wa maarifa ya lishe.',
            'prog4.durValue': 'Miezi 5',
            'prog4.durLabel': 'Ushiriki wa Wajitolea',
            'prog4.modeValue': 'Majumbani + Simu',
            'prog4.modeLabel': 'Mfumo wa Huduma',
            'prog4.focusValue': 'Lishe kwa Figo na NCDs',
            'prog4.focusLabel': 'Lengo Kuu',

            /* Target Groups */
            'target.index': '04 / WANAONUFAIKA',
            'target.heading': 'Makundi yaliyo <em>katikati</em> ya dhamira yetu.',
            'target.filterAll': 'Makundi Yote (12)',
            'target.filterHealth': 'Afya na Matunzo',
            'target.filterYouth': 'Vijana na Familia',
            'target.filterInclusion': 'Ujumuishi na Ulinzi',

            'tg.1.title': 'Watoto',
            'tg.1.desc': 'Wanahitaji elimu, huduma za afya, ulinzi na malezi bora.',
            'tg.2.title': 'Vijana',
            'tg.2.desc': 'Wanahitaji fursa za ajira, elimu, mwongozo na ukuzaji wa ujuzi.',
            'tg.3.title': 'Wanawake',
            'tg.3.desc': 'Wanahitaji uwezeshaji, fursa sawa, afya na ulinzi dhidi ya ukatili wa kijinsia.',
            'tg.4.title': 'Wazee',
            'tg.4.desc': 'Wanahitaji huduma za afya, msaada wa kijamii na matunzo ya upendo.',
            'tg.5.title': 'Watu Wenye Ulemavu',
            'tg.5.desc': 'Wanahitaji miundombinu rafiki, ujumuishi, elimu na fursa sawa.',
            'tg.6.title': 'Watu Wanaoishi na VVU/UKIMWI',
            'tg.6.desc': 'Wanahitaji huduma za afya, ushauri nasaha na ulinzi dhidi ya unyanyapaa.',
            'tg.7.title': 'Watoto Yatima na Wanaoishi Mazingira Magumu',
            'tg.7.desc': 'Wanahitaji malazi, elimu, chakula na malezi ya kifamilia au kijamii.',
            'tg.8.title': 'Watu Wanaoishi katika Umaskini',
            'tg.8.desc': 'Wanahitaji msaada wa kiuchumi, ajira, chakula na huduma za msingi.',
            'tg.9.title': 'Wakimbizi na Waliokosa Makazi',
            'tg.9.desc': 'Wanahitaji malazi, chakula na ulinzi wa kijamii.',
            'tg.10.title': 'Wagonjwa wa Magonjwa ya Kudumu',
            'tg.10.desc': 'Wanahitaji matibabu endelevu na msaada wa karibu.',
            'tg.11.title': 'Watoto na Watu Wazima wa Mitaani',
            'tg.11.desc': 'Wanahitaji urekebishaji, malazi, elimu na msaada wa kijamii.',
            'tg.12.title': 'Wajane',
            'tg.12.desc': 'Wanahitaji msaada wa kihisia, kijamii na kiuchumi.',

            /* People */
            'people.index': '05 / UONGOZI NA UTAWALA',
            'people.heading': 'Watu wanaosimamia <em>dhamira</em> yetu.',
            'people.tabBoard': 'Wajumbe wa Bodi',
            'people.tabAdvisory': 'Bodi ya Ushauri',
            'people.tabTeam': 'Timu Yetu',
            'role.chairperson': 'Mwenyekiti wa Bodi',
            'role.secretary': 'Katibu wa Bodi',
            'role.boardMember': 'Mjumbe wa Bodi',
            'role.advisoryMember': 'Mjumbe wa Bodi ya Ushauri',
            'role.chairman': 'Mwenyekiti',
            'role.ceo': 'Afisa Mtendaji Mkuu (CEO)',
            'role.strategy': 'Mkurugenzi wa Mikakati na Miradi',
            'role.research': 'Mkurugenzi wa Utafiti na Maendeleo',
            'role.events': 'Mratibu wa Matukio',
            'role.products': 'Meneja wa Bidhaa na TEHAMA',
            'role.technology': 'Mkurugenzi wa Teknolojia na Ubunifu',
            'role.wellness': 'Mratibu wa Afya na Ustawi',

            /* Donate */
            'donate.index': '06 / CHANGIA HARAMBEE YETU',
            'donate.heading': 'Simama pamoja na wagonjwa wa figo <em>leo</em>.',
            'donate.sub': 'Kila mchango unaenda moja kwa moja kusaidia gharama za matibabu, elimu ya lishe na uhamasishaji wa kinga kwa jamii. Bofya namba yoyote kuinakili mara moja.',
            'donate.accountLabel': 'NAMBA YA AKAUNTI',
            'donate.paymentLabel': 'LIPA NAMBA',
            'donate.nameLabel': 'JINA LA AKAUNTI',
            'donate.copyBtn': 'Nakili Namba',
            'donate.copied': 'Imenakiliwa!',
            'donate.crdbTag': 'BENKI YA CRDB',
            'donate.vodacomTag': 'M-PESA · LIPA KWA SIMU',
            'donate.yasTag': 'MIXX BY YAS · LIPA NAMBA',
            'donate.postersTitle': 'Kadi Rasmi za Malipo na QR',
            'donate.postersSub': 'Bofya kadi yoyote kuikuza au kuskani moja kwa moja kwa simu yako.',

            /* Get Involved */
            'involved.index': '07 / SHIRIKI NASI',
            'involved.heading': 'Njia nne za kujenga jamii <em>imara</em> pamoja.',
            'involved.in1.title': 'MAFUNZO YA VITENDO (INTERNSHIP)',
            'involved.in1.desc': 'Rasilimali watu ndio nguzo kuu ya kazi zetu za kila siku. Kwa moyo wa ushirikiano na matokeo bora, tunawakaribisha watu mbalimbali kuomba nafasi za mafunzo kwa vitendo ili kuwa sehemu ya urithi na ustawi wa taasisi.',
            'involved.in1.cta': 'Omba Nafasi ya Mafunzo',
            'involved.in2.title': 'USHAURI (CONSULTATION)',
            'involved.in2.desc': 'Katika dunia ya kisasa ya mashirika, akili na vipaji mbalimbali vinaungana kujenga jambo imara na la kudumu. Tunakaribisha watu binafsi, taasisi na kampuni kushauriana nasi kwa ushirikiano wenye tija.',
            'involved.in2.cta': 'Omba Ushauri',
            'involved.in3.title': 'KUJITOLEA (VOLUNTEER)',
            'involved.in3.desc': 'Taasisi yetu imejengwa kusaidia na kuboresha jamii kwa kila mtu. Tunakaribisha wajitolea wenye moyo wa kujituma kushiriki katika shughuli za miradi, elimu ya afya na program zetu kulingana na dira na dhamira yetu.',
            'involved.in3.cta': 'Jiunge Kujitolea',
            'involved.in4.title': 'USHIRIKIANO (COLLABORATION)',
            'involved.in4.desc': 'Tunakaribisha watu binafsi, taasisi na kampuni kushirikiana nasi chini ya malengo na mpango mkakati wetu. Kwa maadili mema na thamani za pamoja, tunaamini tunaweza kuunda na kuacha alama ya kudumu katika maisha ya watu.',
            'involved.in4.cta': 'Pendekeza Ushirikiano',

            /* Partners */
            'partners.index': '08 / WADAU WETU',
            'partners.heading': 'Taasisi zinazoaminika zinazosimama <em>pamoja</em> nasi.',
            'partners.toggleAll': 'Ona Wadau Wote 21',
            'partners.toggleMarquee': 'Rudi Kwenye Mwonekano wa Kawaida',

            /* Footer */
            'footer.about': 'Taasisi isiyo ya kiserikali ya Tanzania iliyoanzishwa mwaka 2009 kuendeleza Afya, Burudani ya Elimu, Elimu na Uwezeshaji kwa kila mwananchi.',
            'footer.navTitle': 'Viungo',
            'footer.programsTitle': 'Miradi',
            'footer.contactTitle': 'Wasiliana Nasi',
            'footer.address': 'Mikocheni A, Regent Estate<br>Dar es Salaam, Tanzania',
            'footer.rights': '© 2026 Professor Jay Foundation. Haki zote zimehifadhiwa.',
            'footer.reg': 'Usajili Na. 00NGO/00003234',

            /* Modal */
            'modal.eyebrow': 'WASILIANA NASI',
            'modal.title': 'Shiriki Nasi',
            'modal.desc': 'Tuma ujumbe mfupi na tutafungua barua pepe yako ikiwa tayari kutumwa—au nakili mawasiliano yetu moja kwa moja.',
            'modal.nameLabel': 'Jina Kamili',
            'modal.namePlaceholder': 'mf. Amina Hassan',
            'modal.emailLabel': 'Barua Pepe',
            'modal.emailPlaceholder': 'jina@mfano.com',
            'modal.topicLabel': 'Njia ya Ushiriki',
            'modal.msgLabel': 'Ujumbe',
            'modal.msgPlaceholder': 'Tuambie namna ungependa kushiriki au kushirikiana na Professor Jay Foundation...',
            'modal.submit': 'Tuma kupitia Barua Pepe',
            'modal.copyPhone': 'Nakili Simu',
            'modal.close': 'Funga dirisha',
            'toast.emailOpened': 'Inafungua programu yako ya barua pepe…',
            'toast.phoneCopied': 'Namba ya simu imenakiliwa!',
            'toast.emailCopied': 'Barua pepe imenakiliwa!'
        }
    };

    const HERO_SLIDES = [
        {
            src: './images/jay anakuzimia/img-4.jpeg',
            kicker: { en: 'JAY ANAKUZIMIA · LAUNCH', sw: 'JAY ANAKUZIMIA · UZINDUZI' },
            caption: { en: 'Mobilizing national solidarity for kidney patients across Tanzania.', sw: 'Kuhamasisha mshikamano wa kitaifa kwa wagonjwa wa figo kote Tanzania.' }
        },
        {
            src: './images/humanitarian awards/img-10.jpeg',
            kicker: { en: 'HUMANITARIAN AWARDS 2024', sw: 'TUZO ZA KIBINADAMU 2024' },
            caption: { en: 'Honoring institutions and health heroes transforming human lives.', sw: 'Kutambua taasisi na mashujaa wa afya wanaobadilisha maisha ya watu.' }
        },
        {
            src: './images/jay anakuzimia/img-1.jpeg',
            kicker: { en: 'MLIMANI CITY FUNDRAISER', sw: 'HARAMBEE YA MLIMANI CITY' },
            caption: { en: 'Exceeding 500 initial targets to reach over 2,000 patients nationwide.', sw: 'Zaidi ya lengo la awali la 500 hadi kufikia wagonjwa 2,000+ nchi nzima.' }
        },
        {
            src: './images/humanitarian awards/img-7.jpeg',
            kicker: { en: 'FRONTLINE RECOGNITION', sw: 'HESHIMA KWA WAHUDUMU' },
            caption: { en: 'Celebrating dedicated doctors, nurses, and caregivers at MNH.', sw: 'Kuwasherehekea madaktari, wauguzi na wahudumu wa Muhimbili.' }
        },
        {
            src: './images/indoor health awareness/img-1.jpeg',
            kicker: { en: 'INDOOR HEALTH AWARENESS', sw: 'ELIMU YA AFYA YA NDANI' },
            caption: { en: 'Leading specialists teaching prevention before cure.', sw: 'Madaktari bingwa wakifundisha kinga kama msingi mkuu wa afya.' }
        }
    ];

    const GALLERIES = {
        jay: {
            title: { en: 'JAY ANAKUZIMIA', sw: 'JAY ANAKUZIMIA' },
            images: Array.from({ length: 6 }, (_, i) => ({
                src: `./images/jay anakuzimia/img-${i + 1}.jpeg`,
                alt: `JAY ANAKUZIMIA ${i + 1}`
            }))
        },
        awards: {
            title: { en: 'Humanitarian Awards', sw: 'Humanitarian Awards' },
            images: Array.from({ length: 12 }, (_, i) => ({
                src: `./images/humanitarian awards/img-${i + 1}.jpeg`,
                alt: `Humanitarian Awards ${i + 1}`
            }))
        },
        indoor: {
            title: { en: 'Indoor Health Awareness', sw: 'Indoor Health Awareness' },
            images: Array.from({ length: 12 }, (_, i) => ({
                src: `./images/indoor health awareness/img-${i + 1}.jpeg`,
                alt: `Indoor Health Awareness ${i + 1}`
            }))
        },
        posters: {
            title: { en: 'Official Donation Cards', sw: 'Kadi Rasmi za Michango' },
            images: [
                { src: './images/join/changia.jpeg', alt: 'Changia Matibabu ya Wagonjwa wa Figo' },
                { src: './images/join/crdb.jpeg', alt: 'CRDB Bank Account 015C782308500' },
                { src: './images/join/vodacom.jpeg', alt: 'Vodacom M-Pesa Lipa Namba 5111391' },
                { src: './images/join/yas.jpeg', alt: 'Yas Lipa Namba 9842464' }
            ]
        }
    };

    let currentLang = localStorage.getItem(STORAGE_KEY) === 'sw' ? 'sw' : 'en';
    let toastTimer = null;

    function t(key) {
        return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
    }

    function showToast(message) {
        const toast = document.getElementById('toast');
        const text = document.getElementById('toast-text');
        if (!toast || !text) return;
        text.textContent = message;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('is-visible');
        }, 2800);
    }

    /* ---------------- Language Switcher ---------------- */
    function applyLanguage(lang) {
        currentLang = lang === 'sw' ? 'sw' : 'en';
        try {
            localStorage.setItem(STORAGE_KEY, currentLang);
        } catch (_) {}

        document.documentElement.lang = currentLang === 'sw' ? 'sw' : 'en';
        document.title = t('meta.title');

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (key) el.textContent = t(key);
        });

        document.querySelectorAll('[data-i18n-html]').forEach((el) => {
            const key = el.getAttribute('data-i18n-html');
            if (key) el.innerHTML = t(key);
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (key) el.setAttribute('placeholder', t(key));
        });

        document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
            const key = el.getAttribute('data-i18n-aria');
            if (key) el.setAttribute('aria-label', t(key));
        });

        // Update all language buttons state
        document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
            btn.setAttribute('aria-pressed', btn.getAttribute('data-lang-btn') === currentLang ? 'true' : 'false');
        });

        // Update partner toggle label based on state
        const partnerBtn = document.getElementById('partners-toggle-btn');
        const partnerGrid = document.getElementById('partners-grid-wrap');
        if (partnerBtn && partnerGrid) {
            const isGrid = !partnerGrid.classList.contains('hidden');
            partnerBtn.querySelector('[data-partners-label]').textContent = isGrid
                ? t('partners.toggleMarquee')
                : t('partners.toggleAll');
        }

        // Update hero caption & controls text
        updateHeroCaption();
        updateHeroPauseLabel();

        // Update lightbox caption if open
        if (lightboxState.open) {
            updateLightboxMeta();
        }
    }

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-lang-btn]');
        if (!btn) return;
        const target = btn.getAttribute('data-lang-btn');
        if (target && target !== currentLang) {
            applyLanguage(target);
            showToast(target === 'sw' ? 'Lugha imebadilishwa kwenda Kiswahili' : 'Language switched to English');
        }
    });

    /* ---------------- Header & Mobile Drawer ---------------- */
    const header = document.getElementById('site-header');
    function onScrollHeader() {
        if (!header) return;
        header.classList.toggle('is-scrolled', window.scrollY > 36);
    }
    window.addEventListener('scroll', onScrollHeader, { passive: true });
    onScrollHeader();

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileClose = document.getElementById('mobile-menu-close');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileBackdrop = document.getElementById('mobile-backdrop');

    function setDrawer(open) {
        if (!mobileDrawer || !mobileBackdrop) return;
        mobileDrawer.classList.toggle('translate-x-full', !open);
        mobileBackdrop.classList.toggle('opacity-0', !open);
        mobileBackdrop.classList.toggle('pointer-events-none', !open);
        document.body.classList.toggle('overflow-hidden', open);
    }
    mobileBtn?.addEventListener('click', () => setDrawer(true));
    mobileClose?.addEventListener('click', () => setDrawer(false));
    mobileBackdrop?.addEventListener('click', () => setDrawer(false));
    mobileDrawer?.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setDrawer(false));
    });

    /* Active nav highlight */
    const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = '#' + entry.target.id;
                    navLinks.forEach((link) => {
                        link.classList.toggle('is-active', link.getAttribute('href') === id);
                    });
                }
            });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    document.querySelectorAll('main section[id]').forEach((sec) => sectionObserver.observe(sec));

    /* ---------------- Hero Carousel ---------------- */
    let heroIndex = 0;
    let heroPaused = false;
    let heroTimer = null;
    const HERO_DURATION = 6000;

    const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
    const heroDots = Array.from(document.querySelectorAll('[data-hero-dot]'));
    const heroKicker = document.getElementById('hero-caption-kicker');
    const heroCaption = document.getElementById('hero-caption-text');
    const heroCounter = document.getElementById('hero-counter');
    const heroProgress = document.getElementById('hero-progress');
    const heroPauseBtn = document.getElementById('hero-pause-btn');

    function updateHeroCaption() {
        const slide = HERO_SLIDES[heroIndex];
        if (!slide) return;
        if (heroKicker) heroKicker.textContent = slide.kicker[currentLang];
        if (heroCaption) heroCaption.textContent = slide.caption[currentLang];
        if (heroCounter) heroCounter.textContent = `${String(heroIndex + 1).padStart(2, '0')} / ${String(HERO_SLIDES.length).padStart(2, '0')}`;
    }

    function updateHeroPauseLabel() {
        if (!heroPauseBtn) return;
        const iconPlay = heroPauseBtn.querySelector('[data-icon-play]');
        const iconPause = heroPauseBtn.querySelector('[data-icon-pause]');
        heroPauseBtn.setAttribute('aria-label', heroPaused ? t('hero.slide.play') : t('hero.slide.pause'));
        if (iconPlay && iconPause) {
            iconPlay.classList.toggle('hidden', !heroPaused);
            iconPause.classList.toggle('hidden', heroPaused);
        }
    }

    function restartHeroTimer() {
        clearInterval(heroTimer);
        if (heroProgress) {
            heroProgress.classList.remove('is-running', 'is-paused');
            void heroProgress.offsetWidth;
            if (!heroPaused) {
                heroProgress.classList.add('is-running');
            }
        }
        if (!heroPaused) {
            heroTimer = setInterval(() => {
                goToHeroSlide(heroIndex + 1);
            }, HERO_DURATION);
        }
    }

    function goToHeroSlide(idx) {
        heroIndex = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
        heroSlides.forEach((s, i) => s.classList.toggle('is-active', i === heroIndex));
        heroDots.forEach((d, i) => {
            const active = i === heroIndex;
            d.classList.toggle('bg-[#d9821e]', active);
            d.classList.toggle('w-7', active);
            d.classList.toggle('bg-[#f7f4ee]/35', !active);
            d.classList.toggle('w-2', !active);
            d.setAttribute('aria-current', active ? 'true' : 'false');
        });
        updateHeroCaption();
        restartHeroTimer();
    }

    document.getElementById('hero-prev-btn')?.addEventListener('click', () => goToHeroSlide(heroIndex - 1));
    document.getElementById('hero-next-btn')?.addEventListener('click', () => goToHeroSlide(heroIndex + 1));
    heroPauseBtn?.addEventListener('click', () => {
        heroPaused = !heroPaused;
        updateHeroPauseLabel();
        if (heroProgress) {
            heroProgress.classList.toggle('is-paused', heroPaused);
        }
        if (heroPaused) {
            clearInterval(heroTimer);
        } else {
            restartHeroTimer();
        }
    });
    heroDots.forEach((dot) => {
        dot.addEventListener('click', () => {
            const idx = parseInt(dot.getAttribute('data-hero-dot'), 10);
            if (!Number.isNaN(idx)) goToHeroSlide(idx);
        });
    });

    // Touch swipe on hero stage
    const heroStage = document.getElementById('hero-stage');
    if (heroStage) {
        let startX = 0;
        heroStage.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
        heroStage.addEventListener('touchend', (e) => {
            const diff = e.changedTouches[0].clientX - startX;
            if (Math.abs(diff) > 45) {
                goToHeroSlide(diff < 0 ? heroIndex + 1 : heroIndex - 1);
            }
        }, { passive: true });
    }

    /* ---------------- Program Carousels ---------------- */
    document.querySelectorAll('[data-carousel]').forEach((root) => {
        const key = root.getAttribute('data-carousel');
        const gallery = GALLERIES[key];
        if (!gallery) return;

        const track = root.querySelector('.program-track');
        const prevBtn = root.querySelector('[data-carousel-prev]');
        const nextBtn = root.querySelector('[data-carousel-next]');
        const counter = root.querySelector('[data-carousel-counter]');
        const thumbs = Array.from(root.querySelectorAll('[data-carousel-thumb]'));
        const total = gallery.images.length;
        let index = 0;

        function update() {
            if (track) track.style.transform = `translateX(-${index * 100}%)`;
            if (counter) counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
            thumbs.forEach((th, i) => {
                const active = i === index;
                th.classList.toggle('ring-2', active);
                th.classList.toggle('ring-[#0f5247]', active);
                th.classList.toggle('opacity-100', active);
                th.classList.toggle('opacity-55', !active);
                if (active && th.scrollIntoView) {
                    const parent = th.parentElement;
                    if (parent && parent.scrollWidth > parent.clientWidth) {
                        const targetLeft = th.offsetLeft - parent.clientWidth / 2 + th.clientWidth / 2;
                        parent.scrollTo({ left: targetLeft, behavior: 'smooth' });
                    }
                }
            });
        }

        prevBtn?.addEventListener('click', () => {
            index = (index - 1 + total) % total;
            update();
        });
        nextBtn?.addEventListener('click', () => {
            index = (index + 1) % total;
            update();
        });
        thumbs.forEach((th) => {
            th.addEventListener('click', () => {
                index = parseInt(th.getAttribute('data-carousel-thumb'), 10) || 0;
                update();
            });
        });

        // Swipe support
        const viewport = root.querySelector('.program-carousel-viewport');
        if (viewport) {
            let startX = 0;
            viewport.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
            viewport.addEventListener('touchend', (e) => {
                const diff = e.changedTouches[0].clientX - startX;
                if (Math.abs(diff) > 40) {
                    index = diff < 0 ? (index + 1) % total : (index - 1 + total) % total;
                    update();
                }
            }, { passive: true });
        }

        update();
    });

    /* ---------------- Lightbox Modal ---------------- */
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbTitle = document.getElementById('lightbox-title');
    const lbCounter = document.getElementById('lightbox-counter');
    const lightboxState = { open: false, galleryKey: null, index: 0 };

    function updateLightboxMeta() {
        const g = GALLERIES[lightboxState.galleryKey];
        if (!g) return;
        const item = g.images[lightboxState.index];
        if (lbImg && item) {
            lbImg.src = item.src;
            lbImg.alt = item.alt;
        }
        if (lbTitle) lbTitle.textContent = g.title[currentLang];
        if (lbCounter) lbCounter.textContent = `${lightboxState.index + 1} / ${g.images.length}`;
    }

    function openLightbox(galleryKey, index = 0) {
        if (!GALLERIES[galleryKey] || !lightbox) return;
        lightboxState.open = true;
        lightboxState.galleryKey = galleryKey;
        lightboxState.index = index;
        updateLightboxMeta();
        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('overflow-hidden');
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightboxState.open = false;
        lightbox.classList.remove('is-open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('overflow-hidden');
    }

    function stepLightbox(delta) {
        const g = GALLERIES[lightboxState.galleryKey];
        if (!g) return;
        lightboxState.index = (lightboxState.index + delta + g.images.length) % g.images.length;
        updateLightboxMeta();
    }

    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-lightbox-gallery]');
        if (!trigger) return;
        const gKey = trigger.getAttribute('data-lightbox-gallery');
        const idx = parseInt(trigger.getAttribute('data-lightbox-index'), 10) || 0;
        openLightbox(gKey, idx);
    });

    document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
    document.getElementById('lightbox-prev')?.addEventListener('click', () => stepLightbox(-1));
    document.getElementById('lightbox-next')?.addEventListener('click', () => stepLightbox(1));
    lightbox?.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.id === 'lightbox-stage') closeLightbox();
    });

    /* ---------------- Target Groups Filter ---------------- */
    const tgBtns = Array.from(document.querySelectorAll('[data-tg-filter]'));
    const tgCards = Array.from(document.querySelectorAll('[data-tg-cat]'));
    tgBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-tg-filter');
            tgBtns.forEach((b) => {
                const active = b === btn;
                b.classList.toggle('bg-[#112420]', active);
                b.classList.toggle('text-[#f7f4ee]', active);
                b.classList.toggle('border-[#112420]', active);
                b.classList.toggle('bg-transparent', !active);
                b.classList.toggle('text-[#161c1a]', !active);
                b.classList.toggle('border-[#dcd6ca]', !active);
                b.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            tgCards.forEach((card) => {
                const show = filter === 'all' || card.getAttribute('data-tg-cat') === filter;
                card.classList.toggle('hidden', !show);
                if (show) {
                    card.classList.remove('animate-soft-swap');
                    void card.offsetWidth;
                    card.classList.add('animate-soft-swap');
                }
            });
        });
    });

    /* ---------------- Leadership Tabs ---------------- */
    const peopleTabs = Array.from(document.querySelectorAll('[data-people-tab]'));
    const peoplePanels = Array.from(document.querySelectorAll('[data-people-panel]'));
    peopleTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const key = tab.getAttribute('data-people-tab');
            peopleTabs.forEach((tBtn) => {
                const active = tBtn === tab;
                tBtn.setAttribute('aria-selected', active ? 'true' : 'false');
                tBtn.classList.toggle('text-[#112420]', active);
                tBtn.classList.toggle('border-[#d9821e]', active);
                tBtn.classList.toggle('text-[#525d59]', !active);
                tBtn.classList.toggle('border-transparent', !active);
            });
            peoplePanels.forEach((panel) => {
                const match = panel.getAttribute('data-people-panel') === key;
                panel.classList.toggle('hidden', !match);
                if (match) {
                    panel.classList.remove('animate-soft-swap');
                    void panel.offsetWidth;
                    panel.classList.add('animate-soft-swap');
                }
            });
        });
    });

    /* ---------------- Copy-to-Clipboard ---------------- */
    async function copyText(text, successKey = 'donate.copied') {
        try {
            await navigator.clipboard.writeText(text);
        } catch (_) {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
        }
        showToast(`${t(successKey)} (${text})`);
    }

    document.addEventListener('click', (e) => {
        const copyBtn = e.target.closest('[data-copy]');
        if (!copyBtn) return;
        const val = copyBtn.getAttribute('data-copy');
        const msgKey = copyBtn.getAttribute('data-copy-msg') || 'donate.copied';
        if (val) copyText(val, msgKey);
    });

    /* ---------------- Partners Toggle ---------------- */
    const partnersToggleBtn = document.getElementById('partners-toggle-btn');
    const partnersMarqueeWrap = document.getElementById('partners-marquee-wrap');
    const partnersGridWrap = document.getElementById('partners-grid-wrap');
    partnersToggleBtn?.addEventListener('click', () => {
        const showingGrid = !partnersGridWrap.classList.contains('hidden');
        partnersGridWrap.classList.toggle('hidden', showingGrid);
        partnersMarqueeWrap.classList.toggle('hidden', !showingGrid);
        partnersToggleBtn.querySelector('[data-partners-label]').textContent = showingGrid
            ? t('partners.toggleAll')
            : t('partners.toggleMarquee');
    });

    /* ---------------- Get Involved Modal ---------------- */
    const inquiryModal = document.getElementById('inquiry-modal');
    const inquiryTopic = document.getElementById('inquiry-topic');
    const inquiryForm = document.getElementById('inquiry-form');

    function openInquiry(topic = 'Internship') {
        if (!inquiryModal) return;
        if (inquiryTopic) inquiryTopic.value = topic;
        inquiryModal.classList.add('is-open');
        inquiryModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('overflow-hidden');
        setTimeout(() => document.getElementById('inquiry-name')?.focus(), 120);
    }

    function closeInquiry() {
        if (!inquiryModal) return;
        inquiryModal.classList.remove('is-open');
        inquiryModal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('overflow-hidden');
    }

    document.querySelectorAll('[data-open-inquiry]').forEach((btn) => {
        btn.addEventListener('click', () => openInquiry(btn.getAttribute('data-open-inquiry')));
    });
    document.getElementById('inquiry-close')?.addEventListener('click', closeInquiry);
    inquiryModal?.addEventListener('click', (e) => {
        if (e.target === inquiryModal) closeInquiry();
    });

    inquiryForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('inquiry-name')?.value.trim() || '';
        const email = document.getElementById('inquiry-email')?.value.trim() || '';
        const topic = inquiryTopic?.value || 'General';
        const message = document.getElementById('inquiry-message')?.value.trim() || '';
        const subject = encodeURIComponent(`[Professor Jay Foundation] ${topic} Inquiry — ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPathway: ${topic}\n\n${message}`);
        window.location.href = `mailto:info@professorjayfoundation.or.tz?subject=${subject}&body=${body}`;
        showToast(t('toast.emailOpened'));
        closeInquiry();
        inquiryForm.reset();
    });

    /* Global keyboard shortcuts */
    document.addEventListener('keydown', (e) => {
        if (lightboxState.open) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') stepLightbox(1);
            if (e.key === 'ArrowLeft') stepLightbox(-1);
        } else if (inquiryModal?.classList.contains('is-open') && e.key === 'Escape') {
            closeInquiry();
        } else if (e.key === 'Escape') {
            setDrawer(false);
        }
    });

    /* ---------------- Scroll Reveal & Impact Bars ---------------- */
    const revealObserver = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    entry.target.querySelectorAll('.impact-bar-fill[data-width]').forEach((bar) => {
                        bar.style.width = bar.getAttribute('data-width');
                    });
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.14 }
    );
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

    /* ---------------- Scroll Progress & Back-to-Top ---------------- */
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');
    function updateScrollUI() {
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - doc.clientHeight);
        if (scrollProgress) {
            scrollProgress.style.width = `${Math.min(100, (window.scrollY / maxScroll) * 100).toFixed(2)}%`;
        }
        if (backToTopBtn) {
            backToTopBtn.classList.toggle('is-visible', window.scrollY > 520);
        }
    }
    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();
    backToTopBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ---------------- Smooth Fade-In for Lazy Images ---------------- */
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
        if (img.complete && img.naturalWidth > 0) {
            img.classList.add('is-loaded');
        } else {
            img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
            img.addEventListener('error', () => img.classList.add('is-loaded'), { once: true });
        }
    });

    /* ---------------- Branded Page Preloader Dismissal ---------------- */
    const pageLoader = document.getElementById('page-loader');
    let loaderHidden = false;
    function hideLoader() {
        if (loaderHidden || !pageLoader) return;
        loaderHidden = true;
        pageLoader.classList.add('is-done');
        setTimeout(() => pageLoader.setAttribute('aria-hidden', 'true'), 500);
    }
    if (document.readyState === 'complete') {
        requestAnimationFrame(hideLoader);
    } else {
        window.addEventListener('load', () => setTimeout(hideLoader, 120), { once: true });
        setTimeout(hideLoader, 2200); // Hard fallback so slow connections never block rendering
    }

    /* ---------------- Init ---------------- */
    applyLanguage(currentLang);
    goToHeroSlide(0);
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
    }
})();
