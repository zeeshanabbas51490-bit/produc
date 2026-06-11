---
name: "app-intro-writer"
description: "Generate app store descriptions, promotional content, and update logs. Tailors content to app features, target audience, and market. Invoke when user needs to write app marketing content or store listings."
---

# App Intro Writer

This sub-skill generates app descriptions and promotional content optimized for Google Play and App Store. Output is generated as HTML first, then converted to Word via the built-in `html2docx.py` script.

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

## Supported Content Types

1. **App Name** - Memorable and descriptive
2. **Short Description** - 80 characters for Google Play
3. **Full Description** - Up to 4000 characters for Google Play
4. **Subtitle** - 30 characters for App Store
5. **Promotional Text** - 170 characters for App Store
6. **Keywords** - For App Store Optimization (ASO)
7. **Feature Highlights** - Key features and benefits
8. **What's New** - Update logs and version notes
9. **Screenshots Captions** - For store images

## Important Principles

### [CRITICAL] No Fuzzy Reasoning Allowed

**ABSOLUTELY NO assumptions, guesses, or fuzzy reasoning permitted.**

When any information is unclear, ambiguous, or not explicitly provided:
- **STOP immediately**
- **ASK the user for clarification**
- **DO NOT make up or assume any content**

**Examples of what NOT to do**:
- [WRONG] "I'll assume the target audience is general users..."
- [WRONG] "This seems like a productivity app, so..."
- [WRONG] "Most apps like this have premium features..."
- [WRONG] "I'll write a typical app store description..."

**What to do instead**:
- [CORRECT] "Who is your target audience?"
- [CORRECT] "What type of app is this?"
- [CORRECT] "Does your app have premium features?"
- [CORRECT] "What are the main features of your app?"

**Golden Rule**: When in doubt, ASK. Never assume.

---

### 1. Never Assume - Always Ask

Before generating any content, you MUST ask about:

- **App Identity**
  - App name (or help create one)
  - App category/type
  - Core functionality

- **App Architecture and Data Storage (MANDATORY)**
  - Where is user data stored? (Cloud / Local / Hybrid)
  - Does the app work offline?
  - Is there multi-device sync?
  - Cloud provider (if applicable)
  - Is data encrypted?
  - Does the app require an account?
  - What happens without internet?

- **Target Audience**
  - Primary user demographic
  - User needs and pain points
  - Use cases and scenarios

- **Unique Selling Points**
  - Key differentiators
  - Main benefits
  - Special features
  - **Architecture-related selling points** (offline capability, cloud sync, privacy-first local storage, etc.)

- **Market Context**
  - Target app stores (Google Play, App Store, or both)
  - Competitor landscape
  - Market positioning

- **Language Preference**
  - Chinese, English, or both
  - Tone and style preference

### 2. App Store Requirements

**Google Play**:
- App name: 30 characters max
- Short description: 80 characters max
- Full description: 4000 characters max
- No promotional text (use short description)

**App Store**:
- App name: 30 characters max
- Subtitle: 30 characters max
- Promotional text: 170 characters max
- Description: 4000 characters max
- Keywords: 100 characters max, comma-separated

### 3. Dash/Hyphen Rules for App Store Descriptions

**[WARNING] CRITICAL: Only use Em Dash (—) in Short and Full Descriptions**

| Symbol | Name | Unicode | Usage |
|--------|------|---------|-------|
| - | Hyphen | U+002D | [PROHIBITED] NOT allowed in descriptions |
| – | En Dash | U+2013 | [PROHIBITED] NOT allowed in descriptions |
| — | Em Dash | U+2014 | [ALLOWED] ONLY allowed in descriptions |
| -- | Double Hyphen | U+002D U+002D | [PROHIBITED] NOT allowed in descriptions |

**Rules**:
- **Short Description**: Use only Em Dash (—) for punctuation/separation
- **Full Description**: Use only Em Dash (—) for punctuation/separation
- **Do NOT use**: Hyphen (-), En Dash (–), or Double Hyphen (--)

**Examples**:
- [CORRECT] "Track your fitness — anywhere, anytime"
- [CORRECT] "Simple — Fast — Secure — all in one app"
- [WRONG] "Track your fitness - anywhere, anytime" (Hyphen)
- [WRONG] "Track your fitness – anywhere, anytime" (En Dash)
- [WRONG] "Track your fitness -- anywhere, anytime" (Double Hyphen)

**How to type Em Dash**:
- Windows: Alt + 0151 (numeric keypad)
- Mac: Option + Shift + -
- HTML: `&mdash;` or `&#8212;`

### 4. Output File Separation Rules

**[WARNING] CRITICAL: Each content type MUST be in a separate file**

**Do NOT combine multiple content types in one document.**

**Required separate files for App Store Listing**:

