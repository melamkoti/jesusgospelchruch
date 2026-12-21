const NewYear = '/images/celebrations/new-year-bonfire-celebration.jpg';
const ChristmasStage = '/images/celebrations/christmas-new-year-stage.jpg';
const Hut1 = '/images/celebrations/feast-of-tabernacles-prayer-hut.jpg';
const Hut2 = '/images/celebrations/feast-of-tabernacles-prayer-hut-cross.jpg';
const FeastPoster = '/images/celebrations/feast-of-tabernacles-2026-poster.jpg';

/* ------------------------------------------------------------------ */
/* Contact                                                              */
/* ------------------------------------------------------------------ */

export const contact = {
  bishop: 'Bishop Peram Sundara Rao',
  phones: ['+91 98662 37573', '+91 99088 43875'],
  whatsapp: '919866237573',
  email: 'info@jesusgospelchurch.com',
  addressLines: ['D.No. 6-237, Machavaram (V) & (P)', 'Palnadu Dist., Andhra Pradesh 522435'],
};

export const tel = (phone: string) => `tel:${phone.replace(/\s/g, '')}`;

/* ------------------------------------------------------------------ */
/* Photos                                                               */
/* ------------------------------------------------------------------ */

export type Photo = {
  src: string;
  thumb: string;
  title: string;
  caption?: string;
};

/** A photo in public/images/<folder>/<name>.jpg (also used as its thumbnail). */
const img = (path: string, title: string, caption?: string): Photo => {
  const [folder, name] = path.split('/');
  return {
    src: `/images/${folder}/${name}.jpg`,
    thumb: `/images/${folder}/${name}.jpg`,
    title,
    caption,
  };
};

/** A photo bundled from src/assets (no separate thumbnail). */
const asset = (src: string, title: string, caption?: string): Photo => ({ src, thumb: src, title, caption });

/* ------------------------------------------------------------------ */
/* Branches & service timings (from the church's own schedule)          */
/* ------------------------------------------------------------------ */

export type Meeting = { name: string; te: string; when: string; time: string };

export type Branch = {
  place: string;
  te: string;
  tag: string;
  address: string;
  color: string; // header gradient
  meetings: Meeting[];
};

const W = { name: 'Sunday Worship', te: 'ఆరాధన' };
const PRAYER = { name: 'Intercessory Prayer', te: 'విజ్ఞాపన ప్రార్థన' };
const WOMEN = { name: "Women's Fellowship", te: 'స్త్రీల సమాజం' };
const FAST = { name: 'Fasting Prayer', te: 'ఉపవాస ప్రార్థన' };
const NIGHT = { name: 'All-Night Prayer', te: 'సంపూర్ణ రాత్రి ప్రార్థన' };

