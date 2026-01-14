# Cerletic Workspace - Frontend

Frontend application for the Cerletic Workspace internal company management portal.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **State**: React Context API
- **HTTP Client**: Axios

## Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/            # Next.js App Router pages
├── components/     # React components
│   ├── ui/         # Reusable UI components
│   ├── layout/     # Layout components
│   └── [module]/   # Feature-specific components
├── context/        # React Context providers
├── hooks/          # Custom React hooks
├── services/       # API client services
├── lib/            # Utilities and helpers
└── types/          # Type definitions
```

## Environment Variables

- `NEXT_PUBLIC_API_URL` - Backend API URL (default: http://localhost:5000/api)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License

Proprietary - Cerletic Automation
