import type { ReactElement } from 'react';
import { branches, branchUrl, ogImage, constructionVideos, worshipVideos, eventVideos, constructionPhotos, SITE_NAME, SITE_URL } from './data/site';
import * as S from './seo/schema';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import BishopPage from './pages/BishopPage';
import BranchesPage from './pages/BranchesPage';
import BranchPage from './pages/BranchPage';
import TimingsPage from './pages/TimingsPage';
import EventsPage from './pages/EventsPage';
import GalleryPage from './pages/GalleryPage';
import ConstructionPage from './pages/ConstructionPage';
import MessagesPage from './pages/MessagesPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import type { Crumb } from './components/PageHeader';

export type Route = {
  path: string;
  /** <title>: unique, ≤ 60 characters */
  title: string;
  /** meta description: unique, ≤ 160 characters */
  description: string;
  /** breadcrumb trail (excluding Home, added automatically) */
  trail: Crumb[];
  pageType?: string;
  ogImage?: string;
  ogType?: 'website' | 'profile' | 'article';
  schema?: () => Record<string, unknown>[];
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: number;
  noindex?: boolean;
  render: (crumbs: Crumb[]) => ReactElement;
};

const HOME: Crumb = { name: 'Home', path: '/' };
const BRANCHES: Crumb = { name: 'Church Branches', path: '/branches/' };

export const routes: Route[] = [
  {
    path: '/',
    title: 'Jesus Gospel Ministries | Christian Church in Andhra Pradesh',
    description:
      'Jesus Gospel Ministries (Jesus Gospel Church), Machavaram: Telugu Christian worship, Sunday church services and prayer meetings at 5 churches in Palnadu, AP.',
    trail: [],
    changefreq: 'weekly',
    priority: 1,
    schema: () => [S.organization(), S.website(), S.church(branches[0]), S.person()],
    render: () => <HomePage />,
  },
  {
    path: '/about/',
    title: 'About Jesus Gospel Ministries – Our Mission & Vision',
    description:
      'Who we are: a Telugu Christian gospel ministry in Andhra Pradesh, India, led by Bishop Peram Sundara Rao. Our mission, vision, worship and church life.',
    trail: [{ name: 'About', path: '/about/' }],
    pageType: 'AboutPage',
    changefreq: 'monthly',
    priority: 0.8,
    render: (c) => <AboutPage crumbs={c} />,
  },
  {
    path: '/bishop-peram-sundara-rao/',
    title: 'Bishop Peram Sundara Rao – Pastor Profile & Achievements',
    description:
      'Profile of Bishop Peram Sundara Rao, Senior Pastor of Jesus Gospel Church, Machavaram: consecration (2023), B.Th & Dip CS (2024), and AP pastors’ fellowship role.',
    trail: [{ name: 'Bishop Peram Sundara Rao', path: '/bishop-peram-sundara-rao/' }],
    pageType: 'ProfilePage',
    ogType: 'profile',
    ogImage: '/images/achievements/ap-bishops-council-felicitation.jpg',
    changefreq: 'monthly',
    priority: 0.8,
    schema: () => [S.person()],
    render: (c) => <BishopPage crumbs={c} />,
  },
  {
    path: '/branches/',
    title: 'Church Branches in Palnadu District | Jesus Gospel Church',
    description:
      'Find a Jesus Gospel Church near you: Machavaram, Kothapalem, Piduguralla, Vemavaram and Pinnelli in Andhra Pradesh. Addresses, maps and Sunday service times.',
    trail: [BRANCHES],
    pageType: 'CollectionPage',
    changefreq: 'monthly',
    priority: 0.9,
    schema: () => [S.organization(), ...branches.map((b) => S.church(b))],
    render: (c) => <BranchesPage crumbs={c} />,
  },
  ...branches.map<Route>((b) => ({
    path: branchUrl(b),
    title: `Jesus Gospel Church ${b.place} – Worship & Prayer Timings`,
    description: `Jesus Gospel Church, ${b.place} (${b.te}): Sunday worship ${b.meetings[0].time}, prayer meeting timings, address, map and contact. Telugu Christian church in Andhra Pradesh.`,
    trail: [BRANCHES, { name: b.place, path: branchUrl(b) }],
    ogImage: b.photos[0]?.src,
    changefreq: 'monthly',
    priority: b.tag === 'Main Church' ? 0.9 : 0.8,
    schema: () => [S.church(b, true)],
    render: (c) => <BranchPage branch={b} crumbs={c} />,
  })),
  {
    path: '/service-timings/',
    title: 'Sunday Service & Prayer Meeting Timings | Jesus Gospel Church',
    description:
      'Sunday church service times and weekday, fasting and all-night prayer meeting timings for all five Jesus Gospel Church branches in Palnadu, Andhra Pradesh.',
    trail: [{ name: 'Service Timings', path: '/service-timings/' }],
    changefreq: 'monthly',
    priority: 0.9,
    schema: () => branches.map((b) => S.meetingEvent(b, b.meetings[0])),
    render: (c) => <TimingsPage crumbs={c} />,
  },
  {
    path: '/events/',
    title: 'Church Events & Gospel Meetings | Jesus Gospel Ministries',
    description:
      'Monthly all-night and fasting prayer meetings, gospel meetings, the Feast of Tabernacles and Christmas at Jesus Gospel Church. Download the 2027 calendar.',
    trail: [{ name: 'Events', path: '/events/' }],
    ogImage: '/images/celebrations/feast-of-tabernacles-2026-poster.jpg',
    changefreq: 'weekly',
    priority: 0.8,
    schema: () => [
      ...branches.flatMap((b) => b.meetings.filter((m) => m.monthDay).map((m) => S.meetingEvent(b, m))),
      S.videoObject(worshipVideos[1]),
      ...eventVideos.map(S.videoObject),
    ],
    render: (c) => <EventsPage crumbs={c} />,
  },
  {
    path: '/gallery/',
    title: 'Church Photo Gallery | Jesus Gospel Ministries',
    description:
      'Photos and videos of Jesus Gospel Church: Sunday worship, youth and women’s fellowship, Christmas, the Feast of Tabernacles, graduations and church construction.',
    trail: [{ name: 'Gallery', path: '/gallery/' }],
    pageType: 'CollectionPage',
    ogImage: '/images/worship/sunday-worship-service-jesus-gospel-church.jpg',
    changefreq: 'weekly',
    priority: 0.7,
    schema: () => [...eventVideos, ...worshipVideos].map(S.videoObject),
    render: (c) => <GalleryPage crumbs={c} />,
  },
  {
    path: '/church-construction/',
    title: 'New Church Construction Updates | Jesus Gospel Ministries',
    description:
      'Follow the construction of the new Jesus Gospel Church building: roof slab progress photos and videos. Support the building fund with your prayers and offerings.',
    trail: [{ name: 'Church Construction', path: '/church-construction/' }],
    ogImage: constructionPhotos[4].src,
    changefreq: 'weekly',
    priority: 0.7,
    schema: () => constructionVideos.map(S.videoObject),
    render: (c) => <ConstructionPage crumbs={c} />,
  },
  {
    path: '/bible-messages/',
    title: 'Bible Messages & Telugu Scripture | Jesus Gospel Ministries',
    description:
      'The Bible verses preached and shared at Jesus Gospel Church in Telugu and English, from John 3:16 to the Beatitudes, with worship service videos.',
    trail: [{ name: 'Bible Messages', path: '/bible-messages/' }],
    changefreq: 'monthly',
    priority: 0.6,
    schema: () => worshipVideos.slice(0, 1).map(S.videoObject),
    render: (c) => <MessagesPage crumbs={c} />,
  },
  {
    path: '/contact/',
    title: 'Contact Jesus Gospel Ministries – Machavaram, Andhra Pradesh',
    description:
      'Contact Bishop Peram Sundara Rao for prayer requests and church visits: +91 98662 37573, WhatsApp, email and address of Jesus Gospel Church, Machavaram 522435.',
    trail: [{ name: 'Contact', path: '/contact/' }],
    pageType: 'ContactPage',
    changefreq: 'yearly',
    priority: 0.7,
    schema: () => [S.organization()],
    render: (c) => <ContactPage crumbs={c} />,
  },
];

