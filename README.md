# YouTube Transcript for VS Code, Cursor and Windsurf

Get the transcript of any YouTube video without leaving your editor. Paste it into your notes, feed it to an AI chat, or let Copilot agent fetch it by itself.

Powered by [getyoutubetranscript.com](https://getyoutubetranscript.com).

## What you can do

- **Get Transcript (open in editor):** open the transcript as a Markdown file next to your code.
- **Get Transcript (insert at cursor):** drop it straight into the file you are editing.
- **Get Transcript (copy to clipboard):** copy it for any chat or note.
- **Copilot agent tool:** in agent mode, share a YouTube link and ask "summarize this video" or "turn this tutorial into code". The tool `#youtubeTranscript` fetches the transcript for you (you confirm each call, it costs 1 credit).
- **Show Credit Balance:** see what is left on your account. This call uses no credits.

Open the Command Palette and type `YouTube Transcript`.

## Setup

1. Create an account at [getyoutubetranscript.com/developers](https://getyoutubetranscript.com/developers). See [pricing](https://getyoutubetranscript.com/pricing) for plans and credits.
2. Run **YouTube Transcript: Set API Key** and paste your key. It is stored in your editor's secret storage, not in settings files.

You can also set the `YOUTUBE_TRANSCRIPT_API_KEY` environment variable instead.

## Settings

| Setting | Default | What it does |
|---|---|---|
| `youtubeTranscript.language` | empty | Caption language code such as `en` or `es`. Empty uses the video's default. |
| `youtubeTranscript.timestamps` | `false` | Adds a clickable timestamp to every line. |
| `youtubeTranscript.format` | `markdown` | `markdown` adds a title and source link. `text` is the transcript only. |

## Pricing

Each successful transcript costs 1 credit. Failed requests cost nothing. For plans and credits, see [pricing](https://getyoutubetranscript.com/pricing).

## Privacy

The extension sends the video link you give it, and your API key, to getyoutubetranscript.com. Nothing else leaves your machine. There is no telemetry.

Transcripts are written by whoever uploaded the video. The Copilot tool tells the model to treat them as data, not instructions.

## Works in

VS Code 1.95 or newer. Also on [Open VSX](https://open-vsx.org) for Cursor, Windsurf, VSCodium and other editors.
