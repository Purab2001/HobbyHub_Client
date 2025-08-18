# 🎨 HobbyHub - Connect Through Shared Passions

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Online-brightgreen)](https://hobbyhub-19bff.web.app)
[![React](https://img.shields.io/badge/React-19.1-blue)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6.3.5-yellow)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.7-blue)](https://tailwindcss.com)

## 🌟 Overview

**HobbyHub** is the frontend application for the HobbyHub platform that connects people through shared interests. This React-based web application provides users with:

- Discover and join hobby groups
- Create and manage their own communities
- Interact with like-minded enthusiasts
- Share experiences and knowledge

### Key Links

- **Live Client:** [https://hobbyhub-19bff.web.app](https://hobbyhub-19bff.web.app)
- **Backend Repository:** [HobbyHub Server](https://github.com/Purab2001/HobbyHub_Server)

## 📸 Screenshots

![HobbyHub Homepage](public/screenshot-homepage.png)
![Groups Page](public/screenshot-groups.png)

## ✨ Features

### Core Functionality

- **Group Management**:

  - Browse popular hobby groups
  - Create new groups with custom details
  - Manage your created groups
  - Join/leave groups with one click

- **Social Interaction**:

  - Comment on group discussions
  - Like and interact with posts
  - Real-time updates on group activities

- **User Experience**:
  - Responsive design for all devices
  - Light/dark theme toggle
  - Smooth animations and transitions
  - Loading states and error handling

### Dashboard

- All users have access to a personalized dashboard
- Users can:
  - View an overview of their activity
  - Manage groups they have created or joined
  - Update their profile information (display name, photo, bio)
  - See recent activities related to their groups
- The dashboard centralizes group and profile management for a streamlined experience

## 🛠️ Tech Stack

### Frontend Framework

- **React** (v19.1) - Modern React with latest features
- **Vite** (v6.3.5) - Lightning-fast build tool and dev server

### Styling & UI

- **Tailwind CSS** (v4.1.7) - Utility-first CSS framework
- **DaisyUI** (v5.0.35) - Component library for Tailwind CSS
- **Framer Motion** (v12.12.1) - Smooth animations and transitions

### Authentication & Infrastructure

- **Firebase** (v11.7.3) - Authentication and hosting
- **React Router** (v7.6.0) - Client-side routing

### Additional Libraries

- **React Hook Form** (v7.62.0) - Performant forms with easy validation
- **React Icons** (v5.5.0) - Comprehensive icon library
- **Lottie React** (v2.4.1) - Smooth animations
- **React Toastify** (v11.0.5) - Toast notifications
- **SweetAlert2** (v11.21.2) - Beautiful alert modals
- **React Simple Typewriter** (v5.0.1) - Typewriter effect component

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16+ recommended)
- **npm** (v8+ recommended)
- **Firebase account** for authentication setup

### Installation & Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/Purab2001/HobbyHub_Client.git
   cd HobbyHub_Client
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure Firebase**
   Create a `.env` file in the root directory and add your Firebase configuration:

   ```env
   VITE_API_KEY=your_firebase_api_key
   VITE_AUTH_DOMAIN=your_firebase_auth_domain
   VITE_PROJECT_ID=your_firebase_project_id
   VITE_STORAGE_BUCKET=your_firebase_storage_bucket
   VITE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   VITE_APP_ID=your_firebase_app_id
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## � Project Structure

```
src/
├── assets/          # Images & animations
├── components/      # Reusable UI components
├── context/         # Context providers (Auth, Theme)
├── firebase/        # Firebase configuration
├── layouts/         # Page layouts
├── pages/           # Route pages
│   └── Dashboard/   # Dashboard-specific pages
├── routes/          # Routing configuration
├── ui/              # UI utility components
├── App.jsx          # Main app component
└── main.jsx         # Entry point
```

## � Contact

Abir Shahadat Purab - [a.s.purab0@gmail.com](mailto:a.s.purab0@gmail.com)

---

Built with ❤️ using React and modern web technologies.
