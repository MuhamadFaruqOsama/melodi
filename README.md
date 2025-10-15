# Wiyora Technology Boilerplate

A modern monorepo boilerplate built with Bun and Turborepo. This starter kit is designed to streamline development for full-stack applications by providing a structured, scalable, and efficient foundation.

## Core Technologies
-   [**Bun**](https://bun.sh/): A fast all-in-one JavaScript runtime, bundler, transpiler, and package manager.
-   [**Turborepo**](https://turbo.build/repo): A high-performance build system for JavaScript and TypeScript monorepos.
-   [**TypeScript**](https://www.typescriptlang.org/): A strongly typed programming language that builds on JavaScript.
    
## Requirements
-   **Bun**: Version `1.3.0` or higher.

## Installation
1.  **Install Bun (if you haven't already):** To install Bun on Linux, run the following command in your terminal:
    ```
    curl -fsSL [https://bun.sh/install](https://bun.sh/install) | bash
    ```
    After the script finishes, verify the installation by checking its version:
    ```
    bun --version
    ```
    For other operating systems, please see the [official Bun installation guide](https://bun.com/docs/installation).
    
2.  **Clone the repository:**
    ```
    git clone git@github.com:AIRIoT-UNNES/boilerplate.git
    cd boilerplate
    ```
    
3.  **Install dependencies:** This command will install all the necessary dependencies for all workspaces defined in the monorepo.
    ```
    bun install
    ```

4.  **Set up Git Hooks:** After installation, Lefthook (our Git hooks manager) needs to be installed. The project is already configured to run this automatically after `bun install`, but you can also run it manually if needed.
    ```
    bun run postinstall
    ```

## Commands & Workflow
This boilerplate uses Turborepo to manage scripts across the monorepo. Here are the primary commands, grouped by developer focus for a streamlined workflow.

### For All Developers (Full Stack)
These commands run across all applications and packages. They are ideal for integration work or getting a complete overview of the application.
-   **`bun run dev`**: Starts all applications (frontend and backend) in development mode with hot-reloading.
-   **`bun run build`**: Creates a production-ready build for all applications.
-   **`bun run lint`**: Checks the entire codebase for linting errors and style issues.
-   **`bun run types`**: Performs a TypeScript type-check across the entire project.

### For Frontend Developers
These commands are scoped to run only on the frontend workspaces (`dashboard`, `@wiyora/ui`, `@wiyora/shared`). Use them to focus solely on the user interface.
-   **`bun run dev:frontend`**: Starts only the frontend services in development mode.
-   **`bun run build:frontend`**: Creates a production-ready build for only the frontend workspaces.
-   **`bun run lint:frontend`**: Lints and formats only the frontend codebase.
-   **`bun run types:frontend`**: Checks for TypeScript errors specifically in the frontend workspaces.

### For Backend Developers

These commands are scoped to run only on the backend workspaces (`backend`, `@wiyora/shared`). Use them to focus on server-side logic.
-   **`bun run dev:backend`**: Starts only the backend services in development mode.
-   **`bun run build:backend`**: Creates a production-ready build for only the backend workspaces.
-   **`bun run lint:backend`**: Lints and formats only the backend codebase.
-   **`bun run types:backend`**: Checks for TypeScript errors specifically in the backend workspaces.

#### Database Migrations & Seeding (Kysely)
> **Warning** All database migration and seeding commands **must** be executed from within the `apps/backend` directory.

Then, you can use the following scripts:
-   **`bun run type-gen`**: Generates TypeScript types from the database schema.
-   **`bun run migrate:make <migration_name>`**: Creates a new migration file.
-   **`bun run migrate:latest`**: Updates the database schema to the latest version.
-   **`bun run migrate:down`**: Undoes the last migration that was run.
-   **`bun run migrate:up`**: Runs the next migration that has not yet been run.
-   **`bun run migrate:rollback`**: Rolls back all completed migrations.
-   **`bun run migrate:list`**: Lists both completed and pending migrations.
-   **`bun run seed:make <seeder_name>`**: Creates a new seed file.
-   **`bun run seed:run`**: Executes seed files to populate the database.
    -   To run **all** seed files: `bun run seed:run`
    -   To run a **specific** seed file: `bun run seed:run --specific=<filename>`
-   **`bun run seed:list`**: Lists all available seed files.

