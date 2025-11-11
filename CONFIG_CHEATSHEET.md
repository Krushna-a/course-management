# Database Configuration Cheat Sheet

## Current Configuration (H2 In-Memory)

```properties
# Connection
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=

# Console
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console

# JPA
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=update
```

---

## Quick Configuration Changes

### 1️⃣ Persist Data to File (H2)

**Change this line in `application.properties`:**
```properties
# FROM (In-Memory - Data lost on restart):
spring.datasource.url=jdbc:h2:mem:testdb

# TO (File-Based - Data persists):
spring.datasource.url=jdbc:h2:./data/course_management;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE
```

**Benefits**: Data survives application restart

---

### 2️⃣ Switch to MySQL

**Step 1: Update `pom.xml`**

Find the H2 dependency and replace with:
```xml
<!-- REMOVE THIS: -->
<!-- <dependency>
    <groupId>com.h2database</groupId>
    <artifactId>h2</artifactId>
    <scope>runtime</scope>
</dependency> -->

<!-- ADD THIS: -->
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-java</artifactId>
    <version>8.0.33</version>
</dependency>
```

**Step 2: Update `application.properties`**
```properties
# Database Connection
spring.datasource.url=jdbc:mysql://localhost:3306/course_management
spring.datasource.username=root
spring.datasource.password=your_mysql_password
spring.datasource.driverClassName=com.mysql.cj.jdbc.Driver

# Disable H2 Console (MySQL doesn't need it)
spring.h2.console.enabled=false

# JPA
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.format_sql=true
```

**Prerequisites**:
```bash
# Install MySQL
# Create database:
CREATE DATABASE course_management;
```

---

### 3️⃣ Switch to PostgreSQL

**Step 1: Update `pom.xml`**

```xml
<!-- REMOVE THIS: -->
<!-- <dependency>
    <groupId>com.h2database</groupId>
    <artifactId>h2</artifactId>
    <scope>runtime</scope>
</dependency> -->

<!-- ADD THIS: -->
<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <version>42.6.0</version>
</dependency>
```

**Step 2: Update `application.properties`**
```properties
# Database Connection
spring.datasource.url=jdbc:postgresql://localhost:5432/course_management
spring.datasource.username=postgres
spring.datasource.password=your_postgres_password
spring.datasource.driverClassName=org.postgresql.Driver

# Disable H2 Console
spring.h2.console.enabled=false

# JPA
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQL10Dialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.format_sql=true
```

**Prerequisites**:
```sql
-- Connect to PostgreSQL and run:
CREATE DATABASE course_management;
```

---

### 4️⃣ Switch to SQL Server

**Step 1: Update `pom.xml`**

```xml
<!-- REMOVE THIS: -->
<!-- <dependency>
    <groupId>com.h2database</groupId>
    <artifactId>h2</artifactId>
    <scope>runtime</scope>
</dependency> -->

<!-- ADD THIS: -->
<dependency>
    <groupId>com.microsoft.sqlserver</groupId>
    <artifactId>mssql-jdbc</artifactId>
    <version>12.4.0.jre11</version>
</dependency>
```

**Step 2: Update `application.properties`**
```properties
# Database Connection
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=course_management
spring.datasource.username=sa
spring.datasource.password=your_sqlserver_password
spring.datasource.driverClassName=com.microsoft.sqlserver.jdbc.SQLServerDriver

# Disable H2 Console
spring.h2.console.enabled=false

# JPA
spring.jpa.database-platform=org.hibernate.dialect.SQLServer2016Dialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.format_sql=true
```

---

## JPA/Hibernate Configuration Reference

### ddl-auto Options

```properties
# validate     - Only validate schema, don't modify
spring.jpa.hibernate.ddl-auto=validate

# update       - Create tables if missing, update if different (DEFAULT - RECOMMENDED)
spring.jpa.hibernate.ddl-auto=update

# create       - Always recreate schema (DEVELOPMENT ONLY - DELETES DATA!)
spring.jpa.hibernate.ddl-auto=create

# create-drop  - Create on startup, drop on shutdown (TEST ENVIRONMENTS)
spring.jpa.hibernate.ddl-auto=create-drop

# none         - Do nothing (PRODUCTION - Manual schema management)
spring.jpa.hibernate.ddl-auto=none
```

### Logging & Debugging

```properties
# Show SQL statements
spring.jpa.show-sql=true

# Format SQL for readability
spring.jpa.properties.hibernate.format_sql=true

# Show parameter binding (more verbose)
logging.level.org.hibernate.type.descriptor.sql.BasicBinder=TRACE

# Show all SQL debug info
logging.level.org.hibernate.SQL=DEBUG
```

### Performance Tuning