export const branches: Branch[] = [
  {
    place: 'Machavaram',
    te: 'మాచవరం',
    tag: 'Main Church',
    address: 'SC Colony, near MPPW School, Machavaram',
    color: 'from-[#C8102E] to-[#E0457B]',
    meetings: [
      { ...W, when: 'Sunday', time: '9:30 AM' },
      { ...PRAYER, when: 'Wednesday', time: '8:00 PM' },
      { ...WOMEN, when: 'Friday', time: '8:00 PM' },
      { ...FAST, when: 'Saturday', time: '8:00 PM' },
      { ...NIGHT, when: '5th of every month', time: '9:00 PM' },
    ],
  },
  {
    place: 'Kothapalem',
    te: 'కొత్తపాలెం',
    tag: 'Branch',
    address: 'SC Colony Road, Kothapalem',
    color: 'from-[#5B2A86] to-[#9B4DCA]',
    meetings: [
      { ...W, when: 'Sunday', time: '10:30 AM' },
      { ...PRAYER, when: 'Wednesday', time: '8:00 PM' },
      { ...WOMEN, when: 'Friday', time: '8:00 PM' },
      { ...FAST, when: 'Saturday', time: '8:00 PM' },
      { ...NIGHT, when: '15th of every month', time: '9:00 PM' },
    ],
  },
  {
    place: 'Piduguralla',
    te: 'పిడుగురాళ్ళ',
    tag: 'Branch',
    address: 'Railway Station Lane, Piduguralla',
    color: 'from-[#2E7D32] to-[#66BB6A]',
    meetings: [
      { ...W, when: 'Sunday', time: '11:30 AM' },
      { ...PRAYER, when: 'Tuesday', time: '10:30 AM' },
      { ...FAST, when: 'Saturday', time: '10:00 AM' },
      { name: 'Monthly Fasting Prayer', te: 'ఉపవాస ప్రార్థన', when: '12th of every month', time: '10:00 AM' },
    ],
  },
  {
    place: 'Vemavaram',
    te: 'వేమవరం',
    tag: 'Branch',
    address: 'SC Colony, Regulagadda Road, Vemavaram',
    color: 'from-[#0277BD] to-[#29B6F6]',
    meetings: [
      { ...W, when: 'Sunday', time: '7:30 AM' },
      { ...FAST, when: 'Saturday', time: '8:00 PM' },
      { ...NIGHT, when: '10th of every month', time: '9:00 PM' },
    ],
  },
  {
    place: 'Pinnelli',
    te: 'పిన్నెల్లి',
    tag: 'Branch',
    address: 'SC Colony, Pinnelli',
    color: 'from-[#C77700] to-[#F6B91A]',
    meetings: [
      { ...W, when: 'Sunday', time: '11:30 AM' },
      { ...FAST, when: 'Tuesday', time: '7:30 PM' },
      { name: 'All-Night Prayer', te: 'ఆల్‌నైట్ ప్రార్థన', when: '20th of every month', time: '8:30 PM' },
    ],
  },
];

/** Monthly gatherings, derived from the branch schedules above. */
export const monthlyMeetings = [
  { day: 5, place: 'Machavaram', name: 'All-Night Prayer', time: '9:00 PM', hour: 21, minute: 0 },
  { day: 10, place: 'Vemavaram', name: 'All-Night Prayer', time: '9:00 PM', hour: 21, minute: 0 },
  { day: 12, place: 'Piduguralla', name: 'Fasting Prayer', time: '10:00 AM', hour: 10, minute: 0 },
  { day: 15, place: 'Kothapalem', name: 'All-Night Prayer', time: '9:00 PM', hour: 21, minute: 0 },
  { day: 20, place: 'Pinnelli', name: 'All-Night Prayer', time: '8:30 PM', hour: 20, minute: 30 },
];

/* ------------------------------------------------------------------ */
/* Bishop's ministry milestones                                         */
/* ------------------------------------------------------------------ */

export type Milestone = {
  date: string;
  title: string;
  body: string;
  accent: string;
  cover: Photo;
  photos: Photo[];
};

const bthPhotos = [
  img('achievements/bachelor-of-theology-certificate-peram-sundara-rao', 'Bachelor of Theology certificate', 'Peram Sundararao · conferred 20 Nov 2024'),
  img('achievements/bachelor-of-theology-certificate-peram-mery', 'Bachelor of Theology certificate', 'Peram Mery · conferred 20 Nov 2024'),
  img('achievements/bachelor-of-theology-graduation-1', 'B.Th graduation day', 'Daniel Blessing International Bible College'),
  img('achievements/bachelor-of-theology-graduation-2', 'B.Th graduation day', 'Daniel Blessing International Bible College'),
  img('achievements/bachelor-of-theology-graduation-3', 'Graduates on stage', 'Daniel Blessing International Bible College'),
  img('achievements/bachelor-of-theology-graduation-4', 'Graduation celebration', 'Daniel Blessing International Bible College'),
  img('achievements/bachelor-of-theology-graduation-5', 'Felicitating the graduates', 'Daniel Blessing International Bible College'),
  img('achievements/bachelor-of-theology-graduation-6', 'Felicitating the graduates', 'Daniel Blessing International Bible College'),
  img('achievements/bachelor-of-theology-graduation-7', 'Receiving the degree', 'Daniel Blessing International Bible College'),
];

