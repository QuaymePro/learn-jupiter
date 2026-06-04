# Learn Jupiter 🚀

`learn-jupiter` is a CLI-based flashcard study tool integrated with NVIDIA NIM Cloud AI. Paste your multiple-choice questions, study them one-by-one, and get instant AI-powered explanations.

## Features

- **CLI-Driven**: Start your study session directly from the terminal.
- **AI Integration**: Uses NVIDIA NIM (`llama3-70b-instruct`) for smart explanations.
- **Smart Parsing**: Automatically detects questions and options from pasted text.
- **Progress Tracking**: Monitor your score and progress through the session.
- **Persistence**: Resume your last session even after closing the browser.
- **Local Cache**: AI responses are cached locally to save API tokens.

## Installation

```bash
npm install -g learn-jupiter
```

## Usage

1. Run the study tool:
   ```bash
   learn-jupiter
   ```
2. Your browser will open to `http://localhost:3000`.
3. Paste your questions in the format:
   ```text
   1. What is the capital of France?
   A) Berlin
   B) Paris
   C) London
   D) Madrid
   Ans: B
   ```
4. Click **Start Studying**.

## Getting an NVIDIA API Key

To use the AI explanation feature, you'll need a free NVIDIA API key:

1. Visit [build.nvidia.com](https://build.nvidia.com).
2. Sign in or create a free account.
3. Search for the **Llama 3 70B Instruct** model (or any LLM).
4. Click **Get API Key**.
5. In `learn-jupiter`, click **NVIDIA API Settings** and paste your key.

## Development

To run locally:
```bash
git clone <repo-url>
cd learn-jupiter
npm install
node bin/cli.js
```

License: MIT
