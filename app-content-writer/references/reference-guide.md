# App Content Writer - Reference Guide

This document provides reference materials and best practices for generating app-related content.

## Table of Contents

1. [App Architecture and Data Storage](#app-architecture-and-data-storage)
2. [Legal Agreement Guidelines](#legal-agreement-guidelines)
3. [App Store Optimization](#app-store-optimization)
4. [UI/UX Writing Best Practices](#uiux-writing-best-practices)
5. [Compliance Requirements](#compliance-requirements)
6. [Output Format](#output-format)

---

## App Architecture and Data Storage

**This section is CRITICAL. Always ask about app architecture before generating any content.**

### Architecture Types

#### 1. Cloud Storage
- User data stored on remote servers
- Requires internet connection for full functionality
- Enables multi-device sync
- Examples: Google Drive, Dropbox, most social apps

**Privacy Policy Implications**:
- Must disclose server locations
- Data transfer mechanisms
- Server security measures
- Data backup procedures
- Service availability disclaimers

**App Store Description Points**:
- "Access your data from anywhere"
- "Real-time sync across devices"
- "Secure cloud storage"

**Dialog Considerations**:
- Sync conflict resolution
- Cloud storage full warnings
- Connection lost alerts
- Data restored notifications

#### 2. Local Storage Only
- All data stored on user's device
- Works fully offline
- No cloud sync
- Examples: Notes apps with local storage, offline games

**Privacy Policy Implications**:
- Clearly state data is local only
- No server-side processing
- Data loss risk if device lost
- User has full control
- No third-party data sharing (unless specified)

**App Store Description Points**:
- "Your data stays on your device"
- "Works offline"
- "Privacy-first design"
- "No account required"

**Dialog Considerations**:
- Data loss warnings
- Device storage full
- Export data options
- No sync needed messages

#### 3. Hybrid (Cloud + Local)
- Some data local, some cloud
- Offline capability with sync
- Best of both worlds
- Examples: Spotify, Google Docs offline mode

**Privacy Policy Implications**:
- Specify what's local vs cloud
- Sync mechanisms explained
- Conflict resolution policy
- Offline data handling
- Data consistency guarantees

**App Store Description Points**:
- "Works offline, syncs when online"
- "Smart sync saves battery"
- "Access anywhere, anytime"

**Dialog Considerations**:
- Sync conflict resolution
- Offline mode notifications
- Pending sync warnings
- Local vs cloud data choices

### Architecture Questions Checklist

Before generating content, ask:

**Data Storage**:
- [ ] Where is user data stored? (Cloud / Local / Hybrid)
- [ ] Cloud provider? (AWS, Google Cloud, Azure, Alibaba Cloud, self-hosted)
- [ ] Is data encrypted? At rest? In transit?
- [ ] Does the app work offline?
- [ ] How is data synced?

**Data Processing**:
- [ ] Where is data processed? (On-device / Server-side / Both)
- [ ] AI/ML processing? On-device or server-side?
- [ ] Caching? What data and for how long?

**Account & Auth**:
- [ ] Account required? (Required / Optional / No account)
- [ ] Authentication methods? (Email, social, phone, biometric)
- [ ] Multi-device sync?

**Network**:
- [ ] Internet required? (Always / Sometimes / Offline-first)
- [ ] Behavior without internet?

**Third-Party**:
- [ ] Third-party services? (Analytics, ads, payment, social)
- [ ] Data sharing with third parties?

**Data Lifecycle**:
- [ ] Data retention period?
- [ ] Can users delete data? How?
- [ ] Data export feature?

### Architecture-Specific Content Examples

#### For Cloud Apps - Privacy Policy Section
```
## Data Storage and Processing

Your data is stored on secure cloud servers operated by [Provider] 
located in [Region]. We use industry-standard encryption to protect 
your data both in transit and at rest.

- **Server Location**: [Region/Country]
- **Encryption**: AES-256 for data at rest, TLS 1.3 for data in transit
- **Backup**: Daily backups with 30-day retention
- **Uptime**: 99.9% service availability guarantee

Your data is automatically synced across all your devices when 
connected to the internet.
```

#### For Local-Only Apps - Privacy Policy Section
```
## Data Storage

All your data is stored locally on your device only. We do not 
collect, transmit, or store your personal information on any 
external servers.

- **Local Storage**: All data remains on your device
- **No Cloud Sync**: Data is not synced to cloud servers
- **Your Control**: You have complete control over your data
- **Data Deletion**: Uninstalling the app removes all data

Note: If you lose or change your device, your data will not be 
transferable unless you export it manually.
```

#### For Hybrid Apps - Privacy Policy Section
```
## Data Storage and Sync

EMIQube uses a hybrid storage approach:

**Local Storage**:
- Your preferences and settings
- Cached content for offline access
- Draft/unsynced changes

**Cloud Storage**:
- Synced documents and data
- Account information
- Shared content

**Sync Behavior**:
- Changes are synced when internet is available
- Offline changes are queued and synced automatically
- Conflicts are resolved by keeping the most recent version

You can choose which data to sync in Settings.
```

---

## Legal Agreement Guidelines

### Privacy Policy Requirements

#### Google Play Requirements
- Privacy Policy must be accessible from the app's store listing
- Must disclose data collection and usage
- Must explain data sharing with third parties
- Must be updated when data practices change
- Link must be functional and easily accessible

#### App Store Requirements
- Privacy Policy link required in app metadata
- Must clearly describe data usage
- Must be available before app submission
- Must be kept current

#### Essential Sections
1. **Introduction**
   - App name and purpose
   - Effective date
   - Contact information

2. **Information Collection**
   - Personal information (name, email, etc.)
   - Device information
   - Usage data
   - Location data (if applicable)
   - Financial data (if applicable)

3. **Data Usage**
   - Purpose of data collection
   - How data improves user experience
   - Analytics and tracking

4. **Data Sharing**
   - Third-party services
   - Service providers
   - Legal requirements

5. **Data Security**
   - Security measures
   - Data encryption
   - Access controls

6. **User Rights**
   - Access to data
   - Data correction
   - Data deletion
   - Opt-out options

7. **Children's Privacy**
   - Age restrictions
   - COPPA compliance
   - Parental controls

8. **International Transfers**
   - Cross-border data flow
   - Legal mechanisms (SCCs, etc.)

9. **Policy Updates**
   - How updates are communicated
   - User notification

10. **Contact Information**
    - Support email
    - Physical address (if required)

### Terms of Service Requirements

#### Essential Sections
1. Acceptance of Terms
2. Description of Services
3. User Accounts and Registration
4. User Responsibilities
5. Prohibited Activities
6. Intellectual Property Rights
7. Payment Terms (if applicable)
8. Limitation of Liability
9. Termination Conditions
10. Dispute Resolution
11. Changes to Terms
12. Contact Information

---

## App Store Optimization

### Google Play Store

#### Character Limits
- App name: 30 characters
- Short description: 80 characters
- Full description: 4,000 characters
- Developer name: 50 characters

#### Best Practices
- Use keywords naturally in description
- Highlight key features early
- Include social proof
- Update description regularly
- Use formatting (emojis, bullet points)

### Apple App Store

#### Character Limits
- App name: 30 characters
- Subtitle: 30 characters
- Promotional text: 170 characters
- Description: 4,000 characters
- Keywords: 100 characters (comma-separated)

#### Best Practices
- Don't repeat app name in keywords
- Use singular forms (both singular and plural are searched)
- Avoid competitor names
- Include category-specific terms
- Update keywords based on performance

### Keyword Research Tips
1. Analyze competitor keywords
2. Use keyword research tools
3. Consider user search behavior
4. Include long-tail keywords
5. Test and iterate

---

## UI/UX Writing Best Practices

### General Principles
- **Clarity**: Be clear and concise
- **Action-oriented**: Use active voice
- **User-centric**: Focus on user benefits
- **Consistent**: Maintain consistent terminology
- **Accessible**: Consider all users

### Dialog Writing Guidelines

#### Titles
- Keep short (2-5 words)
- Clearly state the topic
- Use title case

#### Messages
- Be specific about what's happening
- Explain consequences
- Avoid technical jargon
- Use complete sentences

#### Button Labels
- Use action verbs
- Be specific (not just "OK")
- Make choices distinct
- Follow platform conventions

### Error Messages
- Explain what went wrong
- Suggest how to fix it
- Avoid blaming the user
- Be constructive

### Success Messages
- Confirm what was accomplished
- Provide next steps if relevant
- Be encouraging but not over-the-top

---

## Compliance Requirements

### GDPR (European Union)

#### Key Requirements
- Lawful basis for processing
- Clear consent mechanisms
- Right to access
- Right to rectification
- Right to erasure
- Right to data portability
- Right to object
- Data breach notification

#### Privacy Policy Additions
- Legal basis for each data type
- Data retention periods
- Automated decision-making disclosure
- Cross-border transfer mechanisms

### CCPA (California)

#### Key Requirements
- Right to know what data is collected
- Right to delete personal information
- Right to opt-out of sale
- Right to non-discrimination

#### Privacy Policy Additions
- Categories of personal information
- Categories of sources
- Business or commercial purpose
- Categories of third parties
- "Do Not Sell" information

### COPPA (Children under 13)

#### Requirements
- Parental consent required
- Limited data collection
- Parental access to data
- Data deletion upon request
- Privacy Policy must be clear

### App-Specific Considerations

#### Social Apps
- User-generated content policies
- Harassment and bullying prevention
- Content moderation
- Reporting mechanisms

#### Finance Apps
- Financial data protection
- Regulatory compliance (PCI DSS, etc.)
- Fraud prevention
- Transaction security

#### Health Apps
- HIPAA compliance (if applicable)
- Sensitive data protection
- Research participation consent
- Data encryption requirements

#### E-commerce Apps
- Payment security
- Order and shipping policies
- Return and refund terms
- Customer data protection

---

## Language and Localization

### Chinese Market Considerations
- Use Simplified Chinese for mainland China
- Consider Traditional Chinese for Taiwan/Hong Kong
- Be aware of local regulations (PIPL)
- Adapt tone for local culture

### English Variations
- US English: Standard for most markets
- UK English: For British markets
- Consider cultural references

### Translation Best Practices
- Use professional translators
- Consider cultural context
- Test with native speakers
- Maintain consistent terminology
- Update all language versions together

---

## Document Formatting

### Word Document Structure
1. Title (bold, larger font)
2. Version number and date
3. Table of contents (for long documents)
4. Sections with clear headings
5. Professional formatting
6. Contact information

### Formatting Guidelines
- Use heading styles consistently
- Include page numbers
- Use bullet points for lists
- Maintain adequate spacing
- Ensure readability

---

## Quality Checklist

### Before Publishing
- [ ] All required sections included
- [ ] Character limits respected
- [ ] Links are functional
- [ ] Contact information is correct
- [ ] Language is clear and accessible
- [ ] Legal review completed
- [ ] Compliant with target regulations
- [ ] Consistent with brand voice
- [ ] Tested with target audience

### Regular Updates
- [ ] Review quarterly
- [ ] Update when practices change
- [ ] Maintain version history
- [ ] Notify users of changes
- [ ] Keep all language versions in sync

---

## Output Format

### HTML Generation

All documents are first generated as well-structured HTML files:

**HTML Structure**:
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>Document Title</title>
</head>
<body>
    <h1>Main Title</h1>
    <h2>Section Title</h2>
    <p>Paragraph content</p>
    <ul>
        <li>List item</li>
    </ul>
</body>
</html>
```

**Supported HTML Elements**:
- Headings: h1, h2, h3, h4, h5, h6
- Paragraphs: p
- Lists: ul, ol, li
- Tables: table, tr, th, td
- Inline: strong, b, em, i, u, s, a
- Other: blockquote, hr, pre, code

### Word Conversion

Use the built-in conversion script:

```bash
python .trae/skills/app-content-writer/scripts/html2docx.py <input.html> <output.docx>
```

**Script Features**:
- Converts HTML headings to Word heading styles
- Preserves inline formatting (bold, italic, etc.)
- Converts lists (ordered and unordered)
- Converts tables with proper formatting
- Supports Chinese and English fonts
- Professional document layout

**Requirements**:
```bash
pip install beautifulsoup4 python-docx lxml
```

### Output Workflow

1. **Generate HTML**: Create well-structured HTML content
2. **Preview**: User can preview HTML in browser
3. **Confirm**: Get user confirmation
4. **Convert**: Run html2docx.py script
5. **Deliver**: Provide Word document to user

### Document Styling

The conversion script applies professional styling:

**Page Setup**:
- A4 paper size
- 2.54cm top/bottom margins
- 3.18cm left/right margins

**Fonts**:
- English: Times New Roman
- Chinese: 宋体 (SimSun) for body, 黑体 (SimHei) for headings
- Code: Courier New

**Heading Sizes**:
- H1: 22pt, centered
- H2: 16pt
- H3: 14pt
- H4: 12pt
- H5: 11pt
- H6: 10pt

**Body Text**:
- Size: 11pt
- Line spacing: 1.15
- Space after: 6pt
