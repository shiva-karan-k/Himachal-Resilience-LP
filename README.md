# Himachal Hydro-Resilience

Building flood resilience through open data and community collaboration in Himachal Pradesh. AI-powered early warning systems to save lives and protect communities.

## 🌟 Project Overview

This is a comprehensive proposal and landing page for the Himachal Hydro-Resilience initiative - a crowdfunding campaign to build flood prediction and response systems across Himachal Pradesh, India.

### Key Features

- **Landing Page**: Modern, responsive design showcasing the project mission
- **Detailed Proposal**: Comprehensive breakdown of the technical solution, funding goals, and implementation timeline
- **Static Export**: Optimized for deployment on Vercel and other static hosting platforms
- **Mobile Responsive**: Fully responsive design that works on all devices

## 🚀 Tech Stack

- **Framework**: Next.js 13 with App Router
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **TypeScript**: Full type safety
- **Deployment**: Vercel-ready static export

## 📦 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
```

This creates an optimized static export in the `out/` directory, ready for deployment.

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Connect your repository to [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy with the correct settings

### Other Static Hosts

The built files in the `out/` directory can be deployed to any static hosting service:
- Netlify
- AWS S3 + CloudFront
- GitHub Pages
- Cloudflare Pages

## 📁 Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── proposal/          # Proposal page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # Reusable UI components
├── public/               # Static assets (images)
├── lib/                  # Utility functions
└── hooks/               # Custom React hooks
```

## 🎯 Mission

Every donation brings us closer to a future where no family has to say goodbye in a flood. Through AI-powered early warning systems, community coordination, and smart rebuilding, we're creating a model for flood resilience that can be replicated worldwide.

## 🤝 Contributing

This project will be open-sourced upon reaching the $1 Million USD funding goal, making the complete solution available for flood-prone regions worldwide.

## 📄 License

Currently proprietary. Will be released under MIT License upon successful funding.

---

**Built with ❤️ by STED Studio & CyberCubes for the people of Himachal Pradesh**
