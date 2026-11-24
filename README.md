# Portfolio (Next.js + Tailwind)

Run locally: `npm install && npm run dev`  → http://localhost:3000

Edit your content in `app/data.js` (name, contacts, projects, metrics).
Deploy: push to GitHub, import the repo in Vercel (framework auto-detected).

Optional: to make the contact form real, create an n8n Webhook node and set
`NEXT_PUBLIC_WEBHOOK_URL` in Vercel (Settings → Environment Variables).
