# Kevin Arthur: Software Developer & Product Engineer

Source code for [kevinarthur.design](https://www.kevinarthur.design),
a portfolio of software and product work, including Varve, Hutch,
Scent Cousin, OpenCode Harness, and clinical-AI design at minoHealth.

## What this site demonstrates

- Product interfaces designed and shipped in React and TypeScript
- Local-first tools, AI interfaces, and clinical workflows
- Component systems, motion, and accessibility

## Tech stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **3D:** [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/) + Drei
- **Content:** MDX for case studies
- **Deployment:** [Vercel](https://vercel.com/)

## Getting started

```bash
git clone https://github.com/K-Arthur/kevin-arthur-portfolio.git
cd kevin-arthur-portfolio
npm install
npm run dev
```

Site runs at [http://localhost:3000](http://localhost:3000).

## Project structure

```
content/          MDX case studies
public/images/    Static assets
src/app/          Next.js pages and layouts
src/components/   Reusable React components
src/data/         Portfolio data and case-study figures
```

## Content management

- **Personal info, skills, experience:** `src/data/portfolio-data.js`
- **Case studies:** Add `.mdx` files to `content/case-studies/`
- **Hutch figures:** `src/data/hutch-figures.js` and `public/images/case-studies/hutch/`

## License

MIT
