---
name: "dialog-writer"
description: "Generate UI dialog texts for various scenarios including permissions, confirmations, alerts, and marketing. Supports extensible dialog types. Invoke when user needs to write app UI dialog or popup content."
---

# Dialog Writer

This sub-skill generates UI dialog texts for mobile applications, covering various scenarios and supporting extensibility for new dialog types. Output is generated as HTML first, then converted to Word via the built-in `html2docx.py` script.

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

## Supported Dialog Types

### 1. System Dialogs

**Permission Requests**:
- Camera permission
- Photo library permission
- Location permission
- Microphone permission
- Contacts permission
- Notification permission
- Storage permission
- Bluetooth permission

**System Alerts**:
- Update available
- Force update required
- Maintenance notice
- Network error
- Storage full
- Low battery warning

### 2. Confirmation Dialogs

**Destructive Actions**:
- Delete item
- Remove account
- Clear data/cache
- Logout
- Cancel subscription

**Important Decisions**:
- Save changes
- Discard changes
- Override settings
- Proceed with action

### 3. Result Dialogs

**Success Messages**:
- Operation completed
- Item saved
- Upload successful
- Payment processed
- Account created

**Error Messages**:
- Operation failed
- Invalid input
- Connection error
- Permission denied
- Feature unavailable

**Warning Messages**:
- Unsaved changes
- Limited functionality
- Potential issues
- Recommendations

### 4. Marketing Dialogs

**Promotions**:
- Special offers
- Limited-time deals
- Discount coupons
- Referral programs

**Membership**:
- Premium upgrade
- Subscription benefits
- Trial offer
- Feature unlock

**Engagement**:
- Rate the app
- Share with friends
- Enable notifications
- Complete profile

### 5. Architecture-Related Dialogs

**Cloud/Sync Dialogs**:
- Sync conflict resolution
- Cloud storage full
- Sync in progress
- Data restored from cloud
- Cloud connection lost

**Offline Dialogs**:
- Offline mode activated
- Feature unavailable offline
- Data will sync when online
- Offline changes pending sync

**Data Management Dialogs**:
- Local data vs cloud data
- Data migration (local to cloud)
- Clear local cache
- Download data for offline use
- Data export confirmation

### 6. Custom Dialogs

Extensible for any new dialog type encountered.

## Important Principles

### [CRITICAL] No Fuzzy Reasoning Allowed

**ABSOLUTELY NO assumptions, guesses, or fuzzy reasoning permitted.**

When any information is unclear, ambiguous, or not explicitly provided:
- **STOP immediately**
- **ASK the user for clarification**
- **DO NOT make up or assume any content**

**Examples of what NOT to do**:
- [WRONG] "I'll assume this is a delete confirmation dialog..."
- [WRONG] "Most apps show a success message like this..."
- [WRONG] "This is probably for a social app, so..."
- [WRONG] "I'll use a standard warning tone..."

**What to do instead**:
- [CORRECT] "What type of dialog is this?"
- [CORRECT] "What message do you want to show?"
- [CORRECT] "What type of app is this for?"
- [CORRECT] "What tone do you want? (formal, friendly, urgent)"

**Golden Rule**: When in doubt, ASK. Never assume.

---

### 1. Never Assume - Always Ask

Before generating any dialog text, you MUST ask about:

- **Dialog Purpose**
  - What is the dialog for?
  - What action is being taken?
  - What information needs to be conveyed?

- **App Architecture Context (MANDATORY)**
  - Where is user data stored? (Cloud / Local / Hybrid)
  - Does the app work offline?
  - Is there multi-device sync?
  - What happens when there's no internet?
  - Are there sync conflicts possible?
  - Is data cached locally?

- **Context**
  - Where in the app does this appear?
  - What led to this dialog?
  - What happens after user response?

- **User Flow**
  - What are the possible actions?
  - What is the default/recommended action?
  - Can user dismiss the dialog?

- **Tone and Style**
  - Formal or casual?
  - Urgent or informational?
  - Friendly or professional?

- **Language Preference**
  - Chinese, English, or both

### 2. Dialog Best Practices

**Clarity**:
- Clear and concise message
- Obvious action buttons
- No ambiguity in options

**User-Friendly**:
- Polite and respectful tone
- Avoid technical jargon
- Explain consequences

**Accessibility**:
- Screen reader friendly
- Clear button labels
- Logical focus order

**Platform Guidelines**:
- Follow iOS Human Interface Guidelines
- Follow Android Material Design
- Appropriate button placement

### 3. Extensibility Mechanism

When encountering new dialog types:

