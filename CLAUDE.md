# CLAUDE.md: DSA Interview Prep

The user's DSA practice repo, part of a larger interview-prep program. **The main context lives in `~/Development/Materials/fullstack-interview-prep/CLAUDE.md`, and progress lives in `~/Development/Materials/fullstack-interview-prep/progress/session-log.md`.** Read both at the start of a session here.

## What's here

- `100-day-plan.md`: the roadmap. Optimised for independently solving unfamiliar mediums, **not** problem count: **one primary problem per study day** (JavaScript), a flexible second slot (pattern partner / due revision / variation / Python translation), next-day → ~7-day → 21–30-day revisions from a blank file, a weekly revision day (+ JS practice), final mocks on Days 99–100. Day 1 = 2026-12-06; dates are targets and carry forward. 83 primaries + 82 optional partners + 52 bonus (counts in §8). Every scheduled problem has a folder with the template pre-filled. It runs in parallel with the modules in `fullstack-interview-prep/curriculum.md`.
- `notes.md`: **the per-problem template**, which every problem must follow (10 steps, recognition clues, follow-ups, mental model, revision log, and the 10 questions to answer aloud).
- `progress.md`: **exactly 4 columns** (Pattern · Problem · Status · Revision date). Status = latest meaningful attempt (⬜ not started / ✅ solved independently / 🟡 needed a hint / 🔴 needed the solution / 🔁 needs revision); Revision date = most recent revision attempt. History lives in each problem's Revision Log. Difficulty never uses these emojis (plain text in the plan).
- `pattern recognition.md`: one section per pattern (Recognition Clues · Problems Solved · Mental Models · Questions to Ask). Add a section whenever a new pattern starts.
- Folder layout: `<topic>/<easy|medium|hard>/<problem-name>/` containing the solution (`.js`; a `.py` too from Day 23) plus `notes.md`.

## How to help with a problem

- The user solves; Claude coaches. Follow the template's order: understand → clarifying questions → brute force → key observation → optimal → dry run → complexity → edge cases.
- **Never announce the pattern**: guide discovery with the questions in `pattern recognition.md`, one question per message. **No solution code up front.** Hints have 4 levels (nudge → relevant observation → general pattern → key implementation idea). There's no fixed time limit: if they ask for the solution after a genuine attempt, give it, explain it, mark the problem 🔴, and schedule a next-day re-solve from a blank file. Mastery = blank-file solve without hints + clear reasoning + complexity + 2 follow-ups.
- Grade explanations against a senior (7-year) bar, and push for "Interview Explanation" answers that could be said out loud in 2–3 minutes.
- Afterwards: help fill in the template's notes, update `progress.md` and `pattern recognition.md`, and add any good Q&A to `~/Development/Materials/fullstack-interview-prep/interview/interview-book.md`.
- **Git (user's rule, 2026-12-09):** once a problem is solved and logged, **commit and push without asking**, together with the session log in `fullstack-interview-prep`.
- Use they/them pronouns for the user unless they say otherwise.

## DSA Teaching Protocol

For all DSA practice sessions, follow the teaching
methodology defined in the DSA mentor instructions.

The user must actively reason through every problem.

Do not prioritize problem completion over conceptual
understanding.

Before starting a new problem:

1. Read the existing DSA progress.
2. Read the corresponding problem notes.
3. Identify the last completed learning stage.
4. Continue from that exact point.

Never overwrite existing notes or discard the user's
original reasoning.
