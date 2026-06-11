---
name: "app-content-writer"
description: "Generate app-related documents including privacy policies, user agreements, app descriptions, and dialog texts compliant with Google Play and App Store guidelines. Outputs in Word format. Invoke when user needs to write app legal documents, marketing content, or UI texts."
---

# App Content Writer

This skill helps you generate various app-related documents that comply with Google Play and App Store guidelines. All outputs are generated as HTML first, then converted to Word (.docx) format via the built-in Python conversion script.

## Cross-AI Compatibility

This skill is compatible with multiple AI platforms:
- Trae IDE
- Claude (Anthropic)
- Cursor
- GitHub Copilot
- ChatGPT
- Other AI assistants that support SKILL.md format

For different AI platforms, refer to [USAGE_GUIDE.md](USAGE_GUIDE.md) for detailed instructions.

## General Requirements (MUST FOLLOW)

**All sub-skills MUST strictly follow the general requirements defined in [GENERAL_REQUIREMENTS.md](GENERAL_REQUIREMENTS.md).**

Key rules include:
- No emoji or emoticons in any output
- No fuzzy reasoning - always ask when unclear
- Mandatory questions about app architecture
- File separation for different content types
- HTML to Word conversion workflow
- Use of shenhe-expert for compliance audit

## Core Features

This skill includes **six sub-skills**:

1. **agreement-writer**: Generate legal agreements (Privacy Policy, Terms of Service, etc.)
2. **account-deletion-writer**: Generate account/data deletion policies
3. **app-intro-writer**: Generate app descriptions and promotional content
4. **dialog-writer**: Generate UI dialog texts
5. **disclaimer-writer**: Generate professional disclaimer policies tailored to app functionality
6. **shenhe-expert**: Audit and review generated documents for compliance and quality

### Complete Workflow with Audit

```
[User Request]
    ↓
[Generate Document] (agreement-writer / account-deletion-writer / app-intro-writer / dialog-writer / disclaimer-writer)
    ↓
[Audit Document] (shenhe-expert)
    ↓
[Review Audit Report]
    ↓
[Decision Point]
    ├─→ [APPROVED] → Done
    ├─→ [MODIFY] → Back to original skill → Re-audit
    └─→ [REJECTED] → Regenerate
```

**The shenhe-expert must be invoked after any document is generated to ensure compliance with Google Play and App Store policies.**

## Important Principles

### [CRITICAL] No Fuzzy Reasoning Allowed

**ABSOLUTELY NO assumptions, guesses, or fuzzy reasoning permitted.**

When any information is unclear, ambiguous, or not explicitly provided:
- **STOP immediately**
- **ASK the user for clarification**
- **DO NOT make up or assume any content**

**Examples of what NOT to do**:
- [WRONG] "I'll assume the app stores data in the cloud..."
- [WRONG] "The app probably collects user emails..."
- [WRONG] "I think this is a social app..."
- [WRONG] "Most apps like this have accounts..."

**What to do instead**:
- [CORRECT] "Where is user data stored? (Cloud / Local / Hybrid)"
- [CORRECT] "Does your app collect user emails?"
- [CORRECT] "What type of app is this?"
- [CORRECT] "Does the app require user accounts?"

**Golden Rule**: When in doubt, ASK. Never assume.

---

### [PROHIBITED] No Emoji Policy

**All generated content (SKILL.md, README.md, output documents, dialogs) MUST NOT contain:**
- Emoji (Unicode emoticons)
- Kaomoji (Japanese emoticons)
- Decorative symbols
- Special symbols used for decoration

**Use Chinese text labels instead**, for example:
- Use [CRITICAL] instead of warning symbols
- Use [APPROVED] instead of check marks
- Use [WRONG] instead of cross marks
- Use [INFO] instead of info symbols

Refer to [GENERAL_REQUIREMENTS.md](GENERAL_REQUIREMENTS.md) for the complete emoji-to-text replacement table.

---

### 1. Always Ask First - No Exceptions

Never make assumptions about:
- App type and category
- Target audience and market
- Specific features and data collection
- **App architecture and data storage** (cloud, local, hybrid, etc.)
- Language preference (prioritize Chinese and English)

**If the user's request is vague, ask clarifying questions FIRST.**

