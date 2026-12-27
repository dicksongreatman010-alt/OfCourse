# OfCourse

A static, vanilla-JS single-page app that helps Nigerian university students turn a degree into a first job: field guides, skills roadmaps, a field-match quiz, progress tracking, streaks and badges, mini projects, interview prep, a CV builder and an optional email-code sign-in with cloud sync.

Live: https://ofcourse-neon.vercel.app

## How it works

- `index.html` is a small loader. It fetches `app.html` and `courses/index.json`, reads the selected course from `localStorage['ofcourse-course-v1']`, fetches `courses/<id>.json` for non-biochemistry courses, patches `app.html` in memory and writes the page.
- `app.html` is the Biochemistry app (the original). Other courses reuse it by swapping in their skills, fields and quiz from a course JSON.
- Add-on scripts load after the page: `gamify.js` (streaks, badges, share card), `auth.js` (Supabase sign-in and sync), `cv.js` (CV builder), `scope.js` (course picker and demand log), `coursemap.js` (100L to 400L map from `courses/<id>.map.json`), `extras.js` (Biochemistry mini projects, interview prep and map) and `story.js` (Biochemistry scroll story). Physiology uses `extras-physio.js`.
- Progress for every course lives in one store, `biochem-catalyst-v1`. Skill ids are unique per course (Physiology ids start with `p`, Sociology ids with `so-`).

## Courses

| Course | Data | Map and extras |
| --- | --- | --- |
| Biochemistry | built into `app.html` | `extras.js`, `story.js` |
| Physiology | `courses/physio.json` | `extras-physio.js` |
| Sociology | `courses/sociology.json` | `courses/sociology.map.json` and `courses/sociology.extras.json` via `coursemap.js` |

To add a course: copy `courses/_template.json`, fill it in, add an optional `<id>.map.json`, add the id and name to `courses/index.json`, and add it to the picker in `scope.js`. `tools/make_physio.py` is the generator that produced the Physiology JSON.

Every lesson must have a `yt` field: the YouTube search term shown under it. If one is missing, the page searches for the lesson title followed by "tutorial for beginners".

## Run locally

    python3 -m http.server 8000

then open http://localhost:8000. The page needs network access for fonts and the Supabase client.

## Deploy

The repo root is the site root. Connect the repo to the Vercel project `ofcourse`; every push to `main` deploys to production. `.vercelignore` keeps `tools/` and docs out of the deployment.

## Backend

Supabase project `oacpyrlihpplfqbqmvxk`. Tables: `user_state`, `user_prefs`, `course_demand`, all with row-level security. The anon key in `auth.js` and `scope.js` is a public client key by design; never commit a service-role key.
