# 🎓 Course Management System (OOP Java)

A complete Course Management System built with **Java Spring Boot** backend and an attractive modern **HTML/CSS/JavaScript** frontend.

## ✨ Features

### Backend (Spring Boot REST API)
- **Course Management** — Create, read, update, delete courses
- **Student Management** — Add and manage student profiles
- **Enrollment System** — Enroll students in courses, track enrollments
- **In-Memory Storage** — Simple persistence for demo/testing
- **RESTful API** — Clean JSON endpoints for all operations

### Frontend (Modern Single-Page App)
- **Attractive UI** — Gradient background, smooth animations, responsive grid layout
- **Real-Time Data** — View all courses, students, and enrollments instantly
- **Add New Courses** — Form to create courses with code, title, and description
- **Add New Students** — Form to register new students with name and email
- **Student Enrollment** — Dropdown selectors to enroll students in courses
- **Emoji Icons** — Visual indicators for each section (📚 Courses, 👥 Students, ✍️ Enrollments)

## 📋 Sample Data

The app loads with **8 courses** and **10 students**:
- **Courses**: Intro to Programming, Data Structures, Databases, OOP Design, Web Dev, Cloud Computing, ML Basics, Software Engineering
- **Students**: Alice Anderson, Bob Brown, Carol Clark, David Davis, Emma Evans, Frank Franklin, Grace Green, Henry Harris, Iris Irving, Jack Johnson
- **Enrollments**: 10 initial enrollments to demonstrate the system

## 🚀 Quick Start

### Prerequisites
- **Java 11+** (or Java 17 recommended)
- **Maven 3.6+** (or use the included setup script)

### Run on Windows PowerShell

**Option 1: Using Maven (if installed globally)**
```powershell
cd "path\to\course-management"
mvn spring-boot:run
```

**Option 2: Using the local Maven setup (no global install needed)**
```powershell
cd "path\to\course-management"
$inner = (Get-ChildItem -Directory '.mvn\apache-maven' | Select-Object -First 1).Name
& ".\.mvn\apache-maven\$inner\bin\mvn.cmd" spring-boot:run
```

Then open **http://localhost:8080** in your browser.

## 🛠️ Project Structure

```
course-management/
├── src/main/java/com/example/cms/
│   ├── Application.java                    # Spring Boot entry point
│   ├── model/
│   │   ├── Course.java                     # Course entity
│   │   ├── Student.java                    # Student entity
│   │   └── Enrollment.java                 # Enrollment entity
│   ├── service/
│   │   ├── CourseService.java              # Course business logic (in-memory)
│   │   ├── StudentService.java             # Student business logic (in-memory)
│   │   └── EnrollmentService.java          # Enrollment business logic (in-memory)
│   ├── controller/
│   │   ├── CourseController.java           # REST API for courses
│   │   ├── StudentController.java          # REST API for students
│   │   └── EnrollmentController.java       # REST API for enrollments
│   └── bootstrap/
│       └── DataLoader.java                 # Sample data initialization
├── src/main/resources/static/
│   ├── index.html                          # Main UI (forms + lists)
│   ├── app.js                              # Frontend logic (fetch, render, submit)
│   └── styles.css                          # Modern styling (gradients, hover effects)
├── pom.xml                                 # Maven configuration
├── mvnw / mvnw.cmd                         # Maven wrapper scripts
├── .mvn/wrapper/maven-wrapper.properties   # Maven distribution URL
└── scripts/
    ├── setup-wrapper.ps1                   # Download maven-wrapper.jar
    └── setup-and-run-maven-local.ps1       # Download Maven, then build & run

```

## 📡 REST API Endpoints

### Courses
- `GET /api/courses` — List all courses
- `GET /api/courses/{id}` — Get course by ID
- `POST /api/courses` — Create new course
- `PUT /api/courses/{id}` — Update course
- `DELETE /api/courses/{id}` — Delete course

### Students
- `GET /api/students` — List all students
- `GET /api/students/{id}` — Get student by ID
- `POST /api/students` — Create new student
- `PUT /api/students/{id}` — Update student
- `DELETE /api/students/{id}` — Delete student

### Enrollments
- `GET /api/enrollments` — List all enrollments
- `GET /api/enrollments/{id}` — Get enrollment by ID
- `POST /api/enrollments` — Create new enrollment
- `DELETE /api/enrollments/{id}` — Delete enrollment
- `GET /api/enrollments/student/{studentId}` — Get enrollments by student
- `GET /api/enrollments/course/{courseId}` — Get enrollments by course

## 💡 Example cURL Requests

```bash
# Get all courses
curl http://localhost:8080/api/courses

# Create new course
curl -X POST http://localhost:8080/api/courses \
  -H "Content-Type: application/json" \
  -d '{"code":"CS301","title":"Advanced Algorithms","description":"Deep dive into algorithm design"}'

# Create new student
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"firstName":"John","lastName":"Smith","email":"john@university.edu"}'

# Create enrollment
curl -X POST http://localhost:8080/api/enrollments \
  -H "Content-Type: application/json" \
  -d '{"studentId":1,"courseId":1}'
```

## 🎨 UI Highlights

- **Modern Gradient Header** — Eye-catching purple-blue gradient
- **Responsive Layout** — Automatically adjusts to screen size (mobile-friendly)
- **Interactive Forms** — Add courses/students with instant feedback
- **Smooth Animations** — Hover effects, button scales, shadow transitions
- **Clear Sections** — Courses, Students, and Enrollment Management in separate panels
- **Emoji Icons** — Visual cues for each section

## 📝 Notes

- **In-Memory Storage**: Data is lost when the server restarts. For production, integrate Spring Data JPA + H2 or a real database.
- **No Authentication**: This is a demo project. Add Spring Security for real-world use.
- **No Validation**: Inputs are validated minimally. Add JSR-303 Bean Validation for robustness.
- **Teaching Project**: Built to demonstrate OOP principles, REST APIs, and modern frontend practices.

## 🔧 Future Enhancements

- [ ] Add H2 database with Spring Data JPA for persistence
- [ ] Add Spring Security for authentication/authorization
- [ ] Add comprehensive validation (JSR-303)
- [ ] Add unit and integration tests
- [ ] Add API documentation (Swagger/OpenAPI)
- [ ] Deploy to cloud (Heroku, AWS, Azure)

## 📄 License

Open source — use freely for educational purposes.