### 2. Compliance First

All documents must comply with:
- Google Play Developer Policy
- App Store Review Guidelines
- GDPR (if applicable)
- CCPA (if applicable)
- Other relevant privacy regulations

### 3. User Confirmation Required

Always confirm with user before finalizing content:
- Present generated content
- Ask for explicit approval
- Make adjustments as needed
- Only output after confirmation

### 4. [CRITICAL] Multi-Version Differentiation Rule

**When user requests multiple versions of app descriptions based on a reference copy:**

- **Same functions, different expressions**: Core features, architecture, permissions, and data handling must remain semantically identical across all versions
- **App descriptions must feel like different apps**: Each version must have distinct narrative perspective, sentence structure, rhetorical devices, vocabulary domain, and logical flow
- **Zero template reuse**: No shared opening sentences, no shared feature ordering, no shared closing structures, no shared transition phrases across versions
- **Agreement content lock**: For legal documents (Privacy Policy, Terms of Service, etc.), only expression style may vary; the substance — rights, obligations, data handling, storage methods, permissions — must remain unchanged
- **No unauthorized changes**: NEVER add, remove, or modify features, permissions, storage methods, or agreement clauses without explicit user confirmation

Refer to [GENERAL_REQUIREMENTS.md](GENERAL_REQUIREMENTS.md) Rule 9 and Rule 10 for complete requirements, and to [app-intro-writer/SKILL.md](app-intro-writer/SKILL.md) for detailed differentiation strategies and examples.

### 5. HTML to Word Output

All documents are first generated as HTML, then converted to Word (.docx) via the built-in `html2docx.py` script

### 6. File Separation - MANDATORY

**[WARNING] CRITICAL: Each content type MUST be in a separate file.**

**Do NOT combine multiple content types in one document.**

**Agreements**: Each agreement in separate file (privacy-policy.docx, terms-of-service.docx, etc.)
**App Store**: Each content type in separate file (short-description.docx, full-description.docx, etc.)
**Dialogs**: Each dialog category in separate file (permissions.docx, confirmations.docx, etc.)

### 7. Dash/Hyphen Rules for App Store Descriptions

**[WARNING] CRITICAL: Only use Em Dash (—) in Short and Full Descriptions**

| Symbol | Name | Usage |
|--------|------|-------|
| - | Hyphen | [PROHIBITED] NOT allowed |
| – | En Dash | [PROHIBITED] NOT allowed |
| — | Em Dash | [ALLOWED] ONLY allowed |
| -- | Double Hyphen | [PROHIBITED] NOT allowed |

**Example**: [CORRECT] "Track fitness — anywhere, anytime" (Em Dash)

## Mandatory App Architecture Questions

Before generating ANY content, you MUST ask and confirm the following about the app's architecture:

### Data Storage
- **Where is user data stored?** (Cloud server / Local device only / Hybrid - both cloud and local)
- **Cloud provider** (if applicable): AWS, Google Cloud, Azure, Alibaba Cloud, self-hosted, etc.
- **Is data encrypted?** At rest? In transit?
- **Does the app work offline?** If yes, how is data synced when back online?

### Data Processing
- **Where is data processed?** (On-device / Server-side / Both)
- **Is there any AI/ML processing?** If yes, on-device or server-side?
- **Does the app use caching?** What data is cached and for how long?

### Account and Authentication
- **Does the app require an account?** (Required / Optional / No account needed)
- **Authentication methods**: Email/password, social login, phone number, biometric, etc.
- **Is there multi-device sync?** How does it work?

### Network and Connectivity
- **Does the app require internet connection?** (Always / Sometimes / Offline-first)
- **What happens when there's no internet?** (Limited features / Read-only mode / Fully functional)

### Third-Party Integration
- **Does the app integrate with any third-party services?** (Analytics, ads, payment, social, etc.)
- **Does the app share data with third parties?** What data and for what purpose?

### Data Lifecycle
- **How long is user data retained?**
- **Can users delete their data?** How?
- **Is there a data export feature?**

These questions are CRITICAL because they directly affect:
- Privacy Policy content (data storage, processing, retention)
- Terms of Service (data handling, user rights)
- App store descriptions (offline capability, sync features)
- Dialog texts (sync conflicts, offline warnings, data deletion confirmations)

