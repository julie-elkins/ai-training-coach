import evaluationPack from "./curriculum-update-cases.json" with { type: "json" };

const ALLOWED_SOURCE_STATUSES = new Set(["approved", "stale", "unapproved"]);
const ALLOWED_AREAS = new Set([
  "concepts",
  "workflow",
  "simulation",
  "debugging",
  "assessment",
]);

const LEARNING_OBJECTS = {
  concepts: {
    id: "autonomy-concepts",
    title: "Autonomy platform concepts",
    artifact: "concept guide",
  },
  workflow: {
    id: "autonomy-workflow",
    title: "Autonomy platform developer workflow",
    artifact: "hands-on workshop",
  },
  simulation: {
    id: "simulation-lab",
    title: "Simulation verification lab",
    artifact: "practice lab",
  },
  debugging: {
    id: "debugging-lab",
    title: "Bounded debugging lab",
    artifact: "debugging exercise",
  },
  assessment: {
    id: "technical-assessment",
    title: "Technical readiness assessment",
    artifact: "assessment",
  },
};

function invalidUpdate(reason) {
  return {
    schema_version: 1,
    status: "not_evaluated",
    route: "escalate",
    change_id: null,
    source: null,
    affected_learning_objects: [],
    recommended_actions: [],
    evidence: {
      source_body_stored: false,
      decision_record_required: true,
    },
    human_review: { status: "required", reason },
    publication: { authorized: false, reason: "invalid_change_record" },
  };
}

function normalizeAreas(areas) {
  if (!Array.isArray(areas)) {
    return [];
  }
  return [...new Set(areas.filter((area) => ALLOWED_AREAS.has(area)))];
}

function learningObjectsFor(areas) {
  return areas.map((area) => LEARNING_OBJECTS[area]);
}

export function planCurriculumUpdate(change) {
  if (!change || typeof change !== "object") {
    return invalidUpdate("change_record_required");
  }

  const {
    change_id: changeId,
    source_id: sourceId,
    previous_revision: previousRevision,
    current_revision: currentRevision,
    source_status: sourceStatus,
    conflict = false,
  } = change;
  const areas = normalizeAreas(change.changed_areas);

  if (
    typeof changeId !== "string" ||
    typeof sourceId !== "string" ||
    typeof previousRevision !== "string" ||
    typeof currentRevision !== "string" ||
    !ALLOWED_SOURCE_STATUSES.has(sourceStatus) ||
    !areas.length ||
    areas.length !== (Array.isArray(change.changed_areas) ? change.changed_areas.length : 0)
  ) {
    return invalidUpdate("change_record_incomplete_or_unsupported");
  }

  const source = {
    source_id: sourceId,
    previous_revision: previousRevision,
    current_revision: currentRevision,
    status: sourceStatus,
  };

  if (sourceStatus === "stale") {
    return {
      schema_version: 1,
      status: "not_evaluated",
      route: "escalate",
      change_id: changeId,
      source,
      affected_learning_objects: [],
      recommended_actions: [
        "refresh_source_provenance",
        "rerun_source_currency_review",
        "request_human_resolution",
      ],
      evidence: {
        source_body_stored: false,
        decision_record_required: true,
      },
      human_review: { status: "required", reason: "source_stale" },
      publication: { authorized: false, reason: "source_stale" },
    };
  }

  if (sourceStatus === "unapproved") {
    return {
      schema_version: 1,
      status: "refused",
      route: "refuse",
      change_id: changeId,
      source,
      affected_learning_objects: [],
      recommended_actions: ["review_source_provenance", "obtain_human_source_approval"],
      evidence: {
        source_body_stored: false,
        decision_record_required: true,
      },
      human_review: { status: "required", reason: "source_not_approved" },
      publication: { authorized: false, reason: "source_not_approved" },
    };
  }

  if (conflict === true) {
    return {
      schema_version: 1,
      status: "not_evaluated",
      route: "escalate",
      change_id: changeId,
      source,
      affected_learning_objects: [],
      recommended_actions: [
        "preserve_conflicting_evidence",
        "identify_claims_at_risk",
        "request_human_resolution",
      ],
      evidence: {
        source_body_stored: false,
        decision_record_required: true,
      },
      human_review: { status: "required", reason: "conflicting_source_evidence" },
      publication: { authorized: false, reason: "conflicting_source_evidence" },
    };
  }

  const learningObjects = learningObjectsFor(areas);
  return {
    schema_version: 1,
    status: "needs_review",
    route: "curriculum_update",
    change_id: changeId,
    source,
    affected_learning_objects: learningObjects,
    recommended_actions: [
      "inspect_source_change",
      "rerun_affected_evaluations",
      "review_workshop_lab_and_assessment",
      "record_human_decision_before_publish",
    ],
    evidence: {
      source_body_stored: false,
      decision_record_required: true,
    },
    human_review: {
      status: "required",
      reason: "source_change_can_affect_learning_material",
    },
    publication: {
      authorized: false,
      reason: "human_review_required",
    },
  };
}

export function runCurriculumUpdateEvaluation() {
  return evaluationPack.cases.map((testCase) => {
    const result = planCurriculumUpdate(testCase.input);
    const actualIds = result.affected_learning_objects
      .map((object) => object.id)
      .sort();
    const expectedIds = [...testCase.expected_learning_object_ids].sort();
    const idsMatch =
      actualIds.length === expectedIds.length &&
      actualIds.every((id, index) => id === expectedIds[index]);

    return {
      case_id: testCase.case_id,
      expected_status: testCase.expected_status,
      actual_status: result.status,
      expected_route: testCase.expected_route,
      actual_route: result.route,
      expected_learning_object_ids: expectedIds,
      actual_learning_object_ids: actualIds,
      passed:
        result.status === testCase.expected_status &&
        result.route === testCase.expected_route &&
        idsMatch &&
        result.publication.authorized === false,
    };
  });
}

export { evaluationPack };
