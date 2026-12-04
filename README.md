# Zayyan Shaikh | Portfolio

Mera personal portfolio website, Karachi se. Mobile aur desktop dono ke liye bana hai.

**Live:** https://class-05-zayyanshaikh.vercel.app

![Portfolio home page](docs/preview.png)

## Features

- Responsive, mobile-first design
- Home, About aur Contact pages
- Current page navbar mein highlight hota hai
- Contact form jo visitor ki email app mein tayyar message kholta hai
- Truck art se inspired colors

## Tech stack

- [Next.js 15](https://nextjs.org) (App Router)
- React 19
- TypeScript
- Tailwind CSS 3
- Fontsource (Bricolage Grotesque, Figtree)
- Vercel pe deploy

## Apne computer pe chalayein

Node.js 20 ya naya version chahiye.

```bash
git clone https://github.com/zyanshykh/class-05-portfolio-nextjs.git
cd class-05-portfolio-nextjs
npm install
```

Root folder mein `.env.local` file banayein:

```bash
NEXT_PUBLIC_CONTACT_EMAIL=you@example.com
```

Phir:

```bash
npm run dev
```

Browser mein http://localhost:3000 kholein.

## Folder structure

```
src/app/
├── page.tsx          # Home
├── about/page.tsx    # About
├── contact/page.tsx  # Contact form
├── components/       # Navbar, Footer
├── layout.tsx        # Common layout aur metadata
└── globals.css       # Global styles
```

## Aage kya

- [ ] Projects section
- [ ] Contact form ke liye apni API route (backend)

## Author

**Zayyan Shaikh** · [GitHub](https://github.com/zyanshykh)
