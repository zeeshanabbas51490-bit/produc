# Dialog Text Templates

This document provides templates for various UI dialog scenarios.

---

## 1. Permission Request Dialogs

### Camera Permission

**Title**: [APP NAME] would like to access your camera

**Message**: This allows you to take photos and videos to [specific use case, e.g., "update your profile picture" or "scan documents"].

**Actions**: 
- Don't Allow
- OK

---

### Photo Library Permission

**Title**: [APP NAME] would like to access your photos

**Message**: This allows you to [specific use case, e.g., "add photos to your posts" or "save images to your device"].

**Actions**:
- Don't Allow
- Allow

---

### Location Permission (When in Use)

**Title**: [APP NAME] would like to access your location

**Message**: This helps us [specific benefit, e.g., "show nearby stores" or "provide local weather updates"]. Your location is only used when you're using the app.

**Actions**:
- Don't Allow
- Allow

---

### Location Permission (Always)

**Title**: [APP NAME] would like to access your location in the background

**Message**: This allows us to [specific benefit, e.g., "track your runs" or "provide navigation updates"] even when the app is closed.

**Actions**:
- Don't Allow
- Allow Always

---

### Microphone Permission

**Title**: [APP NAME] would like to access your microphone

**Message**: This allows you to [specific use case, e.g., "record voice messages" or "make voice calls"].

**Actions**:
- Don't Allow
- OK

---

### Contacts Permission

**Title**: [APP NAME] would like to access your contacts

**Message**: This makes it easy to [specific use case, e.g., "find friends" or "invite contacts"]. We don't store your contacts on our servers.

**Actions**:
- Don't Allow
- Allow

---

### Notification Permission

**Title**: Stay updated with [APP NAME]

**Message**: Enable notifications to [specific benefit, e.g., "get important alerts" or "receive message notifications"].

**Actions**:
- Don't Allow
- Allow

---

### Bluetooth Permission

**Title**: [APP NAME] would like to access Bluetooth

**Message**: This allows you to [specific use case, e.g., "connect to devices" or "share with nearby users"].

**Actions**:
- Don't Allow
- OK

---

### Storage Permission

**Title**: [APP NAME] would like to access your files

**Message**: This allows you to [specific use case, e.g., "save documents" or "import files"].

**Actions**:
- Deny
- Allow

---

## 2. System Alert Dialogs

### Update Available

**Title**: Update Available

**Message**: A new version of [APP NAME] is available with new features and improvements.

**Actions**:
- Later
- Update Now

---

### Force Update Required

**Title**: Update Required

**Message**: This version of [APP NAME] is no longer supported. Please update to continue using the app.

**Actions**:
- Update Now

---

### Maintenance Notice

**Title**: Scheduled Maintenance

**Message**: [APP NAME] will be temporarily unavailable on [DATE] from [TIME] to [TIME] for scheduled maintenance. We apologize for any inconvenience.

**Actions**:
- OK

---

### Network Error

**Title**: Connection Error

**Message**: Unable to connect to the internet. Please check your connection and try again.

**Actions**:
- Cancel
- Retry

---

### Server Error

**Title**: Server Error

**Message**: We're experiencing technical difficulties. Please try again later.

**Actions**:
- OK

---

### Storage Full

**Title**: Storage Full

**Message**: Your device storage is full. Please free up some space to continue using [APP NAME].

**Actions**:
- Settings
- OK

---

### Low Battery Warning

**Title**: Low Battery

**Message**: Your battery is low ([X]%). Some features may be limited.

**Actions**:
- OK

---

## 3. Confirmation Dialogs

### Delete Item

**Title**: Delete [Item Name]?

**Message**: This action cannot be undone. [Item Name] will be permanently removed.

**Actions**:
- Cancel
- Delete

---

### Delete Account

**Title**: Delete Account?

**Message**: This will permanently delete your account and all associated data. This action cannot be undone.

**Actions**:
- Cancel
- Delete Account

---

### Remove Friend/Connection

**Title**: Remove [Name]?

**Message**: Are you sure you want to remove [Name] from your [friends/connections]?

**Actions**:
- Cancel
- Remove

---

### Clear Cache

