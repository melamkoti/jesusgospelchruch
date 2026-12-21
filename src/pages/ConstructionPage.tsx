import { Hammer, HeartHandshake } from 'lucide-react';
import PageHeader, { type Crumb } from '../components/PageHeader';
import Section from '../components/Section';
import PhotoGrid from '../components/PhotoGrid';
import VideoGrid from '../components/VideoGrid';
import { constructionPhotos, constructionVideos } from '../data/site';

export default function ConstructionPage({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <>
      <PageHeader
        title="Church Construction Updates"
        te="మందిర నిర్మాణం"
        intro="Work on the new Jesus Gospel Church building is under way. Follow the roof slab going up, step by step."
        crumbs={crumbs}
      />
      <Section eyebrow="Progress" title="Roof slab: photo by photo" subtitle="From materials arriving on site to fresh concrete on the finished roof.">
        <PhotoGrid photos={constructionPhotos} layout="tiles" numbered />
      </Section>
      <Section tone="cream" eyebrow="Watch" title="Construction videos">
        <VideoGrid videos={constructionVideos} />
      </Section>
      <Section narrow>
        <div className="flex flex-col md:flex-row items-center gap-6 rounded-[4px] bg-jgm-navy p-8 text-white">
          <Hammer className="h-10 w-10 shrink-0 text-jgm-gold" aria-hidden="true" />
          <div className="flex-1 text-center md:text-left">
            <h2 className="font-serif text-2xl font-bold">Be a part of the building work</h2>
            <p className="mt-1 text-white/75">
              “Except the LORD build the house, they labour in vain that build it.” Psalm 127:1. Your prayers and
              offerings help complete the church.
            </p>
          </div>
          <a href="/#support" className="btn-primary shrink-0">
            <HeartHandshake className="h-5 w-5" aria-hidden="true" /> Give to the Building Fund
          </a>
        </div>
      </Section>
    </>
  );
}
