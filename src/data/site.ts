/* ------------------------------------------------------------------ */
/* Single source of truth for church content. Edit here, not in pages. */
/* Only facts supplied by the church (brochure, certificates, cards).  */
/* ------------------------------------------------------------------ */

export const SITE_URL = 'https://jesusgospelministries.in';
export const SITE_NAME = 'Jesus Gospel Ministries';

export const contact = {
  bishop: 'Bishop Peram Sundara Rao',
  phones: ['+91 98662 37573', '+91 99088 43875'],
  whatsapp: '919866237573',
  email: 'info@jesusgospelchurch.com',
  street: 'D.No. 6-237, Machavaram (V) & (P)',
  locality: 'Machavaram',
  district: 'Palnadu',
  region: 'Andhra Pradesh',
  postalCode: '522435',
  addressLines: ['D.No. 6-237, Machavaram (V) & (P)', 'Palnadu Dist., Andhra Pradesh 522435'],
};

export const tel = (phone: string) => `tel:${phone.replace(/\s/g, '')}`;
export const telE164 = (phone: string) => phone.replace(/\s/g, '');

/* ------------------------------------------------------------------ */
/* Photos                                                               */
/* ------------------------------------------------------------------ */

export type Photo = {
  src: string; // original JPG/PNG under /public; WebP sizes are generated next to it
  title: string;
  caption?: string;
  alt?: string;
};

const img = (path: string, title: string, caption?: string, alt?: string): Photo => ({
  src: `/images/${path}${/\.(png|jpe?g)$/.test(path) ? '' : '.jpg'}`,
  title,
  caption,
  alt,
});

export const altOf = (p: Photo) => p.alt ?? (p.caption ? `${p.title} – ${p.caption}` : p.title);

export const logo = '/images/brand/jesus-gospel-ministries-logo.png';
export const ogImage = '/images/brand/jesus-gospel-ministries-og.jpg';
export const bishopPortrait = img('bishop/bishop-peram-sundara-rao.png', 'Bishop Peram Sundara Rao', 'Senior Pastor, Jesus Gospel Church', 'Bishop Peram Sundara Rao, Senior Pastor of Jesus Gospel Church, Machavaram');
export const associatePastor = img('bishop/rev-peram-mery-associate-pastor', 'Rev. Peram Mery', 'Associate Pastor');
export const upiQr = img('support/upi-qr-code', 'UPI QR code', 'Scan with any UPI app', 'UPI QR code to give an offering to Jesus Gospel Ministries');
export const churchBanner = img('resources/jesus-gospel-church-machavaram-banner', 'Jesus Gospel Church, Machavaram', 'నిన్ను స్వస్థపరచు యెహోవాను నేనే – Exodus 15:26', 'Jesus Gospel Church Machavaram banner with Exodus 15:26 in Telugu');

/* ------------------------------------------------------------------ */
/* Branches & service timings (from the church's own schedule)          */
/* ------------------------------------------------------------------ */

export type Meeting = {
  name: string;
  te: string;
  /** "Sunday" … "Saturday", or a monthly rule */
  when: string;
  time: string;
  /** 24h start time, for structured data */
  start: string;
  /** set for meetings held on a fixed date each month */
  monthDay?: number;
};

export type Branch = {
  slug: string;
  place: string;
  te: string;
  tag: string;
  address: string;
  postalCode?: string;
  color: string;
  meetings: Meeting[];
  intro: string[];
  photos: Photo[];
};

const WORSHIP = { name: 'Sunday Worship', te: 'ఆరాధన' };
const PRAYER = { name: 'Intercessory Prayer', te: 'విజ్ఞాపన ప్రార్థన' };
const WOMEN = { name: "Women's Fellowship", te: 'స్త్రీల సమాజం' };
const FAST = { name: 'Fasting Prayer', te: 'ఉపవాస ప్రార్థన' };
const NIGHT = { name: 'All-Night Prayer', te: 'సంపూర్ణ రాత్రి ప్రార్థన' };

const feastPoster = img('celebrations/feast-of-tabernacles-2026-poster', 'Feast of Tabernacles 2026', 'పర్ణశాలల పండుగ · Nov 10–12, Akurajupalli, Machavaram', 'Feast of Tabernacles (Parnasalala Panduga) 2026 poster, Jesus Gospel Church Machavaram');
const tabernacleHut = img('celebrations/feast-of-tabernacles-prayer-hut', 'Feast of Tabernacles', 'Decorated prayer hut (పర్ణశాల)');
const tabernacleHut2 = img('celebrations/feast-of-tabernacles-prayer-hut-cross', 'Feast of Tabernacles', 'Prayer hut beneath the cross');
const pinnelliMeeting = img('achievements/gospel-meeting-pinnelli', 'Gospel meeting at Pinnelli', 'Organised by Jesus Gospel Church', 'Gospel meeting at Pinnelli organised by Jesus Gospel Church');

