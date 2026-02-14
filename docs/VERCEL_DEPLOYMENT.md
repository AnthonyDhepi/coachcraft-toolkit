# Vercel Deployment

## 1) Push Repository

1. Create repo: `coachcraft-toolkit` under `https://github.com/AnthonyDhepi`.
2. Push branch `main`.

## 2) Import in Vercel

1. Open Vercel dashboard.
2. Click **Add New Project**.
3. Import `AnthonyDhepi/coachcraft-toolkit`.

## 3) Configure Build

- Framework preset: **Next.js**
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: default (Next.js)

## 4) Environment Variables

- None required for v1.

## 5) Deploy and Verify

After deployment, verify:

- `/`
- `/tools`
- `/tools/bmr`
- `/tools/tdee`
- `/tools/macros`
- `/tools/one-rep-max`
- `/tools/powerlifting-score`
- `/tools/heart-rate-zones`
- `/tools/calipers`
- `/tools/sweat-rate`
- `/tools/goal-weight`
- `/tools/plate-calculator`
- `/tools/pace-converter`
- `/docs`
- `/docs/future-enhancements`

## 6) Custom Domain (Optional)

1. Go to Project Settings -> Domains.
2. Add your domain.
3. Follow DNS records prompted by Vercel.
4. Re-check HTTPS and route availability.