| Content Type | File Name Example |
|--------------|-------------------|
| App Name | `app-name.html` / `app-name.docx` |
| Short Description | `short-description.html` / `short-description.docx` |
| Full Description | `full-description.html` / `full-description.docx` |
| Subtitle (App Store) | `subtitle.html` / `subtitle.docx` |
| Promotional Text | `promotional-text.html` / `promotional-text.docx` |
| Keywords | `keywords.html` / `keywords.docx` |
| What's New / Update Log | `whats-new.html` / `whats-new.docx` |
| Feature Highlights | `features.html` / `features.docx` |

**Example output structure**:
```
/output/
├── app-name.docx
├── short-description.docx
├── full-description.docx
├── subtitle.docx
├── promotional-text.docx
├── keywords.docx
├── whats-new.docx
└── features.docx
```

**Why separate files?**
- Easy to copy-paste into app store consoles
- Character limits can be verified per file
- Updates can be made to individual content
- Translation is easier per file
- Version control is cleaner

### 5. Content Tailoring

Tailor content based on:

**App Architecture**:
- **Cloud-based Apps**: Emphasize sync, access anywhere, real-time collaboration
- **Local-first Apps**: Highlight privacy, offline capability, speed, data control
- **Hybrid Apps**: Showcase best of both worlds, smart sync, flexible access

**App Type**:
- **Social Apps**: Emphasize connection, sharing, community
- **Productivity Apps**: Focus on efficiency, organization, time-saving
- **Entertainment Apps**: Highlight fun, engagement, content variety
- **Finance Apps**: Stress security, reliability, insights
- **Health Apps**: Focus on wellness, tracking, improvement
- **Education Apps**: Emphasize learning, progress, accessibility
- **Game Apps**: Highlight gameplay, challenges, social features
- **Utility Apps**: Focus on convenience, problem-solving, simplicity

**Target Audience**:
- **General Users**: Simple, accessible language
- **Professionals**: More technical, efficiency-focused
- **Young Users**: Engaging, fun, trendy language
- **Seniors**: Clear, simple, supportive tone

**Market**:
- **Chinese Market**: Emphasize local relevance, community
- **Global Market**: Universal appeal, cultural sensitivity
- **Specific Regions**: Localized references, cultural adaptation

## Multi-Version Differentiation Rules (Based on Reference Copy Rewriting)

**[CRITICAL] This section MUST be followed when user asks to rewrite app descriptions based on an existing reference copy (e.g., "write two different versions based on this app's copy", "rewrite this app store description with a different style").**

### Core Principle: Same Functions, Different Souls

When generating multiple versions of app descriptions and promotional texts based on a reference copy:
- **Software main functions MUST remain semantically identical** across all versions
- **App descriptions and promotional texts MUST feel like completely different apps** when read
- **Absolutely NO template reuse** across versions

### Differentiation Enforcement Rules

#### Rule 1: Zero Tolerance for Structural Similarity
- **Opening sentences**: Each version must use a completely different opening approach. If Version A starts with a question, Version B must not start with any question. If Version C starts with a scenario, Version D must start with a statement, a value proposition, or a challenge.
- **Feature ordering**: The sequence in which features are presented must differ significantly between versions. Do not merely swap two adjacent features; restructure the entire flow.
- **Closing paragraphs**: Each version must end with a different type of closing. One may use a call-to-action, another a user testimony style, another a vision statement, another a challenge to the reader.
- **Transition phrases**: Banned from reusing the same set of connecting words (e.g., "Moreover", "In addition", "What's more") across versions. Each version must develop its own transition vocabulary.

#### Rule 2: Mandatory Linguistic Reconstruction
For every version, apply at least THREE of the following reconstruction techniques:

| Technique | Requirement | Example Transformation |
|-----------|-------------|------------------------|
| Narrative Perspective Switch | Change who is "speaking" | Reference: "We help you track..." / Version A: "Your data stays organized with..." / Version B: "Imagine an assistant that tracks..." |
| Sentence Structure Inversion | Alter subject-predicate-object order | Reference: "Simple design makes it easy to use." / Version A: "Ease of use comes from a deliberately simple design." / Version B: "Because the design is simple, using it feels effortless." |
| Rhetorical Device Rotation | Use different figures of speech | Reference: Plain description / Version A: Metaphor-heavy ("Your digital vault") / Version B: Personification-heavy ("It remembers so you don't have to") |
| Length Contrast | Drastically change sentence length patterns | Reference: Mixed lengths / Version A: Short, punchy sentences only / Version B: Long, flowing, complex sentences |
| Voice Modulation | Switch between active/passive, direct/indirect | Reference: Active voice / Version A: Passive emphasis ("Data is secured by...") / Version B: Direct address ("You secure your data with...") |
| Vocabulary Domain Shift | Draw words from different semantic fields | Reference: Tech vocabulary / Version A: Nature vocabulary ("grow", "root", "branch") / Version B: Artisan vocabulary ("craft", "forge", "polish") |
| Logical Flow Alteration | Change how ideas connect | Reference: Problem -> Solution -> Benefit / Version A: Benefit -> Proof -> Problem reminder / Version B: Scenario -> Emotional peak -> Rational confirmation |

