const supportedFrameworks = new Set(['iso27001', 'soc2', 'gdpr', 'supplier_code_of_conduct']);
const supportedResults = new Set(['pass', 'fail', 'not_applicable']);

export class SupplierComplianceCheckGovernance {
  constructor() {
    this.profiles = new Map();
    this.checks = new Map();
    this.events = [];
  }

  registerProfile({ profileId, supplierId, framework, owner }) {
    if (!profileId || !supplierId || !owner) throw new Error('profileId, supplierId, and owner are required');
    if (!supportedFrameworks.has(framework)) throw new Error('unsupported compliance framework');
    if (this.profiles.has(profileId)) throw new Error('compliance profile already exists');
    const profile = { profileId, supplierId, framework, owner, status: 'active' };
    this.profiles.set(profileId, profile);
    this.#record('profile.registered', profileId, { supplierId, framework, owner });
    return { ...profile };
  }

  initiateCheck({ checkId, profileId, requirement, initiatedBy }) {
    if (!checkId || !profileId || !requirement || !initiatedBy) throw new Error('checkId, profileId, requirement, and initiatedBy are required');
    if (!this.profiles.has(profileId)) throw new Error('compliance profile not found');
    if (this.checks.has(checkId)) throw new Error('compliance check already exists');
    const check = { checkId, profileId, requirement, initiatedBy, status: 'pending_review', result: null, evidence: null, attestedBy: null };
    this.checks.set(checkId, check);
    this.#record('check.initiated', checkId, { profileId, requirement, initiatedBy });
    return { ...check };
  }

  completeCheck({ checkId, result, evidence, completedBy }) {
    const check = this.#requireCheck(checkId);
    if (!supportedResults.has(result)) throw new Error('unsupported compliance result');
    if (!evidence || !completedBy) throw new Error('evidence and completedBy are required');
    if (check.status !== 'pending_review') throw new Error('only pending checks can be completed');
    check.status = 'awaiting_attestation';
    check.result = result;
    check.evidence = evidence;
    check.completedBy = completedBy;
    this.#record('check.completed', checkId, { result, completedBy });
    return { ...check };
  }

  attestCheck({ checkId, attestedBy }) {
    const check = this.#requireCheck(checkId);
    if (!attestedBy) throw new Error('attestedBy is required');
    if (check.status !== 'awaiting_attestation') throw new Error('only completed checks can be attested');
    check.status = check.result === 'fail' ? 'finding_confirmed' : 'attested';
    check.attestedBy = attestedBy;
    this.#record('check.attested', checkId, { result: check.result, attestedBy });
    return { ...check };
  }

  getProfileSummary(profileId) {
    const profile = this.profiles.get(profileId);
    if (!profile) throw new Error('compliance profile not found');
    const checks = [...this.checks.values()].filter((check) => check.profileId === profileId);
    return { profile: { ...profile }, checks: checks.map((check) => ({ ...check })), findings: checks.filter((check) => check.status === 'finding_confirmed').length, passed: checks.filter((check) => check.result === 'pass').length };
  }

  getAuditEvents() { return this.events.map((event) => ({ ...event, details: { ...event.details } })); }

  #requireCheck(checkId) {
    const check = this.checks.get(checkId);
    if (!check) throw new Error('compliance check not found');
    return check;
  }

  #record(type, entityId, details) {
    this.events.push({ eventId: `evt_${this.events.length + 1}`, type, entityId, details, occurredAt: new Date().toISOString() });
  }
}
