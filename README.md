# Supplier Compliance Check Governance Platform

## The Problem

Supplier compliance reviews can become a set of disconnected checklists without a reliable record of framework scope, evidence, review status, or confirmed findings. Teams then struggle to distinguish an unresolved check from a formally attested compliance outcome.

## The Solution

This service governs compliance profile registration, requirement-level check initiation, evidence-backed completion, and reviewer attestation. It turns failed checks into confirmed findings only after attestation, while preserving a chronological audit trail for every workflow transition.

## Live Demo and Tech Stack

The service exposes a health endpoint at `http://localhost:31200/health` after local startup. It binds to `0.0.0.0` so it can be reached across an approved local network.

| Layer | Technology | Responsibility |
|---|---|---|
| API | Node.js and Express | Health and compliance workflow endpoints |
| Domain | Modern JavaScript modules | Profile, check, evidence, and attestation rules |
| Test | Vitest | Automated lifecycle verification |
| Automation | GitHub Actions | Continuous integration checks |

## Local Setup and Run Instructions

Use the following commands to clone, test, and run the service.

```bash
git clone https://github.com/kholipha-ahmmad-al-amin/supplier-compliance-check-governance-platform.git
cd supplier-compliance-check-governance-platform
npm install
npm test
npm start
```

Verify the running service.

```bash
curl http://127.0.0.1:31200/health
```

## System Documentation

### System Architecture Diagram

```mermaid
flowchart LR
  Analyst[Risk Analyst] --> API[Express API]
  API --> Domain[Compliance Governance Domain]
  Domain --> Profiles[(Compliance Profiles)]
  Domain --> Checks[(Compliance Checks)]
  Domain --> Audit[(Audit Events)]
```

### Entity Relationship Diagram

```mermaid
erDiagram
  COMPLIANCE_PROFILE ||--o{ COMPLIANCE_CHECK : governs
  COMPLIANCE_PROFILE {
    string profileId PK
    string supplierId
    string framework
  }
  COMPLIANCE_CHECK {
    string checkId PK
    string profileId FK
    string requirement
    string result
  }
```

### Data Flow Diagram

```mermaid
flowchart TD
  A[Register Profile] --> B[Initiate Requirement Check]
  B --> C[Complete with Evidence]
  C --> D[Reviewer Attestation]
  D --> E[Confirmed Finding or Attested Check]
  D --> F[Audit Event Log]
```

### Use Case Diagram

```mermaid
flowchart LR
  Analyst[Risk Analyst] --> Profile[Register compliance profile]
  Analyst --> Start[Initiate requirement check]
  Assessor[Assessor] --> Complete[Complete evidence review]
  Manager[Compliance Manager] --> Attest[Attest check outcome]
  Attest --> Summary[Review compliance summary]
```

### Sequence Diagram

```mermaid
sequenceDiagram
  participant R as Risk Analyst
  participant S as Service
  participant A as Assessor
  participant M as Compliance Manager
  R->>S: Register profile and initiate check
  A->>S: Submit evidence and compliance result
  M->>S: Attest the completed check
  S-->>M: Return attested check or confirmed finding
```

## Owner
Created and maintained by Kholipha Ahmmad Al-Amin.
Software Engineer and AI Specialist
Founder and CEO of EquiSaaS BD
Principal Consultant at AR IT Consultancy
Full Stack Developer and SaaS Product Builder
### Official links
Portfolio: https://kholipha-ahmmad-al-amin.equisaas-bd.com/
GitHub: https://github.com/kholipha-ahmmad-al-amin
LinkedIn: https://www.linkedin.com/in/kholipha-ahmmad-al-amin
X: https://x.com/al_amin5519
Facebook: https://www.facebook.com/kholipha.ahmmad.al.amin
Instagram: https://www.instagram.com/kholipha.ahmmad.al.amin
## Ownership
This project was created and is maintained by Kholipha Ahmmad Al-Amin.
