import { BookOpen } from "lucide-react";
import { useId } from "react";
import { useSurfaceMotion } from "../../lib/useSurfaceMotion";
import { BrandMark } from "../BrandMark";

function WhyOurLegacy({ onSupport }: { onSupport?: () => void }) {
  const missionMessageId = useId();
  return (
    <section className="why-our-legacy" aria-label="About Our Legacy">
      <div className="wol-inner">

        <div className="wol-header">
          <div className="legacy-label-rule"><span className="wol-eyebrow"><span>About This Library</span></span></div>
          <h2 className="wol-title">Why Our Legacy?</h2>
        </div>

        <div className="wol-intro">
          <blockquote className="wol-lead">
            Our Legacy is more than a collection of biographies.
          </blockquote>
          <p className="wol-body">
            It is a guided journey through the people, events, sacrifices,
            knowledge, and contributions that shaped Islamic civilisation.
            Explore the lives of the Ṣaḥābah رضي الله عنهم, discover their
            stories, trace their journeys, learn from their character, and
            connect with the legacy they left behind.
          </p>
          <div className="legacy-mission-action">
            <button className="legacy-mission-button" type="button" onClick={onSupport}
              aria-describedby={missionMessageId}>
              <span aria-hidden="true">♡</span>
              Support Our Mission
            </button>
          </div>
        </div>

        <div className="legacy-mission-context">
          <p id={missionMessageId}>Help preserve the knowledge of yesterday for the generations of tomorrow.</p>
        </div>
        <div className="wol-pillars">
          <div className="wol-pillar">
            <span className="wol-pillar-num" aria-hidden="true">I</span>
            <h3 className="wol-pillar-title">Authentic Personalities</h3>
            <p className="wol-pillar-text">
              Lives drawn from the Qurʾān, Ṣaḥīḥ Aḥādīth, and established
              classical scholarship — not legends or folklore.
            </p>
          </div>
          <div className="wol-pillar">
            <span className="wol-pillar-num" aria-hidden="true">II</span>
            <h3 className="wol-pillar-title">Historical Journey</h3>
            <p className="wol-pillar-text">
              Organised by era and role — Companions, Mothers of the Believers,
              Scholars, Mujāhidīn, and more.
            </p>
          </div>
          <div className="wol-pillar">
            <span className="wol-pillar-num" aria-hidden="true">III</span>
            <h3 className="wol-pillar-title">Lessons and Legacy</h3>
            <p className="wol-pillar-text">
              Each biography shows not only who they were, but what lessons
              their lives continue to teach every generation.
            </p>
          </div>
          <div className="wol-pillar">
            <span className="wol-pillar-num" aria-hidden="true">IV</span>
            <h3 className="wol-pillar-title">Growing Library</h3>
            <p className="wol-pillar-text">
              Continuously expanding with new biographies, verified timelines,
              and educational content for family and classroom use.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

function GoldRule({ brandMark = false }: { brandMark?: boolean }) {
  const goldId = useId();
  return (
    <div className="legacy-rule" aria-hidden="true">
      <span />
      {brandMark ? <BrandMark /> : <svg viewBox="0 0 48 48" fill="none">
        <defs><linearGradient id={goldId} x1="8" y1="3" x2="38" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d8a544" /><stop offset=".48" stopColor="#99600d" /><stop offset="1" stopColor="#c38b28" />
        </linearGradient></defs>
        <g stroke={`url(#${goldId})`} strokeWidth="1.25" strokeLinejoin="round">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <path key={angle} d="m24 3 5.5 7-2 8-3.5 3-3.5-3-2-8Z" transform={`rotate(${angle} 24 24)`} />
          ))}
          <path d="m24 16 8 8-8 8-8-8Z" />
        </g>
        <circle cx="24" cy="24" r="2.1" fill="#b47a20" />
      </svg>}
      <span />
    </div>
  );
}

function LibraryBrand() {
  return (
    <section className="library-brand">
      <p className="library-bismillah-quiet" dir="rtl" lang="ar" aria-label="Bismillah">
        بِسْمِ اللهِ الرَّحْمَٰنِ الرَّحِيمِ
      </p>
      <GoldRule brandMark />
      <h1 className="library-title">OUR LEGACY</h1>
      <p className="library-tagline">The Lives That Shaped History</p>
      <GoldRule />
      <p className="library-presented">
        Presented by Ustādh Hāshim · SirajOne
      </p>
    </section>
  );
}

/** Decorative raster imagery stays separate from accessible HTML content. */
export function LibraryWelcome({ onBrowse, onSupport }: { onBrowse: () => void; onSupport?: () => void }) {
  const surfaceRef = useSurfaceMotion();
  return (
    <main className="legacy-welcome" id="main-content" ref={surfaceRef}>
      <header className="legacy-hero">
        <picture className="legacy-hero-art" aria-hidden="true">
          <source media="(max-width: 700px)" srcSet="/images/legacy/hero-refined-mobile-750.jpg 750w, /images/legacy/hero-refined-mobile-1239.jpg 1239w" sizes="100vw" width="750" height="480" />
          <img src="/images/legacy/hero-refined-1200.jpg" srcSet="/images/legacy/hero-refined-1200.jpg 1200w, /images/legacy/hero-refined-1983.jpg 1983w" sizes="(min-width: 1600px) 1600px, 100vw" alt="" width="1983" height="793" fetchPriority="high" />
        </picture>
        <LibraryBrand />
      </header>
      <div className="legacy-introduction">
        {/* Integration: supply Claude's contribution-screen callback here; never alias madrasa support. */}
        <WhyOurLegacy onSupport={onSupport} />
        <div className="legacy-enter">
          <button className="legacy-browse-button" onClick={onBrowse} type="button">
            <BookOpen size={18} aria-hidden="true" />
            Explore the library
          </button>
        </div>
      </div>
      <picture className="legacy-landscape" aria-hidden="true">
        <source media="(max-width: 700px)" srcSet="/images/legacy/landscape-refined-mobile.jpg" />
        <img src="/images/legacy/landscape-refined.jpg" alt="" width="1199" height="160" loading="lazy" />
      </picture>
    </main>
  );
}