/** Feast of Tabernacles: worship under the festival tent and at the prayer huts. */
export const feastWorshipPhotos = [
  img('celebrations/feast-of-tabernacles-invitation-poster', 'You are lovingly invited', 'పర్ణశాల పండుగకు అందరినీ ప్రేమతో ఆహ్వానిస్తున్నాము · Bishop Peram Sundara Rao’s family', 'Feast of Tabernacles invitation poster from the family of Bishop Peram Sundara Rao'),
  img('celebrations/feast-of-tabernacles-prayer-hut-women-1', 'Women of the church at a prayer hut', 'Feast of Tabernacles', 'Women in white holding Bibles in front of a decorated prayer hut with a cross, Feast of Tabernacles'),
  img('celebrations/feast-of-tabernacles-choir-singing', 'The choir sings', 'Feast of Tabernacles', 'Church choir in pink singing from their song books on the Feast of Tabernacles stage'),
  img('celebrations/feast-of-tabernacles-women-with-bibles', 'Gathered with their Bibles', 'Under the festival tent', 'Row of women in white holding Bibles under the Feast of Tabernacles tent'),
  img('celebrations/feast-of-tabernacles-choir', 'The feast choir', 'Feast of Tabernacles'),
  img('celebrations/feast-of-tabernacles-pastors-in-prayer', 'Pastors in prayer', 'On the feast stage', 'Pastors praying together on the Feast of Tabernacles stage'),
  img('celebrations/feast-of-tabernacles-prayer-hut-women-2', 'Before the prayer hut', 'Feast of Tabernacles'),
  img('celebrations/feast-of-tabernacles-sisters-singing', 'Sisters lead a song', 'Feast of Tabernacles'),
  img('celebrations/feast-of-tabernacles-choir-on-stage', 'The choir on the feast stage', 'Feast of Tabernacles', 'Church choir in pink singing on the decorated Feast of Tabernacles stage'),
  img('celebrations/feast-of-tabernacles-prayer-hut-women-3', 'Women of the church with their Bibles', 'At the prayer hut'),
];

/** Bishop Peram Sundara Rao’s family, as shared by the church. */
export const familyPhotos = [
  img('family/bishop-peram-sundara-rao-family', 'Bishop Peram Sundara Rao’s family', undefined, 'Bishop Peram Sundara Rao seated with his wife, surrounded by their family'),
  img('family/bishop-and-wife-loving-grandparents', 'Loving grandparents', 'Bishop Peram Sundara Rao and his wife', 'Bishop Peram Sundara Rao and his wife in a framed “Loving Grandparents” portrait'),
  img('family/graduation-day-class-of-2026-1', 'Graduation day', 'Commencement, class of 2026', 'Family celebrating a graduate with flowers at a commencement service, class of 2026'),
  img('family/family-portrait', 'Family portrait'),
  img('family/graduation-day-class-of-2026-2', 'Graduation day', 'Commencement, class of 2026', 'Graduate holding a bouquet between two elders at a commencement service'),
  img('family/family-moment', 'A family moment', undefined, 'Smiling family selfie on a terrace'),
];

/** Semi-Christmas (సెమి క్రిస్మస్): honouring elders and members of the church. */
export const semiChristmasPhotos = [
  img('celebrations/semi-christmas-honouring-elders-1', 'Honouring an elder', 'Semi-Christmas celebration · సెమి క్రిస్మస్', 'An elder of the church honoured with a shawl at the Semi-Christmas celebration'),
  img('celebrations/semi-christmas-gifts-1', 'Gifts for the church family', 'Semi-Christmas celebration'),
  img('celebrations/semi-christmas-honouring-elders-2', 'Honouring an elder', 'Semi-Christmas celebration'),
  img('celebrations/semi-christmas-gifts-2', 'Gifts for the church family', 'Semi-Christmas celebration'),
];

export const riverPhoto = img('worship/pastor-with-believer-at-the-river', 'At the river', 'With Bibles in hand', 'Pastor and a young believer standing on the rocks by the river, holding their Bibles');

export const newsPhotos = [
  img('news/feast-of-tabernacles-navajyothi-news', 'Three-day Feast of Tabernacles', 'Navajyothi News · Machavaram', 'Navajyothi newspaper report on the Feast of Tabernacles at Jesus Gospel Church, Machavaram'),
  img('news/feast-of-tabernacles-surya-news', 'Special report on the Feast of Tabernacles', 'Surya News · Machavaram', 'Surya newspaper report on the Feast of Tabernacles, Machavaram'),
  img('news/feast-of-tabernacles-press-report', 'Three-day Feast of Tabernacles', 'Press coverage · Machavaram', 'Telugu newspaper coverage of the Feast of Tabernacles, Machavaram'),
];

