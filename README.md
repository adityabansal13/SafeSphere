🛡️ SafeSphere – Women’s Safety Platform

SafeSphere is a web platform designed to improve women’s safety by providing real-time safety insights, community-driven safety scores, safe route mapping, and incident reporting.
It aims to empower users with the information they need to make safer mobility decisions, especially in metropolitan areas like Delhi.

⸻

🚀 Features

🔐 User System
	•	User signup & login
	•	Secure authentication (JWT / sessions depending on your implementation)
	•	Profile data stored safely

🗺️ Safe Route Mapping
	•	Uses map APIs to calculate routes with safety factors
	•	Highlights safer alternatives with:
	•	Well-lit paths
	•	Higher crowd density
	•	Higher safety ratings

📍 Real-Time Safety Insights
	•	Area-wise safety index
	•	Crowd density indicators
	•	Heatmaps based on:
	•	Past incidents
	•	User-submitted reports
	•	Community safety feedback

📝 Incident Reporting

Users can anonymously report:
	•	Harassment
	•	Unsafe situations
	•	Poor lighting
	•	Suspicious activity
These reports update the safety map for all users.

⭐ Community Safety Ratings
	•	Each area has a safety score
	•	Users can vote/report to keep the data fresh and relevant

🔄 Continuous Data Updating
	•	Safety scores and incidents update dynamically
	•	Designed to integrate future IoT devices like safety wearables

⸻

🧠 Tech Stack

Frontend
	•	React / Next.js (depending on repo setup)
	•	Tailwind CSS / CSS Modules
	•	Axios for API communication

Backend
	•	Node.js + Express
	•	MongoDB with Mongoose
	•	JWT for authentication
	•	Cloud deployment support (Render/Render/Heroku)

Integrations
	•	Map API (OpenStreetMap / Google Maps / Mapbox)
	•	Geolocation API

⸻

📦 Project Structure

SafeSphere/
│── backend/         # API, auth, routes, database models
│── frontend/        # UI, pages, components
│── public/          # Assets
│── README.md
└── ...


⸻

⚙️ Installation & Setup

1. Clone the repository

git clone https://github.com/adityabansal13/SafeSphere
cd SafeSphere

2. Install backend dependencies

cd backend
npm install

3. Install frontend dependencies

cd ../frontend
npm install

4. Environment Variables

Create .env files in both frontend and backend folders.

Backend .env sample:

PORT=5000
MONGO_URI=<your_mongo_connection_string>
JWT_SECRET=<your_jwt_secret>
MAP_API_KEY=<api_key_if_needed>

Frontend .env sample:

VITE_API_URL=http://localhost:5000/api
MAP_API_KEY=<api_key>

5. Start backend

cd backend
npm run dev

6. Start frontend

cd frontend
npm run dev


⸻

🧩 API Endpoints (Sample)

Method	Endpoint	Description
POST	/auth/signup	Register new user
POST	/auth/login	Login user
GET	/safety/score/:area	Get safety index for area
POST	/incident/report	Report an incident
GET	/route/safe?from&to	Safe route generation


⸻

🛡️ Vision

SafeSphere is built with the belief that technology can make public spaces safer.
Our long-term vision includes:
	•	AI-powered route risk prediction
	•	Integration with wearable IoT safety devices
	•	Panic-button alerts
	•	Live SOS tracking
	•	Community safety improvement campaigns

⸻

🤝 Contributing

Contributions are welcome!
You can open issues, submit PRs, or suggest improvements.

⸻

📄 License

This project is licensed under the MIT License.
You are free to use, modify, and distribute it.

⸻

👨‍💻 Author

Aditya Bansal
Delighted to build tools that help make the world safer.
