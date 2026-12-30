# Neeraj Gym — 3D Fitness & Training Studio

Full-stack gym and workout platform built with **Next.js 16 (App Router)**, **TypeScript**, **Three.js / React Three Fiber**, **Framer Motion**, and **Prisma (SQLite)**.

- **Repository:** [github.com/yadavnee/Neeraj-GYM](https://github.com/yadavnee/Neeraj-GYM)

## Key Features
- Interactive **Three.js / React Three Fiber** 3D hero viewport
- Multi-route App Router interface (`/about`, `/services`, `/trainers`, `/pricing`, `/ai-coach`, `/login`, `/dashboard`, `/admin`)
- Keyword-aware training assistant widget and Prisma ORM session/booking server actions

## Local Setup
```bash
git clone https://github.com/yadavnee/Neeraj-GYM.git
cd Neeraj-GYM
npm install
npx prisma db push
npm run dev
```
*(Note: Because `/dashboard` and `/admin` use dynamic Next.js server actions with Prisma SQLite, run locally or host on a Node-enabled platform rather than static HTML hosting.)*

## Developer
**Neeraj Yadav** — B.Sc. Computer Science (2024–2027), Thakur College of Science & Commerce, Mumbai  
[GitHub](https://github.com/yadavnee) · [LinkedIn](https://www.linkedin.com/in/neeraj-yadav-a53a84458/) · [neerajjyadavv11@gmail.com](mailto:neerajjyadavv11@gmail.com)
