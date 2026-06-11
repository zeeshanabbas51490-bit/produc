---
name: "agreement-writer"
description: "Generate legal agreements (Privacy Policy, Terms of Service, EULA, etc.) compliant with Google Play and App Store guidelines. Supports app type adaptation and compliance checking. Invoke when user needs to write app legal documents."
---

# Agreement Writer

This sub-skill generates legal agreements for mobile applications that comply with Google Play Developer Policy and App Store Review Guidelines. Output is generated as HTML first, then converted to Word via the built-in `html2docx.py` script.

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

1. **Privacy Policy** - Required for apps that collect user data
2. **Terms of Service / Terms & Conditions** - General usage terms
3. **End User License Agreement (EULA)** - Software license terms
4. **Cookie Policy** - For apps using cookies/tracking
5. **Data Deletion Policy** - Required by app stores
6. **Children's Privacy Policy** - For apps targeting children

## Important Principles

### [CRITICAL] No Fuzzy Reasoning Allowed

**ABSOLUTELY NO assumptions, guesses, or fuzzy reasoning permitted.**

When any information is unclear, ambiguous, or not explicitly provided:
- **STOP immediately**
- **ASK the user for clarification**
- **DO NOT make up or assume any content**

**Examples of what NOT to do**:
- [WRONG] "I'll assume this is a typical social app..."
- [WRONG] "Most apps collect emails, so I'll include that..."
- [WRONG] "The app probably uses cloud storage..."
- [WRONG] "I'll add standard GDPR clauses since it might target EU..."

**What to do instead**:
- [CORRECT] "What type of app is this?"
- [CORRECT] "Does your app collect user emails?"
- [CORRECT] "Where is user data stored?"
- [CORRECT] "Which regions will your app be available in?"

**Golden Rule**: When in doubt, ASK. Never assume.

---

### [CRITICAL] Content Lock for Multi-Version Differentiation and Reference Copy Rewriting

**When user requests multiple versions of an agreement based on a reference copy, or asks to rewrite an agreement while keeping its substance:**

**Substance Lock Rules**:
- **ABSOLUTELY PROHIBITED** from changing any substantive content without explicit user confirmation:
  - What personal data is collected and how
  - Where data is stored (local / cloud / hybrid) and which providers are used
  - How data is processed, encrypted, or transferred
  - Data retention periods and deletion procedures
  - User rights (access, rectification, erasure, portability, objection)
  - Third-party services involved and what data they receive
  - Liability limitations, disclaimers, and indemnification clauses
  - Account requirements, termination conditions, and governing law
  - Any permission, feature, or architecture detail described in the reference

- **ALLOWED variations** (only with substance preserved):
  - Sentence structure and syntax
  - Legal terminology style (more formal vs. more accessible)
  - Paragraph organization and section ordering (where logically equivalent)
  - Transitional phrasing and connecting language
  - Examples and illustrative scenarios (must not contradict locked facts)

- **Mandatory STOP conditions**:
  - If user asks to "simplify" an agreement in a way that removes a right or obligation
  - If user asks to "modernize" language in a way that changes data handling meaning
  - If the reference copy contains ambiguities that affect substantive interpretation
  - In all STOP conditions, report the issue to user and ask for explicit direction

**Golden Rule for Agreement Rewriting**: Change how it is said, never what it says.

---

### 1. Never Assume - Always Ask

Before generating any agreement, you MUST ask about:

- **App Information**
  - App name
  - App type/category (social, finance, health, game, utility, etc.)
  - App description and main features

- **App Architecture and Data Storage (MANDATORY)**
  - Where is user data stored? (Cloud server / Local device only / Hybrid)
  - Cloud provider (if applicable): AWS, Google Cloud, Azure, Alibaba Cloud, self-hosted, etc.
  - Is data encrypted? At rest? In transit?
  - Does the app work offline? If yes, how is data synced?
  - Where is data processed? (On-device / Server-side / Both)
  - Is there any AI/ML processing? On-device or server-side?
  - Does the app use caching? What data is cached and for how long?
  - Does the app require an account? (Required / Optional / No account)
  - Authentication methods: Email/password, social login, phone, biometric, etc.
  - Is there multi-device sync?
  - Does the app require internet? (Always / Sometimes / Offline-first)
  - What happens without internet?

- **Data Collection**
  - What personal data is collected (name, email, phone, etc.)
  - How data is used
  - Whether data is shared with third parties
  - Data retention period
  - Can users delete their data? How?
  - Is there a data export feature?

- **Third-Party Services**
  - Analytics services (Google Analytics, Firebase, etc.)
  - Advertising networks
  - Social login providers
  - Payment processors
  - Other SDKs and APIs

- **Target Market**
  - Target countries/regions
  - App stores (Google Play, App Store, or both)
  - Language preference (Chinese, English, or both)

### 2. Compliance Requirements

