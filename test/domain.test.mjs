import { describe, expect, it } from 'vitest';
import { SupplierComplianceCheckGovernance } from '../domain.mjs';

describe('SupplierComplianceCheckGovernance', () => {
  it('records a completed compliance check and confirms a failed finding after attestation', () => {
    const platform = new SupplierComplianceCheckGovernance();
    platform.registerProfile({ profileId: 'profile-01', supplierId: 'supplier-01', framework: 'iso27001', owner: 'Compliance Owner' });
    platform.initiateCheck({ checkId: 'check-01', profileId: 'profile-01', requirement: 'Access review evidence', initiatedBy: 'Risk Analyst' });
    platform.completeCheck({ checkId: 'check-01', result: 'fail', evidence: 'access-review-gap.pdf', completedBy: 'Assessor' });
    const attested = platform.attestCheck({ checkId: 'check-01', attestedBy: 'Compliance Manager' });
    expect(attested).toMatchObject({ status: 'finding_confirmed', result: 'fail' });
    expect(platform.getProfileSummary('profile-01')).toMatchObject({ findings: 1, passed: 0 });
    expect(platform.getAuditEvents()).toHaveLength(4);
  });
});
