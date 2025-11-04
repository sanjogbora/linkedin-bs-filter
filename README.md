# LinkedIn BS Filter

A browser extension that replaces LinkedIn posts with blunt, AI-generated summaries that cut through corporate speak and fluff.

## Features

- Automatically detects LinkedIn posts on your feed
- Replaces content with concise AI summaries
- Toggle between summary and original content
- Uses Google Gemini 2.5 Flash (latest stable model with thinking capabilities)
- Works on Chrome and Edge

## Installation

1. Clone or download this repository
2. Open Chrome/Edge and go to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked" and select the extension folder
5. Get a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
6. Click the extension icon and enter your Gemini API key

## Usage

1. Navigate to LinkedIn
2. The extension will automatically process posts as you scroll
3. Click "Show Original" to see the original post
4. Click "Show Summary" to return to the AI summary

## API Costs

- Google Gemini 2.5 Flash: FREE for up to 15 requests per minute
- After free tier: ~$0.00001 per post (extremely cheap)

Perfect for casual use with generous free tier!

## Privacy

- Your API key is stored locally in your browser
- Post content is sent only to your chosen AI provider
- No data is collected or stored by this extension

## Development

The extension uses:
- Manifest V3
- Content scripts for DOM manipulation
- Background service worker for API calls
- Chrome Storage API for settings

## License

MIT