Based on target regions, ensure compliance with:

- **Google Play Requirements**
  - Privacy Policy accessible from app listing
  - Data safety section accurate
  - Target audience and content ratings

- **App Store Requirements**
  - Privacy Policy link in app
  - Data collection disclosure
  - Age rating appropriate

- **GDPR** (if targeting EU)
  - Legal basis for processing
  - User rights (access, rectification, deletion, etc.)
  - Data transfer mechanisms

- **CCPA** (if targeting California)
  - Do Not Sell option
  - Data categories disclosed
  - Consumer rights

### 3. App Type Adaptation

Different app types require specific clauses:

**Social Apps**:
- User-generated content
- Social features
- Messaging and communication
- Content moderation
- Cloud storage of user posts/media

**Finance Apps**:
- Financial data handling
- Security measures
- Regulatory compliance
- Transaction records
- Server-side data processing requirements

**Health Apps**:
- Health data sensitivity
- HIPAA considerations (if applicable)
- Data encryption
- Research participation
- Local vs cloud storage of health data

**E-commerce Apps**:
- Payment information
- Order history
- Shipping details
- Return and refund policies
- Cloud-based order management

**Game Apps**:
- In-app purchases
- Age-appropriate content
- Social features
- Leaderboards and achievements
- Cloud save / local save

**Utility Apps**:
- Device permissions
- System access
- Data processing
- Offline functionality
- Local-first data storage

### 4. Architecture-Aware Content

The app's architecture directly affects agreement content:

**Cloud Storage Apps**:
- Data center locations
- Data transfer mechanisms
- Server security measures
- Data backup procedures
- Service availability disclaimers

**Local Storage Apps**:
- Data stored on device only
- No server-side processing
- Data loss risk if device is lost
- No cloud backup (unless specified)
- Data remains under user's control

**Hybrid Apps**:
- Which data is stored locally vs cloud
- Sync mechanisms
- Conflict resolution
- Offline data handling
- Data consistency guarantees

## Workflow

### Step 1: Document Type Selection

Ask user what type of agreement they need:
- Privacy Policy
- Terms of Service
- EULA
- Cookie Policy
- Data Deletion Policy
- Children's Privacy Policy
- **Multiple differentiated expression versions based on a reference agreement**
- Multiple documents

**If user wants multiple differentiated versions based on a reference agreement**:
- Collect the reference agreement
- Confirm that substance (rights, obligations, data handling, storage, permissions) must remain identical
- Determine how many expression variants are needed
- Determine desired style differences (more formal, more accessible, different legal terminology level, etc.)
- Proceed to Step 2 with reference agreement analysis

### Step 2: Information Gathering

Ask detailed questions based on document type:

**For Privacy Policy**:
```
1. What is your app name?
2. What type of app is it? (social, finance, health, game, utility, etc.)
3. Where is user data stored?
   - Cloud server? Which provider?
   - Local device only?
   - Hybrid (both cloud and local)?
4. Does the app work offline? How is data synced when back online?
5. Is data encrypted? At rest? In transit?
6. What personal data does your app collect?
   - Name, email, phone number?
   - Location data?
   - Device information?
   - Photos, videos, or files?
   - Usage analytics?
7. How do you use the collected data?
8. Do you share data with third parties? If yes, with whom?
9. What third-party services does your app use?
   - Analytics?
   - Advertising?
   - Social login?
   - Payment processing?
10. Which countries/regions will your app be available in?
11. Which app stores will you publish to?
12. What language do you need? (Chinese, English, or both)
```

**For Terms of Service**:
```
1. What is your app name?
2. What type of app is it?
3. What are the main features/services provided?
4. Where is user data stored and processed?
5. Does the app require an account? What authentication methods?
6. Are there any paid features or subscriptions?
7. What are the user responsibilities?
8. What content is prohibited?
9. What language do you need?
```

**For Multiple Differentiated Versions Based on Reference Agreement (Additional Questions)**:
```
1. Please provide the reference agreement (Privacy Policy, Terms of Service, etc.).
2. How many expression variants do you need?
3. What style differences do you want between versions? (e.g., Variant A: formal/legalistic; Variant B: plain language/accessible)
4. Confirm: The substance of the agreement — what data is collected, where it is stored, user rights, liability limits, third parties — must remain identical across all variants. Only the expression style will change. Is this correct?
5. Are there any substantive changes you want to make to the reference agreement's content? (If yes, STOP. Address substantive modifications separately with explicit user confirmation before proceeding with expression differentiation.)
6. What language do you need for each variant? (Chinese, English, or both)
```

### Step 3: Generate HTML Content

Generate the agreement as well-structured HTML with:
- Semantic HTML tags (h1, h2, h3, p, ul, li, strong, etc.)
- Professional styling
- Clear document structure
- **NO emoji in the content**

