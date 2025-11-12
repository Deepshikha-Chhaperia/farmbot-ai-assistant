# FarmBot AI Assistant

Voice-first agricultural AI assistant for Indian farmers with real government data integration.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Now-brightgreen?style=for-the-badge)](https://farmbot-ai.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

## Overview

FarmBot is a web application providing Indian farmers with:
- **Bilingual voice interface** (Hindi and English) using Web Speech API
- **Real government data** from eNAM and Data.gov.in APIs
- **AI-powered agricultural advice** via OpenAI API integration
- **Multi-source weather data** with automatic fallback (Open-Meteo, WeatherAPI.com, OpenWeatherMap)
- **Live market prices** with 30-minute caching

## Features

### Voice Interface
- Speech-to-text using Web Speech API
- Text-to-speech with ElevenLabs API (browser TTS fallback)
- Natural language processing for farming queries
- Bilingual support: Hindi and English

### Weather Data
- Real-time weather from multiple API providers
- 3-day forecast from weather APIs (today + tomorrow + day after tomorrow)
- 10-minute caching for performance
- Temperature, humidity, precipitation, and wind speed data
- Automatic API fallback system

### Crop Care
- AI-generated pest management advice using OpenAI API
- Context-aware recommendations based on season and crop type
- Natural language query processing

### Market Prices
- Government mandi prices from eNAM and Data.gov.in
- 30-minute caching for performance
- Data normalization across different government API formats
- State and commodity-based filtering

### Irrigation Advice
- Weather-based watering recommendations
- Seasonal irrigation guidance

## Quick Start

### Try the Live Demo
**[farmbot-ai-assistant.vercel.app](https://farmbot-ai.vercel.app/)**


https://github.com/user-attachments/assets/812275f8-97bf-47d5-838c-1e1cd3f0c6e8


### Run Locally

```bash
# Clone repository
git clone https://github.com/Deepshikha-Chhaperia/farmbot-ai-assistant.git
cd farmbot-ai-assistant

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Add your API keys to .env file

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Configuration

```env
# Required
VITE_OPENAI_API_KEY=your_openai_key

# Optional (fallbacks available)
VITE_ELEVENLABS_API_KEY=your_elevenlabs_key
VITE_DATA_GOV_IN_API_KEY=your_data_gov_key
```

> **Note**: ElevenLabs is optional - the app falls back to browser text-to-speech.

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast builds
- **Tailwind CSS** + **shadcn/ui**
- **OpenAI API** for intelligent responses
- **ElevenLabs** for text-to-speech (optional)
- **Web Speech API** for voice recognition
- **Government APIs**: eNAM, Data.gov.in
- **Weather APIs**: Open-Meteo, WeatherAPI.com, OpenWeatherMap

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidelines.

**Areas for contribution:**
- Additional language support (Bengali, Tamil, Telugu, etc.)
- Enhanced agricultural knowledge base
- Performance optimization
- UI/UX improvements

## License

MIT License - see [LICENSE](LICENSE) file.

## Links

[Live Demo](https://farmbot-ai.vercel.app/) • [Report Bug](https://github.com/Deepshikha-Chhaperia/farmbot-ai-assistant/issues) • [Request Feature](https://github.com/Deepshikha-Chhaperia/farmbot-ai-assistant/issues)
