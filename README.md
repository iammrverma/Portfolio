# iammrverma.com

Personal portfolio of Raj Verma (iammrverma): projects, SaaS work, articles and a DigiPin lookup tool.

Live at https://iammrverma.com, deployed on Vercel.

## Stack

- [Next.js](https://nextjs.org/) (Pages Router)
- [Tailwind CSS](https://tailwindcss.com/) with `@tailwindcss/typography`
- [Framer Motion](https://www.framer.com/motion/)
- [Firebase](https://firebase.google.com/): Firestore for content, Auth for the admin panel
- [Cloudinary](https://cloudinary.com/) for image uploads
- [react-markdown](https://github.com/remarkjs/react-markdown) + `remark-gfm` for articles
- [digipinjs](https://www.npmjs.com/package/digipinjs) for the DigiPin page

## Pages

| Route | What it does |
| --- | --- |
| `/` | Home |
| `/about` | Bio, skills, experience, education |
| `/projects` | Projects, loaded from Firestore `projects` |
| `/saas` | SaaS products, loaded from Firestore `saas` |
| `/articles`, `/articles/[slug]` | Published articles from `articlesMeta` + `articles` |
| `/digipin` | Get the DigiPin for your current location |
| `/admin` | Sign in to add projects, SaaS items and articles |
| `/sitemap.xml` | Generated per request, includes every published article |

## Development

```bash
npm install
npm run dev
```

Analytics (Google Analytics, Microsoft Clarity, Cloudflare Web Analytics) only load in production builds.

## Credits

Originally based on the [Next.js Developer Portfolio Starter Code](https://github.com/codebucks27/Next.js-Developer-Portfolio-Starter-Code) by CodeBucks.

- Fonts from https://fonts.google.com/
- Icons from https://iconify.design/
- Light bulb SVG from https://lukaszadam.com/illustrations
