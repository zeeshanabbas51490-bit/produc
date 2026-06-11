# App Content Writer Skill

A comprehensive skill for generating app-related documents that comply with Google Play and App Store guidelines. Compatible with multiple AI platforms (Trae IDE, Claude, Cursor, GitHub Copilot, ChatGPT, etc.).

## 简介 (Introduction)

This skill helps you generate various app-related documents including:

1. **Legal Agreements** - Privacy Policy, Terms of Service, EULA, Cookie Policy, Children's Privacy Policy
2. **Account Deletion Policies** - Required by Google Play and various regulations (GDPR, CCPA, Indian IT Act, etc.)
3. **App Store Descriptions** - Short description, full description, keywords, promotional text
4. **UI Dialog Texts** - Permission requests, confirmations, success/error messages, marketing dialogs
5. **Disclaimer Policies** - Professional disclaimers tailored to app functionality (financial, medical, legal, educational, etc.)
6. **Compliance Audits** - Quality and compliance review of generated documents

All documents are first generated as HTML, then converted to Word (.docx) format via the built-in Python script.

## 核心特性 (Key Features)

- **No Emoji Policy**: All outputs are emoji-free, using Chinese text labels instead
- **No Fuzzy Reasoning**: Always asks for clarification when information is unclear
- **Mandatory Architecture Questions**: Always asks about app architecture (cloud/local/hybrid) before generating content
- **File Separation**: Each content type is generated in a separate file
- **HTML to Word Conversion**: Built-in Python script for high-quality document conversion
- **Multi-AI Compatible**: Works with Trae, Claude, Cursor, GitHub Copilot, ChatGPT, and more
- **Multi-language Support**: Chinese and English content support

## 快速开始 (Quick Start)

### 1. Installation

#### For Trae IDE

Place the entire `app-content-writer` folder under `.trae/skills/`:

```
your-project/
├── .trae/
│   └── skills/
│       └── app-content-writer/
│           ├── SKILL.md
│           ├── README.md
│           ├── GENERAL_REQUIREMENTS.md
│           ├── USAGE_GUIDE.md
│           ├── agreement-writer/
│           ├── account-deletion-writer/
│           ├── app-intro-writer/
│           ├── dialog-writer/
│           ├── disclaimer-writer/
│           ├── shenhe-expert/
│           ├── references/
│           └── scripts/
```

#### For Claude (Anthropic)

Upload the SKILL.md and reference files as part of your project knowledge or include in system prompt.

#### For Cursor / GitHub Copilot

Place the `app-content-writer` folder in your project root and reference SKILL.md in your custom instructions.

#### For ChatGPT

Upload the SKILL.md files as custom GPT knowledge base or reference them in conversation.

For detailed platform-specific instructions, see [USAGE_GUIDE.md](USAGE_GUIDE.md).

### 2. Install Python Dependencies

```bash
pip install beautifulsoup4 python-docx lxml
```

### 3. Basic Usage

**Generate a Privacy Policy**:

1. Ask the AI: "I need a privacy policy for my app"
2. The AI will ask about:
   - App name and type
   - **App architecture (cloud/local/hybrid) - MANDATORY**
   - Data collection details
   - Target markets
   - Language preference
3. The AI generates HTML content
4. User reviews and confirms
5. Run conversion script:
   ```bash
   python .trae/skills/app-content-writer/scripts/html2docx.py privacy-policy.html privacy-policy.docx
   ```
6. AI uses `shenhe-expert` for compliance audit
7. Iterate if needed until approved

## Sub-Skills

| Sub-Skill | Description | Use Case |
|-----------|-------------|----------|
| `agreement-writer` | Generate legal agreements | Privacy Policy, ToS, EULA, etc. |
| `account-deletion-writer` | Generate account/data deletion policies | Google Play Data Deletion, GDPR compliance |
| `app-intro-writer` | Generate app store descriptions | Short description, full description, keywords |
| `dialog-writer` | Generate UI dialog texts | Permissions, confirmations, alerts, marketing |
| `disclaimer-writer` | Generate disclaimer policies tailored to app functionality | Financial, medical, legal, educational, general utility apps |
| `shenhe-expert` | Audit and review documents | Compliance check, quality review |

## File Structure

```
app-content-writer/
├── SKILL.md                          # Main skill file
├── README.md                         # This file
├── GENERAL_REQUIREMENTS.md           # General rules (no emoji, no fuzzy reasoning, etc.)
├── USAGE_GUIDE.md                    # Platform-specific usage instructions
├── agreement-writer/
│   ├── SKILL.md
│   └── ...
├── account-deletion-writer/
│   ├── SKILL.md
│   └── references/
│       └── account-deletion-template.md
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
│       └── google-play-metadata-policy.md
├── references/
│   ├── privacy-policy-template.md
│   ├── terms-of-service-template.md
│   ├── app-store-description-template.md
│   ├── dialog-templates.md
│   └── reference-guide.md
└── scripts/
    ├── html2docx.py                  # HTML to Word conversion script
    ├── test_input.html               # Test HTML file
    └── test_output.docx              # Test Word output
```

