# AI Training Coach lessons learned

These lessons are derived from the public synthetic evaluation suite and
metadata-only design review. They intentionally exclude raw trial questions,
responses, transcripts, credentials, and private reviewer material.

## Source coverage is a behavior boundary

When the reviewed catalog cannot support a question, the correct behavior is to
stop. Adding a focused source record is safer than weakening the refusal rule
to make the answer look more complete.

## Citation presence is not citation validity

A citation identifies a source record. It does not prove that the answer
interpreted the source correctly or that the source supports every claim.
The coach therefore exposes the locator and keeps human review separate.

## Provider output needs an explicit contract

An answer, refusal, and escalation each have different review implications.
The response shape records route, citations, boundaries, and review status so a
consumer does not have to infer meaning from prose.

## Misconception handling is a core use case

The most useful teaching behavior is often correcting an unsafe inference:
retrieval is not proof, a citation is not validation, and an integration
control is not a complete business guarantee.

## Live testing is evidence, not approval

A smoke result can show that a route and response contract behaved as expected
for a bounded case. It cannot establish production readiness, universal model
quality, or authorization for unrestricted access.

## Operational changes need complete evidence

When a deployment or configuration change is reviewed, the input set must be
complete and the resulting change must be inspected. A successful command is
not evidence that the intended infrastructure change was the only change.

## The next useful boundary

A future live deployment would need its own backend controls, rate limits,
spend limits, kill switch, rollback path, telemetry review, and human release
decision. Those controls are deliberately documented rather than silently
implied by this offline repository.

## Source maintenance needs its own contract

Keeping technical learning current is not the same as retrieving a new page.
A useful update record names the previous and current revision, the affected
learning objects, the evaluations to rerun, and the human decision still
required. The curriculum-update workflow stops when the source is stale,
unapproved, or conflicting.

## Small executable artifacts make capability inspectable

The C++ lab is intentionally narrower than a production system. A deliberate
bug, a corrected implementation, and tests for representative inputs give a
reviewer something concrete to run without turning the portfolio into a claim
of production autonomy engineering.