export const branches: Branch[] = [
  {
    slug: 'machavaram',
    place: 'Machavaram',
    te: 'మాచవరం',
    tag: 'Main Church',
    address: 'SC Colony, near MPPW School, Machavaram',
    postalCode: '522435',
    color: 'bg-[#9B1C1F]',
    meetings: [
      { ...WORSHIP, when: 'Sunday', time: '9:30 AM', start: '09:30' },
      { ...PRAYER, when: 'Wednesday', time: '8:00 PM', start: '20:00' },
      { ...WOMEN, when: 'Friday', time: '8:00 PM', start: '20:00' },
      { ...FAST, when: 'Saturday', time: '8:00 PM', start: '20:00' },
      { ...NIGHT, when: '5th of every month', time: '9:00 PM', start: '21:00', monthDay: 5 },
    ],
    intro: [
      'Jesus Gospel Church in Machavaram is the main church of Jesus Gospel Ministries and the home congregation of Bishop Peram Sundara Rao. The church meets in SC Colony, near MPPW School, and welcomes families from Machavaram and the surrounding villages of Palnadu District.',
      'Sunday worship begins at 9:30 AM. Through the week the church gathers for intercessory prayer on Wednesday, women’s fellowship on Friday and fasting prayer on Saturday, each at 8:00 PM. On the 5th of every month the congregation holds an all-night prayer meeting from 9:00 PM.',
      'Machavaram is also where the ministry celebrates the Feast of Tabernacles (పర్ణశాలల పండుగ), a three-day gathering of worship and prayer that local newspapers have reported on.',
    ],
    photos: [churchBanner, feastPoster, tabernacleHut, tabernacleHut2, ...newsPhotos],
  },
  {
    slug: 'kothapalem',
    place: 'Kothapalem',
    te: 'కొత్తపాలెం',
    tag: 'Branch',
    address: 'SC Colony Road, Kothapalem',
    color: 'bg-[#4B2E5A]',
    meetings: [
      { ...WORSHIP, when: 'Sunday', time: '10:30 AM', start: '10:30' },
      { ...PRAYER, when: 'Wednesday', time: '8:00 PM', start: '20:00' },
      { ...WOMEN, when: 'Friday', time: '8:00 PM', start: '20:00' },
      { ...FAST, when: 'Saturday', time: '8:00 PM', start: '20:00' },
      { ...NIGHT, when: '15th of every month', time: '9:00 PM', start: '21:00', monthDay: 15 },
    ],
    intro: [
      'Jesus Gospel Church, Kothapalem is a branch of Jesus Gospel Ministries on SC Colony Road. It follows the same full weekly rhythm as the main church at Machavaram, so believers in Kothapalem can worship, pray and fellowship close to home.',
      'Sunday worship is at 10:30 AM. Intercessory prayer meets on Wednesday, the women’s fellowship on Friday and fasting prayer on Saturday, all at 8:00 PM. The branch’s all-night prayer meeting is held on the 15th of every month from 9:00 PM.',
    ],
    photos: [],
  },
  {
    slug: 'piduguralla',
    place: 'Piduguralla',
    te: 'పిడుగురాళ్ళ',
    tag: 'Branch',
    address: 'Railway Station Lane, Piduguralla',
    postalCode: '522413',
    color: 'bg-[#3F5E2E]',
    meetings: [
      { ...WORSHIP, when: 'Sunday', time: '11:30 AM', start: '11:30' },
      { ...PRAYER, when: 'Tuesday', time: '10:30 AM', start: '10:30' },
      { ...FAST, when: 'Saturday', time: '10:00 AM', start: '10:00' },
      { name: 'Monthly Fasting Prayer', te: 'ఉపవాస ప్రార్థన', when: '12th of every month', time: '10:00 AM', start: '10:00', monthDay: 12 },
    ],
    intro: [
      'Jesus Gospel Church, Piduguralla meets on Railway Station Lane in Piduguralla town. Unlike the village branches, its weekday meetings are held in the morning.',
      'Sunday worship is at 11:30 AM. Intercessory prayer meets on Tuesday at 10:30 AM and fasting prayer on Saturday at 10:00 AM. On the 12th of every month the church holds a special fasting prayer from 10:00 AM.',
      'Piduguralla is also home to the Andhra Pradesh United Pastor’s Fellowship, in which Bishop Peram Sundara Rao serves as AP State Vice President.',
    ],
    photos: [],
  },
  {
    slug: 'vemavaram',
    place: 'Vemavaram',
    te: 'వేమవరం',
    tag: 'Branch',
    address: 'SC Colony, Regulagadda Road, Vemavaram',
    color: 'bg-[#1F4E79]',
    meetings: [
      { ...WORSHIP, when: 'Sunday', time: '7:30 AM', start: '07:30' },
      { ...FAST, when: 'Saturday', time: '8:00 PM', start: '20:00' },
      { ...NIGHT, when: '10th of every month', time: '9:00 PM', start: '21:00', monthDay: 10 },
    ],
    intro: [
      'Jesus Gospel Church, Vemavaram gathers in SC Colony on Regulagadda Road. Its Sunday service is the earliest in the ministry, starting at 7:30 AM, so the day begins with worship.',
      'Fasting prayer meets on Saturday at 8:00 PM, and the branch holds an all-night prayer meeting on the 10th of every month from 9:00 PM.',
    ],
    photos: [],
  },
  {
    slug: 'pinnelli',
    place: 'Pinnelli',
    te: 'పిన్నెల్లి',
    tag: 'Branch',
    address: 'SC Colony, Pinnelli',
    color: 'bg-[#8A5A12]',
    meetings: [
      { ...WORSHIP, when: 'Sunday', time: '11:30 AM', start: '11:30' },
      { ...FAST, when: 'Tuesday', time: '7:30 PM', start: '19:30' },
      { name: 'All-Night Prayer', te: 'ఆల్‌నైట్ ప్రార్థన', when: '20th of every month', time: '8:30 PM', start: '20:30', monthDay: 20 },
    ],
    intro: [
      'Jesus Gospel Church, Pinnelli serves believers in SC Colony, Pinnelli. Sunday worship begins at 11:30 AM.',
      'Fasting prayer meets on Tuesday at 7:30 PM, and the all-night prayer meeting is held on the 20th of every month from 8:30 PM. Jesus Gospel Church has also organised open-air gospel meetings in Pinnelli.',
    ],
    photos: [pinnelliMeeting],
  },
];