```properties
# Batch inserts
spring.jpa.properties.hibernate.jdbc.batch_size=20

# Order inserts for better performance
spring.jpa.properties.hibernate.order_inserts=true

# Order updates for better performance
spring.jpa.properties.hibernate.order_updates=true

# Enable second-level cache (optional)
spring.jpa.properties.hibernate.cache.use_second_level_cache=true
spring.jpa.properties.hibernate.cache.region.factory_class=org.hibernate.cache.jcache.JCacheRegionFactory
```

---

## Database Dialect Reference

| Database | Dialect |
|----------|---------|
| H2 | `org.hibernate.dialect.H2Dialect` |
| MySQL 5 | `org.hibernate.dialect.MySQL5Dialect` |
| MySQL 8 | `org.hibernate.dialect.MySQL8Dialect` |
| PostgreSQL 10+ | `org.hibernate.dialect.PostgreSQL10Dialect` |
| PostgreSQL 12+ | `org.hibernate.dialect.PostgreSQL12Dialect` |
| SQL Server 2016 | `org.hibernate.dialect.SQLServer2016Dialect` |
| SQL Server 2019 | `org.hibernate.dialect.SQLServer2016Dialect` |
| Oracle | `org.hibernate.dialect.Oracle12cDialect` |
| MariaDB | `org.hibernate.dialect.MariaDBDialect` |

---

## Connection Pool Configuration

### HikariCP (Default in Spring Boot)

```properties
# Maximum connections
spring.datasource.hikari.maximum-pool-size=10

# Minimum idle connections
spring.datasource.hikari.minimum-idle=5

# Connection timeout (milliseconds)
spring.datasource.hikari.connection-timeout=20000

# Idle timeout (milliseconds)
spring.datasource.hikari.idle-timeout=300000

# Max lifetime (milliseconds)
spring.datasource.hikari.max-lifetime=1200000
```

---

## Environment-Specific Configurations

### Development (application.properties)
```properties
spring.datasource.url=jdbc:h2:mem:testdb
spring.h2.console.enabled=true
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
logging.level.org.hibernate.SQL=DEBUG
```

### Testing (application-test.properties)
```properties
spring.datasource.url=jdbc:h2:mem:testdb;MODE=MySQL
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=false
spring.datasource.initialization-mode=always
```

### Production (application-prod.properties)
```properties
spring.datasource.url=jdbc:mysql://db.example.com:3306/course_management
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false
spring.h2.console.enabled=false
logging.level.root=WARN
```

### Run with specific profile:
```bash
java -jar app.jar --spring.profiles.active=prod
```

---

## Common Errors & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| `could not find any available` | Database not running | Start your database server |
| `Access denied for user` | Wrong credentials | Check username/password in properties |
| `Table 'xxx' doesn't exist` | Schema not created | Set `ddl-auto=update` |
| `Column not found` | Entity doesn't match DB | Check `@Column` annotations |
| `Unique constraint violated` | Duplicate email/code | Use unique values or delete existing |
| `Foreign key constraint fails` | Orphaned record | Ensure referenced student/course exists |

---

## Backup & Migration

### Export data from H2 to SQL file:
```sql
-- In H2 Console, use built-in tools:
SCRIPT TO 'c:/backup/database.sql';
```

### Import to another database:
```bash
# For PostgreSQL:
psql -U postgres course_management < database.sql

# For MySQL:
mysql -u root -p course_management < database.sql
```

---

## Testing Configurations

### Unit Test (with in-memory H2):
```properties
# application-test.properties
spring.datasource.url=jdbc:h2:mem:test;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE;MODE=MySQL
spring.datasource.driverClassName=org.h2.Driver
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=create-drop
```

### Run tests with specific profile:
```bash
mvn test -Dspring.profiles.active=test
```

---

## Quick Checklist

- [ ] Verify `pom.xml` has correct database driver dependency
- [ ] Check `spring.datasource.url` is correct for your database
- [ ] Confirm `spring.datasource.username` and `password` are valid
- [ ] Verify `spring.jpa.database-platform` matches your database
- [ ] Confirm `spring.jpa.hibernate.ddl-auto` is set to `update` (or your preference)
- [ ] Test connection works before running application
- [ ] Check H2 Console credentials if using H2
- [ ] Verify firewall allows database connection (remote databases)
- [ ] Confirm database/schema exists and is accessible
- [ ] Review application logs for any connection errors

---

## Resources

- [Spring Boot Database Properties](https://docs.spring.io/spring-boot/docs/current/reference/html/application-properties.html#application-properties.data)
- [Hibernate Dialects](https://hibernate.org/orm/releases/)
- [MySQL JDBC Driver](https://dev.mysql.com/downloads/connector/j/)
- [PostgreSQL JDBC Driver](https://jdbc.postgresql.org/)
- [H2 Documentation](https://www.h2database.com/)

---

**Need help? Check DATABASE_INTEGRATION_GUIDE.md for more details! 📚**
