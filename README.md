# EduFlow

**Your Learning. Your Progress. Your Future.**

EduFlow is a student learning platform built with React. Students can find courses, track progress module by module, manage tasks, keep a profile and search millions of books through the Open Library API.

It was built for Assignment No. 3 (React-Based Web Application) of Web Application Development at Capital University of Science & Technology (CUST), Islamabad.

- **Live application:** https://eduflow-student-portal-red.vercel.app
- **Repository:** https://github.com/harisaltaf151-bit/eduflow-react-student-portal

![EduFlow dashboard](docs/screenshots/dashboard.png)

## Features

| Page | Route | What it does |
| --- | --- | --- |
| Dashboard | `/` | Greeting, student card, current course, statistics, tasks, study chart, activity and recommendations |
| Courses | `/courses` | Search, subject and level filters, four sort orders, enrolment and bookmarks |
| Course details | `/courses/:id` | Objectives, instructor, modules and progress tracking on a dynamic route |
| Profile | `/profile` | Editable form with validation, saved in the browser |
| Resources | `/resources` | Live book search with loading, error, empty and missing cover states |
| Saved courses | `/saved` | Bookmarked courses that persist after a refresh |
| Not found | any other address | 404 page with a link back to the dashboard |

Other details:

- Catalogue filters are stored in the URL, so a filtered list can be refreshed or shared.
- Leaving a course, removing a bookmark and deleting a task can all be undone.
- The layout adapts from a full sidebar on desktop to an icon rail on tablets and a tab bar on phones.
- It supports keyboard use, visible focus, screen reader labels and reduced motion.

### Sample data

The student details are real. Courses and instructors are sample content written for this project. A first visit also shows sample progress, tasks and activity, which are labelled and can be removed with **Clear sample data** on the dashboard. Every statistic is calculated from what is stored, not typed in.

## Technologies

React 19, Vite, JavaScript, React Router, Context API, custom CSS, Lucide React icons and the Open Library Search API. There is no backend and no API key.

## Run it locally

You need Node.js 20.19, or 22.12 or later.

```bash
git clone https://github.com/harisaltaf151-bit/eduflow-react-student-portal.git
cd eduflow-react-student-portal
npm install
npm run dev
```

Then open the address shown in the terminal, usually http://localhost:5173.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check the code with Oxlint |

## Project structure

```text
src/
  components/   Reusable pieces grouped by area: courses, dashboard, layout, profile, resources, ui
  context/      Context providers and hooks for profile, learning data and messages
  data/         Course catalogue, instructors, default profile and sample progress
  hooks/        useLocalStorage and useBookSearch
  pages/        One component per route
  styles/       Design tokens, layout, components, figures and page styles
  utils/        Filtering, sorting, progress, date and validation functions
  App.jsx       Routes
  main.jsx      Providers and entry point
```

## Where each requirement is used

| Requirement | Example |
| --- | --- |
| Functions, arrow functions, arrays and objects | `src/utils/progress.js` |
| `map()`, `filter()`, `find()` | `src/utils/courses.js`, `src/utils/progress.js` |
| Destructuring and spread operator | `src/context/LearningProvider.jsx` |
| Reusable components and props | `src/components/courses/CourseCard.jsx`, `src/components/ui/Field.jsx` |
| `useState`, controlled forms and events | `src/components/profile/ProfileForm.jsx`, `src/components/dashboard/TaskForm.jsx` |
| Lists, keys and conditional rendering | `src/components/dashboard/TaskList.jsx` |
| `fetch()` in `useEffect()`, loading and errors | `src/hooks/useBookSearch.js`, `src/pages/ResourcesPage.jsx` |
| React Router and dynamic routes | `src/App.jsx`, `src/pages/CourseDetailsPage.jsx` |
| Context API | `src/context/` |
| Responsive CSS | `src/styles/layout.css`, `src/styles/pages.css` |

## API

Book data comes from the [Open Library Search API](https://openlibrary.org/dev/docs/api/search):

```text
GET https://openlibrary.org/search.json?q=computer+science&page=1&limit=18
```

`useBookSearch` sends the request, cancels it when the search changes, and stops waiting after 20 seconds. Covers come from `covers.openlibrary.org`. A book without a cover shows its title instead.

## Screenshots

| Courses | Course details |
| --- | --- |
| ![Course catalogue](docs/screenshots/courses.png) | ![Course details](docs/screenshots/course-details.png) |

| Resource library | Saved courses |
| --- | --- |
| ![Resource library](docs/screenshots/resources.png) | ![Saved courses](docs/screenshots/saved.png) |

| Profile | Phone layout |
| --- | --- |
| ![Student profile](docs/screenshots/profile.png) | <img src="docs/screenshots/mobile-dashboard.png" alt="Dashboard on a phone" width="260"> |

## Team

Muhammad Haris Altaf, Muhammad Ahmed and Muhammad Ammar
