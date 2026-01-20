# 🌾 Pasumai - AI-Powered Pest Detection for Agriculture

![Pasumai Logo](https://img.shields.io/badge/🌾-Pasumai-green?style=for-the-badge)
![Version](https://img.shields.io/badge/version-1.0.0-blue?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

## 📋 Overview

**Pasumai** (meaning "greenery" in Tamil) is an AI-powered pest detection web application designed to help farmers and agricultural experts identify pests, assess damage severity, and receive actionable treatment recommendations.

## ✨ Features

### 🔐 User Authentication
- Secure user registration & login
- Role-based access (Farmer / Expert / Admin)
- JWT-based authentication (simulated)
- Password hashing
- Profile management

### 🔬 AI Pest Detection
- Upload crop images (leaf, stem, fruit)
- AI model detects pest name and affected crop
- Severity level assessment (Low / Medium / High)
- Confidence score display
- Visual heatmap overlay for infected areas

### 💊 AI Recommendation Engine
- Organic treatment suggestions
- Chemical treatment options with dosages
- Preventive measures
- Weather-aware recommendations

### 📊 Dashboard
**Farmer Dashboard:**
- Upload history & statistics
- Recent activity feed
- Quick action buttons
- Pest reports

**Admin Dashboard:**
- User management
- Analytics overview
- Pest database management

### 📚 Pest Database
- 8+ common agricultural pests
- Detailed information for each pest
- Affected crops listing
- Treatment recommendations

## 🏗️ Project Structure

```
pasumai/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Custom styles
├── js/
│   ├── app.js          # Main application logic
│   ├── auth.js         # Authentication module
│   ├── data.js         # Pest database & constants
│   ├── dashboard.js    # Dashboard functionality
│   └── detection.js    # Pest detection module
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local development server (optional)

### Installation

1. **Clone or download the project**
   ```bash
   git clone https://github.com/yourusername/pasumai.git
   cd pasumai
   ```

2. **Open in VS Code**
   ```bash
   code .
   ```

3. **Run the application**
   
   Option 1: Open `index.html` directly in your browser
   
   Option 2: Use Live Server extension in VS Code
   - Install "Live Server" extension
   - Right-click on `index.html`
   - Select "Open with Live Server"

   Option 3: Use Python's built-in server
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser

## 🎨 Tech Stack

### Frontend
- **HTML5** - Structure
- **Tailwind CSS** - Styling (via CDN)
- **JavaScript (ES6+)** - Functionality
- **Font Awesome** - Icons

### Storage
- **LocalStorage** - Client-side data persistence

### AI/ML (Simulated)
- Pest detection simulation
- Confidence scoring
- Severity assessment

## 📱 Responsive Design

The application is fully responsive and works on:
- 📱 Mobile devices
- 📱 Tablets
- 💻 Laptops
- 🖥️ Desktops

## 🔒 Security Features

- Input validation
- Image size limits (10MB max)
- Secure password storage (Base64 encoded)
- Protected routes

## 🌐 API Endpoints (Simulated)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | User registration |
| POST | /api/auth/login | User login |
| POST | /api/upload-image | Upload crop image |
| POST | /api/detect-pest | Run pest detection |
| GET | /api/pest-report/:id | Get specific report |
| GET | /api/dashboard | Get dashboard data |
| GET | /api/recommendations | Get treatment recommendations |

## 🐛 Supported Pests

1. **Aphids** (Aphidoidea)
2. **Brown Planthopper** (Nilaparvata lugens)
3. **Cotton Bollworm** (Helicoverpa armigera)
4. **Whitefly** (Bemisia tabaci)
5. **Stem Borer** (Scirpophaga incertulas)
6. **Red Spider Mite** (Tetranychus urticae)
7. **Thrips** (Thrips tabaci)
8. **Fruit Fly** (Bactrocera dorsalis)

## 🌱 Future Enhancements

- [ ] Real-time camera detection
- [ ] Multi-language support (Hindi, Tamil, Telugu, etc.)
- [ ] Offline mode for rural areas
- [ ] Mobile app (React Native / Flutter)
- [ ] Weather API integration
- [ ] Soil data integration
- [ ] Government advisory integration
- [ ] Community forum
- [ ] Expert consultation booking

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Pasumai Team**
- Website: [pasumai.ai](https://pasumai.ai)
- Email: support@pasumai.ai

## 🙏 Acknowledgments

- Indian farmers for their invaluable feedback
- Agricultural experts for treatment recommendations
- Open-source community for tools and libraries

---

<p align="center">Made with 💚 for Farmers</p>
<p align="center">🌾 Pasumai - Protecting Crops with AI 🌾</p>