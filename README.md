# Java Angular Employee Management System

"Java Angular Full Stack CI" (https://github.com/priyanka57161-gif/java-angular-employee-management/actions/workflows/ci.yml/badge.svg)

A full-stack Employee Management System built using Java, Spring Boot, Angular, and PostgreSQL. This application provides REST APIs and a responsive web interface to manage employee records.

## Project Overview

The project demonstrates full-stack application development by integrating a Spring Boot backend with an Angular frontend. It supports employee record management through CRUD operations and REST API communication.

## Technology Stack

### Backend

- Java 17
- Spring Boot 3.4.1
- Spring Data JPA
- Spring Web
- Spring Validation
- Gradle
- PostgreSQL

### Frontend

- Angular 19
- TypeScript
- HTML5
- CSS3
- Angular HttpClient
- FormsModule

Development Tools

- Git
- GitHub
- GitHub Actions
- IntelliJ IDEA / Visual Studio Code

## Key Features

- Add new employee records.
- View all employees.
- Search employees by name.
- Update employee details.
- Delete employee records.
- RESTful API integration.
- Form validation.
- Responsive user interface.
- Environment-based database configuration.
- Automated backend and frontend build using GitHub Actions.

## Application Architecture

The application follows a layered architecture:

1. Angular Frontend: Provides the user interface and communicates with backend APIs.
2. REST Controller: Handles incoming HTTP requests.
3. Service Layer: Contains employee management business logic.
4. Repository Layer: Uses Spring Data JPA for database operations.
5. PostgreSQL Database: Stores employee information.

## REST API Endpoints

Method| Endpoint| Description
GET| "/api/employees"| Retrieve all employees
GET| "/api/employees/{id}"| Retrieve employee by ID
POST| "/api/employees"| Add a new employee
PUT| "/api/employees/{id}"| Update employee details
DELETE| "/api/employees/{id}"| Delete an employee
GET| "/api/employees/search?keyword={keyword}"| Search employees

## Project Structure

java-angular-employee-management/
│
├── backend/
│   ├── src/main/java/com/employee/management/
│   │   ├── controller/
│   │   ├── entity/
│   │   ├── repository/
│   │   ├── service/
│   │   └── EmployeeManagementApplication.java
│   │
│   ├── src/main/resources/
│   │   └── application.properties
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
│   └── package.json
│
└── .github/
    └── workflows/
        └── ci.yml

## Database Configuration

The backend uses PostgreSQL with Spring Data JPA.

Database connection settings are configured through environment variables:

- "DB_URL"
- "DB_USERNAME"
- "DB_PASSWORD"

Default local database configuration is provided in "application.properties".

## Running the Application

Backend

cd backend
gradle bootRun

Backend API:

http://localhost:8080/api/employees

Frontend

cd frontend
npm install
npm start

Frontend:

http://localhost:4200

Ensure PostgreSQL is running and the database connection settings are configured before starting the backend.

Continuous Integration

## GitHub Actions is configured to:

- Set up Java 17.
- Build the Spring Boot backend using Gradle.
- Set up Node.js.
- Install Angular dependencies.
- Build the Angular frontend.

Latest CI Status: Backend and frontend build workflow completed successfully.

## Learning Outcomes

- Full-stack application development.
- Java and Spring Boot fundamentals.
- REST API development and integration.
- Angular component-based development.
- Database integration using Spring Data JPA.
- CRUD operations and form validation.
- Git version control and GitHub Actions CI.

## Author

Priyanka Erla

GitHub: https://github.com/priyanka57161-gif
