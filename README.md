# AI Summary CLI Tool

## Overview

A simple command-line tool that converts unstructured text into a structured summary using an LLM API.

The tool extracts:

* One-sentence summary
* Three key points
* Sentiment (positive / neutral / negative)

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd ai-summary-tool
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```env
OPENROUTER_API_KEY=your_api_key_here
```

---

## How to Run

### Using a file

```bash
node index.js sample.txt
```

### Using stdin

```bash
echo "Your text here" | node index.js
```

---

## LLM Used

**OpenRouter (GPT-3.5 Turbo)**

### Why this choice?

* Free and easy to access
* Reliable responses
* Good at structured JSON output

---

## Prompt Design

The prompt explicitly:

* Forces strict JSON output
* Defines schema clearly
* Reduces ambiguity in response

Example structure:

```json
{
  "summary": "one sentence",
  "key_points": ["point1", "point2", "point3"],
  "sentiment": "positive | neutral | negative"
}
```

---

## Example Output

```
📌 Summary:
AI improves efficiency but raises ethical concerns.

🔑 Key Points:
1. Enhances productivity
2. Risk of job loss
3. Ethical challenges

😊 Sentiment:
NEUTRAL
```

---

## Error Handling

* Handles empty input
* Handles API errors
* Handles invalid JSON responses

---

## Trade-offs

* No schema validation (kept simple due to time constraint)
* Minimal UI (CLI only)
* No batching support

---

## Future Improvements

* Add batch processing for multiple files
* Add confidence score
* Add web UI (React)
* Add JSON schema validation