1. **Generate Content**: Create appropriate text for the new type
2. **User Confirmation**: Ask user to confirm the content
3. **Add to Library**: If confirmed, save as new reference type
4. **Future Reference**: Use for similar requests

This allows the skill to learn and expand its capabilities.

## Workflow

### Step 1: Dialog Type Identification

Ask user what type of dialog they need:
- Permission request
- Confirmation dialog
- Success/error message
- Marketing/promotion
- **Cloud/sync related**
- **Offline related**
- **Data management**
- Custom type

### Step 2: Information Gathering

Ask detailed questions based on dialog type:

**For Permission Requests**:
```
1. What permission are you requesting?
2. Why do you need this permission?
3. How will it enhance the user experience?
4. Is this permission required or optional?
5. What happens if user denies?
6. Where will the data from this permission be stored? (Local / Cloud)
7. What language do you need?
```

**For Confirmation Dialogs**:
```
1. What action is being confirmed?
2. Is this action destructive (irreversible)?
3. What are the consequences?
4. What are the button options?
5. Which option is recommended/safe?
6. Will this affect local data, cloud data, or both?
7. If cloud: is there a grace period before permanent deletion?
8. What language do you need?
```

**For Result Dialogs**:
```
1. What operation just completed/failed?
2. Is this success, error, or warning?
3. What should user do next?
4. Can user dismiss or need to take action?
5. Is this related to sync, offline mode, or cloud storage?
6. What language do you need?
```

**For Marketing Dialogs**:
```
1. What are you promoting?
2. What are the benefits for user?
3. What is the call to action?
4. Is there a time limit or urgency?
5. How should user respond?
6. What language do you need?
```

**For Architecture-Related Dialogs**:
```
1. What is the specific scenario? (sync conflict, offline mode, cloud full, etc.)
2. What are the user's options?
3. What is the recommended action?
4. What are the consequences of each option?
5. How does the app's architecture affect this dialog?
   - Cloud-only: Data may be inaccessible offline
   - Local-only: Data at risk if device lost
   - Hybrid: Sync conflicts possible
6. What language do you need?
```

### Step 3: Generate HTML Content

Generate appropriate dialog text as well-structured HTML:

**Dialog Structure**:
- Title (optional but recommended)
- Message (clear and concise)
- Actions (button labels)

**Button Labels**:
- Primary action (affirmative)
- Secondary action (negative/dismiss)
- Tertiary action (optional alternative)

### Step 4: Review and Extensibility Check

1. Present HTML content to user
2. Ask for confirmation
3. If new type, ask if should be saved for future reference
4. Make adjustments as needed

### Step 5: Convert to Word

Run the built-in conversion script:
```bash
python ../scripts/html2docx.py <input.html> <output.docx>
```

## Dialog Templates

### Permission Request

**Camera Permission**:
```
Title: [App Name] would like to access your camera
Message: This allows you to take photos and videos to [specific use case].
Actions: [Don't Allow] [OK]
```

**Location Permission**:
```
Title: [App Name] would like to access your location
Message: This helps us [specific benefit]. Your location is only used when [usage context].
Actions: [Don't Allow] [Allow]
```

### Confirmation Dialogs

**Delete Item**:
```
Title: Delete [Item Name]?
Message: This action cannot be undone. [Item Name] will be permanently removed.
Actions: [Cancel] [Delete]
```

**Logout**:
```
Title: Log out of [App Name]?
Message: You will need to sign in again to access your account.
Actions: [Cancel] [Log Out]
```

**Clear Cache**:
```
Title: Clear cache?
Message: This will free up [X MB] of storage. Your data will not be affected.
Actions: [Cancel] [Clear]
```

### Architecture-Related Dialogs

**Sync Conflict**:
```
Title: Sync Conflict
Message: This item was modified on another device. Which version would you like to keep?
Actions: [Keep Local] [Keep Remote] [Keep Both]
```

**Offline Mode**:
```
Title: You're Offline
Message: Some features may be limited. Your changes will sync when you're back online.
Actions: [OK]
```

**Cloud Storage Full**:
```
Title: Cloud Storage Full
Message: Your cloud storage is full. Free up space or upgrade your plan to continue syncing.
Actions: [Manage Storage] [Upgrade]
```

**Data Migration**:
```
Title: Save to Cloud?
Message: Would you like to save your data to the cloud? This lets you access it from any device.
Actions: [Keep Local Only] [Save to Cloud]
```

**Sync in Progress**:
```
Title: Syncing...
Message: Your data is being synced. Please don't close the app.
Actions: [Cancel Sync]
```