## Usage Workflow

### Step 1: Determine Task Type

Ask user what type of content they need:
- Legal agreements (Privacy Policy, Terms of Service, etc.)
- Account deletion policies
- App descriptions and promotional content
- UI dialog texts
- Disclaimer policies (financial, medical, legal, educational, general)
- **Multiple differentiated versions based on a reference copy**
- Multiple types

**If user wants multiple differentiated versions based on a reference copy**:
- Identify which sub-skills are involved (typically app-intro-writer for descriptions, agreement-writer for legal docs)
- Collect the reference copy from the user
- Confirm that core functions, architecture, and features must remain identical across versions
- Determine how many versions are needed and what style differences are desired
- Proceed to Step 2 with reference copy analysis

### Step 2: Gather Information

Based on task type, ask relevant questions. **Always include the App Architecture Questions above.**

**For Multiple Differentiated Versions Based on Reference Copy:**
```
1. Please provide the reference copy (existing app description, agreement, or promotional text).
2. How many differentiated versions do you need?
3. What content types need multiple versions? (app descriptions only, agreements only, or both)
4. Do you have specific style preferences for each version? (e.g., Version 1: professional/authoritative; Version 2: warm/empathetic; Version 3: minimalist/direct)
5. Should all versions target the same app stores, regions, and languages?
6. Are there any specific phrases, structures, or templates from the reference copy that you want to explicitly avoid?
7. Confirm: Core features, data storage methods, permissions, technical architecture, and agreement substance must remain identical across all versions. Only expression style and structure will vary. Is this correct?
8. Are there any substantive changes you want to make to the reference copy's functions, permissions, or agreement terms? (If yes, STOP and address these separately with explicit user confirmation before proceeding with differentiation.)
```

**For Agreements:**
- App name and type (social, finance, tool, game, etc.)
- **App architecture and data storage details (MANDATORY)**
- Data collection details
- Third-party services used
- Target regions/countries
- Language preference

**For Account Deletion Policies:**
- App name and type
- **App architecture details (cloud / local / hybrid)**
- Data collection details
- Deletion methods (in-app / email)
- Deletion timeline
- Target regions and regulations
- Language preference

**For App Descriptions:**
- App name and core features
- **App architecture details (offline capability, sync, cloud features)**
- Target audience
- Key selling points
- App store (Google Play, App Store, or both)
- Language preference

**For Dialog Texts:**
- Dialog type and purpose
- **App architecture context (sync conflicts, offline mode, cloud storage dialogs)**
- Context and user flow
- Tone and style
- Language preference

**For Disclaimer Policies:**
- App name, type, and primary function
- Professional domain (financial, medical, legal, educational, general utility)
- Specific functionality that needs disclaimer coverage (calculations, recommendations, third-party data)
- What the app is NOT (e.g., not a bank, not a doctor, not a lawyer)
- Target regions and applicable regulations
- Contact information (support email) and effective date
- Language preference

### Step 3: Generate HTML Content

Use the appropriate sub-skill to generate content as HTML with proper formatting:
- Use semantic HTML tags (h1, h2, h3, p, ul, li, strong, etc.)
- Include proper document structure
- Apply professional styling via inline CSS or embedded styles
- **DO NOT include any emoji in the content**

### Step 4: Review and Confirm

- Present HTML content to user for review (can preview in browser)
- Make adjustments based on feedback
- Get final confirmation

### Step 5: Convert to Word

Run the built-in conversion script:
```bash
python .trae/skills/app-content-writer/scripts/html2docx.py <input.html> <output.docx>
```

The script handles:
- HTML to Word conversion with proper formatting
- Heading styles (h1, h2, h3)
- Paragraph formatting
- List formatting (ordered and unordered)
- Bold, italic, and other inline styles
- Table formatting
- Professional document layout

### Step 6: Audit with shenhe-expert

**MANDATORY**: After conversion, run the shenhe-expert skill for compliance audit.

## Sub-Skills Reference

### agreement-writer

**Purpose**: Generate legal agreements compliant with app store requirements, with strict content locking for multi-version differentiation scenarios