**Privacy Policy Structure**:
1. Introduction
2. Information We Collect
3. How We Use Your Information
4. **Data Storage and Processing** (cloud/local/hybrid details)
5. Information Sharing
6. Data Security
7. Your Rights
8. Children's Privacy
9. International Data Transfers
10. Changes to This Policy
11. Contact Us

**Terms of Service Structure**:
1. Acceptance of Terms
2. Description of Service
3. User Accounts
4. **Data Storage and Processing**
5. User Responsibilities
6. Prohibited Activities
7. Intellectual Property
8. Limitation of Liability
9. Termination
10. Changes to Terms
11. Contact Information

**For Multiple Differentiated Versions Based on Reference Agreement**:
1. **Extract Substance Facts**: Before writing any variant, create a locked substance summary from the reference agreement listing every data type, storage location, retention period, user right, third party, liability term, and permission.
2. **Generate Variant A**: Rewrite using the first chosen expression style. After each section, verify against the substance summary that no fact has been altered, added, or removed.
3. **Generate Variant B (and onwards)**: Rewrite using the next expression style. Verify against both the substance summary AND Variant A to ensure no accidental structural mimicry or phrase reuse.
4. **Substance Consistency Report**: For each variant, produce a brief report confirming: data types unchanged, storage unchanged, rights unchanged, third parties unchanged, liability unchanged.
5. **STOP and Escalate**: If during rewriting a substance fact becomes difficult to preserve in a new expression style (e.g., plain language obscures a legal limit), STOP rewriting that variant, report the conflict to the user, and ask for direction. Do not proceed by altering the substance.

### Step 4: Compliance Check

Add compliance notes:
- GDPR requirements (if applicable)
- CCPA requirements (if applicable)
- App store specific requirements
- Architecture-specific compliance (cloud data transfers, etc.)
- Recommended review points

### Step 5: Review and Confirm

1. Present the generated HTML content to user
2. User can preview in browser
3. Ask for confirmation or modifications
4. Make adjustments as needed

### Step 6: Convert to Word

Run the built-in conversion script:
```bash
python ../scripts/html2docx.py <input.html> <output.docx>
```

## Version Management

For agreement updates:
1. Document the version number
2. List the changes made
3. Specify the effective date
4. Provide update summary for users

## Output Format

### [WARNING] File Separation Rules (CRITICAL)

**Each agreement type MUST be in a separate file.**

**Do NOT combine multiple agreements in one document.**

**Required separate files for Agreements**:

| Agreement Type | File Name Example |
|----------------|-------------------|
| Privacy Policy | `privacy-policy.html` / `privacy-policy.docx` |
| Terms of Service | `terms-of-service.html` / `terms-of-service.docx` |
| EULA | `eula.html` / `eula.docx` |
| Cookie Policy | `cookie-policy.html` / `cookie-policy.docx` |
| Data Deletion Policy | `data-deletion-policy.html` / `data-deletion-policy.docx` |
| Children's Privacy Policy | `children-privacy-policy.html` / `children-privacy-policy.docx` |

**Example output structure**:
```
/output/
├── privacy-policy.docx
├── terms-of-service.docx
├── eula.docx
├── cookie-policy.docx
├── data-deletion-policy.docx
└── children-privacy-policy.docx
```

**Why separate files?**
- Legal documents must be individually accessible
- Users must be able to review each agreement separately
- App stores require individual policy links
- Updates can be made to specific documents
- Version tracking is clearer per document
- Compliance requires separate documents

### HTML Generation
Generate well-structured HTML with:
- Clear title and version
- Date of last update
- Organized sections with proper headings
- Professional styling
- Contact information section
- **NO emoji in the content**

### Word Conversion
Use the built-in `html2docx.py` script to convert HTML to Word:
```bash
python ../scripts/html2docx.py <input.html> <output.docx>
```

## Example Interaction

**User**: "I need a privacy policy for my app"

**Assistant**: "I'll help you create a privacy policy. Let me ask some questions:

1. What is your app name?
2. What type of app is it? (e.g., social media, finance, health, game, utility)
3. Where is user data stored? (Cloud / Local device / Hybrid)
4. If cloud, which provider? (AWS, Google Cloud, Azure, etc.)
5. Does the app work offline? If yes, how is data synced?
6. What personal data does your app collect from users?
7. How do you use this data?
8. Do you share data with any third parties?
9. Which third-party services does your app use?
10. Which countries/regions will your app be available in?
11. Will you publish to Google Play, App Store, or both?
12. Do you need the policy in Chinese, English, or both?"

## Notes

- Always prioritize asking over assuming
- **App architecture and data storage questions are MANDATORY**
- Tailor content to app type and features
- Include all required disclosures
- Keep language clear and accessible
- Ensure legal compliance while maintaining readability
- Support both Chinese and English by default
- All outputs go through HTML to Word conversion pipeline
- **NO emoji in any output - use Chinese text labels**
- All outputs can be further customized by users
