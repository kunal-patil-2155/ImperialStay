# ImperialStay – Enterprise Luxury Hotel ERP

ImperialStay is a commercial-grade, full-stack enterprise Hotel Management System (ERP) designed for 5-star luxury hotels, resorts, and heritage properties (Marriott, Taj, Oberoi, Hyatt, Ritz-Carlton tier).

---

## 🌟 Tech Stack

### Backend (`server/`)
- **Runtime & Framework**: Node.js, Express.js
- **Database**: MongoDB Atlas / Mongoose ORM
- **Authentication**: JWT (JSON Web Tokens), `bcryptjs`, Cookie Parser, HTTP-Only Cookies
- **Real-Time Communication**: Socket.IO WebSockets
- **Security & Logging**: Helmet, CORS, Express Rate Limit, Morgan
- **Storage & Uploads**: Multer, Cloudinary API
- **Document Generation**: PDFKit (Invoices & Salary Slips)
- **Emails**: Nodemailer SMTP
- **API Spec**: Swagger / OpenAPI 3.0 (`server/swagger.json`)

### Frontend (`src/`)
- **Core**: React 18, Vite, JavaScript
- **Routing & Querying**: React Router DOM v6, React Query
- **Styling**: Pure Vanilla CSS, Glassmorphism backdrop blurs, Royal Gold accents (`#D4AF37`), Dark Obsidian & Light Pearl Themes (Zero Tailwind or Bootstrap)
- **Charts**: Chart.js (`react-chartjs-2`)
- **Forms & Validation**: React Hook Form, Yup Validation Schema
- **Notifications**: React Hot Toast

---

## 🔑 13 User Roles & RBAC Matrix
1. **Owner**: Executive KPI summary, RevPAR, profit trends, setup wizard launcher.
2. **Super Admin**: Infrastructure health, global tenant settings, audit logs.
3. **Admin**: Role permissions matrix, user management, API keys.
4. **Hotel Manager**: Operational SLAs, staff shift schedules, guest satisfaction index.
5. **Receptionist**: Live front-desk console, rapid walk-in booking, express check-in/out, keycards.
6. **Accountant**: GST 18% & Luxury Tax ledger, accounts receivable, RevPAR index.
7. **HR Manager**: Staff roster, employee approval workflow (`Pending`, `Approved`, `Rejected`, `Terminated`), attendance clock-in/out, PDF Salary Slips.
8. **Housekeeping**: Live room cleaning queue (`Dirty` → `In Progress` → `Inspected` → `Ready`).
9. **Maintenance**: Equipment work orders (`Urgent`, `High`, `Medium`), repair cost tracking.
10. **Restaurant Manager**: In-room dining POS orders, kitchen queue, folio room billing sync.
11. **Laundry Staff**: Garment pickup and dry cleaning status per room.
12. **Security**: RFID keycard access audit logs, visitor register.
13. **Customer**: VIP Patron Portal, digital QR keycard, loyalty points, suite reservations.

---

## 🚀 Quick Start Guide

### 1. Backend Setup & Database Seeding
```bash
cd server
npm install
node utils/seedDatabase.js
npm run dev
```
The Express REST API server starts on **`http://localhost:5000`**.
Health check: `http://localhost:5000/api/v1/health`

### 2. Frontend Setup
```bash
# From root directory
npm install
npm run dev
```
The React Vite frontend starts on **`http://localhost:3000`**.

---

## 🐳 Docker Deployment
```bash
docker-compose up --build
```
Launches backend on port 5000 and MongoDB on port 27017.
