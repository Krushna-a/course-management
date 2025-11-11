MySQL Quickstart for Course Management System

This file shows the minimal steps to create a MySQL database and run the application so data will be persisted to MySQL.

1) Install / run MySQL server (skip if already running).

2) Create the database and a user (run in MySQL shell or MySQL Workbench):

```sql
-- Connect as a user with CREATE DATABASE privileges (e.g., root)
CREATE DATABASE IF NOT EXISTS course_management
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

-- Optional: create an application user
CREATE USER 'cms_user'@'localhost' IDENTIFIED BY 'CmsStrongPassword!';
GRANT ALL PRIVILEGES ON course_management.* TO 'cms_user'@'localhost';
FLUSH PRIVILEGES;
```

3) Update `src/main/resources/application.properties` with your MySQL credentials:

```
spring.datasource.url=jdbc:mysql://localhost:3306/course_management?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=cms_user
spring.datasource.password=CmsStrongPassword!
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
spring.jpa.hibernate.ddl-auto=update
```

4) Build and run the app (Windows PowerShell):

```powershell
# From project root
.\mvnw.cmd clean package -DskipTests
# or run directly
.\mvnw.cmd spring-boot:run
# or when packaged
java -jar target/course-management-0.0.1-SNAPSHOT.jar
```

5) Verify: open your MySQL client and check tables in `course_management` database. For example:

```sql
USE course_management;
SHOW TABLES;
SELECT COUNT(*) FROM students;
```

Notes:
- For production, do not store DB credentials in `application.properties`; use environment variables or secrets.
- If you need timezone/SSL adjustments, update the JDBC URL parameters.
- If `spring.jpa.hibernate.ddl-auto=update` is not desired, consider using Flyway or Liquibase for migrations.
