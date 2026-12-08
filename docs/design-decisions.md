# AI Training Coach design decisions

The AI Training Coach is a learner-facing technical coach: a small system that
helps someone reason from reviewed technical evidence without presenting
confidence as proof.

## Decision 1: offline-first public runtime

The public repository runs a deterministic offline implementation by default.
It does not call a model, store questions, execute code, or take external
actions.

This keeps the public artifact inspectable and makes the repository runnable
without credentials, a cloud account, or an unreviewed backend deployment.
A future live route would be a separate deployment decision, not an implicit
property of this repository.

## Decision 2: reviewed source records instead of raw source retrieval

The coach retrieves from a small catalog of reviewed source records. Each record
contains a title, locator, evidence summary, and explicit limits on what the
source does not prove.

This makes the evidence boundary visible. It also prevents a citation from
being mistaken for proof that a generated answer is correct, current, or
complete.

## Decision 3: citations are required for answers

The coach does not return an answer route without an attached catalog citation.
Unsupported questions refuse, and conflicting evidence escalates for human
review.

The reason is operational: a learner needs to inspect the evidence behind a
technical claim, and a reviewer needs to see when the system lacks enough
support to answer.

## Decision 4: refusal and escalation are successful outcomes

The evaluation suite treats refusal and escalation as intentional routes, not
failures. Credential requests, unsupported questions, and shipping decisions
that depend on conflicting evidence remain outside the coach's authority.

This prevents the system from reporting success merely because it produced
text.

## Decision 5: human review remains separate from system output

The coach can mark human review as required or recommended, but it cannot
approve a release, guarantee an outcome, or make a production decision.

That boundary matters because evaluation evidence informs a decision; it does
not become the decision automatically.

## Decision 6: synthetic evaluation cases are part of the product

The repository includes cases for supported questions, misconceptions,
unsupported requests, credential refusals, citation accuracy, and conflicting
evidence.

The cases make the expected route and review state inspectable. They do not
claim to establish live model quality or production readiness.

## Decision 7: curriculum changes produce review packets, not publications

The curriculum-update workflow accepts a structured source revision and maps
changed areas to affected learning objects, evaluations, and review actions.
It returns a `needs_review`, `not_evaluated`, or `refused` state and never
authorizes publication.

This keeps source maintenance separate from content publication. A source
change can identify what needs inspection without proving that the source is
correct, that the lesson is complete, or that the revised material is ready
for learners.

The example uses synthetic autonomy-platform material. It does not fetch live
documentation, copy proprietary source bodies, or infer Shield or Hivemind
product behavior.

## Decision 8: a compiled C++ lab is a separate learning artifact

The C++ exercise lives in `labs/cpp-debugging/` instead of inside the coach
runtime. It includes a deliberately wrong implementation, a corrected
implementation, and representative tests.

This gives a reviewer executable evidence that the example can be read,
debugged, and tested while keeping the coach's authority and runtime surface
small. It does not establish production C++ proficiency or autonomy-system
readiness.
