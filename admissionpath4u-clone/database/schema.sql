-- AdmissionSetu Database Schema (PostgreSQL compatible)

CREATE TABLE users (
  user_id BIGSERIAL PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  phone VARCHAR(20),
  role VARCHAR(20) NOT NULL CHECK (role IN ('student', 'admin')),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE courses (
  course_id BIGSERIAL PRIMARY KEY,
  course_name VARCHAR(50) NOT NULL,
  course_level VARCHAR(5) NOT NULL CHECK (course_level IN ('UG', 'PG')),
  description TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE states (
  state_id BIGSERIAL PRIMARY KEY,
  state_name VARCHAR(80) UNIQUE NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE universities (
  university_id BIGSERIAL PRIMARY KEY,
  university_name VARCHAR(200) NOT NULL,
  state_id BIGINT NOT NULL REFERENCES states(state_id) ON DELETE RESTRICT,
  university_type VARCHAR(20) NOT NULL CHECK (university_type IN ('government', 'private')),
  description TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE university_courses (
  id BIGSERIAL PRIMARY KEY,
  university_id BIGINT NOT NULL REFERENCES universities(university_id) ON DELETE CASCADE,
  course_id BIGINT NOT NULL REFERENCES courses(course_id) ON DELETE CASCADE,
  fees_per_year NUMERIC(12,2),
  available BOOLEAN NOT NULL DEFAULT TRUE,
  UNIQUE (university_id, course_id)
);

CREATE TABLE services (
  service_id BIGSERIAL PRIMARY KEY,
  service_name VARCHAR(120) NOT NULL,
  service_description TEXT
);

CREATE TABLE blogs (
  blog_id BIGSERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  short_description VARCHAR(300),
  content TEXT NOT NULL,
  published_date DATE,
  status VARCHAR(20) NOT NULL CHECK (status IN ('draft', 'published'))
);

CREATE TABLE inquiries (
  inquiry_id BIGSERIAL PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  phone VARCHAR(20),
  email VARCHAR(150),
  preferred_course VARCHAR(50),
  message TEXT,
  source_page VARCHAR(30) NOT NULL CHECK (source_page IN ('home', 'contact', 'course page')),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE newsletter_subscribers (
  subscriber_id BIGSERIAL PRIMARY KEY,
  email VARCHAR(150) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Optional (Future Ready)
CREATE TABLE entrance_exams (
  exam_id BIGSERIAL PRIMARY KEY,
  exam_name VARCHAR(120) NOT NULL,
  description TEXT
);

CREATE TABLE scholarships (
  scholarship_id BIGSERIAL PRIMARY KEY,
  scholarship_name VARCHAR(150) NOT NULL,
  description TEXT
);

CREATE TABLE education_loans (
  loan_id BIGSERIAL PRIMARY KEY,
  provider_name VARCHAR(150) NOT NULL,
  description TEXT
);

CREATE TABLE application_status (
  status_id BIGSERIAL PRIMARY KEY,
  inquiry_id BIGINT NOT NULL REFERENCES inquiries(inquiry_id) ON DELETE CASCADE,
  status VARCHAR(50) NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for filtering performance
CREATE INDEX idx_universities_state_id ON universities(state_id);
CREATE INDEX idx_university_courses_course_id ON university_courses(course_id);
CREATE INDEX idx_university_courses_university_id ON university_courses(university_id);


