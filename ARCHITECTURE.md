# Course Management System - Database Integration Architecture

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                     REST API (Spring Web)                        │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  @RestController Endpoints                              │   │
│  │  - StudentController                                     │   │
│  │  - CourseController                                      │   │
│  │  - EnrollmentController                                  │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    Service Layer (Business Logic)                │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  @Service Classes (Dependency Injection)                 │   │
│  │  - StudentService                                         │   │
│  │  - CourseService                                          │   │
│  │  - EnrollmentService                                      │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│              Repository Layer (Spring Data JPA)                  │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  JpaRepository Extensions (Data Access)                  │   │
│  │  - StudentRepository                                      │   │
│  │  - CourseRepository                                       │   │
│  │  - EnrollmentRepository                                   │   │
│  │                                                           │   │
│  │  Automatic SQL generation via Hibernate                  │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│              Entity/Model Layer (JPA Entities)                   │
│                                                                   │
│  @Entity Classes (Database Mapping)                              │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Student                  Course      Enrollment         │   │
│  │  - id (PK)               - id (PK)    - id (PK)         │   │
│  │  - firstName             - code       - studentId (FK)   │   │
│  │  - lastName              - title      - courseId (FK)    │   │
│  │  - email (UNIQUE)        - description - grade           │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│           Persistence Layer (Hibernate + JDBC)                   │
│                                                                   │
│  - SQL Translation (Entity → SQL)                                │
│  - Connection Pooling                                            │
│  - Transaction Management                                        │
│  - Cache Management                                              │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    H2 SQL Database                               │
│                  (In-Memory or File-Based)                       │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │   STUDENTS   │  │   COURSES    │  │ ENROLLMENTS  │           │
│  │              │  │              │  │              │           │
│  │ id           │  │ id           │  │ id           │           │
│  │ first_name   │  │ code         │  │ student_id   │───┐       │
│  │ last_name    │  │ title        │  │ course_id    │───┼─┐     │
│  │ email        │  │ description  │  │ grade        │   │ │     │
│  └──────────────┘  └──────────────┘  └──────────────┘   │ │     │
│       ↑                    ↑                             │ │     │
│       └────────────────────┴─────────────────────────────┘ │     │
│                             │                              │     │
│                             └──────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Example: Creating a Student

```
1. HTTP Request
   POST /students
   Content-Type: application/json
   {
     "firstName": "John",
     "lastName": "Doe",
     "email": "john@example.com"
   }

2. REST Controller
   StudentController.create() receives request
   └─> Deserializes JSON to Student object

3. Service Layer
   StudentService.create(student) called
   └─> Business logic validation

4. Repository Layer
   StudentRepository.save(student) called
   └─> Hibernate converts to SQL INSERT

5. ORM Translation
   Hibernate generates SQL:
   INSERT INTO students (first_name, last_name, email)
   VALUES ('John', 'Doe', 'john@example.com')

6. Database Execution
   H2 Database executes INSERT
   └─> Returns auto-generated ID = 1

7. Response
   HTTP 200 OK
   {
     "id": 1,
     "firstName": "John",
     "lastName": "Doe",
     "email": "john@example.com"
   }
```

## Database Relationships

```
┌─────────────────────────────────────────────────────────┐
│                   Database Schema                       │
└─────────────────────────────────────────────────────────┘

┌─────────────────────┐
│     STUDENTS        │
├─────────────────────┤
│ id (PK)             │
│ first_name          │
│ last_name           │
│ email (UNIQUE)      │
└─────────────────────┘
         ↑
         │ One-to-Many
         │
┌─────────────────────────────────────────┐
│        ENROLLMENTS (Join Table)         │
├─────────────────────────────────────────┤
│ id (PK)                                 │
│ student_id (FK) ─────→ STUDENTS.id     │
│ course_id (FK) ──────→ COURSES.id      │
│ grade                                   │
│ UNIQUE(student_id, course_id)          │
└─────────────────────────────────────────┘
         ↑
         │ One-to-Many
         │
┌─────────────────────┐
│      COURSES        │
├─────────────────────┤
│ id (PK)             │
│ code (UNIQUE)       │
│ title               │
│ description         │
└─────────────────────┘

Relationships:
- One Student can have many Enrollments
- One Course can have many Enrollments
- One Student can be enrolled in many Courses (Many-to-Many via Enrollments)
- One Course can have many Students (Many-to-Many via Enrollments)
```

