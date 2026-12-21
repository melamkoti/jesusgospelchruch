// Schema.org JSON-LD builders. Only verified church facts from src/data/site.ts are used.
import {
  SITE_URL,
  SITE_NAME,
  contact,
  telE164,
  logo,
  ogImage,
  bishopPortrait,
  branches,
  branchUrl,
  type Branch,
  type Meeting,
  type Video,
} from '../data/site';

type Json = Record<string, unknown>;

const abs = (path: string) => (path.startsWith('http') ? path : SITE_URL + path);

export const ids = {
  org: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  bishop: `${SITE_URL}/bishop-peram-sundara-rao/#person`,
  church: (b: Branch) => `${SITE_URL}${branchUrl(b)}#church`,
};

const postalAddress = (b?: Branch): Json =>
  b
    ? {
        '@type': 'PostalAddress',
        streetAddress: b.address,
        addressLocality: b.place,
        ...(b.postalCode ? { postalCode: b.postalCode } : {}),
        addressRegion: 'Andhra Pradesh',
        addressCountry: 'IN',
      }
    : {
        '@type': 'PostalAddress',
        streetAddress: contact.street,
        addressLocality: contact.locality,
        postalCode: contact.postalCode,
        addressRegion: contact.region,
        addressCountry: 'IN',
      };

export function organization(): Json {
  return {
    '@type': 'Organization',
    '@id': ids.org,
    name: SITE_NAME,
    alternateName: ['Jesus Gospel Church', 'JGM', 'జీసస్ గాస్పెల్ చర్చ్'],
    url: SITE_URL + '/',
    logo: { '@type': 'ImageObject', url: abs(logo), width: 520, height: 520 },
    image: abs(ogImage),
    description:
      'Jesus Gospel Ministries (Jesus Gospel Church) is a Telugu Christian gospel ministry in Andhra Pradesh, India, with five churches in Palnadu District led by Bishop Peram Sundara Rao.',
    slogan: 'నిత్యజీవము – Eternal Life',
    email: contact.email,
    telephone: telE164(contact.phones[0]),
    address: postalAddress(),
    areaServed: { '@type': 'AdministrativeArea', name: 'Palnadu District, Andhra Pradesh, India' },
    contactPoint: contact.phones.map((p) => ({
      '@type': 'ContactPoint',
      telephone: telE164(p),
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['Telugu', 'English'],
    })),
    employee: { '@id': ids.bishop },
    location: branches.map((b) => ({ '@id': ids.church(b) })),
  };
}

export function website(): Json {
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: SITE_URL + '/',
    name: SITE_NAME,
    alternateName: 'Jesus Gospel Church',
    inLanguage: ['en-IN', 'te'],
    publisher: { '@id': ids.org },
  };
}

/** Weekly services as OpeningHoursSpecification-like schedule, plus contact details. */
export function church(b: Branch, withEvents = false): Json {
  return {
    '@type': 'Church',
    '@id': ids.church(b),
    name: `Jesus Gospel Church, ${b.place}`,
    alternateName: `జీసస్ గాస్పెల్ చర్చ్, ${b.te}`,
    url: abs(branchUrl(b)),
    description: b.intro[0],
    address: postalAddress(b),
    telephone: telE164(contact.phones[0]),
    image: b.photos[0] ? abs(b.photos[0].src) : abs(ogImage),
    hasMap: mapsLink(b),
    publicAccess: true,
    isAccessibleForFree: true,
    containedInPlace: { '@type': 'AdministrativeArea', name: 'Andhra Pradesh, India' },
    ...(withEvents ? { event: b.meetings.map((m) => meetingEvent(b, m)) } : {}),
  };
}

export function person(): Json {
  return {
    '@type': 'Person',
    '@id': ids.bishop,
    name: 'Peram Sundara Rao',
    alternateName: ['Bishop Peram Sundara Rao', 'బిషప్. పేరం సుందరరావు'],
    honorificPrefix: 'Bishop',
    jobTitle: 'Senior Pastor',
    image: abs(bishopPortrait.src),
    url: `${SITE_URL}/bishop-peram-sundara-rao/`,
    telephone: telE164(contact.phones[0]),
    worksFor: { '@id': ids.org },
    workLocation: { '@id': ids.church(branches[0]) },
    knowsLanguage: ['Telugu', 'English'],
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Church of the Cross Theological College' },
      { '@type': 'CollegeOrUniversity', name: 'Daniel Blessing International Bible College', address: 'Piduguralla, Andhra Pradesh' },
    ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'Bachelor of Theology (B.Th)',
        credentialCategory: 'degree',
        dateCreated: '2024-11-20',
        recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Daniel Blessing International Bible College' },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'Diploma of Christian Studies (Dip CS)',
        credentialCategory: 'diploma',
        dateCreated: '2024-11-16',
        recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Church of the Cross Theological College' },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'Certificate of Bishop Consecration',
        credentialCategory: 'ordination',
        dateCreated: '2023-12-04',
        recognizedBy: { '@type': 'Organization', name: 'Global Evangelical Mission Council' },
      },
    ],
    memberOf: [
      {
        '@type': 'OrganizationRole',
        roleName: 'AP State Vice President',
        memberOf: { '@type': 'Organization', name: 'Andhra Pradesh United Pastor’s Fellowship', address: 'Piduguralla, Andhra Pradesh' },
      },
    ],
  };
}

