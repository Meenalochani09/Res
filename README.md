# ResQLink · Voice-Assisted AI Disaster Dispatcher

Emergency response and dispatch prototype tailored for floods and cyclones in Tamil Nadu, India.
Includes **Voice Assistance** (Live Speech-to-Text in Tamil & English, Speech Synthesis playback, and Voice Note upload).

---

## 🚀 Instant Deployment to Vercel (1 Minute)

### Option 1: Drag-and-Drop or GitHub Import
1. Unzip `resqlink_vercel_voice.zip`.
2. Push this folder to a GitHub repository (or run `npx vercel` inside the folder).
3. Import the repository in [Vercel Dashboard](https://vercel.com):
   - **Framework Preset:** `Other`
   - **Build Command:** Leave blank (no build command needed)
   - **Output Directory:** `.` (root)
4. (Optional) In **Project Settings > Environment Variables**, add:
   - `ANTHROPIC_API_KEY`: your Claude API key (optional; if omitted, offline rules engine is used automatically so it never fails).
5. Click **Deploy**!

---

## 🎙️ Voice Assistance Features Included
- **Live Voice Input (`Speak` button):** Uses the browser Web Speech API with native `ta-IN` (Tamil) and `en-IN` support. Speaks in Tamil or English; transcribes live into the dispatch simulator.
- **Voice Note Upload:** Upload any simulated audio file (`.wav`, `.mp3`) to test voice note transcription.
- **Voice Playback (`Read Aloud`):** Reads out dispatches and victim confirmations aloud.

---

## 📁 Project Structure
- `index.html`: Responsive emergency command dashboard, live situation map, mobile volunteer screen, and voice-enabled simulator.
- `api/extract.js`: AI / Rule-based multilingual extraction serverless function.
- `api/cases.js`: In-memory status synchronization API.
- `api/health.js`: Endpoint checking AI availability.
- `vercel.json`: Clean URL routing and security headers.
