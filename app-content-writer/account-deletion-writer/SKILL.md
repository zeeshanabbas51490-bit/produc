---
name: "account-deletion-writer"
description: "Generate account deletion policies and data deletion policies compliant with Google Play, App Store, GDPR, CCPA, and other regulations. Use this skill when user needs to write account/deletion-related policies for their app."
---

# Account Deletion Writer

This sub-skill generates account deletion policies and data deletion policies for mobile applications. These documents are required by Google Play and recommended by App Store to ensure transparency in data handling practices.

## Cross-AI Compatibility

This skill is compatible with multiple AI platforms:
- Trae IDE
- Claude (Anthropic)
- Cursor
- GitHub Copilot
- ChatGPT
- Other AI assistants that support SKILL.md format

For different AI platforms, refer to [../USAGE_GUIDE.md](../USAGE_GUIDE.md) for detailed instructions.

## General Requirements (MUST FOLLOW)

**All operations must strictly follow [../GENERAL_REQUIREMENTS.md](../GENERAL_REQUIREMENTS.md).**

Key rules:
- No emoji or emoticons in any output
- No fuzzy reasoning - always ask when unclear
- Mandatory questions about app architecture
- File separation for different content types
- HTML to Word conversion workflow

## Supported Document Types

1. **Account Deletion Policy** - Outlines how user accounts are deleted
2. **Data Deletion Policy** - Details how user data is removed upon request
3. **Combined Account & Data Deletion Policy** - Comprehensive policy covering both
4. **Account Deletion FAQ** - Common questions about deletion process
5. **In-app Account Deletion Notice** - Short notice for app UI

## When to Use This Skill

- User explicitly requests "account deletion policy"
- User requests "data deletion policy"
- App requires Google Play Data Safety form
- App needs to comply with GDPR right to erasure
- App needs to comply with CCPA right to delete
- User wants to document data retention practices

## Important Principles

### [CRITICAL] No Fuzzy Reasoning Allowed

**ABSOLUTELY NO assumptions, guesses, or fuzzy reasoning permitted.**

When any information is unclear, ambiguous, or not explicitly provided:
- **STOP immediately**
- **ASK the user for clarification**
- **DO NOT make up or assume any content**

**Examples of what NOT to do**:
- [WRONG] "I'll assume the app stores data locally..."
- [WRONG] "Most apps delete data within 30 days..."
- [WRONG] "The user probably wants to delete their account via email..."

**What to do instead**:
- [CORRECT] "Where is user data stored? (Cloud / Local / Hybrid)"
- [CORRECT] "How long does data deletion typically take?"
- [CORRECT] "What deletion method do you want to offer? (in-app / email / both)"

**Golden Rule**: When in doubt, ASK. Never assume.

---

### 1. Never Assume - Always Ask

Before generating any account deletion policy, you MUST ask about:

- **App Information**
  - App name
  - App type/category
  - Company/entity name (who is the data controller)

- **App Architecture and Data Storage (MANDATORY)**
  - Where is user data stored? (Cloud / Local / Hybrid)
  - Cloud provider (if applicable)
  - Is data encrypted?
  - Does the app work offline?
  - How is data synced?

- **Data Collection Details**
  - What personal data is collected?
  - What is the data retention period?
  - Is there any data that MUST be retained (legal requirements)?
  - Are there temporary data (e.g., OTP logs) that auto-delete?

- **Account Deletion Process**
  - How can users request deletion? (in-app / email / both)
  - Email address for deletion requests
  - Identity verification process
  - Deletion timeline (e.g., 7-30 days)
  - In-app account deletion button (required by Google Play)

- **Compliance Requirements**
  - Target regions/countries
  - Specific regulations (GDPR, CCPA, Indian IT Act, etc.)
  - Industry-specific requirements (financial, health, etc.)

- **Data Retention Exceptions**
  - Legal obligations requiring retention
  - Security/fraud prevention requirements
  - Dispute resolution requirements

### 2. Compliance Requirements

The account deletion policy must comply with:

**Google Play Requirements**:
- Data Deletion Policy URL required
- In-app account deletion option required (since 2023)
- Clear explanation of deletion process
- Easy access from app settings

**App Store (Apple) Requirements**:
- Account deletion option if app allows account creation
- Easy access to account deletion
- Clear data handling information

**GDPR (EU)**:
- Right to erasure (Article 17)
- Clear process for data subject requests
- 30-day response time
- Data portability consideration

**CCPA (California)**:
- Right to delete personal information
- Verification of identity
- Notice of deletion process

**Other Regional Laws**:
- Indian IT Act and DPDP Act
- Brazilian LGPD
- Chinese PIPL
- Other local regulations

### 3. Architecture-Aware Content

The app's architecture directly affects the deletion policy:

**Cloud Storage Apps**:
- Server-side data deletion required
- Cloud backups and replication handling
- Multi-region data deletion
- Third-party service data removal

**Local Storage Apps**:
- Note that data is on user device
- Mention that uninstalling removes local data
- No server-side action needed
- User must back up before deletion if desired

**Hybrid Apps**:
- Specify what is local vs cloud
- Explain sync of deletion
- Mention any local cache
- Explain offline deletion handling

---

## Workflow

### Step 1: Document Type Selection

