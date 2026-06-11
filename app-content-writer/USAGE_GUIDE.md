# Usage Guide for Different AI Platforms

This guide explains how to use the `app-content-writer` skill with different AI platforms.

## Table of Contents

1. [Trae IDE](#trae-ide)
2. [Claude (Anthropic)](#claude-anthropic)
3. [Cursor](#cursor)
4. [GitHub Copilot](#github-copilot)
5. [ChatGPT](#chatgpt)
6. [Other AI Platforms](#other-ai-platforms)

---

## Trae IDE

### Installation

1. Place the entire `app-content-writer` folder under `.trae/skills/` in your project:
   ```
   your-project/
   └── .trae/
       └── skills/
           └── app-content-writer/
   ```

2. Install Python dependencies:
   ```bash
   pip install beautifulsoup4 python-docx lxml
   ```

### Usage

1. In Trae IDE, the skill will be auto-detected
2. Invoke the skill by asking the AI to generate documents
3. The AI will follow the workflow defined in SKILL.md

### Example

```
User: "Generate a privacy policy for my app"
AI: [Follows agreement-writer workflow]
```

---

## Claude (Anthropic)

### Installation Options

#### Option 1: Project Knowledge (Recommended)

1. Upload the entire `app-content-writer` folder as Project Knowledge in Claude.ai
2. Or use the Claude API to include the files in your project context

#### Option 2: System Prompt

1. Copy the content of `SKILL.md` and key reference files
2. Paste them into your system prompt or conversation context
3. Reference them as needed during conversation

#### Option 3: Direct File Reference

1. Use the Claude API with file attachments
2. Include `SKILL.md`, `GENERAL_REQUIREMENTS.md`, and relevant sub-skill SKILL.md files

### Usage

1. Start a conversation with Claude
2. Reference the skill files in your initial prompt
3. Ask Claude to follow the skill's workflow

### Example

```
You: "I have uploaded the app-content-writer skill files. Please follow the 
agreement-writer workflow to generate a privacy policy for my app."
Claude: [Follows agreement-writer workflow]
```

---

## Cursor

### Installation

1. Place the `app-content-writer` folder in your project root
2. Open Cursor Settings > Features > Rules for AI
3. Add the SKILL.md content to your custom instructions

### Usage

1. Use Cursor's Composer or Chat feature
2. Reference the skill in your prompts
3. The AI will follow the skill's workflow

### Example

```
You: "@app-content-writer Generate a privacy policy for my app"
Cursor: [Follows agreement-writer workflow]
```

---

## GitHub Copilot

### Installation

1. Place the `app-content-writer` folder in your repository
2. Use GitHub Copilot Chat with the `@workspace` agent
3. Reference the skill files in your chat

### Usage

1. Open GitHub Copilot Chat
2. Use `@workspace` to reference your project
3. Ask Copilot to follow the skill's workflow

### Example

```
You: "@workspace Use the app-content-writer skill to generate a privacy policy"
Copilot: [Follows agreement-writer workflow]
```

---

## ChatGPT

### Installation Options

#### Option 1: Custom GPT

1. Create a Custom GPT
2. Upload SKILL.md and reference files as knowledge
3. Configure the GPT to use the skill

#### Option 2: Direct Upload

1. Upload SKILL.md and reference files in your conversation
2. Reference them in your prompts

#### Option 3: Custom Instructions

1. Copy key parts of SKILL.md into Custom Instructions
2. Reference the full skill files as needed

### Usage

1. Start a conversation with your Custom GPT or with ChatGPT
2. Reference the skill in your prompts
3. The AI will follow the skill's workflow

### Example

```
You: "Using the app-content-writer skill, generate a privacy policy for my app"
ChatGPT: [Follows agreement-writer workflow]
```

---

## Other AI Platforms

For any AI platform that supports:
- Custom instructions
- System prompts
- File uploads
- Knowledge bases

You can use the app-content-writer skill by:

1. **Loading the SKILL.md content** as system prompt or custom instructions
2. **Uploading reference files** if the platform supports file uploads
3. **Referencing the skill** in your prompts

### Universal Prompt Template

```
I want to use the app-content-writer skill to generate [document type].

Please follow these rules:
1. Follow the workflow defined in the skill
2. Ask me questions about app architecture (cloud/local/hybrid) and other details
3. Generate content as HTML first
4. Use Chinese text labels instead of emoji
5. Do not make assumptions - ask when unclear
6. Run shenhe-expert for compliance audit after generation

[Proceed with your specific request]
```

---

## Python Script Usage

Regardless of which AI platform you use, the Python conversion script is the same:

```bash
# Basic usage
python .trae/skills/app-content-writer/scripts/html2docx.py <input.html> <output.docx>

# Example
python .trae/skills/app-content-writer/scripts/html2docx.py privacy-policy.html privacy-policy.docx
```

### Requirements

```bash
pip install beautifulsoup4 python-docx lxml
```

### Platform-Specific Notes

**Windows**:
```cmd
python .trae\skills\app-content-writer\scripts\html2docx.py input.html output.docx
```

**macOS/Linux**:
```bash
python .trae/skills/app-content-writer/scripts/html2docx.py input.html output.docx
```

---

## Common Workflows

### Workflow 1: Generate a Single Document

```
1. Ask AI to generate document (e.g., privacy policy)
2. AI asks clarifying questions
3. AI generates HTML
4. User reviews HTML
5. Run html2docx.py to convert to Word
6. Run shenhe-expert for audit
7. Iterate if needed
```

### Workflow 2: Generate Multiple Documents

```
1. Ask AI to generate multiple document types
2. AI asks clarifying questions for each
3. AI generates multiple HTML files
4. User reviews each HTML
5. Run html2docx.py for each
6. Run shenhe-expert for each
7. Iterate as needed
```

### Workflow 3: Audit Existing Document

```
1. Provide existing document to AI
2. AI runs shenhe-expert audit
3. AI generates audit report
4. User reviews report
5. AI modifies document based on suggestions
6. Re-run audit
7. Repeat until approved
```

---

## Tips for Best Results

1. **Be Specific**: Provide as much detail as possible in your initial request
2. **Answer Questions**: Don't skip the mandatory questions about app architecture
3. **Review Carefully**: Always review the HTML before converting to Word
4. **Iterate**: Don't expect perfection on the first try
5. **Audit**: Always run shenhe-expert before finalizing
6. **Customize**: Feel free to ask for modifications after the first draft

---

## Troubleshooting

### Issue: Skill Not Detected

**Solution**: Ensure the SKILL.md file is in the correct location for your AI platform.

### Issue: Python Script Fails

**Solution**: 
1. Check that required packages are installed: `pip install beautifulsoup4 python-docx lxml`
2. Verify the input HTML file exists
3. Check Python version (3.7+ recommended)

### Issue: AI Makes Assumptions

**Solution**: Remind the AI to follow the "no fuzzy reasoning" rule from GENERAL_REQUIREMENTS.md.

### Issue: AI Uses Emoji

**Solution**: Remind the AI to follow the "no emoji" rule and use Chinese text labels instead.

---

## Support

For issues specific to a platform, refer to that platform's documentation:
- [Trae IDE Documentation](https://trae.ai/docs)
- [Claude Documentation](https://docs.anthropic.com)
- [Cursor Documentation](https://cursor.sh/docs)
- [GitHub Copilot Documentation](https://docs.github.com/copilot)
- [ChatGPT Documentation](https://help.openai.com)
