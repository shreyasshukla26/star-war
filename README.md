🌌 Star Wars Character App

A responsive web application that displays Star Wars characters using the Star Wars API (SWAPI).
Built with React, TypeScript, and Tailwind CSS, this project demonstrates API integration, clean UI design, authentication, and state management.

🚀 Live Demo

Coming soon (you can add your deployed link here, e.g. Vercel or Netlify).

🧰 Tech Stack

⚛️ React (Hooks + Functional Components)

💅 Tailwind CSS (v4)

🧠 TypeScript

🧪 React Testing Library

🔐 Mock Authentication (JWT Simulation)

🌐 SWAPI – Star Wars API for character data

🧭 Axios – for API calls

🎯 Features
🧑‍🚀 Core Features

Fetch & display Star Wars characters using /people endpoint.

Paginated character list with Next and Previous navigation.

Each character card displays:

Random image (from picsum.photos)

Character name & species (color-coded)

Clicking on a card opens a detailed modal showing:

Height, Mass, Birth Year

Films count

Homeworld details (Name, Terrain, Climate, Population)

Date Added (formatted dd-MM-yyyy)

💡 Bonus Features

Search: Search characters by name (partial match).

Filters: Filter by species, films, or homeworld.

Combined Search + Filter: Works together.

Mock Authentication:

Login with fake credentials (test / pass123)

Simulated JWT token stored in local storage.

Silent token refresh on reload.

Logout support.

Responsive Design: Fully optimized for desktop, tablet, and mobile.

🧑‍💻 Installation & Setup

1️⃣ Clone the repository

git clone https://github.com/shreyasshukla26/star-war.git
cd star-war


2️⃣ Install dependencies

npm install


3️⃣ Run the development server

npm start


4️⃣ Build for production

npm run build

🔐 Mock Authentication Details
Username	test
Password	pass123

The authentication system uses mock JWT tokens stored locally, simulating login and auto-refresh behavior.

🧪 Testing

Run unit and integration tests:

npm test

📁 Folder Structure
starwars-app/
│
├── src/
│   ├── api/               # SWAPI API logic
│   ├── components/        # Reusable UI components
│   ├── hooks/             # Custom hooks (usePeople, useAuth)
│   ├── pages/             # Page components (Home, Login)
│   ├── utils/             # Helper functions (formatting, color logic)
│   ├── index.css          # Tailwind entry
│   └── index.tsx          # App entry point
│
├── public/                # Static files
├── package.json
├── tailwind.config.js
└── tsconfig.json

🎨 UI Highlights

Dark sci-fi themed interface.

Glowing yellow Star Wars typography.

Responsive character grid.

Smooth modal transitions.

Hover effects and accent species colors.

⚙️ Design Choices & Trade-offs

Tailwind v4 CLI chosen for faster setup and modern features.

Used Axios for API calls due to its clean async syntax.

Local mock auth instead of a backend for simplicity.

Responsive grid optimized for readability over compactness.

🧾 License

This project is open-source and available under the MIT License.

👩‍💻 Author

Shreya Shukla
Frontend Developer | React + TypeScript + Tailwind
📧 shuklashreyas666@gmail.com

