import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { useEffect, useId, useRef, useState, type ElementType, type KeyboardEvent } from 'react';
import { usePrivateProjectMedia } from '../lib/privateProjectMedia';
import type { CauseId } from './ContributionPage';
import { CONTRIBUTION_MEDIA, MASJID_COLLECTION_MEDIA, MASJID_COLLECTIONS, isApprovedProjectMedia,
  type MasjidCollectionId, type ProjectAlbum } from '../data/contributionMedia';

/** No project originals or private review files are referenced by this component. */
export function ContributionMedia({ causeId, title, icon }: {
  causeId: CauseId; title: string; icon: ElementType;
}) {
  const [collection, setCollection] = useState<MasjidCollectionId>('project-1');
  const labelId = useId();
  const review = usePrivateProjectMedia();
  const album = (causeId === 'build-masjid' ? review?.collections[collection] : review?.causes[causeId]) ?? (causeId === 'build-masjid' ? MASJID_COLLECTION_MEDIA[collection] : CONTRIBUTION_MEDIA[causeId]);
  return <section className="cb-media-section" aria-label={`${title}: project gallery`}>
    {review && <aside className="cb-private-notice"><strong>INTERNAL REVIEW — NOT FOR PUBLICATION</strong><p>Project Lead approved. Third-party permissions remain unconfirmed; these assets are held from public display.</p></aside>}
    {causeId === 'build-masjid' && <div className="cb-media-collection">
      <label htmlFor={labelId}>Separate project collections</label>
      <select id={labelId} value={collection} onChange={e => setCollection(e.target.value as MasjidCollectionId)}>
        {MASJID_COLLECTIONS.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
      </select>
      <p>Blantyre, Malawi. These are separate initiatives. Contact the project organisers for additional location information.</p>
    </div>}
    <ProjectGallery key={causeId === 'build-masjid' ? collection : causeId} album={album} icon={icon} privateReview={!!review} />
  </section>;
}

function ProjectGallery({ album, icon: Icon, privateReview }: { album: ProjectAlbum; icon: ElementType; privateReview: boolean }) {
  const photos = album.photos.filter(item => (privateReview || isApprovedProjectMedia(item)) && item.captionVerified);
  const videos = (album.videos ?? (album.video ? [album.video] : [])).filter(item => (privateReview || isApprovedProjectMedia(item)) && item.captionVerified);
  const [selected, setSelected] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const captionId = useId();
  const stageId = useId();
  const count = photos.length || 3;
  const photo = photos[selected];
  const placeholder = !photo || imageFailed;
  const choose = (index: number, focus = false) => {
    const next = (index + count) % count;
    setSelected(next); setImageFailed(false);
    if (focus) thumbRefs.current[next]?.focus();
  };
  const onKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    choose(event.key === 'Home' ? 0 : event.key === 'End' ? count - 1 : selected + (event.key === 'ArrowRight' ? 1 : -1), true);
  };
  return <div className="cb-project-media cb-gallery">
    <div className="cb-gallery-heading"><span>Project gallery</span><span className="cb-gallery-status">{privateReview ? (photos.length || videos.length ? 'Private verified media' : 'No verified media') : photos.length ? 'Cleared photographs' : 'Neutral preview'}</span></div>
    {!(privateReview && !photos.length) && <>
    <figure className="cb-project-figure">
      <div id={stageId} className="cb-gallery-stage">
        {placeholder ? <div className="cb-gallery-neutral" role="img" aria-label={`Neutral illustration ${selected + 1}; not a project photograph`}>
          <div className="cb-gallery-neutral-mark" aria-hidden="true"><Icon size={48} strokeWidth={1} /></div>
          <span className="cb-project-kicker">{imageFailed ? 'Photograph unavailable' : 'Awaiting approved photographs'}</span>
          <p>{imageFailed ? 'This image could not be loaded.' : 'A place for genuine project stories'}</p>
          <span className="cb-project-disclosure">Illustration only — no project photograph is shown.</span>
          <span className="cb-gallery-neutral-index" aria-hidden="true">0{selected + 1}</span>
        </div> : <img className="cb-project-hero" src={photo.src} srcSet={photo.srcSet}
          sizes="(max-width: 640px) calc(100vw - 32px), 640px" width={photo.width} height={photo.height}
          alt={photo.alt} loading="lazy" decoding="async" aria-describedby={captionId} onError={() => setImageFailed(true)} />}
      </div>
      <figcaption id={captionId} aria-live="polite" aria-atomic="true">
        <p>{placeholder ? `Neutral gallery preview ${selected + 1} of ${count}. Project captions will appear after verification and approval.` : photo.caption}</p>
        {!placeholder && <span>{photo.credit}</span>}
      </figcaption>
    </figure>
    <div className="cb-gallery-navigation">
      <button className="cb-gallery-step" type="button" onClick={() => choose(selected - 1)} aria-label="Previous gallery item" aria-controls={stageId}><ChevronLeft size={19} aria-hidden="true" /></button>
      <div className="cb-project-gallery" role="group" aria-label="Gallery items" onKeyDown={onKeys}>
        {Array.from({ length: count }, (_, index) => <button key={photos[index]?.id ?? index} type="button"
          ref={element => { thumbRefs.current[index] = element; }} aria-pressed={index === selected}
          aria-label={`Show ${photos.length ? 'photograph' : 'neutral preview'} ${index + 1} of ${count}`}
          aria-controls={stageId} onClick={() => choose(index)}>
          {photos[index] ? <img src={photos[index].src} srcSet={photos[index].srcSet} sizes="80px"
            width={photos[index].width} height={photos[index].height} alt="" loading="lazy" decoding="async" />
            : <span aria-hidden="true"><Icon size={20} strokeWidth={1.2} /><small>0{index + 1}</small></span>}
        </button>)}
      </div>
      <button className="cb-gallery-step" type="button" onClick={() => choose(selected + 1)} aria-label="Next gallery item" aria-controls={stageId}><ChevronRight size={19} aria-hidden="true" /></button>
    </div>
    </>}
    {privateReview && !photos.length && <p className="cb-video-only-note">{videos.length ? 'Original complete recordings. No video frames are listed as photographs.' : 'No project media is available for this category. Nothing has been substituted.'}</p>}
    {videos.map((video, index) => <ProjectVideoPlayer key={video.id ?? index} video={video} privateReview={privateReview} />)}
    {!privateReview && !videos.length && <ProjectVideoPlayer privateReview={false} />}
  </div>;
}

