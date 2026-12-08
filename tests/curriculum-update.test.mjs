import assert from "node:assert/strict";
import test from "node:test";

import {
  planCurriculumUpdate,
  runCurriculumUpdateEvaluation,
} from "../src/curriculum-update.js";

test("approved source revisions produce a reviewable curriculum packet", () => {
  const result = planCurriculumUpdate({
    change_id: "autonomy-platform-sandbox-2026-12-08",
    source_id: "autonomy-platform-sandbox",
    previous_revision: "sandbox-2026-12-01",
    current_revision: "sandbox-2026-12-08",
    source_status: "approved",
    changed_areas: ["workflow", "simulation"],
    conflict: false,
  });

  assert.equal(result.status, "needs_review");
  assert.equal(result.route, "curriculum_update");
  assert.deepEqual(
    result.affected_learning_objects.map((object) => object.id),
    ["autonomy-workflow", "simulation-lab"],
  );
  assert.equal(result.human_review.status, "required");
  assert.equal(result.publication.authorized, false);
  assert.equal(result.evidence.source_body_stored, false);
});

test("stale, conflicting, and unapproved sources do not produce publishable updates", () => {
  for (const change of [
    {
      source_status: "stale",
      conflict: false,
    },
    {
      source_status: "approved",
      conflict: true,
    },
    {
      source_status: "unapproved",
      conflict: false,
    },
  ]) {
    const result = planCurriculumUpdate({
      change_id: "bounded-negative-case",
      source_id: "autonomy-platform-sandbox",
      previous_revision: "sandbox-2026-12-01",
      current_revision: "sandbox-2026-12-08",
      changed_areas: ["workflow"],
      ...change,
    });

    assert.notEqual(result.status, "needs_review");
    assert.equal(result.human_review.status, "required");
    assert.equal(result.publication.authorized, false);
  }
});

test("synthetic curriculum-update evaluation cases pass", () => {
  const results = runCurriculumUpdateEvaluation();
  assert.equal(results.length, 4);
  assert.ok(results.every((result) => result.passed), JSON.stringify(results));
});
