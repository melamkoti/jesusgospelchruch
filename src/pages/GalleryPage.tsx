import PageHeader, { type Crumb } from '../components/PageHeader';
import Section, { MoreLink } from '../components/Section';
import PhotoGallery from '../components/PhotoGallery';
import VideoGrid from '../components/VideoGrid';
import { worshipVideos, eventVideos } from '../data/site';

export default function GalleryPage({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <>
      <PageHeader
        title="Church Photo Gallery"
        te="చిత్రమాలిక"
        intro="Worship services, youth and women’s fellowship, celebrations, pastors’ meetings, achievements and church construction."
        crumbs={crumbs}
      />
      <Section tone="dark">
        <PhotoGallery />
      </Section>
      <Section eyebrow="Watch" title="Worship videos">
        <VideoGrid videos={[...eventVideos, ...worshipVideos]} />
        <MoreLink href="/church-construction/">Church construction videos</MoreLink>
      </Section>
    </>
  );
}