#### Rule 3: Functional Content Lock
- **NEVER alter** what features exist, how they work, what permissions are required, how data is stored, or what technical architecture is used
- **NEVER add features** not mentioned in the reference copy
- **NEVER remove features** present in the reference copy
- **NEVER change** offline/online behavior, cloud provider, encryption status, account requirements, or any architecture detail
- If the reference copy is ambiguous about a feature, ASK the user instead of inventing

#### Rule 4: Cross-Version Self-Audit Checklist

Before presenting multiple versions to the user, verify:
- [检查] Do all versions describe the exact same set of core features?
- [检查] Do all versions convey the same technical capabilities (offline, sync, cloud, etc.)?
- [检查] If I swap the app names between two versions, would they still make sense for their new name? (If yes, they are not differentiated enough.)
- [检查] Are there any three consecutive sentences across two versions that share the same grammatical structure?
- [检查] Do the versions use different emotional tones?
- [检查] Would a casual reader think these are descriptions of competing apps rather than the same app?
- [检查] Have I reused any paragraph templates (Hook -> Features -> CTA) verbatim?

If any check fails, regenerate the failing version(s).

### Examples of Differentiated Rewriting

**Reference Copy (Original)**:
"PhotoVault is a secure photo storage app. We use military-grade encryption to protect your pictures. Your photos are stored locally on your device, so only you can access them. Organize albums with simple drag-and-drop. Backup to cloud is optional."

**Version A (Authority/Professional Style)**:
"Privacy demands more than promises. PhotoVault anchors your visual memories directly on your device, shielded by encryption standards trusted by security professionals. Classification happens through an intuitive drag-and-drop interface. For those who want redundancy, cloud backup remains entirely at your discretion."

**Version B (Companion/Empathetic Style)**:
"Some moments belong only to you. PhotoVault understands this. Every picture stays where it should — right on your phone, locked away from prying eyes. Creating albums feels as natural as rearranging prints on a table. And if you ever want a copy floating safely in the cloud, the choice is always yours."

**Version C (Minimalist/Direct Style)**:
"Your photos. Your device. Zero compromise. PhotoVault skips the cloud by default, keeping images under your thumb with robust local encryption. Album organization is drag-and-drop simple. Cloud backup? Available, but never assumed."

**Analysis**: All three versions convey identical functional information (local storage, encryption, album drag-and-drop, optional cloud backup), yet each feels like a product from a different company.

## Workflow

### Step 1: Content Type Selection

Ask user what content they need:
- Complete app store listing
- App name and tagline
- Short and full descriptions
- Keywords for ASO
- Update log / What's new
- Promotional text
- Specific content type
- **Multiple differentiated versions based on a reference copy**

**If user wants multiple versions based on reference copy**:
- Ask for the reference copy (app description, promotional text, or existing store listing)
- Ask how many versions they need
- Ask what styles or tones they want for each version (if they have preferences)
- Confirm that core functions, architecture, and features must remain identical
- Proceed to Step 2 with reference copy analysis

### Step 2: Information Gathering

Ask detailed questions:

**For App Store Listing**:
```
1. What is your app name? (or would you like help creating one?)
2. What type/category is your app?
3. What are the main features of your app?
4. Where is user data stored? (Cloud / Local / Hybrid)
5. Does the app work offline?
6. Is there multi-device sync?
7. Who is your target audience?
8. What problem does your app solve?
9. What makes your app unique compared to others?
10. What are the key benefits for users?
11. Which app stores will you publish to? (Google Play, App Store, or both)
12. What tone do you prefer? (professional, friendly, playful, etc.)
13. What language do you need? (Chinese, English, or both)
```

**For Multiple Versions Based on Reference Copy (Additional Questions)**:
```
1. Please provide the reference copy (existing app description or promotional text).
2. How many different versions do you need?
3. Do you have specific style preferences for each version? (e.g., Version 1: professional/technical; Version 2: warm/empathetic)
4. Should all versions target the same app stores and languages?
5. Are there any specific phrases, structures, or approaches from the reference copy that you explicitly want to avoid in the new versions?
6. Confirm: The core features, data storage method, permissions, and technical architecture described in the reference copy must remain unchanged across all versions — only the expression style and structure will vary. Is this correct?
```

