import { useEffect, useState } from 'react';
import type { ProjectAlbum, MasjidCollectionId } from '../data/contributionMedia';
import type { CauseId } from '../components/ContributionPage';
export type PrivateMediaSession = { mode: 'internal-review'; publicClearance: false; causes: Partial<Record<CauseId, ProjectAlbum>>; collections: Record<MasjidCollectionId, ProjectAlbum> };
export function usePrivateProjectMedia() {
  const [review, setReview] = useState<PrivateMediaSession>();
  useEffect(() => {
    if (location.hostname !== '127.0.0.1' || location.port !== '5191') return;
    const controller = new AbortController();
    fetch('/__private-review/session', { credentials: 'same-origin', cache: 'no-store', signal: controller.signal })
      .then(async response => {
        if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) return;
        const data: PrivateMediaSession = await response.json();
        if (data.mode === 'internal-review' && data.publicClearance === false) setReview(data);
      }).catch(() => { /* Public presentation stays held if private authentication fails. */ });
    return () => controller.abort();
  }, []);
  return review;
}