## Core Rules

### 1. No Emoji Policy

**All generated content (SKILL.md, README.md, output documents, dialogs) MUST NOT contain:**
- Emoji (Unicode emoticons)
- Kaomoji (Japanese emoticons)
- Decorative symbols
- Special symbols used for decoration

**Use Chinese text labels instead**. See [GENERAL_REQUIREMENTS.md](GENERAL_REQUIREMENTS.md) for the complete replacement table.

### 2. No Fuzzy Reasoning

**Always ask the user when information is unclear.** Never make assumptions, guesses, or inferences.

### 3. Mandatory Architecture Questions

Before generating any content, you MUST ask about:
- Data storage (cloud/local/hybrid)
- Cloud provider (if applicable)
- Data encryption
- Offline capability
- Data sync
- Account requirements
- Authentication methods
- Multi-device sync
- Network requirements
- Data retention
- Data deletion methods
- Third-party services

### 4. File Separation

Each content type must be in a separate file. Do not combine multiple content types in one document.

### 5. Dash/Hyphen Rules (App Store)

For app store descriptions, use ONLY Em Dash (—). Do not use Hyphen (-), En Dash (–), or Double Hyphen (--).

### 6. HTML to Word Conversion

All documents are first generated as HTML, then converted to Word (.docx) via the built-in `html2docx.py` script.

### 7. Always Use shenhe-expert

After generating any document, always run the `shenhe-expert` skill for compliance audit.

## Workflow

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

## Example Interactions

### Generate Privacy Policy

**User**: "I need a privacy policy for my app"

**AI**:
1. Asks: "What is your app name and type?"
2. **Asks: "Where is user data stored? (Cloud / Local / Hybrid)"**
3. **Asks: "Does the app work offline? How is data synced?"**
4. Asks: "What data does your app collect?"
5. Asks: "Which regions will your app be available in?"
6. Asks: "Do you need Chinese or English version?"
7. Generates privacy policy as HTML
8. Asks for confirmation
9. Converts HTML to Word
10. Runs shenhe-expert for audit

### Generate Account Deletion Policy

**User**: "I need an account deletion policy for my app"

**AI**:
1. Asks about app name, type, and entity name
2. **Asks about app architecture (cloud/local/hybrid)**
3. Asks about data collection and retention
4. Asks about deletion methods (in-app/email)
5. Asks about deletion timeline
6. Asks about target regions and regulations
7. Generates policy as HTML
8. Converts to Word
9. Runs shenhe-expert for audit

### Generate App Store Description

**User**: "I need app store descriptions for my app"

**AI**:
1. Asks about app name, type, and core features
2. **Asks about app architecture (cloud/local/hybrid)**
3. Asks about target audience and unique selling points
4. Asks about target app stores
5. Asks about language preference
6. Generates separate files for each content type
7. Converts to Word
8. Runs shenhe-expert for audit

### Generate Disclaimer Policy

**User**: "I need a disclaimer for my financial calculator app"

**AI**:
1. Asks about app name, type, and core functionality (loan calculator, investment tracker, etc.)
2. Asks which professional domain the disclaimer is for (financial, medical, legal, educational, or general)
3. Asks about key features that need disclaimer coverage (calculations, recommendations, third-party data, etc.)
4. Asks about target regions and regulations
5. Asks about contact information and effective date
6. Asks about language preference
7. Generates domain-specific disclaimer as HTML (e.g., financial disclaimer covers no-financial-advice, accuracy of calculations, liability limitation, etc.)
8. Asks for confirmation
9. Converts HTML to Word
10. Runs shenhe-expert for audit

## Contributing

When contributing to this skill, please ensure:
- **No emoji** in any added content
- **No fuzzy reasoning** in any instructions
- **Mandatory architecture questions** are preserved
- **File separation** rules are followed
- **Dash/hyphen rules** are maintained
- **shenhe-expert audit** is included in workflows

## License

This skill is open source and available for use and modification.

## Support

For questions or issues, please refer to:
- [USAGE_GUIDE.md](USAGE_GUIDE.md) - Platform-specific instructions
- [GENERAL_REQUIREMENTS.md](GENERAL_REQUIREMENTS.md) - General rules
- Individual SKILL.md files in each sub-skill folder