const dipPhotos = [
  img('achievements/diploma-of-christian-studies-certificate', 'Diploma of Christian Studies (Dip CS)', 'Church of the Cross Theological College · 16 Nov 2024'),
  img('achievements/diploma-christian-studies-graduation-1', 'Graduation day', 'Church of the Cross Theological College'),
  img('achievements/diploma-christian-studies-graduation-2', 'Graduation day', 'Church of the Cross Theological College'),
  img('achievements/diploma-christian-studies-graduation-3', 'With family at the graduation', 'Church of the Cross Theological College'),
  img('achievements/diploma-christian-studies-graduation-4', 'Receiving the diploma', 'BCS & Diploma Graduation Ceremony'),
  img('achievements/diploma-christian-studies-graduation-5', 'Graduation ceremony', 'Church of the Cross Theological College'),
];

const consecrationPhotos = [
  img('achievements/bishop-consecration-certificate-2023', 'Certificate of Bishop Consecration', 'Global Evangelical Mission Council · 04 Dec 2023'),
];

const apbcPhotos = [
  img('achievements/ap-bishops-council-felicitation', 'Honoured at the AP Bishops Council', 'Palnadu District get-together meet'),
  img('achievements/ap-bishops-council-meet-5', 'Felicitation', 'AP Bishops Council, Palnadu District · 8 Jul 2025'),
  img('achievements/ap-bishops-council-meet-2', 'Felicitation', 'AP Bishops Council, Palnadu District'),
  img('achievements/ap-bishops-council-meet-3', 'Felicitation', 'AP Bishops Council, Palnadu District'),
  img('achievements/ap-bishops-council-meet-4', 'With fellow ministers', 'AP Bishops Council, Palnadu District'),
  img('achievements/ap-bishops-council-meet-1', 'With fellow ministers', 'AP Bishops Council get-together meet'),
  img('achievements/ap-bishops-council-meet-6', 'With fellow ministers', 'AP Bishops Council get-together meet'),
  img('achievements/ap-bishops-council-meet-7', 'Bishops of Palnadu District', 'Get-together meet'),
  img('achievements/ap-bishops-council-meet-8', 'Bishops of Palnadu District', 'Get-together meet'),
  img('achievements/ap-bishops-council-meet-9', 'Prayer at the meet', 'AP Bishops Council'),
];

const apupfPhotos = [
  img('achievements/ap-united-pastors-fellowship-vice-president', 'AP State Vice President', 'Andhra Pradesh United Pastor’s Fellowship · Reg. No. 366/2025'),
  img('achievements/ap-united-pastors-fellowship-logo-launch', 'Launch of the fellowship logo', 'Andhra Pradesh United Pastor’s Fellowship'),
];

const newsPhotos = [
  img('news/feast-of-tabernacles-navajyothi-news', 'Three-day Feast of Tabernacles', 'Navajyothi News · Machavaram'),
  img('news/feast-of-tabernacles-surya-news', 'Special report on the Feast of Tabernacles', 'Surya News · Machavaram'),
  img('news/feast-of-tabernacles-press-report', 'Three-day Feast of Tabernacles', 'Press coverage · Machavaram'),
];

const awardPhotos = [
  img('achievements/award-of-appreciation-1', 'Award of appreciation', 'Honoured for his service in the ministry'),
  img('achievements/award-of-appreciation-2', 'Award of appreciation', 'With fellow ministers'),
  img('achievements/award-of-appreciation-3', 'Award of appreciation', 'Honoured for his service in the ministry'),
  img('achievements/award-of-appreciation-4', 'Award of appreciation', 'With fellow ministers'),
  img('achievements/certificate-of-honour-ceremony', 'Honour ceremony', 'Receiving a certificate of honour'),
];

const outreachPhotos = [
  img('achievements/skill-development-program-rural-youth', 'Skill Development Program (Rural Youth)', 'Philoxenia Gospel Society · Machavaram'),
  img('achievements/gospel-meeting-pinnelli', 'Gospel meeting at Pinnelli', 'Organised by Jesus Gospel Church'),
];

