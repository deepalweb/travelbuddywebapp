# 🌍 TravelBuddy - Your Smart Travel Companion

[![Azure Static Web Apps CI/CD](https://github.com/deepalweb/travelbuddywebapp/actions/workflows/azure-static-web-apps-purple-bush-00415540f.yml/badge.svg)](https://github.com/deepalweb/travelbuddywebapp/actions/workflows/azure-static-web-apps-purple-bush-00415540f.yml)

A modern, AI-powered travel companion web application that helps users discover amazing places, plan perfect trips, and explore the world like a local with intelligent recommendations and personalized itineraries.

## ✨ Features

- 🤖 **AI-Powered Trip Planning** - Generate perfect itineraries in seconds
- 📍 **Smart Place Discovery** - Find hidden gems and popular attractions
- 🎯 **Personalized Recommendations** - Context-aware suggestions based on preferences
- 🌐 **Offline-Ready Experience** - Access saved trips without connectivity
- 📱 **Mobile-First Design** - Optimized for all devices
- 🎨 **Modern UI/UX** - Beautiful, intuitive interface with smooth animations

## 🚀 Tech Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI + Custom Components
- **Icons**: Lucide React + Phosphor Icons
- **Framework**: GitHub Spark
- **Deployment**: Azure Static Web Apps

## 🏃‍♂️ Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/deepalweb/travelbuddywebapp.git
   cd travelbuddywebapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run deploy:local` - Test with Azure SWA emulator
- `npm run deploy:build` - Build and test with SWA emulator

## 🌐 Deployment

### Automatic Deployment

The app automatically deploys to Azure Static Web Apps when you push to the `main` branch via GitHub Actions.

### Manual Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy using Azure SWA CLI**
   ```bash
   swa deploy dist --env production
   ```

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md).

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   └── ui/             # Base UI components (Radix UI)
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── styles/             # Global styles and themes
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global CSS and custom styles
```

## 🎨 Design System

- **Colors**: Travel-themed palette (Ocean Blue, Coral, Emerald)
- **Typography**: Inter + Poppins font families
- **Components**: Accessible, responsive Radix UI components
- **Animations**: Smooth CSS animations and transitions
- **Responsive**: Mobile-first approach with Tailwind CSS

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for local development:

```env
VITE_APP_ENV=development
VITE_APP_NAME=TravelBuddy
VITE_APP_VERSION=1.0.0
VITE_ENABLE_PWA=true
```

### Azure Static Web Apps

The app is configured for Azure Static Web Apps with:
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Routing**: SPA configuration in `staticwebapp.config.json`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [GitHub Spark](https://github.com/github/spark) framework
- UI components powered by [Radix UI](https://www.radix-ui.com/)
- Icons from [Lucide](https://lucide.dev/) and [Phosphor Icons](https://phosphoricons.com/)
- Deployed on [Azure Static Web Apps](https://azure.microsoft.com/services/app-service/static/)

## 📞 Support

For support, email support@travelbuddy.com or create an issue in this repository.

---

**Made with ❤️ for travelers worldwide**