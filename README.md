# 🎨 Smart Presentation Generator

> AI-powered presentation creation using Google Gemini API. Generate professional PowerPoint presentations in seconds!

[![React](https://img.shields.io/badge/React-18.0+-blue.svg)](https://reactjs.org/)
[![Gemini](https://img.shields.io/badge/Gemini-2.5--flash-orange.svg)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

## 🌟 Features

- **🤖 AI-Powered Generation** - Uses Google Gemini 2.5-flash model for intelligent content creation
- **📊 Individual Slide Generation** - Each slide is crafted with unique, contextual content
- **🎨 Multiple Themes** - Choose from Corporate, Modern, Creative, Dark Mode, and Minimalist
- **📁 Category-Based** - Optimized for Business, Technology, Education, Science, Health, Marketing
- **💾 PowerPoint Export** - Download as .pptx format
- **🔄 Auto-Retry Logic** - Automatic retry (3 attempts) for failed API calls
- **⚡ Fast Generation** - ~35 seconds for 10 slides
- **📱 Responsive Design** - Works seamlessly on desktop and mobile

## 🚀 Quick Start

### Prerequisites

- Node.js 14+ 
- npm or yarn
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Dhvanish07/smart-presentation-generator.git
cd smart-presentation-generator

# 2. Install client dependencies
cd client
npm install

# 3. Set up environment variables
cp .env.example .env

# 4. Add your Gemini API key to client/.env
# Edit .env and replace 'your_api_key_here' with your actual key

# 5. Start the development server
npm start
```

The app will open at `http://localhost:3000`

## 📖 How to Use

1. **Enter Topic** - Type your presentation topic (e.g., "Climate Change")
2. **Select Slides** - Choose how many slides (5-20 recommended)
3. **Pick Theme** - Select a visual theme (Corporate, Modern, Creative, etc.)
4. **Choose Category** - Select category (Business, Technology, Science, etc.)
5. **Generate** - Click "Generate Presentation" and wait ~30-40 seconds
6. **Download** - Download your PowerPoint presentation!

## 🏗️ Project Structure

```
smart-presentation-generator/
├── client/                          # React frontend
│   ├── public/                      # Static files
│   ├── src/
│   │   ├── components/              # React components
│   │   │   ├── HomePage.js          # Landing page
│   │   │   ├── SearchPage.js        # Topic input
│   │   │   ├── ThemePage.js         # Theme selection
│   │   │   ├── FinalPage.js         # Review & generate
│   │   │   └── ResultPage.js        # Download page
│   │   ├── services/
│   │   │   └── geminiService.js     # Gemini API integration ⭐
│   │   ├── utils/
│   │   │   ├── pptxGenerator.js     # PowerPoint generation
│   │   │   └── slideBuilder.js      # Slide content builder
│   │   ├── designs/
│   │   │   └── defaultDesigns.js    # Theme configurations
│   │   └── App.js                   # Main app component
│   ├── .env                         # Environment variables (not in git)
│   ├── .env.example                 # Template for .env
│   └── package.json
├── .gitignore
├── README.md                        # You are here
└── requirements.txt                 # Dependencies list
```

## 🔧 Configuration

### Environment Variables

Create a `client/.env` file with:

```env
# Gemini API Configuration
REACT_APP_GEMINI_API_KEY=your_api_key_here
REACT_APP_GEMINI_API_URL=https://generativelanguage.googleapis.com/v1beta/openai/chat/completions
REACT_APP_GEMINI_MODEL=gemini-2.5-flash
```

⚠️ **Important**: The `.env` file is gitignored. Never commit your API key!

## 🎯 How It Works

### Individual Slide Generation Pattern

```javascript
// For each slide (1 to N):
for (let i = 1; i <= totalSlides; i++) {
  // 1. Build context-aware prompt
  const prompt = buildSlidePrompt(i, totalSlides, topic, category);
  
  // 2. Call Gemini API
  const slide = await generateSingleSlide(prompt);
  
  // 3. Retry on failure (up to 3 times)
  if (failed) retry(3000ms);
  
  // 4. Add to presentation
  slides.push(slide);
  
  // 5. Rate limit delay
  await delay(2000ms);
}
```

### Slide Types

1. **Slide 1**: Title & Introduction
2. **Slide 2**: Overview/Agenda
3. **Slides 3-N**: Content (context-aware, building on previous)
4. **Last Slide**: Conclusion & Call-to-Action

## 📊 Performance

| Slides | Generation Time | API Calls |
|--------|----------------|-----------|
| 5      | ~18 seconds    | 5         |
| 10     | ~35 seconds    | 10        |
| 15     | ~55 seconds    | 15        |
| 20     | ~75 seconds    | 20        |

*Includes retry delays and rate limiting*

## 🛠️ Tech Stack

- **Frontend**: React 18, React Router
- **AI**: Google Gemini 2.5-flash (OpenAI-compatible endpoint)
- **Export**: PptxGenJS (PowerPoint generation)
- **Styling**: CSS3, Responsive Design
- **Build**: Create React App

## 🔒 Security

- ✅ API keys in environment variables
- ✅ `.env` file gitignored
- ✅ Client-side API calls (for demo purposes)
- ⚠️ For production: Move API calls to backend server

## 🐛 Troubleshooting

### API Key Error
```
❌ REACT_APP_GEMINI_API_KEY is not set
```
**Solution**: Check that `client/.env` exists and contains your API key

### Generation Fails
```
❌ Failed to generate slide X
```
**Solution**: 
- Check internet connection
- Verify API key is valid
- Check Gemini API quota

### Compilation Errors
```bash
cd client
rm -rf node_modules package-lock.json
npm install
npm start
```

## 📝 License

MIT License - See [LICENSE](LICENSE) file for details

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🗺️ Roadmap

- [ ] Backend API server for secure API key handling
- [ ] Image generation for slides using AI
- [ ] PDF export option
- [ ] Google Slides export
- [ ] Template library
- [ ] Multi-language support
- [ ] Real-time collaboration
- [ ] Slide preview before download

## 📧 Contact

**Dhvanish Patel**
- GitHub: [@Dhvanish07](https://github.com/Dhvanish07)
- Project Link: [https://github.com/Dhvanish07/smart-presentation-generator](https://github.com/Dhvanish07/smart-presentation-generator)

## 🙏 Acknowledgments

- Google Gemini AI for powerful language models
- React team for the amazing framework
- PptxGenJS for PowerPoint generation
- OpenAI for the API format inspiration

---

**⭐ If you found this project helpful, please give it a star!**

Made with ❤️ by Dhvanish07
