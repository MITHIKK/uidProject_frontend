# Music Lesson System - Frontend

A modern React-based frontend for the Music Lesson Management System featuring Material-UI components, Stripe payment integration, and responsive design.

## Features

- 🎨 Modern Material-UI design system
- 💳 Stripe payment integration
- 🎵 Instructor profiles and booking system
- 📱 Fully responsive mobile-first design
- 🔐 JWT-based authentication
- ⭐ Comprehensive feedback and rating system
- 📊 Interactive charts and analytics

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```
   App will open at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```

## Environment Setup

The frontend expects the backend API to be running on `http://localhost:5001` (configured via proxy in package.json).

For production, update API URLs in the components to point to your deployed backend.

## Deployment

### Netlify
1. Build the app: `npm run build`
2. Upload the `build` folder to Netlify
3. Set environment variables for production API URL

### Vercel
1. Connect your GitHub repository
2. Vercel will automatically detect it's a React app
3. Set build command: `npm run build`
4. Set output directory: `build`

## Technologies Used

- **React 19** - Frontend framework
- **Material-UI** - Component library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Stripe** - Payment processing
- **Framer Motion** - Animations
- **Recharts** - Data visualization