**Supported Documents**:
- Privacy Policy
- Terms of Service / Terms & Conditions
- End User License Agreement (EULA)
- Cookie Policy
- Data Deletion Policy
- Children's Privacy Policy

**Features**:
- App type adaptation (social, finance, health, etc.)
- App architecture-aware content (cloud vs local storage, sync, offline)
- Compliance checking (GDPR, CCPA, etc.)
- Version update documentation
- Multi-language support
- **Multi-version differentiation with content lock**: When generating multiple versions of agreements based on a reference copy, only expression style and legal wording may vary; the substance — rights, obligations, data handling methods, storage locations, permissions, retention periods, liability limits — must remain semantically identical and locked

**Workflow**:
1. Ask about app type if not specified
2. **Ask about app architecture and data storage (MANDATORY)**
3. Ask about data collection and processing
4. Ask about third-party services
5. Ask about target regions
6. Ask about language preference
7. Generate appropriate clauses
8. Add compliance notes
9. Output as HTML, then convert to Word

**For Multiple Differentiated Versions Based on Reference Copy**:
1. Collect reference agreement and confirm substance lock
2. Extract all substantive facts: data storage, processing, rights, obligations, liability, retention, permissions, third parties
3. Determine how many expression variants are needed
4. For each variant, alter only: sentence structure, legal terminology style, paragraph organization, transitional phrasing
5. For each variant, preserve exactly: what data is collected, where it is stored, how long it is kept, what rights users have, what limitations apply, what third parties are involved
6. If user requests any substantive change to the reference agreement, STOP and treat it as a separate modification requiring explicit confirmation
7. Present all versions with a substance consistency report

### account-deletion-writer

**Purpose**: Generate account deletion policies and data deletion policies required by Google Play, App Store, and various regulations (GDPR, CCPA, Indian IT Act, etc.)

**Supported Documents**:
- Account Deletion Policy
- Data Deletion Policy
- Combined Account & Data Deletion Policy
- Account Deletion FAQ
- In-app Account Deletion Notice

**Features**:
- App architecture-aware (cloud, local, hybrid)
- Compliance with Google Play Data Deletion requirements
- Compliance with GDPR right to erasure
- Compliance with CCPA right to delete
- Support for multiple regional regulations
- Multi-language support

**When to Use**:
- Google Play Data Safety form completion
- GDPR/CCPA compliance
- App Store account deletion requirements
- User requests for deletion policy

**Workflow**:
1. Ask about app type if not specified
2. **Ask about app architecture and data storage (MANDATORY)**
3. Ask about data collection details
4. Ask about deletion methods (in-app / email)
5. Ask about deletion timeline
6. Ask about target regions and regulations
7. Ask about language preference
8. Generate appropriate policy
9. Output as HTML, then convert to Word
10. **Always run shenhe-expert for compliance audit**

### app-intro-writer

**Purpose**: Generate app store descriptions and promotional content, including multiple differentiated versions based on reference copies

**Supported Content**:
- App name and tagline
- Short description (80 characters for Google Play)
- Full description (Up to 4000 characters for Google Play)
- Feature highlights
- What's new / Update logs
- Keywords for ASO
- Promotional texts
- **Multiple differentiated versions based on reference copy (same functions, different expressions)**

**Key Capabilities**:
- Standard single-version generation
- **Multi-version differentiation**: When given a reference copy, generates multiple versions with distinct narrative perspectives, sentence structures, rhetorical devices, vocabulary domains, and logical flows — while strictly preserving functional facts (features, architecture, permissions, data handling)
- Deep differentiation enforcement with self-audit checklist

**Workflow**:
1. Ask about app name and core features
2. **Ask about app architecture (offline, sync, cloud features)**
3. Ask about target audience
4. Ask about unique selling points
5. Ask about app store target
6. Ask about language preference
7. Generate tailored content
8. Ensure character limits compliance
9. Output as HTML, then convert to Word

**For Multiple Differentiated Versions Based on Reference Copy**:
1. Collect reference copy and confirm functional lock (no feature/architecture changes)
2. Determine number of versions and style preferences
3. Analyze reference copy to extract all functional facts
4. Plan differentiation strategy for each version (perspective, rhetoric, structure, vocabulary)
5. Generate versions sequentially (not in parallel) to prevent template reuse
6. Apply cross-version self-audit checklist
7. Present all versions to user for review

