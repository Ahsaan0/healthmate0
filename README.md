# Healthmate Frontend

This is the frontend application for the Healthmate project, built using React and TypeScript. The application provides a user-friendly interface for managing health-related information and features.

## Project Structure

```
healthmate-frontend
├── public
│   └── index.html          # Main HTML file
├── src
│   ├── main.tsx           # Entry point for the React application
│   ├── App.tsx            # Main App component with routing
│   ├── pages               # Contains page components
│   │   ├── Home.tsx       # Home page component
│   │   ├── Login.tsx      # Login page component
│   │   └── Dashboard.tsx   # Dashboard page component
│   ├── components          # Reusable components
│   │   ├── Header.tsx     # Header component
│   │   ├── Footer.tsx     # Footer component
│   │   └── ui
│   │       └── Button.tsx # Reusable Button component
│   ├── routes              # Application routing
│   │   └── index.tsx      # Routing setup
│   ├── services            # API service functions
│   │   └── api.ts         # API calls
│   ├── hooks               # Custom hooks
│   │   └── useAuth.ts     # Authentication hook
│   ├── context             # Context API for state management
│   │   └── AuthContext.tsx # Authentication context
│   ├── styles              # CSS styles
│   │   ├── globals.css     # Global styles
│   │   └── variables.css   # CSS variables
│   ├── types               # TypeScript types
│   │   └── index.ts       # Type definitions
│   └── utils               # Utility functions
│       └── formatDate.ts   # Date formatting utility
├── .gitignore              # Git ignore file
├── package.json            # NPM configuration
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
└── README.md               # Project documentation
```

## Getting Started

To get started with the Healthmate frontend application, follow these steps:

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd healthmate-frontend
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the application:**
   ```
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5000` to view the application.

## Features

- User authentication and login functionality.
- Dashboard for displaying user-specific health information.
- Responsive design with reusable components.
- API integration for backend communication.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.