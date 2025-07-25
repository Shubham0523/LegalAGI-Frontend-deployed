# ⚖️ NyayraAI LegalAGI Frontend

[![License: BSL 1.1](https://img.shields.io/badge/License-BSL%201.1-blue.svg)](LICENSE)
[![Bun](https://img.shields.io/badge/Runtime-Bun-black)](https://bun.sh)
[![Next.js](https://img.shields.io/badge/Framework-Next.js-black)](https://nextjs.org)
[![Clerk](https://img.shields.io/badge/Auth-Clerk-purple)](https://clerk.com)
[![Supabase](https://img.shields.io/badge/Database-Supabase-green)](https://supabase.com)
[![Prisma](https://img.shields.io/badge/ORM-Prisma-indigo)](https://prisma.io)

A modern, full-stack frontend for the **NyayraAI Legal RAG platform** — a sophisticated Retrieval-Augmented Generation (RAG) system specialized in Indian law. This frontend delivers a secure, session-based legal AI chat experience with comprehensive user authentication, persistent conversation history, and an intuitive user interface designed for legal professionals and citizens seeking legal guidance.

---

## 🌟 Key Features

### 🔐 **Robust Authentication System**

- Secure user sign-up/sign-in with Clerk authentication
- JWT-based session management with automatic token refresh
- Protected routes ensuring authorized access to legal consultations

### 💬 **Intelligent Legal Chat Assistant**

- Real-time chat interface powered by specialized Indian law LLM
- Context-aware responses leveraging comprehensive legal databases
- Session-based conversations with intelligent context retention

### 🧾 **Advanced Session Management**

- Persistent chat history stored securely per user/session
- Conversation threading similar to professional chat platforms
- Complete CRUD operations for session management

### 🔧 **Custom API Development**

- **Chat Storage API**: Secure storage of conversation data with user authentication
- **Session Retrieval API**: Efficient fetching of user's chat history and sessions
- **Session Management API**: Full session lifecycle management including creation and deletion
- **Real-time Integration**: Seamless connection to NyayraAI's FastAPI backend

### 🏠 **Professional Landing Page**

- Comprehensive project overview with vision and mission statements
- Feature showcase highlighting platform capabilities
- Data Pipeline Architecture overview

### ⚡ **Performance & Reliability**

- Built with Bun runtime for superior performance
- Optimized API calls and efficient state management
- Responsive design ensuring seamless experience across devices

---

## 🧱 Technical Architecture

| Component           | Technology                         | Purpose                             | Implementation Details                                |
| ------------------- | ---------------------------------- | ----------------------------------- | ----------------------------------------------------- |
| **Runtime**         | Bun                                | High-performance JavaScript runtime | 2x faster than Node.js, native TypeScript support     |
| **Framework**       | Next.js 14 (App Router)            | React-based frontend with SSR       | Latest App Router for optimal performance             |
| **Authentication**  | Clerk                              | Enterprise-grade auth solution      | JWT tokens, middleware protection, session management |
| **Database**        | Supabase (PostgreSQL)              | Scalable cloud database             | Real-time subscriptions, row-level security           |
| **ORM**             | Prisma                             | Type-safe database client           | Auto-generated types, migration management            |
| **Styling**         | Tailwind CSS                       | Utility-first CSS framework         | Responsive design, custom component library           |
| **API Integration** | Custom Next.js APIs + External RAG | Full-stack API development          | RESTful endpoints, error handling, validation         |

---

## 🚀 Quick Start Guide

### Prerequisites

Ensure you have the following installed and configured:

- **[Bun](https://bun.sh/docs/installation)** (v1.0 or higher)
- **Git** for version control
- **Supabase project** with PostgreSQL database
- **Clerk project** with frontend API and JWT configuration
- **Running instance** of NyayraAI RAG backend service

### Installation Steps

1. **Clone the Repository**

   ```bash
   git clone https://github.com/NyayraAI/LegalAGI-Frontend.git
   cd LegalAGI-Frontend
   ```

2. **Install Dependencies**

   ```bash
   bun install
   ```

3. **Environment Configuration**

   ```bash
   cp .env.example .env
   ```

   Configure your `.env` file with the following variables:

   ```env
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key
   CLERK_SECRET_KEY=sk_test_your_secret_key

   # Supabase Configuration
   DIRECT_URL=https://your-project-id.supabase.co
   DATABASE_URL=postgresql://postgres:[password]@db.[ref].supabase.co:5432/postgres

   # NyayraAI Backend Integration
   FASTAPI_BASE_URL=https:https://your-project
   FASTAPI_AUTH_KEY=xxxx
   ```

4. **Database Setup**

   ```bash
   # Generate Prisma client
   bunx prisma generate

   # Run database migrations
   bunx prisma migrate dev --name init

   ```

5. **Development Server**

   ```bash
   bun run dev
   ```

   Access the application at: **http://localhost:3000**

---

## 💬 Chat Experience Features

### User Journey

1. **Authentication**: Secure login via Clerk with multiple provider options
2. **Session Creation**: Automatic session creation for new conversations
3. **Legal Consultation**: Real-time chat with AI specialized in Indian law
4. **History Management**: Access to previous conversations and sessions
5. **Session Control**: Users can create, view, and delete their chat sessions

---

## 🔐 Security Implementation

### Authentication & Authorization

- **Clerk Integration**: Enterprise-grade authentication with social login options
- **JWT Validation**: Secure token validation on all protected routes
- **Middleware Protection**: Route-level protection using Next.js middleware

### Data Security

- **Supabase RLS**: Row-level security policies protecting user data
- **API Validation**: Input validation and sanitization on all endpoints
- **Environment Variables**: Sensitive data stored securely in environment variables

---

## 🚀 Performance Optimizations

### Frontend Optimizations

- **Bun Runtime**: Superior performance compared to traditional Node.js
- **Next.js App Router**: Optimized rendering with RSC (React Server Components)
- **Code Splitting**: Automatic code splitting for faster page loads

---

## 🚀 Deployment Guide

### Environment Setup

1. **Production Environment Variables**: Configure all environment variables for production
2. **Database Migration**: Run Prisma migrations on production database
3. **Build Optimization**: Optimize build for production deployment

### Deployment Options

- **Vercel**: Recommended platform for Next.js applications
- **Railway**: Alternative platform with database support
- **Docker**: Containerized deployment option

---

## 🤝 Contributing Guidelines

We welcome contributions from the developer community!

### Development Workflow

1. **Fork the Repository**

   ```bash
   git fork https://github.com/NyayraAI/LegalAGI-Frontend.git
   ```

2. **Create Feature Branch**

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Development Standards**

   - Follow TypeScript best practices
   - Maintain consistent code formatting
   - Write comprehensive commit messages
   - Add appropriate documentation

4. **Testing Requirements**

   - Test new features thoroughly
   - Ensure existing functionality remains intact
   - Add unit tests for new components

5. **Submit Pull Request**
   ```bash
   git commit -m "feat: add your feature description"
   git push origin feature/your-feature-name
   ```

### Code Style Guidelines

- Use TypeScript for all new code
- Follow React best practices and hooks patterns
- Implement proper error handling
- Add JSDoc comments for complex functions

---

## 📄 License Information

This project is licensed under the **Business Source License 1.1**:

- ❌ **Non-commercial use only** until January 1, 2027
- ✅ **Converts to Apache 2.0** after the change date
- 💼 **Commercial licensing available** - contact us for terms

For detailed license terms, see the [LICENSE](LICENSE) file.

---

## 📞 Support & Contact

### Community Support

- 🐞 **Bug Reports**: [GitHub Issues](https://github.com/NyayraAI/LegalAGI-Frontend/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/NyayraAI/LegalAGI-Frontend/discussions)
- 📚 **Documentation**: Available in the `/docs` directory

### Direct Contact

- 📧 **Email**: shubhamarora2306@gmail.com
- 🌐 **Website**: Coming soon
- 💼 **Commercial Inquiries**: Available upon request

### Response Times

- **Community Issues**: 24-48 hours
- **Critical Bugs**: Within 12 hours
- **Feature Requests**: Weekly review cycle

---

## 🙏 Acknowledgements

Built by [Shubham Arora](https://github.com/Shubham0523) and the NyayraAI community using industry-leading technologies:

- **[Clerk](https://clerk.com)** - Comprehensive authentication and user management
- **[Supabase](https://supabase.com)** - Open-source Firebase alternative with PostgreSQL
- **[Prisma](https://prisma.io)** - Next-generation ORM with type safety
- **[Next.js](https://nextjs.org)** - React framework with App Router
- **[Bun](https://bun.sh)** - All-in-one JavaScript runtime and package manager
- **[Tailwind CSS](https://tailwindcss.com)** - Utility-first CSS framework

Special thanks to the open-source community and all contributors who make projects like this possible.

---

## 🎯 Future Roadmap

### Planned Features

- **Multi-language Support**: Hindi and other regional languages
- **Voice Integration**: Speech-to-text and text-to-speech capabilities
- **Document Analysis**: PDF and document upload for legal analysis
- **Advanced Analytics**: User interaction insights and chat analytics
- **Mobile Applications**: Native iOS and Android applications

### Technical Improvements

- **Performance Enhancements**: Further optimization of response times
- **Advanced Caching**: Implement Redis for improved performance
- **Microservices Architecture**: Scalable backend architecture
- **AI Model Improvements**: Enhanced legal reasoning capabilities

---

_Last Updated: July 2025_
