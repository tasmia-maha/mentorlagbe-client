# MentorLagbe – Smart Tuition & Mentorship Platform

MentorLagbe is a full-stack tuition and mentorship platform that connects students with tutors. Students can explore approved tuition posts and apply for suitable opportunities, while tutors can publish tuition listings and manage student applications.

## Features

### Authentication & User Roles

- Student and Tutor registration and login.
- Secure authentication using Better Auth.
- Role-based access control for Students, Tutors, and Admins.
- Protected dashboards and API routes.

### Student Features

- Browse and search approved tuition posts.
- View detailed tuition information.
- Apply for tuition opportunities.
- Track application status.
- Manage profile information and profile image.
- Upgrade to Pro plan.

### Tutor Features

- Create and manage tuition posts.
- View tuition approval status.
- Manage student applications.
- Accept or reject applications.
- Free plan allows up to 2 tuition posts.
- Pro plan supports unlimited tuition posts.

### Admin Features

- Manage users.
- Approve or reject tuition posts.
- View platform statistics.
- Monitor payment transactions.

### Payment & Image Upload

- Stripe Checkout integration.
- Student Pro plan: $10 one-time payment.
- Tutor Pro plan: $15 one-time payment.
- Payment verification and webhook handling.
- Profile image upload using ImgBB.

## Technology Stack

**Frontend**

- Next.js
- React
- TypeScript
- Tailwind CSS
- DaisyUI
- Lucide React

**Backend**

- Node.js
- Express.js
- MongoDB
- Better Auth
- JWT
- Stripe
- ImgBB API

## Project Structure

- `mentorlagbe-client/` – Frontend application.
- `mentorlagbe-server/` – Backend API.

## Main Application Routes

| Page              | Route                |
| ----------------- | -------------------- |
| Home              | `/`                  |
| Browse Tuitions   | `/tuitions`          |
| Tuition Details   | `/tuitions/[id]`     |
| Pricing           | `/pricing`           |
| Sign Up           | `/sign-up`           |
| Sign In           | `/sign-in`           |
| Student Dashboard | `/dashboard/student` |
| Tutor Dashboard   | `/dashboard/tutor`   |
| Admin Dashboard   | `/dashboard/admin`   |
| Profile           | `/dashboard/profile` |

## Database Collections

The application uses four main MongoDB collections:

- `users`
- `tuitions`
- `applications`
- `payments`

## Security

- Role-based authorization.
- Protected backend API endpoints.
- Secure payment verification.
- Stripe webhook verification.
- Environment-based secret management.
- Input and image upload validation.

## Developer

**Tasmia Akter**  
CSE Student | Bangladesh Army International University of Science and Technology (BAIUST)

GitHub: https://github.com/tasmia-maha

---

**MentorLagbe – Find the Right Tutor. Build the Right Future.**
