# Student Management System — Assignment 3
Angular frontend + Spring Boot REST API + PostgreSQL

This is a complete starter project. It includes the backend, frontend, database setup notes,
validation, CRUD operations, search, and run instructions.

## 1. Install the required software (Windows)

Install these in this order:

1. **JDK 17** — install a Java 17 JDK and verify with `java -version`.
2. **Node.js 22 LTS** — install the Windows LTS installer. Verify with `node -v` and `npm -v`.
3. **Angular CLI** — open Command Prompt and run: `npm install -g @angular/cli@20`.
4. **Apache Maven 3.9.x** — install Maven, add its `bin` folder to PATH, then verify `mvn -v`.
5. **PostgreSQL 17** — install PostgreSQL and remember the password you set for the `postgres` user.
6. **pgAdmin 4** — normally included with the PostgreSQL installer.
7. **VS Code or Eclipse** — either can be used. VS Code is convenient for Angular; Eclipse/STS is convenient for Spring Boot.
8. **Postman** (optional) — for testing the REST API.

Close and reopen Command Prompt after changing PATH. Check:
```bash
java -version
mvn -v
node -v
npm -v
```
Use JDK 17 for this project. Spring Boot 3.5 requires Java 17 or later.

## 2. Create the PostgreSQL database

Open pgAdmin:
- Connect to your local PostgreSQL server.
- Right-click **Databases** → **Create** → **Database**.
- Database name: `student_management`.
- Save.

Or open SQL Query Tool and run:
```sql
CREATE DATABASE student_management;
```
The backend connects using the database username/password in `backend/src/main/resources/application.properties`.
For local learning, update the password there. Do not push real credentials to GitHub.

## 3. Open the project

Extract the ZIP file. The folder layout is:
```text
Student-Management-Full-Stack/
  backend/
  frontend/
  README.md
```

## 4. Configure and run the backend

1. Open `backend/src/main/resources/application.properties`.
2. Set `spring.datasource.username` and `spring.datasource.password` to your local PostgreSQL credentials.
3. Open Command Prompt in the `backend` folder.
4. Run:
```bash
mvn clean spring-boot:run
```
5. The backend should start at `http://localhost:8080`.

If Maven is not recognised, install Maven and add its `bin` folder to Windows PATH. If the database connection fails, check that PostgreSQL is running, the database exists, and the username/password are correct.

### Test the API

Use Postman or browser:
- `GET http://localhost:8080/api/students`
- `GET http://localhost:8080/api/students/1`
- `POST http://localhost:8080/api/students`
- `PUT http://localhost:8080/api/students/1`
- `DELETE http://localhost:8080/api/students/1`

POST example (Body → raw → JSON):
```json
{
  "fullName": "Rahul Sharma",
  "email": "rahul@example.com",
  "course": "Java",
  "age": 22
}
```
For PUT, send the same JSON shape to `/api/students/{id}`.

## 5. Install and run the Angular frontend

Open a second Command Prompt in the `frontend` folder:
```bash
npm install
npm start
```
Open `http://localhost:4200`.

The frontend calls the backend at `http://localhost:8080/api/students`.
Keep both terminals running.

## 6. Full-stack run order

1. Start PostgreSQL service.
2. Start Spring Boot from `backend`.
3. Start Angular from `frontend`.
4. Open `http://localhost:4200`.
5. Add, search, edit, and delete students.
6. Refresh the browser and confirm saved records are still present.
7. In pgAdmin, open `student_management` → Schemas → public → Tables → `students` to inspect records.

## 7. GitHub

From the project root:
```bash
git init
git add .
git commit -m "Complete student management full stack assignment"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```
Before pushing, ensure no real database password is committed. For a classroom submission, you can replace the local password with a placeholder before pushing.

## 8. Common errors

- **`mvn is not recognized`**: Maven is not installed or Maven `bin` is missing from PATH.
- **`java is not recognized`**: JDK is not installed or Java `bin` is missing from PATH.
- **`Connection refused` / database connection error**: Start PostgreSQL and verify port 5432, database name, username and password.
- **`Port 8080 already in use`**: Stop the other process or change `server.port`.
- **Angular cannot load students**: Confirm Spring Boot is running and that the browser console/network tab does not show a CORS or connection error.
- **`npm` is not recognized**: Install Node.js and reopen the terminal.

## 9. Concepts for your explanation

- **Spring Boot** simplifies Spring application setup using auto-configuration and starter dependencies.
- **`@SpringBootApplication`** combines configuration, component scanning and auto-configuration.
- **REST API** exposes resources over HTTP. GET reads, POST creates, PUT updates, DELETE removes.
- **`@RestController`** returns response data (JSON by default); mapping annotations connect methods to HTTP routes.
- **`@RequestBody`** converts incoming JSON into a Java object; **`@PathVariable`** reads a value from the URL.
- **Entity** maps a Java class to a database table. `@Id` marks the primary key; `@GeneratedValue` generates IDs.
- **Spring Data JPA** provides repository implementations. `JpaRepository` supplies CRUD and pagination methods.
- **`application.properties`** stores application configuration such as database connection and server port.
- **Validation** rejects invalid input; exception handling returns meaningful HTTP errors.
- **CORS** controls which browser origins may call an API. Here, the local Angular origin is allowed.
- **Observable** represents an asynchronous stream. Angular HTTP methods return Observables, so the component subscribes to receive results.

## 10. Suggested 2–3 minute demo

1. Show the Angular student list.
2. Create a student and show the new row.
3. Search for the student.
4. Edit the course or age and save.
5. Delete the student.
6. Show one successful API request in Postman.
7. Show the `students` table in pgAdmin.