export const notFound: Route = {
  path: '/404.html',
  title: `Page not found | ${SITE_NAME}`,
  description: 'The page you were looking for could not be found.',
  trail: [],
  changefreq: 'yearly',
  priority: 0,
  noindex: true,
  render: () => <NotFoundPage />,
};

export function findRoute(pathname: string): Route {
  let p = pathname.replace(/index\.html$/, '');
  if (!p.endsWith('/')) p += '/';
  return routes.find((r) => r.path === p) ?? notFound;
}

export const crumbsFor = (r: Route): Crumb[] => (r.path === '/' ? [] : [HOME, ...r.trail]);

/** Everything that goes in <head> for a route, as an HTML string. */
export function headFor(r: Route, env: { gaId?: string; gscToken?: string } = {}): string {
  const url = SITE_URL + (r.noindex ? '/' : r.path);
  const image = SITE_URL + (r.ogImage ?? ogImage);
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const crumbs = crumbsFor(r);
  const nodes = [
    S.webPage(r.path, r.title, r.description, r.pageType),
    ...(crumbs.length ? [S.breadcrumbs(crumbs)] : []),
    ...(r.schema ? r.schema() : []),
  ];
  const tags = [
    `<title>${esc(r.title)}</title>`,
    `<meta name="description" content="${esc(r.description)}" />`,
    r.noindex ? '<meta name="robots" content="noindex, follow" />' : '<meta name="robots" content="index, follow, max-image-preview:large" />',
    r.noindex ? '' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:type" content="${r.ogType ?? 'website'}" />`,
    `<meta property="og:title" content="${esc(r.title)}" />`,
    `<meta property="og:description" content="${esc(r.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:alt" content="${esc(r.title)}" />`,
    '<meta property="og:locale" content="en_IN" />',
    '<meta property="og:locale:alternate" content="te_IN" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(r.title)}" />`,
    `<meta name="twitter:description" content="${esc(r.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    r.ogType === 'profile' ? '<meta property="profile:first_name" content="Sundara Rao" /><meta property="profile:last_name" content="Peram" />' : '',
    r.noindex ? '' : `<script type="application/ld+json">${S.graph(nodes)}</script>`,
    env.gscToken ? `<meta name="google-site-verification" content="${esc(env.gscToken)}" />` : '',
    env.gaId
      ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(env.gaId)}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${esc(env.gaId)}');</script>`
      : '',
  ];
  return tags.filter(Boolean).join('\n    ');
}