export const branchUrl = (b: Branch) => `/branches/${b.slug}/`;

/** Monthly gatherings, derived from the branch schedules above. */
export const monthlyMeetings = branches.flatMap((b) =>
  b.meetings.filter((m) => m.monthDay).map((m) => ({ ...m, branch: b, day: m.monthDay as number }))
).sort((a, b) => a.day - b.day);

export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/* ------------------------------------------------------------------ */
/* Bishop's ministry milestones                                         */
/* ------------------------------------------------------------------ */

export type Milestone = {
  id: string;
  date: string;
  title: string;
  body: string;
  accent: string;
  photos: Photo[];
};

export const milestones: Milestone[] = [
  {
    id: 'bishop-consecration',
    date: '04 Dec 2023',
    title: 'Consecrated as Bishop',
    body: 'Ordained to the office of Bishop by the Global Evangelical Mission Council, in collaboration with Good News Global Mission (Licence No. AP36/2025).',
    accent: 'bg-jgm-red',
    photos: [
      img('achievements/bishop-consecration-certificate-2023', 'Certificate of Bishop Consecration', 'Global Evangelical Mission Council · 04 Dec 2023', 'Certificate of Bishop Consecration for Peram Sundar Rao, Global Evangelical Mission Council, 4 December 2023'),
    ],
  },
  {
    id: 'diploma-christian-studies',
    date: '16 Nov 2024',
    title: 'Diploma of Christian Studies',
    body: 'Completed the two-year Diploma of Christian Studies (Dip CS) at Church of the Cross Theological College, affiliated to the Senate of Serampore College (University).',
    accent: 'bg-jgm-blue',
    photos: [
      img('achievements/diploma-of-christian-studies-certificate', 'Diploma of Christian Studies (Dip CS)', 'Church of the Cross Theological College · 16 Nov 2024', 'Diploma of Christian Studies certificate awarded to Peram Sundararao by Church of the Cross Theological College'),
      img('achievements/diploma-christian-studies-graduation-1', 'Graduation day', 'Church of the Cross Theological College'),
      img('achievements/diploma-christian-studies-graduation-2', 'Graduation day', 'Church of the Cross Theological College'),
      img('achievements/diploma-christian-studies-graduation-3', 'Graduation with family', 'Church of the Cross Theological College'),
      img('achievements/diploma-christian-studies-graduation-4', 'Receiving the diploma', 'BCS & Diploma Graduation Ceremony'),
      img('achievements/diploma-christian-studies-graduation-5', 'Graduation ceremony', 'Church of the Cross Theological College'),
    ],
  },
  {
    id: 'bachelor-of-theology',
    date: '20 Nov 2024',
    title: 'Bachelor of Theology (B.Th)',
    body: 'Bishop Peram Sundara Rao and Rev. Peram Mery both received the Bachelor of Theology degree from Daniel Blessing International Bible College, Piduguralla, for the academic years 2021–2024.',
    accent: 'bg-jgm-green',
    photos: [
      img('achievements/bachelor-of-theology-certificate-peram-sundara-rao', 'Bachelor of Theology certificate', 'Peram Sundararao · conferred 20 Nov 2024', 'Bachelor of Theology certificate of Peram Sundararao, Daniel Blessing International Bible College'),
      img('achievements/bachelor-of-theology-certificate-peram-mery', 'Bachelor of Theology certificate', 'Peram Mery · conferred 20 Nov 2024', 'Bachelor of Theology certificate of Peram Mery, Daniel Blessing International Bible College'),
      img('achievements/bachelor-of-theology-graduation-1', 'B.Th graduation day', 'Daniel Blessing International Bible College'),
      img('achievements/bachelor-of-theology-graduation-2', 'B.Th graduation day', 'Daniel Blessing International Bible College'),
      img('achievements/bachelor-of-theology-graduation-3', 'Graduates on stage', 'Daniel Blessing International Bible College'),
      img('achievements/bachelor-of-theology-graduation-4', 'Graduation celebration', 'Daniel Blessing International Bible College'),
      img('achievements/bachelor-of-theology-graduation-5', 'Felicitating the graduates', 'Daniel Blessing International Bible College'),
      img('achievements/bachelor-of-theology-graduation-6', 'Felicitating the graduates', 'Daniel Blessing International Bible College'),
      img('achievements/bachelor-of-theology-graduation-7', 'Receiving the degree', 'Daniel Blessing International Bible College'),
    ],
  },
  {
    id: 'ap-united-pastors-fellowship',
    date: '2025',
    title: 'AP State Vice President',
    body: 'Serving as AP State Vice President of the Andhra Pradesh United Pastor’s Fellowship (Reg. No. 366/2025), Piduguralla.',
    accent: 'bg-[#5B2A86]',
    photos: [
      img('achievements/ap-united-pastors-fellowship-vice-president', 'AP State Vice President', 'Andhra Pradesh United Pastor’s Fellowship · Reg. No. 366/2025', 'Identity card: Bishop Peram Sundara Rao, AP State Vice President, Andhra Pradesh United Pastor’s Fellowship'),
      img('achievements/ap-united-pastors-fellowship-logo-launch', 'Launch of the fellowship logo', 'Andhra Pradesh United Pastor’s Fellowship'),
    ],
  },
  {
    id: 'ap-bishops-council',
    date: '08 Jul 2025',
    title: 'Honoured by the AP Bishops Council',
    body: 'Felicitated at the Andhra Pradesh Bishops Council get-together meet for Palnadu District.',
    accent: 'bg-jgm-gold',
    photos: [
      img('achievements/ap-bishops-council-felicitation', 'Honoured at the AP Bishops Council', 'Palnadu District get-together meet', 'Bishop Peram Sundara Rao honoured at the Andhra Pradesh Bishops Council, Palnadu District'),
      img('achievements/ap-bishops-council-meet-5', 'Felicitation', 'AP Bishops Council, Palnadu District · 8 Jul 2025'),
      img('achievements/ap-bishops-council-meet-2', 'Felicitation', 'AP Bishops Council, Palnadu District'),
      img('achievements/ap-bishops-council-meet-3', 'Felicitation', 'AP Bishops Council, Palnadu District'),
      img('achievements/ap-bishops-council-meet-4', 'With fellow ministers', 'AP Bishops Council, Palnadu District'),
      img('achievements/ap-bishops-council-meet-1', 'With fellow ministers', 'AP Bishops Council get-together meet'),
      img('achievements/ap-bishops-council-meet-6', 'With fellow ministers', 'AP Bishops Council get-together meet'),
      img('achievements/ap-bishops-council-meet-7', 'Bishops of Palnadu District', 'Get-together meet'),
      img('achievements/ap-bishops-council-meet-8', 'Bishops of Palnadu District', 'Get-together meet'),
      img('achievements/ap-bishops-council-meet-9', 'Prayer at the meet', 'AP Bishops Council'),
      img('achievements/ap-bishops-council-felicitation-2', 'Garlanded at the meet', 'AP Bishops Council, Palnadu District'),
      img('achievements/ap-bishops-council-meet-10', 'In bishop’s vestments', 'AP Bishops Council get-together meet'),
      img('achievements/ap-bishops-council-meet-11', 'Bishop Peram Sundara Rao', 'AP Bishops Council get-together meet', 'Bishop Peram Sundara Rao in mitre and stole'),
    ],
  },
  {
    id: 'utmf-guest-speaker',
    date: '12 Mar 2025',
    title: 'Guest speaker in Chennai',
    body: 'Invited as guest speaker at the United Telugu Ministers Fellowship (UTMF) monthly fellowship meet, Calvary Telugu Baptist Church, Ernavoor, Chennai.',
    accent: 'bg-jgm-blue',
    photos: [
      img('achievements/utmf-monthly-fellowship-meet-guest-speaker', 'UTMF monthly fellowship meet', 'Guest speaker · 12 Mar 2025 · Ernavoor, Chennai', 'United Telugu Ministers Fellowship poster: guest speaker Rev. Peram Sundara Rao, Jesus Gospel Church, 12 March 2025, Calvary Telugu Baptist Church, Chennai'),
    ],
  },
  {
    id: 'ap-government-christmas',
    date: 'Christmas',
    title: 'Honoured at the AP Government Christmas programme',
    body: 'Felicitated at a Christmas programme of the Andhra Pradesh Minorities Welfare Department and the AP State Christian Minorities Finance Corporation.',
    accent: 'bg-jgm-red',
    photos: [
      img('achievements/ap-government-christmas-programme-felicitation-1', 'Honoured with a shawl and flowers', 'AP Minorities Welfare Department Christmas programme', 'Bishop Peram Sundara Rao honoured with a shawl and bouquets at the Andhra Pradesh government Christmas programme'),
      img('achievements/ap-government-christmas-programme-felicitation-2', 'Felicitation', 'AP Government Christmas programme'),
      img('achievements/ap-government-christmas-programme-3', 'With pastors and officials', 'AP Government Christmas programme'),
      img('achievements/ap-government-christmas-programme-4', 'Christmas programme', 'With fellow ministers'),
    ],
  },
  {
    id: 'in-the-news',
    date: 'In the News',
    title: 'Feast of Tabernacles in the press',
    body: 'Local Telugu newspapers covered the church’s three-day Feast of Tabernacles (పర్ణశాలల పండుగ) at Machavaram.',
    accent: 'bg-jgm-sky',
    photos: newsPhotos,
  },
  {
    id: 'awards',
    date: 'Recognition',
    title: 'Awards of appreciation',
    body: 'Honoured by fellow ministers and churches for service in the gospel ministry.',
    accent: 'bg-jgm-red',
    photos: [
      img('achievements/award-of-appreciation-1', 'Award of appreciation', 'Honoured for service in the ministry'),
      img('achievements/award-of-appreciation-2', 'Award of appreciation', 'With fellow ministers'),
      img('achievements/award-of-appreciation-4', 'Award of appreciation', 'With fellow ministers'),
      img('achievements/certificate-of-honour-ceremony', 'Honour ceremony', 'Receiving a certificate of honour'),
    ],
  },
  {
    id: 'outreach',
    date: 'Outreach',
    title: 'Serving the community',
    body: 'Speaking at a skill development program for rural youth and leading gospel meetings in the villages.',
    accent: 'bg-jgm-green',
    photos: [
      img('achievements/skill-development-program-rural-youth', 'Skill Development Program (Rural Youth)', 'Philoxenia Gospel Society · Machavaram'),
      pinnelliMeeting,
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Church construction                                                  */
/* ------------------------------------------------------------------ */

const c = (n: number, title: string) => img(`construction/church-construction-roof-slab-${String(n).padStart(2, '0')}`, title, 'Church construction', `Church construction: ${title.toLowerCase()}`);

export const constructionPhotos: Photo[] = [
  c(1, 'Materials arrive on site'),
  c(8, 'Sand and aggregate for the slab'),
  c(2, 'Concrete mixer at work'),
  c(3, 'Lifting concrete to the roof'),
  c(4, 'Roof reinforcement in place'),
  c(5, 'Pouring the roof slab'),
  c(6, 'Workers spreading concrete'),
  c(9, 'Steel laid across the full roof'),
  c(12, 'Roof slab from above'),
  c(10, 'Slab nearly complete'),
  c(11, 'Finishing the roof surface'),
  c(13, 'Fresh concrete on the roof'),
  c(7, 'View from the new roof'),
];

/* ------------------------------------------------------------------ */
/* Videos                                                               */
/* ------------------------------------------------------------------ */

export type Video = {
  src: string;
  poster: string;
  title: string;
  description: string;
  width: number;
  height: number;
  /** seconds */
  duration: number;
  /** date the video was published on this website */
  uploadDate: string;
};

const video = (name: string, title: string, description: string, width: number, height: number, duration: number, uploadDate = '2026-12-11'): Video => ({
  src: `/videos/${name}.mp4`,
  poster: `/images/videos/${name}-poster.jpg`,
  title,
  description,
  width,
  height,
  duration,
  uploadDate,
});

export const constructionVideos: Video[] = [
  video('church-construction-roof-slab-1', 'Church roof slab work in progress', 'Workers laying the roof slab of the new Jesus Gospel Church building.', 478, 850, 13),
  video('church-construction-roof-slab-2', 'On the church construction site', 'A short look across the roof of the new church building during construction.', 848, 478, 2),
  video('church-construction-roof-slab-3', 'Church roof concreting', 'Concrete being placed on the roof of the new church building.', 478, 850, 2),
];

/** Added 21 Dec 2026 */
export const eventVideos: Video[] = [
  video('baptism-at-the-river', 'Baptism at the river', 'Believers being baptised in the river as the church gathers on the bank.', 848, 480, 69, '2026-12-21'),
  video('christmas-night-worship', 'Christmas night worship', 'Pastors leading songs of praise on a decorated stage at the Christmas night celebration.', 848, 480, 70, '2026-12-21'),
  video('feast-of-tabernacles-womens-worship-dance', 'Feast of Tabernacles: worship in the field', 'Women of the church, dressed in white, join hands in a worship dance beside the festival tent.', 848, 478, 95, '2026-12-21'),
  video('church-procession-through-the-village', 'Church procession', 'The church family walking together through the village streets.', 848, 480, 45, '2026-12-21'),
  video('night-worship-with-candles', 'Night worship with candles', 'The congregation holding candles at an open-air night meeting.', 848, 478, 18, '2026-12-21'),
];

export const worshipVideos: Video[] = [
  video('sunday-worship-service-jesus-gospel-church', 'Sunday worship service', 'Pastors leading prayer and worship during a Sunday service at Jesus Gospel Church.', 848, 478, 38),
];

/* ------------------------------------------------------------------ */
/* Gallery                                                              */
/* ------------------------------------------------------------------ */

export type GalleryCategory = { id: string; label: string; photos: Photo[] };

export const worshipPhotos = [
  img('worship/sunday-worship-service-jesus-gospel-church', 'Sunday worship service', 'Jesus Gospel Church', 'Sunday worship service at Jesus Gospel Church'),
  img('worship/pastor-preaching-sunday-sermon', 'Preaching the Word', 'Sunday sermon', 'Pastor preaching the gospel during Sunday worship'),
  img('worship/beatitudes-scripture-placards-telugu', 'The Beatitudes', 'Telugu scripture placards from Matthew 5', 'Church members holding Telugu Bible verse placards of the Beatitudes'),
  img('worship/praise-and-worship-team', 'Praise and worship'),
  img('worship/special-song-sisters', 'Special song'),
  img('worship/congregation-in-prayer', 'The congregation in prayer', undefined, 'Telugu Christian congregation in prayer at Jesus Gospel Church'),
  img('worship/pastor-preaching-the-word', 'Preaching the Word', 'Jesus Gospel Church', 'Pastor in a stole preaching with a microphone'),
  riverPhoto,
];

export const celebrationPhotos = [
  feastPoster,
  img('celebrations/christmas-celebration-stage-decoration', 'Christmas stage', 'క్రిస్మస్ celebrations'),
  img('celebrations/christmas-celebration-church-family', 'Christmas celebration', 'With the church family'),
  tabernacleHut,
  img('celebrations/new-year-bonfire-celebration', 'New Year celebrations', 'Bonfire night with Jesus Gospel Church'),
  img('celebrations/christmas-new-year-stage', 'Christmas & New Year', 'Stage decorated for the celebration service'),
  tabernacleHut2,
  ...feastWorshipPhotos,
  ...semiChristmasPhotos,
];

export const galleryCategories: GalleryCategory[] = [
  { id: 'worship', label: 'Worship', photos: worshipPhotos },
  { id: 'celebrations', label: 'Celebrations', photos: celebrationPhotos },
  {
    id: 'youth',
    label: 'Youth',
    photos: [
      img('youth/youth-fellowship-group-photo', 'Youth fellowship'),
      img('youth/youth-fellowship-with-pastors', 'Youth fellowship with the pastors'),
      img('youth/youth-christmas-new-year-group', 'Youth at Christmas & New Year', 'With a mother of the church', 'Young men of Jesus Gospel Church gathered on the Christmas and New Year stage'),
    ],
  },
  {
    id: 'fellowship',
    label: 'Fellowship',
    photos: [
      img('fellowship/church-fellowship-night', 'Fellowship night'),
      img('fellowship/womens-fellowship-meeting', "Women's fellowship"),
      img('fellowship/church-prize-distribution', 'Prize distribution'),
      img('fellowship/church-family-gathering', 'Church family'),
      img('fellowship/womens-fellowship-meeting-2', "Women's fellowship"),
      img('fellowship/church-prize-distribution-2', 'Prize distribution'),
      img('fellowship/church-fellowship-night-2', 'Fellowship night'),
      img('fellowship/womens-fellowship-meeting-3', "Women's fellowship"),
      img('fellowship/gift-for-church-elder', 'A gift for a mother of the church'),
      img('fellowship/pastor-blessing-a-marriage', 'Blessing a marriage', 'Prayer over the bride and groom', 'Pastor laying hands on a bride and groom in prayer at their wedding'),
    ],
  },
  {
    id: 'meetings',
    label: 'Pastors’ Meetings',
    photos: [
      img('meetings/pastors-fellowship-joshua-ministries', 'Pastors’ fellowship', 'With Joshua Ministries – India'),
      img('meetings/pastors-seminar-classroom', 'Pastors’ seminar'),
      img('meetings/pastors-seminar-greetings', 'Exchanging greetings'),
      img('meetings/pastors-seminar-speaker', 'Pastors’ seminar'),
      img('meetings/pastors-seminar-session', 'Pastors’ seminar'),
      img('meetings/bishops-and-pastors-fellowship', 'Bishops and pastors', 'Fellowship of ministers', 'Bishops and pastors in vestments gathered for a group photograph'),
      img('meetings/lighting-the-candle-with-bishops', 'Lighting the candle', 'With fellow bishops'),
      img('meetings/with-fellow-bishops', 'With fellow bishops'),
      img('meetings/ministers-fellowship-meeting', 'Ministers’ fellowship meeting'),
    ],
  },
  { id: 'family', label: 'Family', photos: familyPhotos },
  { id: 'achievements', label: 'Achievements', photos: milestones.flatMap((m) => m.photos).filter((p, i, a) => a.indexOf(p) === i) },
  { id: 'construction', label: 'Construction', photos: constructionPhotos },
];

/* ------------------------------------------------------------------ */
/* Downloads                                                            */
/* ------------------------------------------------------------------ */

export const resources = [
  img('resources/jesus-gospel-church-calendar-2027-blessings', '2027 Church Calendar', 'ఆశీర్వాదము · Blessings', 'Jesus Gospel Church 2027 calendar, January–February, 1 Samuel 26:25'),
  img('resources/jesus-gospel-church-calendar-2027-you-are-the-way', '2027 Church Calendar', 'నీవే మార్గం · You are the way', 'Jesus Gospel Church 2027 calendar, Psalm 91:11'),
  img('resources/shanti-geethalu-song-book', 'Shanti Geethalu', 'శాంతి గీతాలు · Church song book', 'Shanti Geethalu Telugu Christian song book cover with branch worship timings'),
];

/* ------------------------------------------------------------------ */
/* Scriptures the church shares (banner, calendars, placards)           */
/* ------------------------------------------------------------------ */

export type Scripture = { ref: string; te?: string; en: string; source: string };

export const scriptures: Scripture[] = [
  {
    ref: 'John 3:16',
    en: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
    source: 'The heart of our message: నిత్యజీవము, eternal life',
  },
  {
    ref: 'Mark 16:15',
    en: 'Go ye into all the world, and preach the gospel to every creature.',
    source: 'Our calling as a gospel ministry',
  },
  {
    ref: 'Exodus 15:26',
    te: 'నిన్ను స్వస్థపరచు యెహోవాను నేనే',
    en: 'I am the LORD that healeth thee.',
    source: 'Church banner, Jesus Gospel Church Machavaram',
  },
  {
    ref: 'Psalm 91:11',
    te: 'నీ మార్గములన్నిటిలో నిన్ను కాపాడుటకు ఆయన నిన్నుగూర్చి తన దూతలను ఆజ్ఞాపించును',
    en: 'For he shall give his angels charge over thee, to keep thee in all thy ways.',
    source: '2027 church calendar, “నీవే మార్గం”',
  },
  {
    ref: '1 Samuel 26:25',
    te: 'నీవు ఆశీర్వాదము పొందుదువు గాక; నీవు ఘనకార్యములను పూనుకొని విజయము నొందుదువుగాక',
    en: 'Blessed be thou… thou shalt both do great things, and also shalt still prevail.',
    source: '2027 church calendar, “ఆశీర్వాదము”',
  },
  {
    ref: 'Acts 10:36',
    te: 'యేసు క్రీస్తు అందరికి ప్రభువు',
    en: 'Jesus Christ: he is Lord of all.',
    source: 'Gospel meeting banner and scripture placards',
  },
  {
    ref: 'Psalm 23:1',
    te: 'యెహోవా నాకాపరి',
    en: 'The LORD is my shepherd.',
    source: 'Scripture placards, Sunday worship',
  },
  {
    ref: 'Matthew 5:5, 5:7, 5:8',
    te: 'సాత్వికులు ధన్యులు · కనికరము గలవారు ధన్యులు · హృదయశుద్ధి గలవారు ధన్యులు',
    en: 'Blessed are the meek… Blessed are the merciful… Blessed are the pure in heart.',
    source: 'The Beatitudes, scripture placards',
  },
  {
    ref: 'Matthew 5:13–14',
    te: 'మీరు లోకమునకు ఉప్పయియున్నారు · మీరు లోకమునకు వెలుగైయున్నారు',
    en: 'Ye are the salt of the earth… Ye are the light of the world.',
    source: 'Scripture placards, Sunday worship',
  },
  {
    ref: 'Exodus 20:12',
    te: 'నీ తండ్రిని నీ తల్లిని సన్మానించుము',
    en: 'Honour thy father and thy mother.',
    source: 'Scripture placards, Sunday worship',
  },
];
