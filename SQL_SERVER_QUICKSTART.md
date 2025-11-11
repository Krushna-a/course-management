# ✅ SQL Server Setup Checklist

## What You Need to Do

### Step 1: Get Your SQL Server Connection Details
- [ ] Find your SQL Server hostname/IP
- [ ] Find your SQL Server port (usually 1433)
- [ ] Find your username (usually `sa`)
- [ ] Find your password
- [ ] Check if you're using SQL Server Authentication or Windows Authentication

**How to find these:**
- Open SQL Server Management Studio
- Look at the connection details at the top
- Or run: `sqlcmd -S localhost -U sa -P your_password`

### Step 2: Create the Database
- [ ] Open SQL Server Management Studio
- [ ] Connect to your SQL Server
- [ ] Create a new database named `course_management`

```sql
CREATE DATABASE course_management;
```

### Step 3: Update Your Connection String

Edit: `src/main/resources/application.properties`

Replace the connection details:

```properties
# Find these lines:
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
spring.datasource.username=sa
spring.datasource.password=YourPassword123!

# Update them with YOUR details:
spring.datasource.url=jdbc:sqlserver://YOUR_HOST:YOUR_PORT;databaseName=course_management;encrypt=true;trustServerCertificate=true
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

### Step 4: Rebuild the Application

```bash
cd "c:\Users\user\Downloads\oop cp\course-management - Copy (2)"
PowerShell -ExecutionPolicy Bypass -File ".\scripts\setup-and-run-maven-local.ps1"
```

This will:
- Download Maven if needed
- Build the project
- Create the JAR file

### Step 5: Run the Application

```bash
java -jar "target/course-management-0.0.1-SNAPSHOT.jar"
```

You should see:
- ✅ Connection to SQL Server successful
- ✅ Tables created in your database
- ✅ Application starts on port 8080

### Step 6: Test It

Open your browser:
- Web UI: http://localhost:8080/
- Create a student and verify data appears in SQL Server

---

## Common Connection Strings

### Local SQL Server (Default)
```
Server: localhost
Port: 1433
User: sa
Connection String: jdbc:sqlserver://localhost:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
```

### SQL Server Express
```
Server: .\SQLEXPRESS or localhost\SQLEXPRESS
Connection String: jdbc:sqlserver://localhost\\SQLEXPRESS:1433;databaseName=course_management;encrypt=true;trustServerCertificate=true
```

### Windows Authentication
```
Connection String: jdbc:sqlserver://localhost:1433;databaseName=course_management;integratedSecurity=true;encrypt=true;trustServerCertificate=true
(No username/password needed)
```

---

## ⚠️ Troubleshooting

| Issue | Solution |
|-------|----------|
| Can't connect | Check SQL Server is running: `services.msc` → SQL Server (MSSQLSERVER) |
| Port 1433 error | SQL Server might use different port. Check in SQL Server Configuration Manager |
| Authentication error | Verify username/password in application.properties |
| Database not found | Create database: `CREATE DATABASE course_management;` |

---

## 📋 Your SQL Server Info

**Save your connection details here:**

| Setting | Value |
|---------|-------|
| Host/Server | |
| Port | |
| Database | course_management |
| Username | |
| Password | |
| Auth Type | SQL Server / Windows |

---

## ✨ Files Updated

These files have been modified for SQL Server:

1. **pom.xml** - Added SQL Server JDBC driver
2. **application.properties** - Updated with SQL Server configuration
3. **SQL_SERVER_SETUP.md** - This configuration guide

---

## 🚀 Next: Tell Me Your SQL Server Details

Please provide:
1. Your SQL Server hostname
2. Your SQL Server port
3. Your username
4. Your password
5. Are you using SQL Server Auth or Windows Auth?

Then I can help you verify the configuration works!

---

**Once configured, your application will:**
- ✅ Connect to SQL Server
- ✅ Create tables automatically
- ✅ Store all data in SQL Server
- ✅ Persist data even after restart
