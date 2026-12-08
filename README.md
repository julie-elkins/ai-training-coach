# AI Training Coach

The AI Training Coach is a bounded learner-facing technical coach. It helps a
learner reason from reviewed technical evidence, shows the source record behind
an answer, and stops when the evidence is insufficient.

“Bounded” means the system has explicit limits on its inputs, source catalog,
actions, storage, and authority. This repository is an offline-first public
demo: it does not call a model, store questions or transcripts, execute code,
or take external actions.

## Run it locally

Use a local web server because browser module imports are restricted when an
HTML file is opened directly from disk:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000), then choose a supported
question or enter a short technical question.

## Test it

```bash
npm test
```

The synthetic suite checks supported answers, refusal, misconception handling,
citation presence, and human escalation. A passing offline suite does not prove
live model quality or production readiness.

## Project files

- `index.html` — public coach interface
- `src/training-coach.js` — retrieval, routing, refusal, citation, and review logic
- `src/training-coach-boundary.json` — machine-readable runtime boundary
- `src/training-coach-evals.json` — synthetic evaluation cases
- `src/training-coach-source-catalog.json` — reviewed source records
- `src/curriculum-update.js` — source-revision to curriculum-review contract
- `src/curriculum-update-cases.json` — synthetic curriculum maintenance cases
- `evaluation.html` — case-level evaluation report
- `curriculum-update.html` — public explanation of the update workflow
- `labs/cpp-debugging/` — compiled modern C++ debugging exercise
- `docs/design-decisions.md` — architecture decision record
- `docs/lessons-learned.md` — evidence-linked design lessons

## What this project does not claim

This project is not an external customer deployment, a general-purpose
chatbot, a production approval system, or proof that a cited answer is correct.
The human review state remains visible because the coach can identify evidence
and limits, but it cannot make release or business decisions.

## Curriculum maintenance

The curriculum-update workflow turns a recorded source revision into a bounded
review packet. It identifies affected learning objects, names the evaluations
that should run next, and keeps publication unauthorized until a human reviews
the evidence. The example uses synthetic autonomy-platform material and does
not fetch live documentation or use proprietary product content.

The C++ lab is intentionally small: it demonstrates reading, debugging, and
testing a credible modern C++ example. It does not claim production autonomy
engineering experience or learner mastery.

## Relationship to the portfolio

The portfolio showcase is available at
[julie-elkins.github.io](https://julie-elkins.github.io/). Related public work
includes the [Agent Assurance Harness](https://github.com/julie-elkins/agent-assurance-harness),
the [Production AI Engineering Bridge Lab](https://github.com/julie-elkins/Production-AI-Engineering-Bridge-Lab),
and the [AI Trainer Readiness Lab](https://github.com/julie-elkins/ai-trainer-readiness-lab).

## Future live boundary

A live provider-backed route is intentionally not configured here. If one is
added, it should be a separately reviewed deployment with server-side
credentials, rate and spend limits, a kill switch, rollback, metadata-only
telemetry, and a human release decision.