**For Update Log**:
```
1. What version is this update?
2. What new features were added?
3. What bugs were fixed?
4. What improvements were made?
5. Are there any breaking changes?
6. Any architecture changes? (new cloud features, offline improvements, etc.)
7. What language do you need?
```

### Step 3: Generate HTML Content

Generate appropriate content as well-structured HTML:

**App Name Guidelines**:
- Memorable and easy to spell
- Reflects app's purpose
- Avoid trademark issues
- Consider ASO keywords

**Short Description**:
- Most important benefit
- Action-oriented
- Compelling and clear
- Within character limit

**Full Description Structure**:
1. Hook - Opening line that grabs attention
2. Value Proposition - Main benefits
3. Features - Key features with descriptions
4. **Architecture Highlights** - Offline capability, cloud sync, privacy features
5. Use Cases - How people use the app
6. Social Proof - Ratings, downloads, testimonials
7. Call to Action - Encourage download

**Keywords Strategy**:
- Most relevant search terms
- Include category keywords
- Consider competitor keywords
- Avoid app name (already indexed)
- Comma-separated, no spaces

**For Multiple Versions Based on Reference Copy**:
1. **Analyze Reference Copy First**: Extract all functional facts (features, architecture, permissions, storage, data handling) from the reference copy. Lock these facts — they cannot be altered.
2. **Plan Differentiation Strategy**: Before writing, decide for each version:
   - Which narrative perspective to use
   - Which rhetorical devices to employ
   - Which sentence length pattern to follow
   - Which vocabulary domain to draw from
   - Which logical flow structure to adopt
   - Ensure no two versions share the same strategy combination
3. **Generate Sequentially, Not in Parallel**: Complete Version A fully before starting Version B. This prevents unconscious template reuse.
4. **After Each Version, Review Against Previous Versions**: Check for accidental structural similarities, repeated phrases, or reused transitions.
5. **Apply Self-Audit Checklist**: Use the checklist in the "Multi-Version Differentiation Rules" section before presenting to user.

### Step 4: Optimization

Optimize content for:
- Character limits
- Keyword placement
- Readability
- Conversion
- Cultural relevance
- Architecture-related selling points

### Step 5: Review and Confirm

1. Present HTML content to user
2. Show character counts
3. Ask for confirmation or modifications
4. Make adjustments as needed

### Step 6: Convert to Word

Run the built-in conversion script:
```bash
python ../scripts/html2docx.py <input.html> <output.docx>
```

## Update Log Templates

**Major Update**:
```
Version X.X.0 - [Update Name]

NEW FEATURES:
- [New feature 1]
- [New feature 2]

IMPROVEMENTS:
- [Improvement 1]
- [Improvement 2]

BUG FIXES:
- [Bug fix 1]
- [Bug fix 2]

CLOUD AND SYNC (if applicable):
- [Cloud/sync improvement]

Thank you for using [App Name]!
```

**Minor Update**:
```
Version X.X.X

IMPROVEMENTS:
- [Improvement 1]
- [Improvement 2]

BUG FIXES:
- [Bug fix 1]

We're constantly improving [App Name] for you!
```

## ASO Best Practices

**Keywords**:
- Use all available characters
- Prioritize high-volume, low-competition keywords
- Include synonyms and variations
- Consider user search behavior
- Update based on performance

**Description**:
- Put most important information first
- Use bullet points for features
- Include social proof
- Add call to action
- Update regularly

**Visual Elements**:
- Screenshot captions should be concise
- Highlight key features in screenshots
- Use consistent branding
- Show the app in action

## Example Interaction

**User**: "I need app store descriptions for my app"

**Assistant**: "I'll help you create compelling app store descriptions. Let me ask some questions:

1. What is your app name?
2. What type of app is it?
3. What are the main features?
4. Where is user data stored? (Cloud / Local / Hybrid)
5. Does the app work offline?
6. Is there multi-device sync?
7. Who is your target audience?
8. What makes your app unique?
9. What are the top 3 benefits for users?
10. Will you publish to Google Play, App Store, or both?
11. What tone do you want? (professional, friendly, playful)
12. Do you need the content in Chinese, English, or both?"

## Output Format

### HTML Generation
Generate well-structured HTML with:
- Content type clearly labeled
- Character counts noted
- Organized by app store (if both)
- Professional styling
- Ready to preview
- **NO emoji in the content**

### Word Conversion
Use the built-in `html2docx.py` script:
```bash
python ../scripts/html2docx.py <input.html> <output.docx>
```

## Notes

- Always prioritize asking over assuming
- **App architecture details are MANDATORY**
- Tailor content to app type and audience
- Stay within character limits
- Optimize for conversion
- Consider cultural nuances
- Support both Chinese and English by default
- All outputs go through HTML to Word conversion pipeline
- **NO emoji in any output - use Chinese text labels**
- All outputs can be further customized by users
