# media-src

The original video files. Never served, never committed: git ignores everything here but this note.

For each showcase reel, make a folder named after the sample's id and put in:

- `raw.mp4`: the footage as filmed (`.mov` works too)
- `edit.mp4`: the finished reel
- `edit.pl.vtt` and `edit.en.vtt` (or `.srt`): checked captions for the edit, if there are any

Then add the sample's entry to `src/content/samples.ts` and run `npm run media`. It writes the
files the site serves into `public/media/<id>/` (those are committed) and checks the entry
against them. CLAUDE.md has the full steps.
