---
name: "disclaimer-writer"
description: "Generate professional disclaimer policies for various app types including financial, medical, legal, educational, and general utility apps. Tailors content to specific app functionality. Invoke when user needs to write app disclaimer or legal notice."
---

# Disclaimer Writer

This sub-skill generates professional disclaimer policies for various types of mobile applications. The disclaimer is tailored to the app's specific functionality and target audience, while complying with Google Play, App Store, and other regulatory requirements.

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

## Supported App Types

This skill supports disclaimer generation for multiple app categories:

1. **Financial/Investment Apps** - Loan calculators, EMI tools, investment trackers
2. **Medical/Health Apps** - Health tracking, fitness, medical information
3. **Legal Consultation Apps** - Legal information, document templates
4. **Educational/Academic Apps** - Learning platforms, study tools
5. **General Utility Apps** - Calculators, converters, productivity tools
6. **E-commerce Apps** - Shopping, marketplace
7. **Social Apps** - Social networks, messaging
8. **Game Apps** - Games, entertainment

## When to Use This Skill

- User explicitly requests "disclaimer"
- User requests "disclaimer policy"
- App provides calculations, estimates, or professional-adjacent information
- App needs to limit legal liability
- App targets financial, medical, legal, or educational domains
- App shows third-party content or advertisements
- Compliance review recommends adding disclaimer

## Important Principles

### [CRITICAL] No Fuzzy Reasoning Allowed

**ABSOLUTELY NO assumptions, guesses, or fuzzy reasoning permitted.**

When any information is unclear, ambiguous, or not explicitly provided:
- **STOP immediately**
- **ASK the user for clarification**
- **DO NOT make up or assume any content**

**Examples of what NOT to do**:
- [WRONG] "I'll assume this is a financial app..."
- [WRONG] "Most apps include liability disclaimers..."
- [WRONG] "I'll add a standard medical disclaimer..."
- [WRONG] "The app probably provides calculations..."

**What to do instead**:
- [CORRECT] "What is the primary function of your app?"
- [CORRECT] "Does your app provide any professional information or advice?"
- [CORRECT] "What type of calculations or content does your app provide?"
- [CORRECT] "What is your target audience?"

**Golden Rule**: When in doubt, ASK. Never assume.

---

### 1. Never Assume - Always Ask

Before generating any disclaimer, you MUST ask about:

- **App Information**
  - App name
  - App type/category
  - Primary function and purpose
  - Key features

- **App Functionality Details (MANDATORY)**
  - Does the app provide calculations, estimates, or analysis?
  - Does the app provide any professional information (financial, medical, legal, etc.)?
  - Does the app show third-party content or advertisements?
  - Does the app integrate with external APIs or services?
  - Does the app collect user data that informs the results?

- **Target Audience**
  - Who is the primary user demographic?
  - Are there any age restrictions?
  - What regions/countries will the app be available in?

- **Compliance Requirements**
  - What regulations apply to the app's domain?
  - Are there industry-specific compliance requirements?
  - What professional standards must be referenced?

- **Language Preference**
  - Chinese, English, or both
  - Tone and style preference

### 2. Content Areas (Based on App Type)

The disclaimer should cover four key areas based on app type:

**Area 1: Information for Reference Only**
- App is for informational purposes
- Results are estimates
- Users should verify with professionals
- No professional advice relationship

**Area 2: Liability Limitation**
- No guarantee of accuracy
- No liability for financial loss
- No liability for decisions made based on results
- Use at own risk

**Area 3: Third-Party Services**
- Third-party advertisements
- Third-party analytics
- External links
- Privacy practices of external providers

**Area 4: User Responsibility**
- User responsible for data accuracy
- User must verify before making commitments
- User acknowledges limitations

---

## Workflow

### Step 1: App Type Identification

Ask user what type of app the disclaimer is for:
- Financial/Investment app
- Medical/Health app
- Legal Consultation app
- Educational/Academic app
- General Utility app
- Other (specify)

### Step 2: Functionality Discussion

