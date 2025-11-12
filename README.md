# TailAdmin Frontend

The official Vue.js 3 frontend for the TailAdmin dashboard template. Built with Vite, TypeScript, and styled with Tailwind CSS, this repository provides a responsive and feature-rich user interface. It includes a complete authentication system (Sign In, Sign Up, Forgot Password) designed to integrate seamlessly with a Laravel Sanctum backend.

## Project Setup

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/<YOUR_GITHUB_USERNAME>/tailadmin-frontend.git
    cd tailadmin-frontend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up your environment variables. If you have a `.env.example` file, copy it to a new `.env` file. Otherwise, create a new `.env` file and add your backend API URL:
    ```
    VITE_API_BASE_URL=http://localhost:8000
    ```

### Development

To start the local development server:

```bash
npm run dev
```

### Build

To build the application for production:

```bash
npm run build
```

This will create a `dist` directory with the production-ready files.