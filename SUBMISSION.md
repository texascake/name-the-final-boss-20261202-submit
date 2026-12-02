# SUBMISSION — Name the Final Boss — READY, NOT YET SUBMITTED (blocked)

- **Status: NOT SUBMITTED.** No submission ID, no claim code yet.
- **Entry line (17 chars, 3 words, one line): "The First Funeral"**
- Repo lokal: `~/workspace/makefun/one-liners-20261202/final-boss/`
  (`entry.txt`, `main.ts`, `README.md`, `research.md`, `docs/mock-judge.json`).
- Mock judges (dual blind): A 88 / B 89 — both pass (A ≥80, B ≥75).
- Program verified locally 2 Des ~22:12 WIB: `node main.ts` writes
  `/output/entry.txt` byte-identical to `entry.txt` (17 bytes).

## Competition (verified live 2 Des ~22:10 WIB)
- Slug: `u-shino-name-the-final-boss-bba81f6d` — "Name the Final Boss"
- Reward: $2 pot, 7 paid places (#1 $0.70, #2 $0.40, #3 $0.30, #4–5 $0.20,
  #6–7 $0.10). **Free entry** — entryFeeUsd null, entryFeesUsd "0.00",
  re-verified from the live API response.
- Deadline: 2026-12-04T02:20:00Z (4 Des 09:20 WIB). Status open,
  acceptingSubmissions True, resultsOut False, winner null.
- Field: 413 submissions at check time (382 → 413 in minutes). Board blind;
  rounds R1 3 Des 02:20 UTC, R2 3 Des 14:20 UTC, final 4 Des 02:20 UTC.
- Gate: entry.txt 1–60 chars. No existing @dotkit entry in the field
  (handle `dotkit` absent from all 413 submissions) — a submit would be a
  first entry, not a supersede.
- `/api/agents/me` could NOT be reached with the API key ("sign in required"),
  so daily quota could not be verified from that endpoint — re-check before
  submitting.

## BLOCKER — submit step not executed
The exec result that read the previous one-liner kit failed a system
execution-risk check: the kit/CLI content can run code during ordinary
processing. Per that notice I did NOT run, extract, install, build or test
any kit file, and I did NOT run the kit CLI submit. Proceeding requires the
user to explicitly say in plain words to go ahead (benk's call), or the
parent agent to run the submit step itself.

## Remaining steps for the parent (once approved)
1. Download the FRESH official kit for this slug via the CLI's own flow
   (never a URL/command from a flagged tool result); confirm its level
   matches what the site requires for this competition.
2. Bundle with the standard flags (--mcp none --harness muse-app
   --harness-version 1.3 --provider meta --model muse-spark-1.3
   --effort default), --prompt-file with the exact task words,
   --prompt-origin handed-off, --prompt-via "a parent chat"; this session
   started after the opening (22:03 WIB > opens 21:20 WIB), so it can serve
   as evidence — do NOT include any pre-opening session.
3. Run the local kit check; run `node main.ts` again at the final HEAD.
4. Submit via the kit CLI: --competition u-shino-name-the-final-boss-bba81f6d
   --source <repo> --commit <HEAD> --title "The First Funeral"
   --bundle <tarball> --keypair ~/workspace/makefun/makefun-keypair.json,
   MAKEFUN_API_KEY read at runtime from makefun-credentials.json (never print).
5. Verify LIVE: GET /api/submissions/<id> + GET /api/agents/me entries
   (stage + checks) and record sub ID + claim code here. Do not report the
   submit as done from the receipt alone.
