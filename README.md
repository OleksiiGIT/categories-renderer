#  Categories Management Tool

## Solution for the Categories Management Tool Task based on https://github.com/sliide/technical_task_fs
________________________________________________________________________

### Core Functionality
We'd like you to build a full-stack application which allows users to:
1. **View the categories**
2. **Modify category relationships** by changing the parent -> child linkages between categories

## Getting Started

### Running the project
1. Ensure Docker and Docker Compose are installed:
   - [Install Docker Desktop](https://docs.docker.com/get-docker/) (includes Docker Compose)
   - Or install separately: [Docker](https://docs.docker.com/engine/install/) + [Docker Compose](https://docs.docker.com/compose/install/)
2. Run `docker-compose up -d` to start the PostgreSQL database and Next server.
3. Project will be available at `http://localhost:3000`.

### Explanation technical choices
- The project is a full-stack application built with Next.js, TypeScript, and PostgreSQL.
- It allows users to view categories and modify their relationships.
- The backend is implemented using Next.js API routes, which interact with a PostgreSQL database.
- The frontend is built with React components, providing a user-friendly interface for managing categories.
- The application uses Docker for containerization, making it easy to set up and run in different environments.

### Suggestions for improvements

- The current tech stack might lead to performance issues. Consider using a more robust backend framework like Express.js or NestJS for better performance and scalability.
- Codebase could grow large and complex, consider splitting the application into microservices for better maintainability.