function ProjectVideoPlayer({ video, privateReview }: { video?: import('../data/contributionMedia').ProjectVideo; privateReview: boolean }) {
  const [playerOpen, setPlayerOpen] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  useEffect(() => { if (playerOpen) videoRef.current?.focus(); else if (wasOpen.current) openButtonRef.current?.focus(); wasOpen.current = playerOpen; }, [playerOpen]);
  const captions = video?.captionsSrc ?? '/media/placeholders/neutral-video.vtt';
  return <div className="cb-project-video" data-media-id={video?.id}>
    {video && <p><strong>{video.id} · {video.caption}</strong>{video.durationSeconds && <span> · {video.durationSeconds.toFixed(2)} seconds</span>}</p>}
    {!video && <p className="cb-video-disclosure">Video controls demonstration — neutral colour card, no project footage or audio.</p>}
    {playerOpen ? <>
      <video ref={videoRef} tabIndex={0} controls playsInline preload="none" poster={video?.poster ?? '/media/placeholders/neutral-video.svg'}
        aria-label={video?.caption ?? 'Silent neutral video demonstration; no project footage'} onError={() => setVideoFailed(true)}>
        <source src={video?.src ?? '/media/placeholders/neutral-video.mp4'} type="video/mp4" />
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
      </video>
      {videoFailed && <p role="status">The recording is unavailable. No substitute footage is shown.</p>}
      <button className="cb-project-close" type="button" onClick={() => { videoRef.current?.pause(); setPlayerOpen(false); setVideoFailed(false); }}>Close video player</button>
    </> : <button ref={openButtonRef} className="cb-project-play" type="button" onClick={() => setPlayerOpen(true)}><Play size={18} aria-hidden="true" />{video ? 'Play original recording' : 'Preview video controls'}</button>}
    {video && privateReview && <p className="cb-video-disclosure">Private original recording. No public-use permission is recorded. Spoken content and accessible transcripts still require verification.</p>}
    <details><summary>{video && !video.transcript ? 'Transcript status' : 'Read video transcript'}</summary><p>{video ? video.transcript || 'A verified transcript has not been supplied. No narration or translation has been invented.' : 'A silent emerald colour card with an antique-gold border. No project footage or audio.'}</p></details>
  </div>;
}
