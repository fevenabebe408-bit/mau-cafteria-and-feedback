# MAU Cafeteria Menu & Feedback Management System

## Mekdela Amba University
**College of Computing and Informatics**

## 1. Project Overview

The MAU Cafeteria Menu and Feedback Management System is a web-based application designed for Mekdela Amba University to improve cafeteria service management.

Currently, cafeteria menu updates and student feedback are handled manually, making communication slow and inefficient. This project proposes a centralized digital platform that helps students access daily cafeteria menus, submit ratings and feedback, and communicate with cafeteria administration.

The system also aims to improve student identification and meal verification to reduce university ID misuse.

## 2. Project Objectives

### General Objective

To design and implement a digital cafeteria menu and feedback system that enhances service quality, communication, and student participation at Mekdela Amba University.

### Specific Objectives

- Develop a student registration system linked with university ID and personal photo.
- Provide daily cafeteria menu management.
- Allow students to view available meals.
- Implement a student rating and feedback system.
- Enable administrators to manage cafeteria menus.
- Allow cafeteria staff to review feedback records.
- Reduce student ID sharing and misuse.
- Provide notifications about university events.
- Store cafeteria-related information in a centralized database.

## 3. Main Features

### Student Module
- Student registration using university ID.
- Personal photo upload.
- Student login.
- View daily cafeteria menus.
- View Normal, Special, and Non-special meal categories.
- Submit ratings and written feedback.
- Receive university event notifications.

### Administrator Module
- Secure administrator login.
- Add new cafeteria menu items.
- Update existing menu information.
- Delete menu items.
- View student feedback.
- Respond to student comments.
- Manage menu and event updates.

### Cafeteria Staff Module
- View cafeteria menu information.
- Access student feedback history.
- Review student opinions.
- Monitor cafeteria service quality.

### Student Identification and Meal Verification
- Verify student identity using university ID.
- Prevent repeated use of the same ID during the same meal period.
- Provide audio-visual confirmation of meal verification.
- Reduce unauthorized use of student identification.

### Feedback Management
- Allow students to submit ratings.
- Collect written comments.
- Support anonymous feedback.
- Help cafeteria administration understand student opinions.

## 4. Target Beneficiaries

The main beneficiaries of the proposed system are:

**Students**
- Access updated cafeteria menu information.
- Submit ratings and feedback.
- Receive university event notifications.

**University Administration**
- Monitor cafeteria performance.
- Review organized feedback.
- Improve decision-making and service delivery.

**Cafeteria Staff**
- Review student feedback.
- Understand student satisfaction.
- Improve food preparation and service quality.

## 5. Functional Requirements

The system is intended to provide the following functional requirements:

- Administrators can securely log in.
- Administrators can add, edit, and delete menu items.
- Administrators can view and respond to feedback.
- Students can register using their university ID.
- Students can upload personal photos.
- Students can log in and view daily menus.
- Students can submit ratings and written feedback.
- Cafeteria staff can view menus and feedback history.
- The system stores student, menu, and feedback information in the database.

## 6. Non-Functional Requirements

**Performance:** The system should load pages efficiently and respond quickly.

**Security:** The system should protect student accounts, identification information, and uploaded photos.

**Usability:** The interface should be simple and easy to navigate.

**Reliability:** The system should be available during cafeteria operating hours.

**Privacy:** Student feedback information should be protected.

**Compatibility:** The application should support modern web browsers and devices.

## 7. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Next.js | Backend and API development |
| MongoDB | Database management |
| JavaScript | Programming language |
| Text-to-Speech (TTS) | Audio announcements |
| Visual Studio Code | Development environment |
| Git & GitHub | Version control |

## 8. Project Structure

```text
MAU-Cafeteria-Menu-and-Feedback/
│
├── backend-next/
│   ├── pages/
│   │   └── api/
│   ├── lib/
│   ├── .env.example
│   └── package.json
│
├── first/
│   ├── src/
│   │   ├── components/
│   │   └── ...
│   ├── .env
│   └── package.json
│
├── .gitignore
└── README.md
```

## 9. Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB database
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/fevenabebe408-bit/mau-cafteria-and-feedback.git
```

Navigate to the project directory:

```bash
cd mau-cafteria-and-feedback
```

### Step 2: Backend Setup

Navigate to the backend directory:

```bash
cd backend-next
```

Install dependencies:

```bash
npm install
```

Create a `.env` file by copying `.env.example` and configure your MongoDB connection string.

Example:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=3001
```

Start the backend server:

**Windows PowerShell:**

```powershell
$env:PORT=3001
npm run dev
```

**Linux/macOS:**

```bash
PORT=3001 npm run dev
```

### Step 3: Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd first
```

Install dependencies:

```bash
npm install
```

Make sure the frontend API configuration points to:

```env
REACT_APP_API_URL=http://localhost:3001
```

Start the frontend:

```bash
npm start
```

### Step 4: Run the Application

Open your browser and visit:

**Frontend:**
```text
http://localhost:3000
```

**Backend API:**
```text
http://localhost:3001
```

**Database Connection Status:**
```text
http://localhost:3001/api/db-status
```

## 10. Project Scope and Limitations

### Within the Scope
- Student registration and identification.
- Cafeteria menu management.
- Student feedback and ratings.
- Administrator and cafeteria staff management.
- Meal verification.
- University event notifications.

### Outside the Scope
- Financial transactions and online payments.
- Off-campus meal tracking.

## 11. Development Methodology

The project follows the Software Development Life Cycle (SDLC).

The main development phases include:

1. Requirement Analysis – Gathering and analyzing system requirements.
2. System Design – Planning the database and user interface.
3. Implementation – Developing frontend and backend components.
4. Testing – Checking system functionality and meal verification.
5. Deployment – Making the application available for use.
6. Maintenance – Improving and updating the system.

## 12. Data Collection Methods

The project requirements were identified through:

- Observation of cafeteria operations.
- Discussions with cafeteria staff.
- Discussions with university administrators.
- Informal student consultations.
- Observation of cafeteria entry points and student ID-sharing practices.

## 13. Project Benefits

- Improves communication between students and cafeteria administration.
- Reduces manual paperwork.
- Improves cafeteria menu management.
- Provides organized student feedback.
- Supports better service quality.
- Helps reduce unauthorized student ID usage.
- Improves cafeteria management efficiency.

## 14. Future Improvements

Possible future improvements include:

- Enhanced student identification.
- Improved reporting and analytics.
- More advanced notification features.
- Improved mobile accessibility.
- Additional cafeteria management features.

## 15. Developer

**Feven Abebe**

Software Engineering Student  
Mekdela Amba University

---

**Project:** MAU Cafeteria Menu & Feedback Management System

**Institution:** Mekdela Amba University

**College:** College of Computing and Informatics