**Title**: Clear Cache?

**Message**: This will free up [X MB] of storage. Your personal data and settings will not be affected.

**Actions**:
- Cancel
- Clear

---

### Clear History

**Title**: Clear History?

**Message**: This will delete your [search/view] history. This action cannot be undone.

**Actions**:
- Cancel
- Clear

---

### Logout

**Title**: Log out of [APP NAME]?

**Message**: You will need to sign in again to access your account.

**Actions**:
- Cancel
- Log Out

---

### Discard Changes

**Title**: Discard Changes?

**Message**: You have unsaved changes. Leaving now will discard them.

**Actions**:
- Keep Editing
- Discard

---

### Cancel Subscription

**Title**: Cancel Subscription?

**Message**: Are you sure you want to cancel your [subscription name]? You'll lose access to premium features on [date].

**Actions**:
- Keep Subscription
- Cancel Subscription

---

### Leave Group/Chat

**Title**: Leave [Group Name]?

**Message**: Are you sure you want to leave this [group/chat]? You won't receive any further messages.

**Actions**:
- Cancel
- Leave

---

### Reset Settings

**Title**: Reset to Default Settings?

**Message**: This will restore all settings to their default values. Your data will not be affected.

**Actions**:
- Cancel
- Reset

---

## 4. Success Messages

### General Success

**Title**: Success!

**Message**: [Action] completed successfully.

**Actions**:
- OK

---

### Item Saved

**Title**: Saved!

**Message**: Your [item] has been saved.

**Actions**:
- OK

---

### Upload Complete

**Title**: Upload Complete

**Message**: Your [file/photo/video] has been uploaded successfully.

**Actions**:
- OK

---

### Profile Updated

**Title**: Profile Updated

**Message**: Your profile changes have been saved.

**Actions**:
- OK

---

### Payment Successful

**Title**: Payment Successful!

**Message**: Your payment of [amount] has been processed. [Order/Transaction ID: XXXXX]

**Actions**:
- Done
- View Receipt

---

### Account Created

**Title**: Welcome to [APP NAME]!

**Message**: Your account has been created successfully. [Next step instruction if applicable]

**Actions**:
- Get Started

---

### Message Sent

**Title**: Sent!

**Message**: Your message has been sent successfully.

**Actions**:
- OK

---

### Subscription Activated

**Title**: Welcome to Premium!

**Message**: Your [subscription name] is now active. Enjoy all premium features!

**Actions**:
- Explore Features

---

## 5. Error Messages

### General Error

**Title**: Something Went Wrong

**Message**: [Operation] failed. Please try again.

**Actions**:
- Cancel
- Retry

---

### Invalid Input

**Title**: Invalid [Field Name]

**Message**: [Specific error, e.g., "Password must be at least 8 characters" or "Please enter a valid email address"]

**Actions**:
- OK

---

### Login Failed

**Title**: Login Failed

**Message**: [Specific reason, e.g., "Incorrect email or password" or "Account not found"]

**Actions**:
- Cancel
- Try Again

---

### Permission Denied

**Title**: Permission Required

**Message**: [APP NAME] needs [permission] to [purpose]. Please enable it in your device settings.

**Actions**:
- Cancel
- Open Settings

---

### Feature Unavailable

**Title**: Feature Unavailable

**Message**: [Feature name] is [reason, e.g., "only available with Premium" or "not available in your region"].

**Actions**:
- OK
- [Upgrade/Learn More]

---

### File Too Large

**Title**: File Too Large

**Message**: The selected file exceeds the maximum size of [X MB]. Please choose a smaller file.

**Actions**:
- OK

---

### Unsupported Format

**Title**: Unsupported Format

**Message**: This file format is not supported. Please use [supported formats].

**Actions**:
- OK

---

### Rate Limit Exceeded

**Title**: Too Many Requests

**Message**: You're doing that too quickly. Please wait [X minutes] before trying again.

**Actions**:
- OK

---

## 6. Warning Messages

### Unsaved Changes

**Title**: Unsaved Changes

**Message**: You have unsaved changes. Do you want to save before leaving?

**Actions**:
- Discard
- Save
- Cancel

---