export const milestones: Milestone[] = [
  {
    date: '04 Dec 2023',
    title: 'Consecrated as Bishop',
    body: 'Ordained to the office of Bishop by the Global Evangelical Mission Council, in collaboration with Good News Global Mission.',
    accent: 'bg-jgm-red',
    cover: consecrationPhotos[0],
    photos: consecrationPhotos,
  },
  {
    date: '16 Nov 2024',
    title: 'Diploma of Christian Studies',
    body: 'Completed the two-year Dip CS at Church of the Cross Theological College, affiliated to the Senate of Serampore College (University).',
    accent: 'bg-jgm-blue',
    cover: dipPhotos[0],
    photos: dipPhotos,
  },
  {
    date: '20 Nov 2024',
    title: 'Bachelor of Theology (B.Th)',
    body: 'Bishop Peram Sundara Rao and Rev. Peram Mery both received the B.Th degree from Daniel Blessing International Bible College, Piduguralla.',
    accent: 'bg-jgm-green',
    cover: bthPhotos[0],
    photos: bthPhotos,
  },
  {
    date: '2025',
    title: 'AP State Vice President',
    body: 'Serving as AP State Vice President of the Andhra Pradesh United Pastor’s Fellowship (Reg. No. 366/2025), Piduguralla.',
    accent: 'bg-[#5B2A86]',
    cover: apupfPhotos[0],
    photos: apupfPhotos,
  },
  {
    date: '08 Jul 2025',
    title: 'Honoured by the AP Bishops Council',
    body: 'Felicitated at the Andhra Pradesh Bishops Council get-together meet for Palnadu District.',
    accent: 'bg-jgm-gold',
    cover: apbcPhotos[0],
    photos: apbcPhotos,
  },
  {
    date: 'In the News',
    title: 'Feast of Tabernacles in the press',
    body: 'Local newspapers covered the church’s three-day Feast of Tabernacles (పర్ణశాలల పండుగ) at Machavaram.',
    accent: 'bg-jgm-sky',
    cover: newsPhotos[0],
    photos: newsPhotos,
  },
  {
    date: 'Recognition',
    title: 'Awards of appreciation',
    body: 'Honoured by fellow ministers and churches for faithful service in the gospel ministry.',
    accent: 'bg-jgm-red',
    cover: awardPhotos[0],
    photos: awardPhotos,
  },
  {
    date: 'Outreach',
    title: 'Serving the community',
    body: 'Speaking at skill development programs for rural youth and leading gospel meetings across the villages.',
    accent: 'bg-jgm-green',
    cover: outreachPhotos[0],
    photos: outreachPhotos,
  },
];

/* ------------------------------------------------------------------ */
/* Church construction                                                  */
/* ------------------------------------------------------------------ */

export const constructionPhotos: Photo[] = [
  img('construction/church-construction-roof-slab-01', 'Materials arrive on site'),
  img('construction/church-construction-roof-slab-08', 'Sand and aggregate for the slab'),
  img('construction/church-construction-roof-slab-02', 'Concrete mixer at work'),
  img('construction/church-construction-roof-slab-03', 'Lifting concrete to the roof'),
  img('construction/church-construction-roof-slab-04', 'Roof reinforcement in place'),
  img('construction/church-construction-roof-slab-05', 'Pouring the roof slab'),
  img('construction/church-construction-roof-slab-06', 'Workers spreading concrete'),
  img('construction/church-construction-roof-slab-09', 'Steel laid across the full roof'),
  img('construction/church-construction-roof-slab-12', 'Roof slab from above'),
  img('construction/church-construction-roof-slab-10', 'Slab nearly complete'),
  img('construction/church-construction-roof-slab-11', 'Finishing the roof surface'),
  img('construction/church-construction-roof-slab-13', 'Fresh concrete on the roof'),
  img('construction/church-construction-roof-slab-07', 'View from the new roof'),
];

export type Video = { src: string; title: string };

export const constructionVideos: Video[] = [
  { src: '/videos/church-construction-roof-slab-1.mp4', title: 'Roof slab work in progress' },
  { src: '/videos/church-construction-roof-slab-2.mp4', title: 'On the construction site' },
  { src: '/videos/church-construction-roof-slab-3.mp4', title: 'Roof concreting' },
];