## API Operations Flow

```
CRUD Operations:

CREATE (POST)
  Client → REST Controller → Service → Repository → Database
  Example: POST /students → new Student created → stored in DB

READ (GET)
  Client ← REST Controller ← Service ← Repository ← Database
  Example: GET /students/1 → fetch from DB → return as JSON

UPDATE (PUT)
  Client → REST Controller → Service → Repository → Database
  Example: PUT /students/1 → update existing Student → save to DB

DELETE (DELETE)
  Client → REST Controller → Service → Repository → Database
  Example: DELETE /students/1 → remove from DB
```

## Transaction Flow

```
┌──────────────────────────────────────────────────┐
│ HTTP Request (Transaction Starts)                │
└──────────────────────────────────────────────────┘
              ↓
┌──────────────────────────────────────────────────┐
│ @Transactional Service Method Executes          │
│ - Business logic runs                            │
│ - Multiple repository calls possible             │
└──────────────────────────────────────────────────┘
              ↓
┌──────────────────────────────────────────────────┐
│ Repository Methods Execute                       │
│ - Each operation queued for commit              │
│ - No data written yet                           │
└──────────────────────────────────────────────────┘
              ↓
┌──────────────────────────────────────────────────┐
│ Transaction Commit (on method exit - success)   │
│ - All changes written to database               │
│ - Rollback on exception                         │
└──────────────────────────────────────────────────┘
              ↓
┌──────────────────────────────────────────────────┐
│ HTTP Response (200 OK)                          │
└──────────────────────────────────────────────────┘
```

## Key Components Interaction

```
Request → Controller
              ↓
         validate & prepare
              ↓
         call Service
              ↓
Service → apply business rules
              ↓
         call Repository
              ↓
Repository → call JpaRepository
              ↓
         Hibernate ORM
              ↓
         SQL Query
              ↓
         H2 Database
              ↓
         Return ResultSet
              ↓
         Convert to Java Object
              ↓
Service → return to Controller
              ↓
Controller → serialize to JSON
              ↓
Response → Client (JSON)
```

## Configuration Stack

```
Application Startup:
┌─────────────────────────────────────┐
│ application.properties              │
│ - Database URL                      │
│ - JPA settings                      │
│ - Logging levels                    │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│ Spring Boot Auto-Configuration      │
│ - DataSource setup                  │
│ - JPA EntityManager creation        │
│ - Transaction manager setup         │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│ Hibernate Initialization            │
│ - Scan @Entity classes              │
│ - Build metamodel                   │
│ - Create SessionFactory             │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│ Schema Creation (ddl-auto: update)  │
│ - Inspect existing schema           │
│ - Create missing tables             │
│ - Add missing columns               │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│ Application Ready                   │
│ Accept HTTP requests                │
└─────────────────────────────────────┘
```

## Error Handling Path

```
┌──────────────────────────────────────┐
│ Repository Operation                 │
└──────────────────────────────────────┘
         ↓
┌──────────────────────────────────────┐
│ Exception Occurs                     │
│ (e.g., Constraint Violation)        │
└──────────────────────────────────────┘
         ↓
┌──────────────────────────────────────┐
│ Hibernate translates to DAOException │
└──────────────────────────────────────┘
         ↓
┌──────────────────────────────────────┐
│ Transaction Rollback                 │
│ All changes reverted                 │
└──────────────────────────────────────┘
         ↓
┌──────────────────────────────────────┐
│ Exception propagates to Controller   │
└──────────────────────────────────────┘
         ↓
┌──────────────────────────────────────┐
│ Error Response (400/500)             │
│ Sent to Client                       │
└──────────────────────────────────────┘
```

---

This architecture provides:
- ✅ **Separation of Concerns** - Each layer has distinct responsibility
- ✅ **Testability** - Easy to mock at each layer
- ✅ **Scalability** - Can switch databases easily
- ✅ **Maintainability** - Clean, organized code structure
- ✅ **Performance** - Hibernates handles query optimization
- ✅ **Data Integrity** - Database constraints enforced