### dialog-writer

**Purpose**: Generate UI dialog texts for various scenarios

**Supported Dialog Types**:
- System dialogs (permission requests, update prompts)
- Confirmation dialogs (delete, logout, etc.)
- Result dialogs (success, error, warning)
- Marketing dialogs (promotions, membership)
- **Architecture-related dialogs (sync conflicts, offline mode, cloud storage)**
- Custom dialogs (extensible)

**Extensibility**:
When encountering new dialog types:
1. Generate content for the new type
2. Ask user to confirm
3. If confirmed, add to skill's reference library
4. Use for future similar requests

**Workflow**:
1. Ask about dialog type and purpose
2. **Ask about app architecture context (sync, offline, cloud)**
3. Ask about context and user flow
4. Ask about tone and style
5. Ask about language preference
6. Generate appropriate text
7. Output as HTML, then convert to Word

### disclaimer-writer

**Purpose**: Generate professional disclaimer policies tailored to the app's specific functionality, compliant with Google Play and App Store guidelines.

**Supported App Types**:
- Financial/Investment Apps (loan calculators, EMI tools, investment trackers)
- Medical/Health Apps (fitness trackers, health data, medical information)
- Legal Consultation Apps (legal document templates, legal information)
- Educational/Academic Apps (learning platforms, study tools, test prep)
- General Utility Apps (calculators, converters, productivity tools)
- E-commerce, Social, and Game Apps

**Key Content Areas**:
1. **Information for Reference Only** - App is informational, results are estimates
2. **Liability Limitation** - No guarantee of accuracy, no liability for user decisions
3. **Third-Party Services** - Third-party content, ads, analytics
4. **User Responsibility** - User verifies data accuracy, acknowledges limitations

**Features**:
- Domain-specific templates (financial, medical, legal, educational, general)
- Tailored to specific app functionality
- No professional advice relationship (financial, medical, legal, etc.)
- Clear identification of what the app is NOT
- Google Play and App Store compliant
- Multi-language support

**When to Use**:
- App provides calculations, estimates, or professional-adjacent information
- App needs to limit legal liability
- App targets financial, medical, legal, or educational domains
- App shows third-party content or advertisements
- Compliance review recommends adding disclaimer

**Workflow**:
1. Ask about app type (financial, medical, legal, educational, general)
2. Discuss app's specific functionality in detail
3. Ask about key features that need disclaimer coverage
4. Ask about target regions and applicable regulations
5. Ask about contact information and effective date
6. Ask about language preference
7. Select or build the appropriate template
8. Customize content based on app's actual features
9. Generate disclaimer as HTML
10. Output as HTML, then convert to Word
11. **Always run shenhe-expert for compliance audit**

**File Output**:
- `disclaimer-policy.html` / `disclaimer-policy.docx`
- Must be in a separate file (not combined with other policies)

### shenhe-expert (Audit Expert)

**Purpose**: Audit generated documents for compliance with Google Play and App Store policies, providing detailed modification suggestions.

**NEW: Restricted Content Policy Audit** - Now includes comprehensive audit against Google Play Restricted Content Policies based on app type:
- Child Endangerment Policy
- Inappropriate Content Policy
- AI-Generated Content Policy
- Privacy & Data Safety Policy
- Health Content Policy
- Intellectual Property Policy
- Financial Services Policy
- Blockchain Content Policy
- Gambling & Illegal Activities Policy
- User-Generated Content Policy

**When to Invoke**:
- After any document is generated by agreement-writer, account-deletion-writer, app-intro-writer, dialog-writer, or disclaimer-writer
- Before submitting to app stores
- When user explicitly requests an audit

**Audit Categories**:
- Restricted Content Policy compliance  - Based on app type
- Google Play metadata compliance
- App Store (Apple) compliance
- Document type-specific requirements
- Dash/hyphen rules verification
- File separation rules verification
- Quality and clarity checks
- **No emoji policy compliance**

**Output**:
- Detailed audit report with scoring
- Specific issue locations
- Concrete modification suggestions
- Approval status (APPROVED / MODIFY REQUIRED / REJECTED)

