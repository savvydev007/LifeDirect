### Phase 2 - Functionality:
1. Build out form ✔️
1. Populate assistant for each field ✔️
1. Document validation and HITL checks ✔️
1. Incorporate some feedback ✔️
1. Auth ✔️
1. Session and user management ✔️
1. Code refactoring ✔️

### Phase 3 - MVP:
1. Different account types (admin, user) *check if we have this*
1. Autofill
  - from valid uploaded documents
    - also write document to blob storage (once validated)
  - from free text
1. Validation improvements
  - use LLM to structure output that we want to store / validate
1. Adaptive user flows (e.g. self-employed vs employee)
1. Prompt improvements
1. Dashboard view as in FactFind
1. Generate document summary
1. Name and domain
1. UX/UI improvements
  - improved input validation (phone, addresses, email etc)
    - phone flag
  - warning messages
  - typos
  - design of login
  - submission flow
  - etc
1. Form improvements
  - See feedback.md and collected user feedback - add to backlog
  - Others
    - get privacy policy, update terms and pds
    - probably switch financial position and history
    - add logic to save modals and allow multiple (for some) with unique ids *check database*
    - fix form validation - i.e. moving between tabs
    - fix up adaptive sections (order and content)
1. CRM integration
1. Third party integrations (like credit checks, velocity)
  - apis / reference data needed - address, phone, suburb, creditor (lender)
1. Mobile friendly
1. Admin dashboard
1. Email alerts for clients and broker
1. Security review
1. Maintenance requirements

Design thoughts
 - accordions looked nice but bad UX
 - wizard is a bit boring
 - is there a way to make it more engaging / fun? Like a revealjs presentation almost
  - might be more on-brand / revolutionary