Discuss with the user to understand:
- What the app does specifically
- What kind of results/information it provides
- Who uses the app and for what purpose
- Any potential risks of using the app

### Step 3: Information Gathering

Ask detailed questions:

**For Financial/Investment Apps**:
```
1. What is your app name?
2. What type of financial app is it? (loan calculator, EMI tool, investment tracker, etc.)
3. What calculations or financial information does it provide?
4. Does it connect to any financial institution or service?
5. Does it provide investment advice or just calculations?
6. Who is your target audience?
7. What language do you need?
```

**For Medical/Health Apps**:
```
1. What is your app name?
2. What type of health app is it? (fitness tracker, medical info, etc.)
3. What health data does it collect or process?
4. Does it provide any medical diagnosis or treatment recommendations?
5. Does it integrate with medical devices or services?
6. Who is your target audience?
7. What language do you need?
```

**For Legal Consultation Apps**:
```
1. What is your app name?
2. What type of legal app is it? (document templates, legal info, etc.)
3. What legal information or services does it provide?
4. Does it connect users with lawyers or legal services?
5. Does it provide legal advice or just information?
6. Who is your target audience?
7. What language do you need?
```

**For Educational/Academic Apps**:
```
1. What is your app name?
2. What type of educational app is it? (language learning, test prep, etc.)
3. What educational content or services does it provide?
4. Does it provide certifications or academic credits?
5. Does it connect with educational institutions?
6. Who is your target audience?
7. What language do you need?
```

**For General Utility Apps**:
```
1. What is your app name?
2. What does your app do?
3. What calculations or transformations does it perform?
4. Does it integrate with any third-party services?
5. Does it show any advertisements?
6. Who is your target audience?
7. What language do you need?
```

### Step 4: Generate HTML Content

Generate the disclaimer as well-structured HTML with:
- Semantic HTML tags
- Professional styling
- Clear document structure
- **NO emoji in the content**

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

### Step 7: Audit with shenhe-expert

**Always run the shenhe-expert skill after generating the disclaimer** to ensure:
- Compliance with Google Play and App Store policies
- All required sections present
- No misleading or missing information

---

## Standard Disclaimer Structure

Based on the reference template (AutoFinCalc) and best practices:

### 1. General Information Only
- Purpose of the app
- Nature of the information provided
- Estimates vs actual results
- Variations from real-world outcomes

### 2. Not a Professional Service Provider
- What the app is NOT
- What the app does NOT do
- What the app does NOT provide
- Disclaimers about being a professional service

### 3. No Professional Advice
- No financial advice (if applicable)
- No medical advice (if applicable)
- No legal advice (if applicable)
- No tax advice (if applicable)
- Recommendation to consult professionals

### 4. Accuracy of Information
- No guarantee of accuracy
- Limitations of calculations
- User responsibility to verify

### 5. Limitation of Liability
- Types of damages excluded
- Use at own risk
- Indirect damages disclaimer

### 6. Third-Party Content
- Third-party advertisements
- Third-party analytics
- External content
- Privacy practices of external providers

### 7. User Responsibility
- User responsible for data accuracy
- User must verify before commitments
- User acknowledges limitations

### 8. Changes to This Disclaimer
- Right to update
- Continued use as acceptance

### 9. Contact Information
- Support email
- Response time
- Contact method

---

## App-Specific Templates

### Template 1: Financial/Investment Apps

