<div align="center">

<img src="public/favicon.png" alt="Amr Mohamed logo" width="96" />

# Mr. Amr Mohamed Ahmed

**English teaching tailored to every learner, backed by classroom experience since 1995.**

IELTS · TOEFL · Academic Writing · Gulf & Egyptian curricula · Teacher training

[![Live site](https://img.shields.io/badge/Live_site-visit-c9a961?style=for-the-badge)](https://mr-amr-mohamed.vercel.app/)
[![Free tests](https://img.shields.io/badge/Free_English_tests-start-1e3a5f?style=for-the-badge)](https://mr-amr-mohamed.vercel.app/quiz)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-book_a_call-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/201205452322)

![Next.js](https://img.shields.io/badge/Next.js_14-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_18-20232a?logo=react)
![Three.js](https://img.shields.io/badge/Three.js-000000?logo=threedotjs)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-0f172a?logo=tailwindcss)
![Supabase](https://img.shields.io/badge/Supabase-1c1c1c?logo=supabase)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel)

<a href="https://mr-amr-mohamed.vercel.app/"><img src="public/assets/images/thumbnail.jpg" alt="Master English with Amr Mohamed Ahmed: IELTS, TOEFL and K-12" width="820" /></a>

</div>

## Meet your teacher

Senior English Language Expert, **AUC Certified Trainer** and **English Language Supervisor** at Egypt's Ministry of Education, with 9 years of teaching in Saudi Arabia and 5 years online across five Gulf curricula.

## One site, a whole classroom

| For students and parents | For the teacher |
|---|---|
| 📝 Free practice tests from beginner to IELTS | 🧩 Test builder with multiple choice, true/false and essays |
| 🎯 Placement test with a CEFR level (A1 to C2) | ✅ Automatic grading, manual scoring and CSV export |
| 🤖 AI study assistant | 📈 Student progress and visitor analytics |
| 🌍 English and Arabic, light and dark | 🔔 In-app notifications and admin management |
| 📲 Installable on phones and desktops | 🔌 Claude connector to draft and publish tests |

## Run it locally

You need Node.js, a [Supabase](https://supabase.com) project and, for the AI assistant, a Gemini API key.

```bash
npm install
cp .env.example .env.local   # fill in your keys
npx supabase link            # connect your Supabase project
npx supabase db push         # create the tables and starter tests
npm run dev                  # http://localhost:3000
```

Run the quiz tests with `npm run test:quiz`. To deploy, import the repository into [Vercel](https://vercel.com) with the **Next.js** preset and add the same environment variables.

## Find your way around

| Path | What lives there |
|---|---|
| `data/content.js` | Site copy, links and contacts: **edit text here** |
| `data/ar.js` | Arabic translation of the main site |
| `app/`, `components/` | Next.js pages and UI |
| `public/admin/`, `public/quiz/` | Teacher area and student test pages |
| `server/`, `lib/` | API handlers |
| `supabase/migrations/` | Database schema and starter tests |

**More:** [Admin setup](docs/admin-dashboard-setup.md) · [Quizzes](docs/quizzes-setup.md) · [Project map](PROJECT_STRUCTURE.md) · [Known issues](docs/issues.md)

## Get in touch

[WhatsApp](https://wa.me/201205452322) · [Telegram](https://t.me/01024394486) · [Email](mailto:amrmohammed4111@gmail.com) · [LinkedIn](https://www.linkedin.com/in/amr-mohammed-94694435b/)

<div align="center">
<sub>© 2026 Amr Mohamed Ahmed</sub>
</div>
