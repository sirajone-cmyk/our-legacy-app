import type { CauseId } from '../components/ContributionPage';

export type MediaApproval = {
  publicDisplayPermission: 'unverified' | 'verified';
  projectAttribution: 'unverified' | 'verified';
  projectLeadApproval: 'pending' | 'approved';
  permissionRecord: string;
};
export type ProjectPhoto = MediaApproval & {
  captionVerified: boolean; id: string; src: string; srcSet: string; width: number; height: number;
  alt: string; caption: string; credit: string;
};
export type ProjectVideo = MediaApproval & {
  id?: string; durationSeconds?: number; captionVerified: boolean; src: string; poster: string; caption: string; captionsSrc: string; transcript: string;
};
export type ProjectAlbum = { photos: readonly ProjectPhoto[]; video?: ProjectVideo; videos?: readonly ProjectVideo[] };

// No project photographs/videos have been cleared for this preview.
// Add exact assets only after ownership, consent, project attribution and
// Project Lead approval are recorded. Keep consent documents outside public/.
export const CONTRIBUTION_MEDIA: Record<CauseId, ProjectAlbum> = {
  'our-legacy': { photos: [] },
  'sponsor-student': { photos: [] },
  'build-masjid': { photos: [] },
  'borehole-water': { photos: [] },
  'food-poor': { photos: [] },
};

export function isApprovedProjectMedia(media: MediaApproval): boolean {
  return media.publicDisplayPermission === 'verified'
    && media.projectAttribution === 'verified'
    && media.projectLeadApproval === 'approved'
    && media.permissionRecord.trim().length > 0;
}

// These sites are separate records. Never flatten their photos into one album.
export type MasjidCollectionId = 'project-1' | 'project-2';
export const MASJID_COLLECTIONS: readonly { id: MasjidCollectionId; label: string }[] = [
  { id: 'project-1', label: 'Blantyre Masjid Project 1 — M06' },
  { id: 'project-2', label: 'Blantyre Masjid Project 2 — M07–M14' },
];
export const MASJID_COLLECTION_MEDIA: Record<MasjidCollectionId, ProjectAlbum> = {
  'project-1': { photos: [] },
  'project-2': { photos: [] },
};
