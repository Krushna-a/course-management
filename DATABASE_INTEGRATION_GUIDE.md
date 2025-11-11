# Course Management System - Database Integration Guide

## Overview
This project has been successfully integrated with an SQL database using Spring Data JPA and H2 Database.

## Database Configuration

### Technology Stack
- **Database**: H2 (in-memory relational database)
- **ORM Framework**: Spring Data JPA with Hibernate
- **Driver**: H2 Database Driver
- **Spring Boot Version**: 2.7.14

### Database Connection Details
- **URL**: `jdbc:h2:mem:testdb`
- **Driver**: `org.h2.Driver`
- **Username**: `sa`
- **Password**: (empty)
- **H2 Console**: Available at `http://localhost:8080/h2-console` (for development)

## Project Structure Changes

### New Files Created
1. **Repository Interfaces**
   - `src/main/java/com/example/cms/repository/StudentRepository.java`
   - `src/main/java/com/example/cms/repository/CourseRepository.java`
   - `src/main/java/com/example/cms/repository/EnrollmentRepository.java`

2. **Configuration Files**
   - `src/main/resources/application.properties` - Database and JPA configuration
   - `src/main/resources/schema.sql` - Database schema documentation

### Modified Files
1. **Model Classes** - Added JPA annotations:
   - `Student.java` - @Entity, @Table, @Id, @GeneratedValue, @Column
   - `Course.java` - Same JPA annotations
   - `Enrollment.java` - Same JPA annotations

2. **Service Classes** - Replaced in-memory storage with repositories:
   - `StudentService.java` - Now uses StudentRepository
   - `CourseService.java` - Now uses CourseRepository
   - `EnrollmentService.java` - Now uses EnrollmentRepository

3. **Dependencies** - Updated `pom.xml`:
   - Added `spring-boot-starter-data-jpa`
   - Added `h2` database driver

## Database Schema

### Students Table
```sql
CREATE TABLE students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE
);
```

### Courses Table
```sql
CREATE TABLE courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(255) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    description VARCHAR(1000)
);
```

### Enrollments Table
```sql
CREATE TABLE enrollments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    grade VARCHAR(2),
    UNIQUE (student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (course_id) REFERENCES courses(id)
);
```

## Key Features Implemented

### JPA Annotations
- `@Entity` - Marks classes as database entities
- `@Table` - Specifies table names and constraints
- `@Id` - Primary key field
- `@GeneratedValue` - Auto-increment strategy
- `@Column` - Column-level constraints (nullable, unique, length)
- `@UniqueConstraint` - Database-level unique constraints

### Spring Data JPA Repository Methods
- `findAll()` - Get all records
- `findById(Long id)` - Get record by ID
- `save(Entity)` - Create or update record
- `deleteById(Long id)` - Delete record by ID
- `existsById(Long id)` - Check if record exists
- Custom query methods:
  - `StudentRepository.findByEmail(String email)`
  - `CourseRepository.findByCode(String code)`
  - `EnrollmentRepository.findByStudentId(Long studentId)`
  - `EnrollmentRepository.findByCourseId(Long courseId)`

## Building and Running the Project

### Prerequisites
- Java 11 or higher
- Maven 3.6+

### Build the Project
```bash
./mvnw clean package
```

### Run the Application
```bash
./mvnw spring-boot:run
```

The application will start on `http://localhost:8080`

### Accessing the Application
- **Main Application**: `http://localhost:8080/`
- **H2 Console**: `http://localhost:8080/h2-console` (for database inspection)

## JPA Configuration (application.properties)

```properties
# H2 Database Configuration
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=

# H2 Console
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console

# JPA/Hibernate Configuration
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.format_sql=true
```

### Important Configuration Properties

| Property | Value | Description |
|----------|-------|-------------|
| `ddl-auto` | `update` | Automatically creates/updates tables based on entities |
| `show-sql` | `false` | Set to `true` to see SQL statements in logs |
| `format_sql` | `true` | Formats SQL statements for readability |

## Data Persistence

- **In-Memory Database**: Data persists only for the duration of the application session
- **To Use Persistent Storage**: Change the datasource URL to use file-based H2:
  ```properties
  spring.datasource.url=jdbc:h2:./data/testdb;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE
  ```

## API Endpoints

### Students
- `GET /students` - List all students
- `POST /students` - Create new student
- `GET /students/{id}` - Get student by ID
- `PUT /students/{id}` - Update student
- `DELETE /students/{id}` - Delete student

### Courses
- `GET /courses` - List all courses
- `POST /courses` - Create new course
- `GET /courses/{id}` - Get course by ID
- `PUT /courses/{id}` - Update course
- `DELETE /courses/{id}` - Delete course

### Enrollments
- `GET /enrollments` - List all enrollments
- `POST /enrollments` - Create new enrollment
- `GET /enrollments/{id}` - Get enrollment by ID
- `DELETE /enrollments/{id}` - Delete enrollment
- `GET /enrollments/student/{studentId}` - Get enrollments for student
- `GET /enrollments/course/{courseId}` - Get enrollments for course

## Transitioning from In-Memory to Persistent Storage

To use a persistent database (MySQL, PostgreSQL, etc.):

1. **Update pom.xml** with the appropriate JDBC driver:
   ```xml
   <!-- For MySQL -->
   <dependency>
       <groupId>com.mysql</groupId>
       <artifactId>mysql-connector-java</artifactId>
       <version>8.0.33</version>
   </dependency>
   ```

2. **Update application.properties**:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/course_management
   spring.datasource.username=root
   spring.datasource.password=your_password
   spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
   ```

3. Rebuild and restart the application

## Troubleshooting

### Common Issues

1. **Table not found error**
   - Ensure `spring.jpa.hibernate.ddl-auto=update` is set in application.properties
   - Check that entities have `@Entity` annotation

2. **Foreign key constraint violation**
   - Ensure student/course exists before creating enrollment
   - Check cascade delete settings if deleting records

3. **Email/Code already exists error**
   - These fields have unique constraints
   - Use different values or delete existing records first

## Next Steps

1. **For Development**: Keep using H2 in-memory database
2. **For Production**: Configure a persistent relational database (MySQL, PostgreSQL, Oracle, etc.)
3. **For Testing**: Add unit/integration tests using `@DataJpaTest` and `TestEntityManager`
4. **For Performance**: Add database indexes and optimize queries as needed

## Additional Resources

- [Spring Data JPA Documentation](https://spring.io/projects/spring-data-jpa)
- [Hibernate Documentation](https://hibernate.org/)
- [H2 Database Documentation](https://www.h2database.com/)
- [Spring Boot Data JPA Guide](https://spring.io/guides/gs/accessing-data-jpa/)
