// Canonical identity and discoverable text shared by static output and React.
// Claims are limited to the public professional profile and existing portfolio.
export const origin = 'https://ialirezaaa.github.io/'
export const personId = origin + '#person'
export const profile = {
  en: {
    name: 'Alireza Asgarpour (Hades III / Hades 3rd)',
    role: 'Animation director, writer and AI workflow lead',
    summary: 'Alireza Asgarpour, known as Hades III (Hades 3rd), works in animation direction, storytelling, production coordination and AI-assisted creative workflows. His public portfolio includes ESPOIR, Dandelions, Babatoto and Dolphin Boy 2, with distinct credits for each project.',
    practice: 'From story and shot design to production control and AI-assisted visual development, he focuses on clear creative decisions, consistent visual worlds and practical production workflows.',
    evidence: 'Selected projects and exact roles',
    links: ['About Alireza Asgarpour', 'Animation portfolio', 'Persian articles on animation and AI', 'نیمچه مصنوعی — video and podcast', 'Vimana — AI video news', 'AIRIS — Persian AI news'],
  },
  fa: {
    name: 'علیرضا عسگرپور (هادس سوم)',
    role: 'کارگردان انیمیشن، نویسنده و راهبر جریان‌های کاری هوش مصنوعی',
    summary: 'علیرضا عسگرپور با نام هادس سوم در حوزهٔ کارگردانی انیمیشن، داستان‌گویی، هماهنگی تولید و جریان‌های کاری خلاقانه با هوش مصنوعی فعالیت می‌کند. اسپوار، قاصدک‌ها (Dandelions)، Babatoto و پسر دلفینی ۲ از نمونه‌های کارنامهٔ عمومی او با نقش‌های متفاوت هستند.',
    practice: 'تمرکز او از طراحی داستان و شات تا کنترل تولید و توسعهٔ بصری با هوش مصنوعی، بر تصمیم‌گیری روشن کارگردانی، پیوستگی جهان بصری و فرایندهای کاربردی تولید است.',
    evidence: 'آثار منتخب و نقش دقیق در هر پروژه',
    links: ['دربارهٔ علیرضا عسگرپور', 'کارنامه و آثار انیمیشن', 'مقاله‌های فارسی انیمیشن و هوش مصنوعی', 'نیمچه مصنوعی؛ ویدیو و پادکست', 'ویمانا؛ خبر تصویری هوش مصنوعی', 'آیریس؛ اخبار فارسی هوش مصنوعی'],
  },
}

export const pages = [
  {path:'', en:['Alireza Asgarpour | Hades III — Animation & AI', 'Official site of Alireza Asgarpour (Hades III / Hades 3rd), animation director, writer and AI workflow lead. Portfolio, Persian articles and podcast.'], fa:['علیرضا عسگرپور | هادس سوم؛ کارگردانی انیمیشن و هوش مصنوعی', 'وب‌سایت رسمی علیرضا عسگرپور (Alireza Asgarpour)، هادس سوم؛ کارگردان انیمیشن، نویسنده و راهبر جریان‌های کاری هوش مصنوعی. آثار، مقاله‌ها و پادکست.']},
  {path:'about', en:['About Alireza Asgarpour | Hades III — Animation Director', 'Professional profile of Alireza Asgarpour (Hades III): animation direction, writing, production coordination and AI-assisted creative workflows.'], fa:['دربارهٔ علیرضا عسگرپور | کارگردان انیمیشن و هادس سوم', 'سوابق حرفه‌ای علیرضا عسگرپور در کارگردانی و تولید انیمیشن، نویسندگی، جهان‌سازی و جریان‌های کاری هوش مصنوعی.']},
  {path:'work', en:['Animation portfolio & film credits | Alireza Asgarpour', 'Selected animation credits of Alireza Asgarpour, including ESPOIR, Dandelions, Babatoto, Dolphin Boy 2 and PARKOPHOBIA; specific roles and project records.'], fa:['آثار و سوابق انیمیشن علیرضا عسگرپور | هادس سوم', 'آثار و نقش‌های علیرضا عسگرپور در اسپوار، قاصدک‌ها، پسر دلفینی ۲، Babatoto و PARKOPHOBIA؛ کارگردانی، نویسندگی، تولید و هوش مصنوعی.']},
  {path:'systems', en:['Animation production & creative AI systems | Hades III', 'Explore Alireza Asgarpour’s interactive atlas connecting storytelling, production planning, visual continuity and creative AI workflows.'], fa:['سیستم‌های خلاق و اطلس تولید انیمیشن | علیرضا عسگرپور', 'اطلس تعاملی پروژه‌ها و پیوندهای میان روایت، کارگردانی انیمیشن، کنترل تولید، پیوستگی بصری و هوش مصنوعی.']},
  {path:'contact', en:['Contact Alireza Asgarpour | Hades III', 'Contact animation director and creative workflow specialist Alireza Asgarpour through his official portfolio and public profiles.'], fa:['ارتباط با علیرضا عسگرپور | هادس سوم', 'راه‌های رسمی ارتباط با علیرضا عسگرپور برای همکاری در انیمیشن، طراحی و تولید خلاق؛ ایمیل، لینکدین، اینستاگرام، تلگرام و گیت‌هاب.']},
]
export const urlFor = (page, language) => origin + (language === 'fa' ? 'fa/' : '') + (page.path ? page.path + '/' : '')
export const profileLinks = (language) => [urlFor(pages[1],language),urlFor(pages[2],language),origin+'fa/blog/',origin+'podcast/','https://www.youtube.com/@VimanaPoshteNama','https://t.me/AirisFeed']

export function graphFor(page, language) {
  const canonical = urlFor(page, language)
  const isProfile = page.path === '' || page.path === 'about'
  const [title,description] = page[language]
  return {'@context':'https://schema.org','@graph':[
    {
      '@type':'Person','@id':personId,
      name:'Alireza Asgarpour',
      alternateName:['علیرضا عسگرپور','Hades III','Hades the Third','Hades 3rd','هادس سوم'],
      description:profile[language].summary,
      jobTitle:profile[language].role,
      url:origin,
      sameAs:['https://ae.linkedin.com/in/ialirezaaa','https://www.instagram.com/hades.3rd/','https://github.com/iAlirezaaa','https://t.me/Ialirezaaa'],
      knowsAbout:['Animation direction','Screenwriting','Animation production','AI-assisted creative workflows','Visual storytelling','Cinematic worldbuilding'],
      knowsLanguage:['en','fa'],
    },
    {
      '@type':isProfile ? 'ProfilePage' : page.path === 'work' ? 'CollectionPage' : page.path === 'contact' ? 'ContactPage' : 'WebPage',
      '@id':canonical+(isProfile ? '#profile' : '#page'),url:canonical,name:title,description,inLanguage:language,
      isPartOf:{'@id':origin+'#website'},
      ...(isProfile ? {mainEntity:{'@id':personId}} : {about:{'@id':personId}}),
    },
    {
      '@type':'WebSite','@id':origin+'#website',url:origin,
      name:'Hades III — Alireza Asgarpour',alternateName:['Hades 3rd','هادس سوم'],inLanguage:['en','fa'],
      publisher:{'@id':personId},
    },
  ]}
}
