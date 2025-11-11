# 🚀 SQL Database Integration - Quick Reference Card

## Build & Run

```bash
# Build
mvnw.cmd clean package

# Run
mvnw.cmd spring-boot:run

# Access
http://localhost:8080/
http://localhost:8080/h2-console
```

---

## Database Endpoints

### Students
```bash
# List all
GET /students

# Create
POST /students -d '{"firstName":"John","lastName":"Doe","email":"john@example.com"}'

# Get by ID
GET /students/1

# Update
PUT /students/1 -d '{"firstName":"Jane","lastName":"Smith","email":"jane@example.com"}'

# Delete
DELETE /students/1
```

### Courses
```bash
# List all
GET /courses

# Create
POST /courses -d '{"code":"CS101","title":"Intro to CS","description":"Learn programming"}'

# Get by ID
GET /courses/1

# Update
PUT /courses/1 -d '{"code":"CS101","title":"Advanced CS","description":"Advanced topics"}'

# Delete
DELETE /courses/1
```

### Enrollments
```bash
# List all
GET /enrollments

# Create
POST /enrollments -d '{"studentId":1,"courseId":1,"grade":null}'

# Get by ID
GET /enrollments/1

# Delete
DELETE /enrollments/1

# Student's enrollments
GET /enrollments/student/1

# Course's enrollments
GET /enrollments/course/1
```

---

## Configuration Cheat Sheet

### Switch to MySQL
**pom.xml**:
```xml
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-java</artifactId>
    <version>8.0.33</version>
</dependency>
```

**application.properties**:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/course_management
spring.datasource.username=root
spring.datasource.password=password
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
```

### Switch to PostgreSQL
**pom.xml**:
```xml
<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
</dependency>
```

**application.properties**:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/course_management
spring.datasource.username=postgres
spring.datasource.password=password
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQL10Dialect
```

### Enable SQL Logging
```properties
spring.jpa.show-sql=true
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.type.descriptor.sql.BasicBinder=TRACE
```

### File-Based H2 (Data Persistence)
```properties
spring.datasource.url=jdbc:h2:./data/course_management;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE
```

---

## File Structure

```
src/main/java/com/example/cms/
├── controller/              (REST API - unchanged)
│   ├── StudentController.java
│   ├── CourseController.java
│   └── EnrollmentController.java
│
├── model/                   (JPA Entities - MODIFIED)
│   ├── Student.java
│   ├── Course.java
│   └── Enrollment.java
│
├── repository/              (NEW - Data Access)
│   ├── StudentRepository.java
│   ├── CourseRepository.java
│   └── EnrollmentRepository.java
│
├── service/                 (Business Logic - MODIFIED)
│   ├── StudentService.java
│   ├── CourseService.java
│   └── EnrollmentService.java
│
└── Application.java

src/main/resources/
├── application.properties   (NEW - Database config)
├── schema.sql              (NEW - Schema docs)
├── static/
│   ├── index.html          (UI - unchanged)
│   ├── app.js              (UI - unchanged)
│   └── styles.css          (UI - unchanged)
```

---

## Database Schema Quick Ref

### Students Table
```sql
id (PK, auto)
first_name (NOT NULL)
last_name (NOT NULL)
email (NOT NULL, UNIQUE)
```

### Courses Table
```sql
id (PK, auto)
code (NOT NULL, UNIQUE)
title (NOT NULL)
description
```

### Enrollments Table
```sql
id (PK, auto)
student_id (FK to students)
course_id (FK to courses)
grade (optional)
UNIQUE(student_id, course_id)
ON DELETE CASCADE
```

---

## Testing Curl Commands

```bash
# Create Student
curl -X POST http://localhost:8080/students \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Alice","lastName":"Smith","email":"alice@example.com"}'

# List Students
curl http://localhost:8080/students

# Create Course
curl -X POST http://localhost:8080/courses \
  -H "Content-Type: application/json" \
  -d '{"code":"CS101","title":"CS Intro","description":"Basic CS"}'

# Enroll Student
curl -X POST http://localhost:8080/enrollments \
  -H "Content-Type: application/json" \
  -d '{"studentId":1,"courseId":1}'

# View Enrollments
curl http://localhost:8080/enrollments

# Check Student's Courses
curl http://localhost:8080/enrollments/student/1
```

---

## Common Tasks

### Add a New Column to Student
1. Add field to `Student.java`:
   ```java
   @Column(nullable = false)
   private String phone;
   ```
2. Run with `ddl-auto=update` - done!

### Run with Different Profile
```bash
java -jar app.jar --spring.profiles.active=prod
```

### Export H2 Data
```bash
# In H2 Console:
SCRIPT TO 'C:/backup/data.sql';
```

### Check Connection Pool
```properties
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=5
```

---

## Troubleshooting

| Error | Fix |
|-------|-----|
| Port 8080 in use | `java -jar app.jar --server.port=9000` |
| Table not found | Check `ddl-auto=update` in properties |
| Email already exists | Use different email or delete record |
| Connection refused | Ensure database is running |
| Can't access H2 console | Check `spring.h2.console.enabled=true` |

---

## Key Annotations

### Entity Mapping
```java
@Entity              // Mark as database entity
@Table(name="...")   // Database table name
@Id                  // Primary key
@GeneratedValue      // Auto-increment
@Column(...)         // Column constraints
@UniqueConstraint    // Unique constraint
```

### Repository
```java
extends JpaRepository<Entity, Long>  // Get CRUD methods
public Optional<T> findByField(...)  // Custom query
```

### Service
```java
@Service             // Component annotation
@Transactional       // Transaction management
```

---

## Documentation Files

| File | Time | Purpose |
|------|------|---------|
| INDEX.md | 5m | Navigation |
| QUICK_START.md | 5m | Get running |
| ARCHITECTURE.md | 10m | Design |
| CONFIG_CHEATSHEET.md | 5m | Config |
| DATABASE_INTEGRATION_GUIDE.md | 15m | Full guide |
| SQL_DATABASE_INTEGRATION_SUMMARY.md | 20m | Summary |
| INTEGRATION_VERIFICATION.md | 10m | Verify |
| IMPLEMENTATION_REPORT.md | 15m | Report |

---

## Key URLs

| URL | Purpose |
|-----|---------|
| http://localhost:8080/ | Main application |
| http://localhost:8080/h2-console | Database browser |
| http://localhost:8080/students | Student API |
| http://localhost:8080/courses | Course API |
| http://localhost:8080/enrollments | Enrollment API |

---

## H2 Console Login

- **URL**: http://localhost:8080/h2-console
- **JDBC URL**: jdbc:h2:mem:testdb
- **User**: sa
- **Password**: (empty)

---

## Maven Commands

```bash
# Build
mvnw.cmd clean package

# Run
mvnw.cmd spring-boot:run

# Skip tests
mvnw.cmd clean package -DskipTests

# Run with maven
mvnw.cmd spring-boot:run -Dspring-boot.run.arguments="--server.port=9000"
```

---

## Dependency Versions

- Spring Boot: 2.7.14
- Spring Data JPA: 2.7.x
- Hibernate: 5.6.x
- H2: Latest
- Java: 11+

---

## Next: Read This

👉 Start with: **QUICK_START.md**
Then read: **ARCHITECTURE.md**
Reference: **CONFIG_CHEATSHEET.md**

---

## Status: ✅ READY

Your application is:
- ✅ Built with SQL database
- ✅ Ready to run
- ✅ Ready to deploy
- ✅ Ready to scale

**Enjoy! 🚀**