export function breadcrumbs(items: { name: string; path: string }[]): Json {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function videoObject(v: Video): Json {
  return {
    '@type': 'VideoObject',
    name: v.title,
    description: v.description,
    thumbnailUrl: abs(v.poster),
    uploadDate: `${v.uploadDate}T00:00:00+05:30`,
    duration: `PT${v.duration}S`,
    contentUrl: abs(v.src),
    width: v.width,
    height: v.height,
    publisher: { '@id': ids.org },
  };
}

export function webPage(path: string, title: string, description: string, type = 'WebPage'): Json {
  return {
    '@type': type,
    '@id': `${abs(path)}#webpage`,
    url: abs(path),
    name: title,
    description,
    isPartOf: { '@id': ids.website },
    about: { '@id': ids.org },
    inLanguage: 'en-IN',
  };
}

/* ---------------- Events ---------------- */

const BYDAY: Record<string, string> = {
  Sunday: 'https://schema.org/Sunday',
  Monday: 'https://schema.org/Monday',
  Tuesday: 'https://schema.org/Tuesday',
  Wednesday: 'https://schema.org/Wednesday',
  Thursday: 'https://schema.org/Thursday',
  Friday: 'https://schema.org/Friday',
  Saturday: 'https://schema.org/Saturday',
};
const DAY_INDEX = Object.keys(BYDAY);

/** Next start of a meeting (India time) as an ISO string, computed at build time. */
export function nextStart(m: Meeting, from = new Date()): string {
  // Work in IST (UTC+5:30) regardless of the build machine's time zone.
  const ist = new Date(from.getTime() + 330 * 60000);
  const [hh, mm] = m.start.split(':').map(Number);
  let y = ist.getUTCFullYear();
  let mo = ist.getUTCMonth();
  let d = ist.getUTCDate();
  const nowMin = ist.getUTCHours() * 60 + ist.getUTCMinutes();
  if (m.monthDay) {
    if (d > m.monthDay || (d === m.monthDay && nowMin >= hh * 60 + mm)) mo += 1;
    d = m.monthDay;
  } else {
    const target = DAY_INDEX.indexOf(m.when);
    let add = (target - ist.getUTCDay() + 7) % 7;
    if (add === 0 && nowMin >= hh * 60 + mm) add = 7;
    d += add;
  }
  const t = new Date(Date.UTC(y, mo, d));
  y = t.getUTCFullYear();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${y}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}T${pad(hh)}:${pad(mm)}:00+05:30`;
}

export function meetingEvent(b: Branch, m: Meeting): Json {
  return {
    '@type': 'Event',
    name: `${m.name} – Jesus Gospel Church, ${b.place}`,
    alternateName: `${m.te} – ${b.te}`,
    description: `${m.name} (${m.te}) at Jesus Gospel Church, ${b.place}: ${m.when}, ${m.time}. Everyone is welcome.`,
    startDate: nextStart(m),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    isAccessibleForFree: true,
    inLanguage: 'te',
    image: abs(ogImage),
    location: {
      '@type': 'Church',
      name: `Jesus Gospel Church, ${b.place}`,
      address: postalAddress(b),
    },
    organizer: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL + '/' },
    eventSchedule: {
      '@type': 'Schedule',
      repeatFrequency: m.monthDay ? 'P1M' : 'P1W',
      ...(m.monthDay ? { byMonthDay: m.monthDay } : { byDay: BYDAY[m.when] }),
      startTime: `${m.start}:00`,
      scheduleTimezone: 'Asia/Kolkata',
    },
  };
}

export function mapsLink(b: Branch) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.address}, Andhra Pradesh, India`)}`;
}

export function mapsEmbed(b: Branch) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(`${b.address}, Andhra Pradesh, India`)}&z=15&output=embed`;
}

/** Wraps nodes into one JSON-LD @graph document. */
export function graph(nodes: Json[]): string {
  const clean = JSON.parse(JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }));
  // escape "<" so the JSON can never close the <script> tag
  return JSON.stringify(clean).replace(/</g, '\\u003c');
}
