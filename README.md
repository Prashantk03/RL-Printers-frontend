# RL Printers – Frontend

A modern, responsive printing services website built with **React, TypeScript, and Vite**. The platform allows customers to explore printing services, submit enquiries, upload design files, manage quotations, and track their orders through a customer portal.

## Live Website

🌐 **Frontend:** https://rl-printers-frontend.vercel.app/

🔗 **Backend API:** https://rl-printers-backend.onrender.com

## Features

### Public Website
- Responsive and user-friendly interface.
- Printing services and business information.
- Enquiry submission for printing requirements.
- Support for guest and registered customer enquiries.
- Optional printing size selection (A0–A4 and custom dimensions).
- Support for multiple measurement units, including inches, centimetres, feet, and metres.
- Optional design file attachment (PDF and supported image formats).
- Form validation and user-friendly notifications.

### Customer Portal
- Customer registration and login.
- Email OTP verification.
- View and manage customer profile.
- View received quotations.
- Accept quotations and create orders.
- Track order status.
- View order details.
- Update account settings and change password.

### Admin Panel
- Secure admin access.
- Dashboard for managing business activities.
- Manage customer enquiries.
- View enquiry details and uploaded files.
- Create and manage quotations.
- Send quotations to customers.
- Manage customer orders and related workflows.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend UI |
| TypeScript | Type safety |
| Vite | Development and build tool |
| Tailwind CSS | Styling and responsive design |
| React Router DOM | Client-side routing |
| Axios | API communication |
| React Hook Form | Form management |
| Zod | Form validation |
| React Hot Toast | Notifications |
| React Icons | Icons |

## Backend Integration

The frontend communicates with the backend through REST APIs using Axios.

Main integrations include:
- Authentication and OTP verification.
- Customer profile management.
- Enquiry submission.
- File uploads.
- Quotation management.
- Order creation and tracking.
- Customer dashboard data.

JWT-based authentication is used for protected customer and admin functionality.

## Deployment

The frontend is deployed using **Vercel**.

- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_URL`

## Security Considerations

- Protected routes for authenticated users.
- Role-based access for customer and admin sections.
- JWT token-based API authentication.
- Environment variables for configuration.
- Client-side form validation.

---

**RL Printers** – Professional Printing Solutions.

Developed with React, TypeScript, and modern web technologies.
