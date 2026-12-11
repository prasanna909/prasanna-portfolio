# Vadla Prasanna Lakshmi — Portfolio

A personal developer portfolio built with **React + Vite + plain CSS**. You can deploy it on **Vercel** from GitHub.

## Run it on your computer

You need Node.js 18 or newer.

```bash
npm install
npm run dev        # open http://localhost:5173
npm run build      # production build in /dist
```

## Where to edit things

| What | Where |
|---|---|
| All text: name, intro, skills, projects, education, certifications, learning | `src/data/portfolio.js` |
| Profile photo | Replace `public/profile.jpg` (use a square image, about 720×720) |
| Resume PDF | Replace `public/Vadla_Prasanna_Lakshmi_Resume.pdf` and keep the same file name |
| Colours and layout | `src/styles.css` (the colour variables are at the top) |
| SEO: title, description, share image | `index.html` |

## Activating a planned project

Every planned project lives in `src/data/portfolio.js` → `projects`. After you build one and push it to GitHub:

```js
{
  id: 'student-mgmt',
  title: 'Student Management System',
  status: 'completed',                       // ← was 'planned'
  github: 'https://github.com/prasanna909/student-management-system',  // ← your repo
  demo: '',                                   // optional live link
  image: '/projects/student-mgmt.png',        // optional screenshot in public/projects/
  ...
}
```

The card switches automatically from **Planned** to **Completed** and shows a working **View on GitHub** button.

> **DeepShield AI** currently links to your GitHub profile. Change `github` to the exact repository URL.

## Contact form

The form sends messages to your email through [FormSubmit](https://formsubmit.co). It needs no account and no backend.
**One-time step:** after the site is live, send yourself a test message. FormSubmit will email you an activation link. Click it, and every message after that will reach your inbox.

## Deploy to Vercel

1. Create a new GitHub repository, for example `portfolio`, and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Portfolio website"
   git branch -M main
   git remote add origin https://github.com/prasanna909/portfolio.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, click **Add New → Project**, and import the repository.
3. Vercel detects Vite automatically: the build command is `npm run build` and the output folder is `dist`. Click **Deploy**.
4. Copy your new URL (for example `https://prasanna-portfolio.vercel.app`). In `index.html`, replace the four `YOUR-SITE-URL` placeholders with it, then push again. This makes link previews on LinkedIn and WhatsApp show your photo.

Every later `git push` redeploys the site automatically.
