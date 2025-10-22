# Zaklada Dr. Viktor Ružić - Frontend

Modern, responsive Next.js frontend for the Viktor Ruzic Foundation website.

## Features

- 🎨 Modern, responsive design with TailwindCSS
- ⚡ Next.js 14 with App Router
- 🔒 Admin panel with authentication
- 📝 Rich text editor for content management
- 📱 Mobile-first approach
- ♿ WCAG 2.1 accessibility standards
- 🚀 Optimized images and performance
- 🌐 SEO optimization with metadata
- 🎯 TypeScript for type safety

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Forms**: React Hook Form + Zod
- **Rich Text**: React Quill
- **File Upload**: React Dropzone
- **HTTP Client**: Axios
- **Icons**: Heroicons

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Backend API running (see backend README)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update environment variables:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. Run development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin panel pages
│   │   ├── login/         # Login page
│   │   ├── dashboard/     # Admin dashboard
│   │   ├── novosti/       # News management
│   │   ├── stipendije/    # Scholarships management
│   │   └── ...
│   ├── o-zakladi/         # About page
│   ├── novosti/           # News pages
│   ├── stipendije/        # Scholarships page
│   ├── akti/              # Documents page
│   ├── kontakti/          # Contact page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # Reusable components
│   ├── layout/           # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── ui/               # UI components
│   │   ├── NewsCard.tsx
│   │   ├── VideoPlayer.tsx
│   │   ├── Button.tsx
│   │   └── LoadingSpinner.tsx
│   └── admin/            # Admin components
│       ├── AdminLayout.tsx
│       ├── RichTextEditor.tsx
│       └── MediaUploader.tsx
├── lib/                   # Utilities
│   ├── api.ts            # API client
│   └── utils.ts          # Helper functions
├── types/                 # TypeScript types
│   └── index.ts
└── styles/               # Global styles
    └── globals.css
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Pages

### Public Pages

- **/** - Homepage with hero, featured news, and quick links
- **/o-zakladi** - About the foundation
- **/novosti** - News listing
- **/novosti/[slug]** - Individual news article
- **/stipendije** - Scholarships information
- **/akti** - Legal documents
- **/kontakti** - Contact page with form

### Admin Pages

- **/admin/login** - Admin login
- **/admin/dashboard** - Admin dashboard
- **/admin/novosti** - News management
- **/admin/stranice** - Pages management
- **/admin/stipendije** - Scholarships management
- **/admin/dokumenti** - Documents management
- **/admin/media** - Media library

## Key Features

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interface

### SEO Optimization
- Dynamic metadata generation
- Sitemap generation
- Semantic HTML
- Open Graph tags

### Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader support
- Focus management
- ARIA attributes

### Performance
- Image optimization with Next.js Image
- Code splitting
- Lazy loading
- Efficient caching

### Admin Panel Features
- Secure authentication
- Rich text editor for content
- Media upload with drag & drop
- Real-time preview
- Responsive admin interface

## Styling

### TailwindCSS Configuration

Custom design system with:
- Primary color palette (blue)
- Secondary color palette (purple)
- Custom utility classes
- Typography system
- Component classes

### CSS Classes

- `.container-custom` - Responsive container
- `.btn`, `.btn-primary`, `.btn-secondary` - Button styles
- `.card` - Card component
- `.input-field` - Form input
- `.section-padding` - Consistent section spacing
- `.prose-custom` - Typography for rich content

## API Integration

All API calls are centralized in `src/lib/api.ts`:

```typescript
import api, { newsApi, pagesApi, scholarshipsApi } from '@/lib/api';

// Fetch news
const response = await newsApi.getAll();

// Create news
await newsApi.create(data);
```

## Authentication

Admin authentication uses JWT tokens:

1. Login at `/admin/login`
2. Token stored in localStorage
3. Automatically attached to API requests
4. Auto-redirect on 401 responses

## Environment Variables

Required environment variables:

- `NEXT_PUBLIC_API_URL` - Backend API URL
- `NEXT_PUBLIC_SITE_URL` - Frontend site URL
- `NEXTAUTH_SECRET` - NextAuth secret key

## Deployment

### Build for Production

```bash
npm run build
npm run start
```

### Deploy to Vercel

```bash
vercel
```

### Deploy to Other Platforms

Build output is in `.next/` directory. Use Node.js 18+ server.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Follow TypeScript best practices
2. Use existing component patterns
3. Maintain accessibility standards
4. Test on mobile devices
5. Update documentation

## License

Copyright © 2024 Zaklada Dr. Viktor Ružić. All rights reserved.