**Offline Changes Pending**:
```
Title: Unsynced Changes
Message: You have [X] changes that haven't been synced yet. Sync now to avoid data loss.
Actions: [Later] [Sync Now]
```

### Result Dialogs

**Success**:
```
Title: Success!
Message: [Action] completed successfully.
Actions: [OK] or [Continue]
```

**Error**:
```
Title: Unable to [Action]
Message: [Reason]. Please [suggested solution].
Actions: [Cancel] [Retry]
```

**Warning**:
```
Title: Unsaved Changes
Message: You have unsaved changes. Leaving now will discard them.
Actions: [Discard] [Save] [Cancel]
```

### Marketing Dialogs

**Premium Upgrade**:
```
Title: Unlock Premium Features
Message: Get unlimited access to [features]. Enjoy [benefits].
Actions: [Maybe Later] [Upgrade Now]
```

**Rate App**:
```
Title: Enjoying [App Name]?
Message: We'd love to hear your feedback! Rating us takes just a minute.
Actions: [No Thanks] [Rate Now]
```

## Platform Considerations

**iOS**:
- Destructive actions in red
- Cancel button on left
- Affirmative action on right
- Use "OK" not "Okay"

**Android**:
- Destructive actions clearly labeled
- Dismiss action optional (can tap outside)
- Affirmative action prominent
- Consider snackbar for minor messages

## Extensibility Example

**Scenario**: User needs a "sync conflict" dialog

**Process**:
1. Generate appropriate content:
   ```
   Title: Sync Conflict
   Message: This item was modified on another device. Which version would you like to keep?
   Actions: [Keep Local] [Keep Remote] [Keep Both]
   ```

2. Ask user: "Is this content appropriate for your sync conflict dialog?"

3. If confirmed: "Would you like me to remember this dialog type for future use?"

4. If yes: Add "Sync Conflict" to supported dialog types

## Example Interaction

**User**: "I need a dialog for when users try to delete their account"

**Assistant**: "I'll help you create a delete account dialog. Let me ask some questions:

1. What is your app name?
2. Are there any consequences user should know about? (e.g., data loss, subscription cancellation)
3. Is there a grace period or immediate deletion?
4. Should there be an option to deactivate instead?
5. Where is user data stored? (Cloud / Local / Hybrid)
6. If cloud: will data be deleted from all devices or just this one?
7. What tone do you want? (serious, neutral, or friendly)
8. Do you need the text in Chinese, English, or both?"

## Output Format

### [WARNING] File Separation Rules (CRITICAL)

**Each dialog type MUST be in a separate file.**

**Do NOT combine multiple dialogs in one document.**

**Required separate files for Dialogs**:

| Dialog Type | File Name Example |
|-------------|-------------------|
| Permission Requests | `permissions.html` / `permissions.docx` |
| Confirmation Dialogs | `confirmations.html` / `confirmations.docx` |
| Success Messages | `success-messages.html` / `success-messages.docx` |
| Error Messages | `error-messages.html` / `error-messages.docx` |
| Warning Messages | `warning-messages.html` / `warning-messages.docx` |
| Marketing Dialogs | `marketing-dialogs.html` / `marketing-dialogs.docx` |
| Sync/Cloud Dialogs | `sync-dialogs.html` / `sync-dialogs.docx` |
| Offline Dialogs | `offline-dialogs.html` / `offline-dialogs.docx` |

**Example output structure**:
```
/output/
├── permissions.docx
├── confirmations.docx
├── success-messages.docx
├── error-messages.docx
├── warning-messages.docx
├── marketing-dialogs.docx
├── sync-dialogs.docx
└── offline-dialogs.docx
```

**Why separate files?**
- Developers can easily find specific dialog text
- Different team members can work on different dialogs
- Translation is easier per dialog category
- Updates don't affect other dialogs
- Code integration is cleaner

### HTML Generation
Generate well-structured HTML with:
- Dialog type labeled
- Title, message, and actions clearly separated
- Platform-specific notes if relevant
- Multiple language versions if requested
- Professional styling
- **NO emoji in the content**

### Word Conversion
Use the built-in `html2docx.py` script:
```bash
python ../scripts/html2docx.py <input.html> <output.docx>
```

## Notes

- Always prioritize asking over assuming
- **App architecture details are MANDATORY**
- Keep messages concise and clear
- Make actions obvious and distinct
- Consider user's emotional state
- Follow platform guidelines
- Support both Chinese and English by default
- Extend capabilities through user confirmation
- All outputs go through HTML to Word conversion pipeline
- **NO emoji in any output - use Chinese text labels**
- All outputs can be further customized by users
