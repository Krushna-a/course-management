# 🎬 SQL Server Integration - Step-by-Step Guide

## What's Already Done ✅

Your application has been **automatically configured** for SQL Server:
- ✅ SQL Server JDBC driver added to pom.xml
- ✅ application.properties updated for SQL Server
- ✅ Hibernate ORM set to SQL Server dialect
- ✅ Connection pooling configured

---

## What You Need to Do (5 Steps)

### STEP 1: Find Your SQL Server Connection Info ⚙️

**Option A: If you have SQL Server Management Studio**
1. Open SQL Server Management Studio
2. Look at the **Server name** at the top (e.g., `LAPTOP-ABC`, `localhost\SQLEXPRESS`)
3. Remember your **username** and **password**

**Option B: If using default local installation**
```
Server: localhost
Port: 1433
Username: sa
Password: (whatever you set during installation)
```

**Option C: Find it via PowerShell**
```powershell
# Open PowerShell and run:
sqlcmd -?
# Shows SQL Server version and connection info
```

---

### STEP 2: Create the Database 🗄️

**Option A: Using SQL Server Management Studio**
1. Connect to your SQL Server
2. Right-click "Databases" → "New Database"
3. Name it: `course_management`
4. Click OK

**Option B: Using PowerShell/CMD**
```powershell
sqlcmd -S localhost -U sa -P YourPassword -Q "CREATE DATABASE course_management;"
```

**Option C: Using SQL Command**
```sql
CREATE DATABASE course_management;
```

---

### STEP 3: Update Configuration File 📝

**File to edit:** `src/main/resources/application.properties`

**Find these lines:**
```properties
# SQL Server Database Configuration
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
spring.datasource.username=sa
spring.datasource.password=YourPassword123!
```

**Update them with YOUR details:**

**If using SQL Server Authentication (default):**
```properties
spring.datasource.url=jdbc:sqlserver://YOUR_SERVER:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

**Examples:**

**Example 1 - Local SQL Server:**
```properties
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
spring.datasource.username=sa
spring.datasource.password=MyPassword123
```

**Example 2 - SQL Server Express:**
```properties
spring.datasource.url=jdbc:sqlserver://localhost\\SQLEXPRESS:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
spring.datasource.username=sa
spring.datasource.password=MyPassword123
```

**Example 3 - Named Instance:**
```properties
spring.datasource.url=jdbc:sqlserver://LAPTOP-ABC\\SQLEXPRESS:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
spring.datasource.username=sa
spring.datasource.password=MyPassword123
```

**Example 4 - Windows Authentication (no password needed):**
```properties
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=course_management;integratedSecurity=true;encrypt=true;trustServerCertificate=true
# No username/password line needed for Windows Auth
```

---

### STEP 4: Rebuild the Application 🔨

**Open PowerShell and run:**

```powershell
cd "c:\Users\user\Downloads\oop cp\course-management - Copy (2)"
PowerShell -ExecutionPolicy Bypass -File ".\scripts\setup-and-run-maven-local.ps1"
```

**What this does:**
- Downloads Maven if needed
- Compiles your code with SQL Server support
- Creates a JAR file
- Builds successfully (should see: "BUILD SUCCESS")

---

### STEP 5: Run the Application 🚀

**After build completes, run:**

```powershell
java -jar "target/course-management-0.0.1-SNAPSHOT.jar"
```

**You should see:**
```
  .   ____          _            __ _ _   
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \  
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \ 
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / / 
 =========|_|==============|___/=/_/_/_/  
 :: Spring Boot ::               (v2.7.14)

... (various log messages)

Started Application in X seconds
```

---

## ✅ Verify It's Working

### Check 1: Application Started
You should see in the logs:
```
Tomcat started on port(s): 8080
Application started successfully
```

### Check 2: SQL Server Connected
You should see in the logs:
```
HikariPool-1 - Starting...
HikariPool-1 - Start completed.
```

### Check 3: Access the Web UI
Open browser: **http://localhost:8080/**

You should see the Course Management UI.

### Check 4: Test the API
Create a test student:
```powershell
curl -X POST http://localhost:8080/students `
  -H "Content-Type: application/json" `
  -d '{"firstName":"John","lastName":"Doe","email":"john@example.com"}'
```

### Check 5: Verify Data in SQL Server
Open SQL Server Management Studio:
```sql
USE course_management;
SELECT * FROM students;
```

You should see John Doe!

---

## 🆘 Troubleshooting

### Error: "Cannot connect to database"

**Solution 1: Check if SQL Server is running**
```powershell
# Check if SQL Server service is running
Get-Service -Name "*SQL*" | Where-Object {$_.Name -like "*MSSQL*"}
```

**Solution 2: Check connection string format**
- Make sure server name is correct
- Make sure database name is `course_management`
- Check username and password

**Solution 3: Firewall**
- Ensure SQL Server is listening on port 1433
- Check Windows Firewall allows port 1433

### Error: "Login failed for user 'sa'"

**Solution:**
- Verify your password is correct
- Check SQL Server Authentication is enabled
- Try connecting manually:
  ```powershell
  sqlcmd -S localhost -U sa -P your_password
  ```

### Error: "Database not found"

**Solution:**
- Create the database:
  ```sql
  CREATE DATABASE course_management;
  ```
- Or rebuild and let Hibernate create it (may not work on first run)

### Error: "Port 1433 in use"

**Solution:**
- SQL Server might be on different port
- Check SQL Server Configuration Manager
- Or use that port in connection string

---

## 📋 Checklist

- [ ] Found your SQL Server connection details
- [ ] Created the `course_management` database
- [ ] Updated application.properties with your details
- [ ] Rebuilt the application
- [ ] Application started successfully
- [ ] Can access http://localhost:8080/
- [ ] Can create data and see it in SQL Server

---

## 📊 Your SQL Server Connection Info

**Please fill this in and keep it handy:**

```
SQL Server Host: ___________________________
SQL Server Port: ___________________________
Database Name: course_management
Username: ___________________________
Password: ___________________________
Authentication Type: ☐ SQL Server  ☐ Windows
```

---

## 🎯 Complete Connection String Examples

### Standard Local SQL Server
```
Server: localhost
Port: 1433
User: sa
Password: YourPassword
Connection String: jdbc:sqlserver://localhost:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
```

### SQL Server Express (Named Instance)
```
Server: localhost\SQLEXPRESS
Port: 1433
User: sa
Password: YourPassword
Connection String: jdbc:sqlserver://localhost\\SQLEXPRESS:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
```

### Windows Authentication
```
Server: localhost
Port: 1433
User: (Current Windows User)
Password: (None)
Connection String: jdbc:sqlserver://localhost:1433;databaseName=course_management;integratedSecurity=true;encrypt=true;trustServerCertificate=true
```

### Remote SQL Server
```
Server: 192.168.1.100
Port: 1433
User: sa
Password: YourPassword
Connection String: jdbc:sqlserver://192.168.1.100:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
```

---

## 🎉 You're All Set!

Follow these 5 steps and your application will be running with SQL Server!

**Questions?** Provide:
1. Your SQL Server version
2. Your connection string you're using
3. Any error messages you see

Then I can help troubleshoot! 🚀
