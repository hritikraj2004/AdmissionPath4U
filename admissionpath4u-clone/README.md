# AdmissionSetu (Frontend + Backend)

A clean, multi-page admissions website (frontend) with a Node.js + SQLite backend for inquiries.

## Folder Structure

```
admissionpath4u-clone/
+- css/
¦  +- styles.css
+- js/
¦  +- script.js
+- images/
¦  +- logo.svg
+- pages/
¦  +- index.html
¦  +- about.html
¦  +- courses.html
¦  +- services.html
¦  +- universities.html
¦  +- blog.html
¦  +- contact.html
¦  +- scholarship.html
¦  +- scholarship-guide.html
¦  +- top-entrance-exams.html
¦  +- choose-right-college.html
¦  +- privacy.html
¦  +- terms.html
¦  +- refund.html
¦  +- student-login.html
¦  +- partner-login.html
¦  +- admin-login.html
¦  +- admin.html
¦  +- mba-colleges.html
¦  +- btech-colleges.html
¦  +- bba-colleges.html
¦  +- bca-colleges.html
+- database/
   +- schema.sql

admissionpath4u-backend/
+- src/
¦  +- config/
¦  ¦  +- db.js
¦  +- controllers/
¦  ¦  +- inquiries.controller.js
¦  +- routes/
¦  ¦  +- inquiries.routes.js
¦  +- app.js
+- database/
¦  +- admissionsetu.db
+- .env
+- package.json
```

## How to Run

### Frontend
1. Open `pages/index.html` in your browser (Live Server or Live Preview).
2. Use the navigation menu to view all pages.

### Backend (SQLite + Node.js)
1. Install dependencies:
   ```bash
   cd admissionpath4u-backend
   npm install
   ```
2. Update `admissionpath4u-backend/.env`:
   ```
   SQLITE_PATH=C:\Users\hriti\OneDrive\Desktop\Spark Book\admissionpath4u-backend\database\admissionsetu.db
   PORT=5000
   ADMIN_KEY=1234
   ```
3. Start server:
   ```bash
   npm start
   ```

The contact form submits to:
`POST http://localhost:5000/api/inquiries`

## Admin Access
- Open `pages/admin-login.html`
- Enter the admin key from `.env`
- Access the dashboard at `pages/admin.html`

## Customize Content

- Update text inside any HTML file in `pages/`.
- Change colors, fonts, and layout in `css/styles.css`.
- Navigation / menu behavior is in `js/script.js`.

## Notes

- College listings are placeholders. Replace with real data and images as needed.
- Fees shown are example values and should be updated with real numbers.
- The popup form appears first after 30 seconds, then every 2 minutes.

## Database Requirements

### Users Table
- `user_id` (PK)
- `full_name`
- `email`
- `phone`
- `role` (student / admin)
- `created_at`

### Courses Table
- `course_id` (PK)
- `course_name` (MBA, B.Tech, BBA, BCA)
- `course_level` (UG / PG)
- `description`
- `created_at`

### States Table
- `state_id` (PK)
- `state_name`
- `created_at`

### Universities Table
- `university_id` (PK)
- `university_name`
- `state_id` (FK)
- `university_type` (government / private)
- `description`
- `created_at`

### University_Courses Table (Many-to-Many)
- `id` (PK)
- `university_id` (FK)
- `course_id` (FK)
- `fees_per_year`
- `available` (boolean)

### Services Table
- `service_id` (PK)
- `service_name`
- `service_description`

### Blogs Table
- `blog_id` (PK)
- `title`
- `short_description`
- `content`
- `published_date`
- `status` (draft / published)

### Inquiries / Callback Requests Table
- `inquiry_id` (PK)
- `full_name`
- `phone`
- `email`
- `preferred_course`
- `message`
- `source_page` (home / contact / course page)
- `created_at`

### Newsletter Subscribers Table
- `subscriber_id` (PK)
- `email`
- `subscribed_at`

### Relationships Summary
- One state -> many universities
- One university -> many courses
- One course -> many universities
- One user (admin) -> manages blogs and universities

### Technical Expectations
- Use foreign keys
- Use indexes on `state_id`, `course_id`
- Follow 3rd Normal Form (3NF)
- Should work with:
  - MySQL / PostgreSQL / SQLite
  - Or MongoDB (with references)

### Optional (Future Ready)
- `entrance_exams` table
- `scholarships` table
- `education_loans` table
- `application_status` tracking
