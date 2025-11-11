# 🚀 Quick Start Guide - Running the Application

## Prerequisites
- Java 11 or later
- Maven (or use the included `mvnw` wrapper)

## Step 1: Build the Project

### On Windows (PowerShell):
```powershell
cd "c:\Users\user\Downloads\oop cp\course-management - Copy (2)"
cmd /c mvnw.cmd clean package
```

### On Windows (CMD):
```cmd
cd "c:\Users\user\Downloads\oop cp\course-management - Copy (2)"
mvnw.cmd clean package
```

### On Linux/Mac:
```bash
cd course-management
./mvnw clean package
```

## Step 2: Run the Application

### Option A: Using Maven (Recommended for Development)
```bash
mvnw.cmd spring-boot:run    # Windows
./mvnw spring-boot:run       # Linux/Mac
```

### Option B: Run the JAR directly
```bash
java -jar target/course-management-0.0.1-SNAPSHOT.jar
```

## Step 3: Access the Application

Once the application starts, you'll see:
```
Started Application in X seconds
```

Now access:
- **Main Application**: http://localhost:8080/
- **H2 Database Console**: http://localhost:8080/h2-console

## H2 Console Login (for Debugging)

When accessing http://localhost:8080/h2-console:
- **JDBC URL**: `jdbc:h2:mem:testdb`
- **User Name**: `sa`
- **Password**: (leave empty)
- Click **Connect**

## Test the API

### 1. Create a Student
```bash
curl -X POST http://localhost:8080/students \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Alice","lastName":"Smith","email":"alice@example.com"}'
```

### 2. Get All Students
```bash
curl http://localhost:8080/students
```

### 3. Create a Course
```bash
curl -X POST http://localhost:8080/courses \
  -H "Content-Type: application/json" \
  -d '{"code":"CS101","title":"Introduction to Computer Science","description":"Learn the basics of programming"}'
```

### 4. Create an Enrollment
```bash
curl -X POST http://localhost:8080/enrollments \
  -H "Content-Type: application/json" \
  -d '{"studentId":1,"courseId":1,"grade":null}'
```

## Key Points

✅ **Data is persisted** in the H2 in-memory database during the session  
✅ **Tables are auto-created** when the application starts  
✅ **Unique constraints** are enforced (email, course code)  
✅ **Foreign keys** are validated (enrollments require valid students/courses)  
✅ **Development tools** included for easy debugging  

## Troubleshooting

**Issue: Build fails with Maven not found**
- Use `mvnw.cmd` (Windows) or `./mvnw` (Linux/Mac) wrapper instead of `mvn`

**Issue: Application won't start**
- Check that port 8080 is not already in use
- Verify Java 11+ is installed: `java -version`

**Issue: Database connection errors**
- H2 is embedded and auto-configured - should work out of the box
- Check application logs for detailed error messages

**Issue: H2 Console shows "Database locked"**
- This is normal - just refresh or reconnect

## What's Integrated

✨ **Spring Data JPA** - Simplified database access  
✨ **Hibernate** - ORM framework for automatic table creation  
✨ **H2 Database** - Fast, in-memory SQL database for development  
✨ **Repository Pattern** - Clean separation of data access layer  
✨ **Automatic Schema** - Tables created from entity annotations  

## Files Changed

📝 Added:
- `src/main/resources/application.properties`
- `src/main/resources/schema.sql`
- `src/main/java/com/example/cms/repository/*.java` (3 files)
- `DATABASE_INTEGRATION_GUIDE.md`

🔧 Modified:
- `pom.xml` - Added JPA and H2 dependencies
- `src/main/java/com/example/cms/model/*.java` - Added JPA annotations
- `src/main/java/com/example/cms/service/*.java` - Replaced with repository usage

## Next Steps

1. Run the application using the commands above
2. Test the API endpoints with curl or Postman
3. Check the H2 Console to see your data persisting
4. Read `DATABASE_INTEGRATION_GUIDE.md` for advanced configuration
5. Switch to MySQL/PostgreSQL when ready for production

**Happy coding! 🎉**
