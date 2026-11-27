# Integrated application review

The integration branch contains the premium historical-library homepage, catalogue/search category filtering, the installed Sīrah reader, bookmarks, Family reading and discussion completion, device narration settings, and separate Mission/Madrasa contribution destinations.

## Validate

    npm ci
    npm run build --workspace @our-legacy/web
    npx tsc --noEmit --project apps/web/tsconfig.json
    npm test

The tests run without local review reports, absolute Windows paths or private media files. Held-media fingerprints enforce public-asset exclusion without including media content or private source paths.

## Review deployment

Firebase Hosting serves only apps/web/dist. Use a preview channel for review. Deployment does not run backend/database migrations or seeds. No merge into main is needed.

All public contribution galleries retain neutral placeholders. Genuine project photographs and recordings remain in the separately authenticated local review environment and are excluded from Git and Hosting. Project Lead review approval does not establish third-party publication permission.

The current educational content has outstanding scholarly review items; TalkBack, the Android voice inventory and auditory pronunciation review are not certified by build or automated tests. A review URL is not final publication acceptance.

Browser-local bookmarks, progress, Family completion and voice preferences are specific to the exact review URL origin and browser profile. They do not automatically migrate from localhost or another preview origin. HTTPS permits service-worker/clipboard testing that is unavailable on an ordinary LAN HTTP origin.
