# Smart Presentation Generator

An AI-powered presentation generator that creates professional PowerPoint slides from your content.

## Project Structure

```
smart-presentation-generator/
├── src/                          # Frontend source files
│   ├── components/               # React/JS components
│   │   ├── seach.js             # Search component
│   │   ├── category.js          # Category selection
│   │   ├── theme.js             # Theme selection
│   │   ├── final.js             # Final review
│   │   ├── result.js            # Results display
│   │   └── node.js              # Additional components
│   ├── pages/                   # HTML pages
│   │   ├── search.html
│   │   ├── category.html
│   │   ├── theme.html
│   │   ├── final.html
│   │   └── result.html
│   ├── styles/                  # CSS stylesheets
│   │   └── index.css
│   ├── App.js                   # Main React app component
│   ├── App.css                  # App styles
│   ├── App.test.js              # App tests
│   ├── index.js                 # React entry point
│   └── reportWebVitals.js       # Performance monitoring
├── backend/                     # Backend server
│   ├── server.js                # Express server with endpoints
│   ├── pages.json               # Stored page data
│   └── package.json             # Backend dependencies
├── public/                      # Public static assets
│   ├── index.html               # HTML entry point
│   └── logo.svg                 # App logo
├── node_modules/                # Dependencies (root)
├── .env                         # Environment variables (GEMINI_API_KEY)
├── .git/                        # Git repository
├── package.json                 # Root project configuration
├── package-lock.json            # Dependency lock file
└── README.md                    # This file

```

## Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Dhvanish07/smart-presentation-generator.git
   cd smart-presentation-generator
   ```

2. **Install root dependencies:**
   ```bash
   npm install
   ```

3. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Configure environment variables:**
   Create or update `.env` file in the root directory:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

## Running the Application

### Start Backend Server
```bash
cd backend
npm start
```
The backend server will start on `http://localhost:5000`

### Start Frontend (Development)
```bash
npm start
```
The frontend will start on `http://localhost:3000`

## Backend API Endpoints

### Page Collection
- `POST /collect-page` - Store page information
  ```json
  {
    "url": "https://example.com",
    "title": "Page Title",
    "text": "Page content..."
  }
  ```

- `GET /pages` - Retrieve all collected pages
- `POST /clear-pages` - Clear all collected pages

### Slide Generation
- `POST /generate-slides` - Generate slide outline from text
  ```json
  {
    "text": "Your content here..."
  }
  ```

- `POST /generate-from-pages` - Generate slides from collected pages

- `POST /generate-and-export` - Generate and return PPTX as base64
  ```json
  {
    "text": "Your content here..."
  }
  ```
  Response:
  ```json
  {
    "message": "ok",
    "fileName": "Generated_Presentation_123456.pptx",
    "bufferBase64": "UEsDBBQAAAAI..."
  }
  ```

- `POST /generate-and-download` - Generate and stream PPTX file for download

## Features

- 🎨 **Theme Selection** - Choose from various presentation themes
- 📊 **Category-based Structure** - Organize content by category
- 🤖 **AI-Powered Generation** - Uses local heuristic algorithm for slide generation
- 💾 **Multiple Export Options** - Download PPTX or get base64 buffer
- 🔄 **Page Collection** - Collect and aggregate content from multiple sources
- ⚡ **Fast Processing** - Generate presentations in seconds

## Technology Stack

- **Frontend:** React, HTML, CSS, JavaScript
- **Backend:** Node.js, Express
- **Presentation Generation:** PptxGenJS
- **AI Integration:** Gemini API (configurable)

## Development

### Backend Development Mode
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
npm start
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Author

**Dhvanish07**
- GitHub: [@Dhvanish07](https://github.com/Dhvanish07)

## Acknowledgments

- PptxGenJS for presentation generation
- Google Gemini API for AI capabilities
- React community for excellent documentation
