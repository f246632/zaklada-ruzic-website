# Frontend Setup Guide

Complete guide to setting up and running the Zaklada Dr. Viktor Ružić frontend.

## Prerequisites

Ensure you have the following installed:
- **Node.js**: 18.x or higher
- **npm**: 9.x or higher
- **Git**: Latest version

Verify installations:
```bash
node --version  # Should be v18.x or higher
npm --version   # Should be 9.x or higher
```

## Installation Steps

### 1. Navigate to Frontend Directory

```bash
cd zaklada-ruzic-website/modern-site/frontend
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TailwindCSS
- TypeScript
- React Hook Form
- Zod
- Axios
- React Quill
- And more...

### 3. Environment Configuration

Create a `.env` file in the frontend directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Authentication (generate a secure random string)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-generate-a-random-string

# API Secret (should match backend)
API_SECRET_KEY=your-api-secret-key-here
```

**Generate secure secrets:**
```bash
# Generate NEXTAUTH_SECRET
openssl rand -base64 32

# Or use Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### 4. Backend API Setup

Ensure the backend API is running before starting the frontend:

1. Backend should be running at `http://localhost:3001`
2. API endpoints should be accessible
3. Database should be set up and migrated

Verify backend is running:
```bash
curl http://localhost:3001/api/health
```

### 5. Start Development Server

```bash
npm run dev
```

The application will start at:
- **Frontend**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin/login

### 6. Verify Installation

Open your browser and visit:
1. http://localhost:3000 - Should show homepage
2. http://localhost:3000/admin/login - Should show admin login

## Development Workflow

### Running the Development Server

```bash
npm run dev
```

Features in development mode:
- Hot module replacement
- Fast refresh
- Error overlay
- TypeScript type checking

### Building for Production

```bash
npm run build
```

This creates an optimized production build in `.next/`

### Running Production Build Locally

```bash
npm run build
npm run start
```

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

Fix linting errors automatically:
```bash
npm run lint -- --fix
```

## Project Structure Overview

```
frontend/
├── public/                 # Static files
│   └── robots.txt         # SEO robots file
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── admin/        # Admin panel pages
│   │   ├── (pages)/      # Public pages
│   │   ├── layout.tsx    # Root layout
│   │   └── page.tsx      # Homepage
│   ├── components/        # React components
│   │   ├── admin/        # Admin components
│   │   ├── layout/       # Layout components
│   │   └── ui/           # UI components
│   ├── lib/              # Utilities
│   │   ├── api.ts        # API client
│   │   └── utils.ts      # Helper functions
│   ├── styles/           # Global styles
│   │   └── globals.css   # Global CSS
│   └── types/            # TypeScript types
│       └── index.ts      # Type definitions
├── .env                   # Environment variables (create this)
├── .env.example          # Environment template
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # TailwindCSS configuration
├── tsconfig.json         # TypeScript configuration
├── package.json          # Dependencies
└── README.md             # Documentation
```

## Common Issues & Solutions

### Issue: Port 3000 already in use

**Solution:**
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or use a different port
PORT=3001 npm run dev
```

### Issue: API connection refused

**Solution:**
1. Verify backend is running at the correct port
2. Check `NEXT_PUBLIC_API_URL` in `.env`
3. Verify no CORS issues in backend configuration

### Issue: Module not found errors

**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Next.js cache
rm -rf .next
npm run dev
```

### Issue: TypeScript errors

**Solution:**
```bash
# Run type checking
npm run type-check

# Clear TypeScript cache
rm -rf .next tsconfig.tsbuildinfo
npm run dev
```

### Issue: TailwindCSS styles not applying

**Solution:**
1. Check `tailwind.config.ts` content paths
2. Verify `globals.css` imports Tailwind directives
3. Restart development server

## Admin Panel Access

### Default Admin Credentials

⚠️ **IMPORTANT**: Change these immediately after first login!

These are set up in the backend database:
- **Email**: admin@zaklada-ruzic.hr
- **Password**: (set during backend setup)

### Creating Admin Users

Admin users are created through the backend. See backend documentation.

### Admin Panel Routes

- `/admin/login` - Login page
- `/admin/dashboard` - Dashboard
- `/admin/novosti` - News management
- `/admin/stranice` - Pages management
- `/admin/stipendije` - Scholarships management
- `/admin/dokumenti` - Documents management
- `/admin/media` - Media library

## API Integration

### API Client Configuration

The API client is configured in `src/lib/api.ts`:

```typescript
import api, { newsApi } from '@/lib/api';

// Example: Fetch all news
const response = await newsApi.getAll();

// Example: Create news
const newArticle = await newsApi.create({
  title: 'Nova novost',
  content: 'Sadržaj...',
  // ...
});
```

### Authentication Flow

1. User logs in at `/admin/login`
2. JWT token received from backend
3. Token stored in `localStorage`
4. Token automatically attached to API requests
5. Protected routes check for valid token

## Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

```bash
# Using Vercel CLI
npm install -g vercel
vercel
```

### Deploy to Other Platforms

#### Requirements:
- Node.js 18+ runtime
- Environment variables configured
- Backend API accessible

#### Build and deploy:
```bash
npm run build
npm run start
```

### Environment Variables for Production

Set these in your hosting platform:

```env
NEXT_PUBLIC_API_URL=https://api.zaklada-ruzic.hr
NEXT_PUBLIC_SITE_URL=https://zaklada-ruzic.hr
NEXTAUTH_URL=https://zaklada-ruzic.hr
NEXTAUTH_SECRET=<production-secret>
API_SECRET_KEY=<production-api-key>
```

## Performance Optimization

### Image Optimization

Next.js automatically optimizes images. Best practices:

```tsx
import Image from 'next/image';

<Image
  src="/path/to/image.jpg"
  alt="Description"
  width={800}
  height={600}
  priority // For above-the-fold images
/>
```

### Code Splitting

Next.js automatically splits code by route. For component-level splitting:

```tsx
import dynamic from 'next/dynamic';

const DynamicComponent = dynamic(() => import('./Component'), {
  loading: () => <LoadingSpinner />,
});
```

### Caching Strategy

Configure caching in `next.config.js`:

```javascript
module.exports = {
  images: {
    minimumCacheTTL: 60,
  },
};
```

## Testing

### Manual Testing Checklist

- [ ] Homepage loads correctly
- [ ] Navigation works on all pages
- [ ] News articles display properly
- [ ] Contact form validates and submits
- [ ] Admin login works
- [ ] Admin CRUD operations work
- [ ] Responsive design on mobile
- [ ] Images load and display correctly
- [ ] SEO metadata is present

### Browser Testing

Test on:
- Chrome (desktop & mobile)
- Firefox
- Safari (desktop & mobile)
- Edge

## Maintenance

### Updating Dependencies

```bash
# Check for updates
npm outdated

# Update all dependencies
npm update

# Update specific package
npm install <package>@latest
```

### Security Updates

```bash
# Check for security vulnerabilities
npm audit

# Fix automatically
npm audit fix

# Fix with breaking changes
npm audit fix --force
```

## Support

For issues or questions:
1. Check this documentation
2. Review error messages in console
3. Check backend API logs
4. Contact development team

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [React Documentation](https://react.dev)
