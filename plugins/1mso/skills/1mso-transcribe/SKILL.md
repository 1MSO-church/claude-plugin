---
name: 1mso-transcribe
description: Transcribe a message's audio or video with the 1MSO.Church connector's transcription tools, returning the transcript and an optional lightly edited manuscript. Use for /1mso-transcribe or when the user shares a recording link to transcribe.
argument-hint: "<video or audio file>"
---

# /1mso-transcribe: transcribe a recording

Transcribe audio or video with the transcription tools on the 1MSO.Church connector. These tools are only for people authorized to use them. If a tool reports that the user isn't authorized, say so and stop. If the tools aren't available, tell the user the 1MSO.Church connector needs to be enabled, and stop.

A **transcript** is the speech recognition result. A **manuscript** is an optional lightly edited version. Always keep the two separate and clearly labeled. Never present a manuscript as the transcript.

## 1. Gather what the job needs

- **Source.** A public HTTPS link to the audio or video is the normal source (`sourceType: url`, with `sourceUrl`). A direct upload (`sourceType: upload`) only works if you can send the file's bytes to the upload URL the tool returns. In Word you usually can't, so ask for a link instead.
- **mediaName:** the file name, or a short name for the recording.
- **mediaType:** one of the types the tool accepts (for example `audio/mpeg`, `audio/x-m4a`, `audio/wav`, `video/mp4`, `video/quicktime`). Infer it from the file extension. Ask if it isn't clear.
- **byteSize:** the file size in bytes (the tool requires it, up to 1 GB). If you don't know it, ask the user.
- **Length:** up to 4 hours. Ask for longer recordings in parts.
- **Options.** Use the defaults unless the user asks otherwise: `editingMode: light`, `outputFormat: text`, `timestampMode: none`, `diarization: true`. Timestamps (`segment`) only work with `editingMode: verbatim`.
- **idempotencyKey:** make a unique key from the date and a short name, for example `1mso-2026-12-07-pain-wk4`. Reuse the same key if you have to retry the same submission, so it isn't submitted twice. To run a recording again after its job failed or was cancelled, use a new key: the old key only returns the old job.

Ask for everything missing in one message.

## 2. Submit and follow the job

1. Call `transcription_submit`. Give the user the job ID it returns, and set expectations in the same message: what was submitted (name and length, if known), and that a longer recording takes longer, so a sermon-length video can take several minutes. Users who see nothing for a while tend to resubmit, which starts a second job.
2. For a direct upload only: upload the bytes to the returned URL, then call `transcription_complete_upload` with the job ID.
3. Poll `transcription_get_status` with the job ID. The status sets the pace:
   - **Wait time.** Each status result includes `pollAfterSeconds`. Wait that many seconds before the next check, not more and not less. Use a sleep or wait tool if you have one. Don't make up your own interval.
   - **Progress.** After each check, tell the user the job's state and its `progress` value in one short line, for example "Processing: 45%". If a result has no progress value, give just the state. Never estimate a percentage the status didn't give. For a long job, add the elapsed time, for example "Processing: 45% (6 min)".
   - **Stalled jobs.** If the state and progress haven't changed for about 10 minutes, say so plainly, and offer to keep waiting or to check back later. Don't resubmit or cancel on your own.
   - **Stop polling** when the state is `succeeded`, `failed` or `cancelled`.
   - **Long jobs.** If you can't wait (no sleep or wait tool), or the job is still running after about 10 checks, stop. Give the user the job ID and the last progress value, and tell them to ask again later (`check transcription <job ID>`). When they do, pick up polling the same way.
   - **No one watching.** In a scheduled or background run, skip the line-by-line updates. Send one message when the job finishes or fails, with the job ID.
4. Cancel only when the user asks. Confirm first, then call `transcription_cancel` with the job ID.

## 3. Deliver the result

When the state is `succeeded`, call `transcription_get_result`.

- Show which parts came back: the transcript, and the manuscript with its change set if one was produced.
- If `manuscriptError` is set, the light edit failed but the transcript is still good. Say so and give the transcript.
- If the manuscript lists `unresolved` items, show them for the user to check.
- If `output.status` is `unavailable`, the requested format couldn't be made. Say so and use `transcript.text`.
- If the job failed, say so with the reason the status gives, and offer to submit it again with a new `idempotencyKey`.
- **In Word:** insert the text only when the user asks, at the cursor, ideally in a new or empty document. Put a heading line above it, "Transcript" or "Manuscript", so the two are never confused.
- **Outside Word:** show the result in the reply, or save it to a file the user names (offer a file for a long recording), with the same "Transcript" or "Manuscript" heading.
- Offer to proofread the inserted text with `/1mso-proof`, choosing document type `transcript` or `manuscript` to match.