**Workflow**:
1. Receive generated document
2. Run type-specific compliance checks
3. Check universal policies (Google Play, App Store)
4. Verify dash/hyphen and file separation rules
5. **Verify no emoji policy compliance**
6. Generate audit report with score
7. User decides: approve, modify, or reject
8. If modify, loop back to original skill
9. Re-audit until approved

**Loop Mechanism**:
The shenhe-expert works in a feedback loop with other skills:
- Original skill generates content
- shenhe-expert audits
- If issues, report back with suggestions
- Original skill fixes based on suggestions
- Re-audit until approved

## Output Format

### Step 1: Generate HTML

All documents are first generated as well-structured HTML files with:
- Semantic HTML tags
- Professional styling
- Clear document structure
- Proper headings and sections
- **NO emoji in the content**

### Step 2: Convert to Word

Use the built-in conversion script:
```bash
python .trae/skills/app-content-writer/scripts/html2docx.py <input.html> <output.docx>
```

The resulting Word document includes:
- Clear title
- Organized sections
- Professional formatting
- Ready for further editing
- **NO emoji in the content**

### Step 3: Audit Document

After conversion, run shenhe-expert for compliance audit:
- Review audit report
- Apply suggested modifications
- Re-audit until approved

## File Structure

```
app-content-writer/
├── SKILL.md (this file)
├── README.md
├── GENERAL_REQUIREMENTS.md
├── USAGE_GUIDE.md
├── agreement-writer/
│   ├── SKILL.md
│   └── ...
├── account-deletion-writer/
│   ├── SKILL.md
│   └── references/
├── app-intro-writer/
│   ├── SKILL.md
│   └── ...
├── dialog-writer/
│   ├── SKILL.md
│   └── ...
├── disclaimer-writer/
│   ├── SKILL.md
│   └── references/
│       └── disclaimer-templates.md
├── shenhe-expert/
│   ├── SKILL.md
│   └── references/
│       ├── google-play-metadata-policy.md
│       └── restricted-content/ (NEW)
│           ├── restricted-content-index.md
│           ├── 01_受限内容概述.md
│           ├── 02_儿童危害政策.md
│           ├── 03_不当内容政策.md
│           ├── 04_AI生成内容政策.md
│           ├── 05_隐私政策与数据安全.md
│           ├── 06_健康内容与服务政策.md
│           ├── 07_知识产权政策.md
│           ├── 08_金融服务政策.md
│           ├── 09_区块链内容政策.md
│           ├── 10_赌博与非法活动政策.md
│           └── 11_用户生成内容政策.md
├── references/
│   ├── privacy-policy-template.md
│   ├── terms-of-service-template.md
│   ├── app-store-description-template.md
│   ├── dialog-templates.md
│   └── reference-guide.md
└── scripts/
    ├── html2docx.py
    ├── test_input.html
    └── test_output.docx
```

## Example Usage

**User**: "I need a privacy policy for my app"

**Assistant**:
1. Ask: "What is your app name and type?"
2. **Ask: "Where is user data stored? (Cloud / Local / Hybrid)"**
3. **Ask: "Does the app work offline? How is data synced?"**
4. Ask: "What data does your app collect?"
5. Ask: "Which regions will your app be available in?"
6. Ask: "Do you need Chinese or English version?"
7. Generate privacy policy as HTML
8. Ask for confirmation
9. Convert HTML to Word via script
10. Run shenhe-expert for audit

## Notes

- Always prioritize asking over assuming
- **App architecture details are MANDATORY - never skip these questions**
- **No emoji in any output - use Chinese text labels instead**
- Keep documents clear and user-friendly
- Ensure legal compliance while maintaining readability
- Support both Chinese and English by default
- All outputs go through HTML to Word conversion pipeline
- **Always run shenhe-expert after generation**
- Compatible with multiple AI platforms
- All outputs can be further customized by users
- **NEW: Restricted Content Policy audit based on app type - automatically checks relevant policies**

## Related Documentation

- [GENERAL_REQUIREMENTS.md](GENERAL_REQUIREMENTS.md) - General rules all sub-skills must follow
- [USAGE_GUIDE.md](USAGE_GUIDE.md) - How to use this skill with different AI platforms
- [README.md](README.md) - Project overview and quick start guide