### Age Restriction

**Title**: Age Restriction

**Message**: This content is intended for users [X] years and older.

**Actions**:
- OK

---

### Data Usage Warning

**Title**: Large Data Usage

**Message**: This action may use a significant amount of data. Consider connecting to Wi-Fi.

**Actions**:
- Cancel
- Continue

---

### Battery Usage Warning

**Title**: High Battery Usage

**Message**: This feature may drain your battery quickly. Continue anyway?

**Actions**:
- Cancel
- Continue

---

### Incomplete Profile

**Title**: Complete Your Profile

**Message**: Please complete your profile to [access feature]. Missing: [missing items]

**Actions**:
- Later
- Complete Now

---

### Deprecated Feature

**Title**: Feature Deprecated

**Message**: [Feature name] will be removed in a future update. Please use [alternative] instead.

**Actions**:
- Learn More
- OK

---

## 7. Marketing Dialogs

### Premium Upgrade

**Title**: Unlock Premium Features

**Message**: Get unlimited access to:
• [Premium feature 1]
• [Premium feature 2]
• [Premium feature 3]

Starting at just [price]/month.

**Actions**:
- Maybe Later
- Upgrade Now

---

### Free Trial Offer

**Title**: Try Premium Free!

**Message**: Enjoy all premium features free for [X days]. Cancel anytime.

**Actions**:
- No Thanks
- Start Free Trial

---

### Limited Time Offer

**Title**: 【完成】 Special Offer!

**Message**: Get [X]% off Premium for a limited time! Offer ends [date].

**Actions**:
- No Thanks
- Claim Offer

---

### Referral Program

**Title**: Invite Friends & Earn Rewards

**Message**: Share [APP NAME] with friends and you both get [reward]!

**Actions**:
- Later
- Invite Friends

---

### Rate App

**Title**: Enjoying [APP NAME]?

**Message**: We'd love to hear your feedback! Rating us takes just a minute.

**Actions**:
- No Thanks
- Rate Now

---

### Share App

**Title**: Share [APP NAME]

**Message**: Know someone who would love [APP NAME]? Share it with them!

**Actions**:
- Cancel
- Share

---

### Enable Notifications

**Title**: Never Miss an Update

**Message**: Enable notifications to stay informed about [specific updates, e.g., "new messages, deals, and more"].

**Actions**:
- Not Now
- Enable

---

### Complete Profile Prompt

**Title**: Complete Your Profile

**Message**: Help others find and connect with you by completing your profile.

**Actions**:
- Later
- Complete Now

---

### Newsletter Signup

**Title**: Stay Updated

**Message**: Subscribe to our newsletter for tips, news, and exclusive offers.

**Actions**:
- No Thanks
- Subscribe

---

## 8. Custom Dialog Guidelines

### When Creating Custom Dialogs

**Title Guidelines**:
- Keep it short (2-5 words)
- Clearly state the topic
- Use title case

**Message Guidelines**:
- Be specific about what's happening
- Explain consequences clearly
- Avoid technical jargon
- Use complete sentences
- Keep under 3 lines when possible

**Action Button Guidelines**:
- Use action verbs (Save, Delete, Cancel, etc.)
- Be specific (not just "OK" or "Yes")
- Make choices clearly distinct
- Destructive actions should be clear
- Recommended action on the right (iOS) or prominent

**Tone Guidelines**:
- Match the app's overall tone
- Be polite and respectful
- Avoid blaming the user
- Be helpful and constructive

---

## Platform-Specific Considerations

### iOS (Human Interface Guidelines)

- Destructive actions in red
- Cancel button on the left
- Affirmative action on the right
- Use "OK" not "Okay"
- Avoid "Yes/No" - use action verbs

### Android (Material Design)

- Destructive actions clearly labeled
- Dismiss action can be tapping outside
- Affirmative action should be prominent
- Consider snackbars for minor messages
- Use "Cancel" for dismissing without action

---

## Accessibility Considerations

- Ensure screen readers can read all text
- Button labels should be clear when read aloud
- Maintain logical focus order
- Don't rely solely on color to convey meaning
- Provide sufficient color contrast
- Test with accessibility tools