```html
<h1>Disclaimer Policy</h1>

<h2>1. General Information Only</h2>
<p>[App Name] is a [type of financial tool] provided for informational 
purposes only. All results generated within the App are estimates based on 
the data entered by the user. Actual [loan terms/interest rates/fees/repayment 
amounts] may vary depending on the [lending institution/market conditions] and 
individual eligibility.</p>

<h2>2. Not a Financial Institution</h2>
<p>[App Name]:</p>
<ul>
    <li>Is not a bank</li>
    <li>Is not a Non-Banking Financial Company (NBFC)</li>
    <li>Does not provide loans or credit</li>
    <li>Does not guarantee [loan approval/returns]</li>
    <li>Does not act as a [lending/investment] partner</li>
</ul>
<p>We do not represent or endorse any specific financial institution unless 
explicitly stated.</p>

<h2>3. No Financial, Legal, or Tax Advice</h2>
<p>The information provided by the App does not constitute:</p>
<ul>
    <li>Financial advice</li>
    <li>Investment advice</li>
    <li>Legal advice</li>
    <li>Tax advice</li>
</ul>
<p>Users should consult a qualified [financial advisor/banker/legal professional] 
before making financial decisions.</p>

<h2>4. Accuracy of Calculations</h2>
<p>While we strive to ensure calculation accuracy, [App Name] does not 
guarantee that:</p>
<ul>
    <li>Calculations are error-free</li>
    <li>Interest formulas used by [lenders/banks] will match the App's 
    estimates</li>
    <li>Results reflect exact [lender-specific/institution-specific] 
    methodologies</li>
</ul>
<p>Users are responsible for verifying all [loan/financial] details directly 
with their financial institution.</p>

<h2>5. Limitation of Liability</h2>
<p>To the fullest extent permitted by law, [App Name] shall not be liable for:</p>
<ul>
    <li>Financial loss</li>
    <li>[Loan/Application] rejection</li>
    <li>Interest rate differences</li>
    <li>Reliance on calculated results</li>
    <li>Indirect, incidental, or consequential damages</li>
</ul>
<p>Use of the App is at your own risk.</p>

<h2>6. Third-Party Content</h2>
<p>The App may contain third-party advertisements or analytics services. 
We are not responsible for:</p>
<ul>
    <li>Content of third-party services</li>
    <li>Accuracy of external information</li>
    <li>Privacy practices of external providers</li>
</ul>
<p>Users interact with third-party services at their own discretion.</p>

<h2>7. User Responsibility</h2>
<p>By using [App Name], you acknowledge that:</p>
<ul>
    <li>You are responsible for the accuracy of the data you enter</li>
    <li>You understand that calculations are estimates</li>
    <li>You will independently verify financial information before making 
    commitments</li>
</ul>

<h2>8. Changes to This Disclaimer</h2>
<p>We may update this Disclaimer at any time. Continued use of the App after 
updates constitutes acceptance of the revised Disclaimer.</p>

<h2>9. Contact</h2>
<p>If you have any questions regarding this Disclaimer, please contact:</p>
<p>Email: [SUPPORT EMAIL]</p>
<p>Effective Date: [DATE]</p>
```

---

## Output Format

### [WARNING] File Separation Rules (CRITICAL)

**The disclaimer policy must be in a separate file.**

**Do NOT combine with privacy policy, terms of service, or other agreements.**

**File Name**:
- `disclaimer-policy.html` / `disclaimer-policy.docx`
- Or `disclaimer.html` / `disclaimer.docx`

**Why separate?**
- Legal documents must be individually accessible
- Users must be able to review the disclaimer separately
- Updates can be made to the disclaimer independently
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

**User**: "I need a disclaimer for my app"

**Assistant**: "I'll help you create a disclaimer policy. Let me ask some questions to understand your app:

1. What is your app name?
2. What does your app do? (e.g., loan calculator, fitness tracker, learning platform)
3. What kind of information or results does your app provide?
4. Does your app provide any professional information (financial, medical, legal, etc.)?
5. Does your app show advertisements or use third-party services?
6. Who is your target audience?
7. Do you need the disclaimer in Chinese, English, or both?"

---

## Notes

- Always prioritize asking over assuming
- **App functionality details are MANDATORY** - the disclaimer must be tailored to the app's specific functions
- Discuss with the user to understand the app's purpose
- Tailor content to app type (financial, medical, legal, educational, etc.)
- Include all required disclosures
- Keep language clear and accessible
- Ensure legal compliance while maintaining readability
- Support both Chinese and English by default
- All outputs go through HTML to Word conversion pipeline
- **NO emoji in any output - use Chinese text labels**
- **Always run shenhe-expert after generation for compliance audit**
- All outputs can be further customized by users