export const otherVideos: Video[] = [
  { src: '/videos/sunday-worship-service-jesus-gospel-church.mp4', title: 'Sunday worship service' },
  { src: '/videos/candlelight-worship-service.mp4', title: 'Ministry highlights' },
];

/* ------------------------------------------------------------------ */
/* Gallery                                                              */
/* ------------------------------------------------------------------ */

export type GalleryCategory = { id: string; label: string; photos: Photo[] };

export const galleryCategories: GalleryCategory[] = [
  {
    id: 'worship',
    label: 'Worship',
    photos: [
      img('worship/sunday-worship-service-jesus-gospel-church', 'Sunday worship service', 'Jesus Gospel Church'),
      img('worship/pastor-preaching-sunday-sermon', 'Preaching the Word'),
      img('worship/beatitudes-scripture-placards-telugu', 'The Beatitudes', 'A special message with placards'),
      img('worship/praise-and-worship-team', 'Praise and worship'),
      img('worship/special-song-sisters', 'Special song'),
      img('worship/congregation-in-prayer', 'The congregation in prayer'),
    ],
  },
  {
    id: 'celebrations',
    label: 'Celebrations',
    photos: [
      asset(FeastPoster, 'Parnasalala Panduga 2026', 'పర్ణశాలల పండుగ · Nov 10–12, Akurajupalli, Machavaram'),
      img('celebrations/christmas-celebration-stage-decoration', 'Christmas stage', 'క్రిస్మస్ celebrations'),
      img('celebrations/christmas-celebration-church-family', 'Christmas celebration', 'With the church family'),
      asset(Hut1, 'Feast of Tabernacles', 'Decorated prayer hut (పర్ణశాల)'),
      asset(NewYear, 'New Year celebrations', 'Bonfire night with Jesus Gospel Church'),
      asset(ChristmasStage, 'Christmas & New Year', 'Stage decorated for the celebration service'),
      asset(Hut2, 'Feast of Tabernacles', 'Prayer hut beneath the cross'),
    ],
  },
  {
    id: 'youth',
    label: 'Youth',
    photos: [
      img('youth/youth-fellowship-group-photo', 'Youth fellowship'),
      img('youth/youth-fellowship-with-pastors', 'Youth fellowship with the pastors'),
      img('youth/youth-fellowship-celebration', 'Youth fellowship'),
      img('youth/youth-fellowship-with-pastors-2', 'Youth fellowship with the pastors'),
    ],
  },
  {
    id: 'fellowship',
    label: 'Fellowship',
    photos: [
      img('fellowship/church-fellowship-night', 'Fellowship night'),
      img('fellowship/womens-fellowship-meeting', "Women's meeting"),
      img('fellowship/church-prize-distribution', 'Prize distribution'),
      img('fellowship/church-family-gathering', 'Church family'),
      img('fellowship/womens-fellowship-meeting-2', "Women's meeting"),
      img('fellowship/church-prize-distribution-2', 'Prize distribution'),
      img('fellowship/church-fellowship-night-2', 'Fellowship night'),
      img('fellowship/womens-fellowship-meeting-3', "Women's meeting"),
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
    ],
  },
  {
    id: 'achievements',
    label: 'Achievements',
    photos: milestones.flatMap((m) => m.photos),
  },
  {
    id: 'construction',
    label: 'Construction',
    photos: constructionPhotos,
  },
];

/* ------------------------------------------------------------------ */
/* Downloads                                                            */
/* ------------------------------------------------------------------ */

export const resources = [
  img('resources/jesus-gospel-church-calendar-2027-blessings', '2027 Church Calendar', 'ఆశీర్వాదము · Blessings'),
  img('resources/jesus-gospel-church-calendar-2027-you-are-the-way', '2027 Church Calendar', 'నీవే మార్గం · You are the way'),
  img('resources/shanti-geethalu-song-book', 'Shanti Geethalu', 'శాంతి గీతాలు · Church song book'),
];

export const churchBanner = img('resources/jesus-gospel-church-machavaram-banner', 'Jesus Gospel Church, Machavaram');
export const phonepeQr = '/images/support/upi-qr-code-peram-sundara-rao.jpg';
export const bishopPortrait = '/images/bishop/bishop-peram-sundara-rao.png';
