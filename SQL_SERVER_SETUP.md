# SQL Server Configuration Guide

## ⚙️ IMPORTANT: Configure Your SQL Server Connection

Your application has been updated to use **SQL Server** instead of H2. 

### Step 1: Create the Database

Open SQL Server Management Studio and run:

```sql
-- Create database
CREATE DATABASE course_management;

-- Create tables (Hibernate will do this, but you can create manually if needed)
USE course_management;

CREATE TABLE students (
    id BIGINT PRIMARY KEY IDENTITY(1,1),
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE courses (
    id BIGINT PRIMARY KEY IDENTITY(1,1),
    code VARCHAR(255) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    description VARCHAR(1000)
);

CREATE TABLE enrollments (
    id BIGINT PRIMARY KEY IDENTITY(1,1),
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    grade VARCHAR(2),
    UNIQUE (student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);
```

### Step 2: Update Connection Settings

Edit: `src/main/resources/application.properties`

**Find this section:**
```properties
# SQL Server Database Configuration
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
spring.datasource.username=sa
spring.datasource.password=YourPassword123!
```

**Update with YOUR SQL Server details:**

```properties
# For Local SQL Server (with SQL Server Authentication)
spring.datasource.url=jdbc:sqlserver://SERVERNAME:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

**Examples:**

**Local Machine with Default Settings:**
```properties
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
spring.datasource.username=sa
spring.datasource.password=YourPassword
```

**Named Instance (e.g., SQLEXPRESS):**
```properties
spring.datasource.url=jdbc:sqlserver://localhost\\SQLEXPRESS:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
spring.datasource.username=sa
spring.datasource.password=YourPassword
```

**Windows Authentication (Integrated Security):**
```properties
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=course_management;integratedSecurity=true;encrypt=true;trustServerCertificate=true
# No username/password needed for Windows Auth
```

### Step 3: Find Your SQL Server Connection Info

**In SQL Server Management Studio:**
1. Connect to your server
2. Look at the **Server name** at top (e.g., `LAPTOP-ABC123`, `.\SQLEXPRESS`, `localhost`)
3. Check your **Authentication mode** (SQL Server Auth or Windows Auth)
4. Get your **username** and **password**

**Command to find server info (PowerShell):**
```powershell
# Find SQL Server instances
Get-ItemProperty "HKLM:\Software\Microsoft\Microsoft SQL Server"
```

### Step 4: Rebuild and Run

**Build:**
```bash
PowerShell -ExecutionPolicy Bypass -File ".\scripts\setup-and-run-maven-local.ps1"
```

Or manually:
```bash
cd "c:\Users\user\Downloads\oop cp\course-management - Copy (2)"
PowerShell -ExecutionPolicy Bypass -File ".\scripts\setup-and-run-maven-local.ps1"
```

**Then run:**
```bash
java -jar "target/course-management-0.0.1-SNAPSHOT.jar"
```

---

## 🔧 SQL Server Connection Strings

### Local SQL Server with SQL Authentication
```
jdbc:sqlserver://localhost:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
Username: sa
Password: (your password)
```

### Local SQL Server with Windows Authentication
```
jdbc:sqlserver://localhost:1433;databaseName=course_management;integratedSecurity=true;encrypt=true;trustServerCertificate=true
(No username/password)
```

### SQL Server Express (Named Instance)
```
jdbc:sqlserver://localhost\\SQLEXPRESS:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
```

### Remote SQL Server
```
jdbc:sqlserver://192.168.1.100:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
```

---

## ✅ Troubleshooting

### Connection Refused
- Check if SQL Server is running
- Verify SQL Server is listening on port 1433
- Check firewall settings

### Authentication Failed
- Verify username and password
- Check if SQL Server Authentication is enabled
- For Windows Auth, ensure user has access

### Database Not Found
- Create the database with the name `course_management`
- Check spelling matches in connection string

### Encryption Issues
If you see encryption errors:
```properties
# Add this to disable encryption (less secure):
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=course_management;encrypt=false
```

---

## 📝 SQL Server Information I Need From You

To help you complete the setup, please provide:

1. **SQL Server Host/Machine Name**: _______________
2. **SQL Server Port**: (usually 1433) _______________
3. **Instance Name**: (if using named instance like SQLEXPRESS) _______________
4. **Authentication Type**: ☐ SQL Server Auth  ☐ Windows Auth
5. **Username** (if SQL Auth): _______________
6. **Password** (if SQL Auth): _______________

---

## 🔑 Connection Details Template

Save your connection info:

```
Host: 
Port: 
Database: course_management
Username: 
Password: 
Authentication: SQL Server / Windows
Instance: 
```

**Connection URL:**
```
jdbc:sqlserver://[HOST]:[PORT];databaseName=course_management;encrypt=true;trustServerCertificate=true
```

---

## ✨ After Configuration

1. Update `application.properties` with your details
2. Create the `course_management` database (or let Hibernate create it)
3. Rebuild: `PowerShell -ExecutionPolicy Bypass -File ".\scripts\setup-and-run-maven-local.ps1"`
4. Run: `java -jar "target/course-management-0.0.1-SNAPSHOT.jar"`
5. Access: http://localhost:8080/

Your data will now be stored in SQL Server! 🎉

---

**Need help? Reply with your SQL Server details and I'll help you configure it!**