Ask user what type of deletion document they need:
- Account Deletion Policy
- Data Deletion Policy
- Combined Account & Data Deletion Policy
- Account Deletion FAQ
- In-app Account Deletion Notice
- Multiple documents

### Step 2: Information Gathering

Ask detailed questions:

**For Account Deletion Policy / Data Deletion Policy**:
```
1. What is your app name?
2. What type of app is it?
3. What is the company/entity name?
4. Where is user data stored? (Cloud / Local / Hybrid)
5. If cloud, which provider?
6. Does the app work offline?
7. What personal data does your app collect?
8. What temporary/auto-deleted data exists? (e.g., OTP logs)
9. What data MUST be retained for legal reasons?
10. How can users request deletion?
    - In-app button?
    - Email request?
    - Both?
11. What is the deletion email address?
12. What is the identity verification process?
13. What is the deletion timeline? (e.g., 7-30 days)
14. Which countries/regions will your app be available in?
15. What specific regulations apply? (GDPR, CCPA, Indian IT Act, etc.)
16. What language do you need? (Chinese, English, or both)
```

### Step 3: Generate HTML Content

Generate the policy as well-structured HTML with:
- Semantic HTML tags
- Professional styling
- Clear document structure
- **NO emoji in the content**

### Step 4: Review and Confirm

1. Present the generated HTML content to user
2. User can preview in browser
3. Ask for confirmation or modifications
4. Make adjustments as needed

### Step 5: Convert to Word

Run the built-in conversion script:
```bash
python ../scripts/html2docx.py <input.html> <output.docx>
```

### Step 6: Audit with shenhe-expert

**Always run the shenhe-expert skill after generating the deletion policy** to ensure:
- Compliance with Google Play and App Store policies
- Compliance with regional regulations
- All required sections present
- No misleading or missing information

---

## Standard Policy Structure

Based on industry best practices and app store requirements:

### 1. Header
- Document title (Account Deletion Policy / Data Deletion Policy)
- Effective date
- Version number
- Brief introduction

### 2. Purpose
- Why this policy exists
- Commitment to user privacy
- Scope of the policy

### 3. User Rights
- Right to request deletion
- Right to data portability (if applicable)
- Limitations and exceptions

### 4. Data Eligible for Deletion
- Specific list of data types
- Personal information
- Account data
- User-generated content
- Device data
- Usage data

### 5. Data That May Be Retained
- Legal requirements
- Regulatory obligations
- Fraud prevention
- Security requirements
- Dispute resolution
- Note: Retained data secured and used only for stated purpose

### 6. How to Request Deletion
- In-app method (if available)
- Email method
- Required information
- Identity verification

### 7. Deletion Process & Timeline
- Verification process
- Deletion steps
- Timeline (typically 7-30 days)
- Account deactivation
- Data recovery policy (usually not possible)

### 8. Impact of Deletion
- Account access loss
- Service limitations
- Ability to create new account
- Effect on subscriptions

### 9. Security of Deletion
- Methods used
- Verification
- Data backup handling
- Compliance

### 10. Changes to Policy
- Update process
- Notification method
- Effective date of changes

### 11. Contact Information
- Support email
- Physical address (if required)
- Response time

---

## Output Format

### [WARNING] File Separation Rules (CRITICAL)

**The account deletion policy must be in a separate file.**

**Do NOT combine with privacy policy or other agreements.**

**File Name**:
- `account-deletion-policy.html` / `account-deletion-policy.docx`
- Or `data-deletion-policy.html` / `data-deletion-policy.docx`

**Why separate?**
- Google Play requires dedicated Data Deletion Policy URL
- App Store requires clear access to deletion information
- Users must be able to find this policy easily
- Version tracking is clearer
- Compliance requires dedicated document

### HTML Generation
Generate well-structured HTML with:
- Clear title and effective date
- Organized sections
- Professional styling
- Contact information
- **NO emoji in the content**

### Word Conversion
Use the built-in `html2docx.py` script:
```bash
python ../scripts/html2docx.py <input.html> <output.docx>
```

---

## Example Interaction

**User**: "I need an account deletion policy for my app"

**Assistant**: "I'll help you create an account deletion policy. Let me ask some questions:

1. What is your app name?
2. What type of app is it?
3. What is the company/entity name?
4. Where is user data stored? (Cloud / Local / Hybrid)
5. If cloud, which provider?
6. Does the app work offline?
7. What personal data does your app collect?
8. What temporary/auto-deleted data exists?
9. What data MUST be retained for legal reasons?
10. How can users request deletion? (in-app / email / both)
11. What is the deletion email address?
12. What is the identity verification process?
13. What is the deletion timeline? (e.g., 7-30 days)
14. Which countries/regions will your app be available in?
15. What specific regulations apply? (GDPR, CCPA, Indian IT Act, etc.)
16. Do you need the policy in Chinese, English, or both?"

---

## Notes

- Always prioritize asking over assuming
- **App architecture and data storage questions are MANDATORY**
- Tailor content to app type and data collection
- Include all required disclosures
- Keep language clear and accessible
- Ensure legal compliance while maintaining readability
- Support both Chinese and English by default
- All outputs go through HTML to Word conversion pipeline
- **NO emoji in any output - use Chinese text labels**
- **Always run shenhe-expert after generation for compliance audit**
- All outputs can be further customized by users
