# 🛡️ SafeSphere – Women’s Safety Platform

SafeSphere is a web platform designed to improve women’s safety by providing **real-time safety insights**, **safe route mapping**, **community safety ratings**, and **incident reporting**.  
It empowers users with the information needed to make safer mobility decisions, especially in metropolitan areas like Delhi.

---

## 📸 Screenshots

> Replace the placeholder images with actual screenshots from your project.

### 🔐 Authentication Pages
![Signup Page](screenshots/signup.png)
![Login Page](screenshots/login.png)

### 🗺️ Safe Route Map
![Safe Route](screenshots/safe-route.png)

### 📍 Real-Time Safety Heatmap
![Heatmap](screenshots/heatmap.png)

### 📝 Incident Reporting
![Incident Reporting](screenshots/incident-report.png)

### ⭐ Community Ratings
![Community Ratings](screenshots/community-ratings.png)

---

## 🚀 Features

### 🔐 User System
- User signup & login  
- Secure authentication  
- User data stored safely  

### 🗺️ Safe Route Mapping
- Maps safer routes using safety factors  
- Considers:
  - Lighting quality  
  - Crowd density  
  - Reported incidents  
  - Area safety index  

### 📍 Real-Time Safety Insights
- Area-wise safety index  
- Heatmaps based on:
  - Past incidents  
  - User-submitted reports  
  - Community safety scores  

### 📝 Incident Reporting
Users can report:
- Harassment  
- Unsafe surroundings  
- Suspicious activity  
- Poor lighting  

### ⭐ Community Safety Ratings
- Rate areas based on personal experience  
- Ratings improve map recommendations  

---

## 🧠 Tech Stack

### Frontend
- React / Next.js  
- Tailwind CSS  
- Axios for API communication  

### Backend
- Node.js + Express  
- MongoDB (Mongoose)  
- JWT authentication  

### Integrations
- Map API (OpenStreetMap / Google Maps / Mapbox)  
- Geolocation API  

---

## 📦 Project Structure

```
SafeSphere/
│── backend/          # API, routes, auth, database models
│── frontend/         # UI components, pages, views
│── public/           # Static assets
│── screenshots/      # Add all screenshots here
│── README.md
└── ...
```

---

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/adityabansal13/SafeSphere
cd SafeSphere
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

---

## 🔧 Environment Variables

Create `.env` files in both `frontend` and `backend`.

### **Backend `.env` example**
```
PORT=5000
MONGO_URI=<your_mongodb_uri>
JWT_SECRET=<your_jwt_secret>
MAP_API_KEY=<your_map_api_key>
```

### **Frontend `.env` example**
```
VITE_API_URL=http://localhost:5000/api
MAP_API_KEY=<your_map_api_key>
```

---

## ▶️ Running the App

### Start Backend
```bash
cd backend
npm run dev
```

### Start Frontend
```bash
cd frontend
npm run dev
```

Open in browser:
👉 http://localhost:5173

---

## 🧩 API Endpoints (Sample)

| Method | Endpoint                 | Description               |
|--------|----------------------------|---------------------------|
| POST   | `/auth/signup`            | Register user             |
| POST   | `/auth/login`             | Login user                |
| GET    | `/safety/score/:area`     | Get safety index          |
| POST   | `/incident/report`        | Report an incident        |
| GET    | `/route/safe?from&to`     | Generate safe route       |

---

## 🎯 Vision

SafeSphere aims to use technology to make public spaces safer.  
Long-term goals include:

- AI-powered crime prediction  
- Integration with safety wearables (IoT)  
- Panic button alerts  
- Real-time SOS tracking  
- Public awareness features  

---

## 🤝 Contributing

Contributions are welcome — feel free to:
- Open issues  
- Submit pull requests  
- Suggest new features  

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Aditya Bansal**  
Dedicated to building solutions that enhance public safety.
