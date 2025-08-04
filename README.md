# Kulaa - Food Social Platform

A modern, full-featured food social platform built with Next.js, TypeScript, and Tailwind CSS. Connect with food lovers, discover amazing restaurants, and share your culinary experiences.

## 🚀 Features

### Core Features
- **User Authentication** - Secure sign-up and sign-in with JWT
- **Social Feed** - Share and discover food experiences
- **Restaurant Discovery** - Browse restaurants with detailed information
- **Advanced Search** - Find restaurants, dishes, and users
- **User Profiles** - Complete user profiles with posts and reviews
- **Settings Management** - Comprehensive user settings and preferences

### Social Features
- Create and share food posts
- Like, comment, and share posts
- Follow other users
- Restaurant tagging in posts
- User reviews and ratings

### Restaurant Features
- Detailed restaurant pages
- Menu display with categories
- Photo galleries
- Review system
- Location-based search

### User Experience
- Responsive design for all devices
- Modern UI with smooth animations
- Real-time interactions
- Intuitive navigation
- Dark/light mode support

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **UI Components**: Custom component library
- **Authentication**: JWT with HTTP-only cookies

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kulaa-nextjs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   Edit `.env.local` with your configuration values.

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# API Configuration
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
NEXT_PUBLIC_API_TIMEOUT=10000

# Authentication
NEXT_PUBLIC_JWT_SECRET=your-jwt-secret-key
NEXT_PUBLIC_AUTH_COOKIE_NAME=kulaa-auth

# File Upload
NEXT_PUBLIC_UPLOAD_URL=http://localhost:8080/api/files/upload
NEXT_PUBLIC_MAX_FILE_SIZE=5242880

# Feature Flags
NEXT_PUBLIC_ENABLE_SOCIAL_FEATURES=true
NEXT_PUBLIC_ENABLE_PAYMENTS=false
```

## 📁 Project Structure

```
kulaa-nextjs/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (app)/             # Protected app routes
│   │   │   ├── home/          # Home page
│   │   │   ├── landing/       # Landing page
│   │   │   ├── social/        # Social feed
│   │   │   ├── search/        # Search page
│   │   │   ├── restaurant/    # Restaurant pages
│   │   │   ├── profile/       # User profiles
│   │   │   └── settings/      # User settings
│   │   ├── sign-in-users/     # Authentication pages
│   │   ├── email-verification-users/
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Root page
│   │   └── providers.tsx      # Global providers
│   ├── components/            # Reusable components
│   │   ├── ui/               # Base UI components
│   │   ├── header/           # Header component
│   │   ├── footer/           # Footer component
│   │   └── ...               # Feature-specific components
│   ├── config/               # Configuration files
│   ├── data/                 # Data fetching hooks
│   ├── stores/               # Zustand stores
│   ├── utils/                # Utility functions
│   ├── assets/               # Static assets
│   └── lib/                  # Library configurations
├── public/                   # Public assets
├── env.example              # Environment variables template
└── package.json             # Dependencies and scripts
```

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier

## 🎨 Design System

The application uses a custom design system built with Tailwind CSS:

### Colors
- **Primary**: Purple (#8039DD)
- **Secondary**: Gray scale
- **Success**: Green
- **Warning**: Yellow
- **Error**: Red

### Typography
- **Font Family**: Inter, system fonts
- **Headings**: Bold weights
- **Body**: Regular weights

### Components
- Buttons (default, plain, outline)
- Input fields
- Cards
- Modals
- Navigation
- Forms

## 🔐 Authentication

The application uses JWT-based authentication with the following features:

- Secure token storage in HTTP-only cookies
- Automatic token refresh
- Protected routes
- User session management
- Logout functionality

## 📱 Responsive Design

The application is fully responsive and optimized for:

- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🧪 Testing

To run tests:

```bash
npm run test
```

## 📦 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The application can be deployed to any platform that supports Next.js:

- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Railway

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Contact the development team

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- All contributors and users of the platform

---

**Built with ❤️ by the Kulaa Team**
