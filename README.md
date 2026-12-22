# Java Angular Employee Management System

## Project Overview

The Java Angular Employee Management System is a full-stack web application designed to manage employee information efficiently. It uses Spring Boot to develop RESTful backend services, Angular to build the user interface, and PostgreSQL for database management.

The application supports employee record management through Create, Read, Update, and Delete (CRUD) operations.

## Technologies Used

### Backend

- Java 17
- Spring Boot 3.4.1
- Spring Data JPA
- Spring Validation
- REST APIs
- Gradle

### Frontend

- Angular 19
- TypeScript
- HTML5
- CSS3
- Angular Forms
- Angular HttpClient

Database

- PostgreSQL

Development Tools

- Git
- GitHub
- GitHub Actions
- JUnit 5

## Key Features

- Add new employee records.
- View all employee details.
- Update existing employee information.
- Delete employee records.
- Search employees by first name or last name.
- Validate employee input fields.
- Integrate Angular frontend with Spring Boot REST APIs.
- Manage employee data using PostgreSQL.

## Project Architecture

The application follows a three-layer architecture:

1. Frontend Layer: Angular provides the employee management interface.
2. Backend Layer: Spring Boot handles business logic and REST API requests.
3. Database Layer: PostgreSQL stores employee information using Spring Data JPA.

## Project Structure

java-angular-employee-management/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/employee/management/
│   │       │   ├── controller/
│   │       │   ├── entity/
│   │       │   ├── repository/
│   │       │   ├── service/
│   │       │   └── EmployeeManagementApplication.java
│   │       └── resources/
│   │           └── application.properties
│   └── build.gradle
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── app.component.ts
│   │   │   ├── app.component.html
│   │   │   ├── app.component.css
│   │   │   └── employee.service.ts
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css
│   ├── angular.json
│   ├── package.json
│   ├── tsconfig.json
│   └── tsconfig.app.json
│
├── .gitignore
└── README.md

## REST API Endpoints

HTTP Method| Endpoint| Description
GET| "/api/employees"| Retrieve all employees
GET| "/api/employees/{id}"| Retrieve employee by ID
POST| "/api/employees"| Add a new employee
PUT| "/api/employees/{id}"| Update employee details
DELETE| "/api/employees/{id}"| Delete an employee
GET| "/api/employees/search?keyword={keyword}"| Search employees

Employee Data Fields

- Employee ID
- First Name
- Last Name
- Email
- Department
- Salary

## Database Configuration

The application uses PostgreSQL as its relational database.

Create a database named:

CREATE DATABASE employee_db;

Configure the following environment variables:

DB_URL=jdbc:postgresql://localhost:5432/employee_db
DB_USERNAME=postgres
DB_PASSWORD=your_password

## How to Run the Backend

Prerequisites: Java 17, Gradle and PostgreSQL.

cd backend
gradle bootRun

Backend API URL:

http://localhost:8080

How to Run the Frontend

Prerequisites: Node.js and npm.

cd frontend
npm install
npm start

Frontend URL:

http://localhost:4200

## Testing and Continuous Integration

GitHub Actions CI is planned to automate backend and frontend build validation.

Backend testing uses the Spring Boot test framework with JUnit 5.

## Learning Outcomes

- Developed RESTful APIs using Java and Spring Boot.
- Implemented CRUD operations using Spring Data JPA.
- Worked with relational database configuration.
- Developed Angular standalone components.
- Integrated frontend services with backend REST APIs.
- Applied layered architecture and code organization.
- Documented API endpoints and application setup.

## Author

Priyanka Erla

GitHub: https://github.com/priyanka57161-gif

Project Repository

https://github.com/priyanka57161-gif/java-angular-employee-management
