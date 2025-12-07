# WebiSaga - Webtoon Reading Platform

A modern, full-stack web application for reading and publishing webtoons, built with React and Express.js.

![WebiSaga](https://img.shields.io/badge/WebiSaga-v1.0.0-green)
![React](https://img.shields.io/badge/React-19.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-blue)
![Express](https://img.shields.io/badge/Express-4.21.2-green)

## 📖 About

WebiSaga is a digital comic and webtoon reading platform inspired by popular services like WEBTOON. It provides users with an intuitive interface to discover, read, and manage their favorite comic series while offering creators tools to publish and share their work.

## ✨ Features

- 🏠 **Home Page**: Featured content, trending series, daily update schedule
- 🔍 **Discovery**: Advanced search with genre filters and category browsing
- 📖 **Reader**: Immersive reading experience with smooth navigation
- 📚 **Library**: Manage subscriptions, favorites, and reading history
- 🎨 **Creator Dashboard**: Publish and manage your own series
- 📊 **Rankings**: View top series by popularity, ratings, and more
- 🏷️ **Categories**: Browse content by genre and category
- 📱 **Responsive Design**: Mobile-first design that works on all devices

## 🛠️ Technology Stack

### Frontend
- React 19 with TypeScript
- Tailwind CSS for styling
- Vite for build tooling
- Wouter for routing
- TanStack Query for data fetching

### Backend
- Express.js with TypeScript
- PostgreSQL database
- Drizzle ORM
- Node.js 18+

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0.0 or higher
- npm 8.0.0 or higher
- PostgreSQL (optional for development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd WebiSaga
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (optional)
   Create a `.env` file:
   ```env
   DATABASE_URL=postgresql://user:password@localhost:5432/webisaga
   PORT=5000
   NODE_ENV=development
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Access the application**
   Open your browser and navigate to `http://localhost:5000`

## 📁 Project Structure

```
WebiSaga/
├── client/              # React frontend application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── lib/         # Utilities and mock data
│   │   └── hooks/       # Custom React hooks
│   └── public/          # Static assets
├── server/              # Express backend
│   ├── index.ts         # Server entry point
│   ├── routes.ts        # API routes
│   └── storage.ts       # Data storage interface
├── shared/              # Shared types and schemas
│   └── schema.ts        # Database schema
└── script/              # Build scripts
```

## 📚 Documentation

- **[PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md)** - Complete project documentation
- **[DIAGRAMS.md](./DIAGRAMS.md)** - System diagrams (Use Cases, ERD, Flows)
- **[PRESENTATION_GUIDE.md](./PRESENTATION_GUIDE.md)** - College presentation guide
- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Detailed setup instructions
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Quick reference summary

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run check` - Type check with TypeScript
- `npm run db:push` - Push database schema changes

## 🌐 Deployment

### Render Deployment

1. Create a PostgreSQL database on Render
2. Connect your GitHub repository
3. Set environment variables:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `NODE_ENV`: `production`
4. Deploy!

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed deployment instructions.

## 📊 Project Statistics

- **Pages**: 11 main pages
- **Components**: 50+ reusable components
- **Routes**: 10+ client-side routes
- **Genres**: 13+ categories supported
- **Status**: Development/Prototype Phase

## 🔮 Future Enhancements

- [ ] User authentication and authorization
- [ ] Complete database implementation
- [ ] Image upload functionality
- [ ] Real-time notifications
- [ ] Payment integration
- [ ] AI-based recommendations
- [ ] Mobile app (React Native)

## 🎓 For College Presentation

If you're presenting this project, check out:
- **[PRESENTATION_GUIDE.md](./PRESENTATION_GUIDE.md)** - Complete presentation guide
- **[DIAGRAMS.md](./DIAGRAMS.md)** - Visual diagrams for slides

## 📝 License

MIT License - feel free to use this project for learning and portfolio purposes.

## 👨‍💻 Development

This project was built as a full-stack web application demonstrating:
- Modern React development practices
- TypeScript for type safety
- RESTful API design
- Database schema design
- Responsive UI/UX design
- Component-based architecture

## 🤝 Contributing

This is a portfolio/educational project. Feel free to fork and experiment!

## 📧 Contact

For questions or feedback about this project, please refer to the documentation files.

---

**Built with ❤️ using modern web technologies**

