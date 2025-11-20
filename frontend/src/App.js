import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import axios from "axios";
import { GoogleMap, LoadScript, Marker, InfoWindow, Polyline } from '@react-google-maps/api';
// Define map container styles
const mapContainerStyle = {
  height: "100%",
  width: "100%"
};
// Custom marker icons for incidents
// This line is trying to use L when it's commented out in imports
const incidentIcon = new L.Icon({
  iconUrl: "/icons/incident-marker.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});
function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<SafeMap />} />
          <Route path="/report" element={<IncidentReport />} />
          <Route path="/tips" element={<SafetyTips />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/data" element={<DataVisualization />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
function Navbar() {
  return (
    <nav className="bg-blue-800 text-white p-4">
      <div className="container mx-auto flex flex-wrap justify-between items-center">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold">SafePath Delhi</h1>
        </div>
        <div className="block lg:hidden">
          <button className="flex items-center px-3 py-2 border rounded text-white border-white hover:text-blue-200 hover:border-blue-200">
            <svg
              className="fill-current h-3 w-3"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>Menu</title>
              <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" />
            </svg>
          </button>
        </div>
        <div className="w-full block flex-grow lg:flex lg:items-center lg:w-auto hidden lg:block">
          <div className="text-sm lg:flex-grow">
            <Link
              to="/"
              className="block mt-4 lg:inline-block lg:mt-0 text-blue-200 hover:text-white mr-4"
            >
              Home
            </Link>
            <Link
              to="/map"
              className="block mt-4 lg:inline-block lg:mt-0 text-blue-200 hover:text-white mr-4"
            >
              Safe Map
            </Link>
            <Link
              to="/report"
              className="block mt-4 lg:inline-block lg:mt-0 text-blue-200 hover:text-white mr-4"
            >
              Report Incident
            </Link>
            <Link
              to="/tips"
              className="block mt-4 lg:inline-block lg:mt-0 text-blue-200 hover:text-white mr-4"
            >
              Safety Tips
            </Link>
            <Link
              to="/data"
              className="block mt-4 lg:inline-block lg:mt-0 text-blue-200 hover:text-white"
            >
              Safety Analytics
            </Link>
          </div>
          <div>
            <Link
              to="/profile"
              className="inline-block text-sm px-4 py-2 leading-none border rounded text-white border-white hover:border-transparent hover:text-blue-800 hover:bg-white mt-4 lg:mt-0"
            >
              Login/Profile
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">
          Creating Delhi - A Safer Place for Women
        </h2>
        <p className="text-xl">
          Real-time, crowdsourced safety information designed to help women
          navigate Delhi safely
        </p>
      </section>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-blue-100 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-3">
            Real-Time Incident Reporting
          </h3>
          <p>
            Report safety concerns or incidents you witness, such as harassment
            or poorly lit areas. These reports are immediately reflected on the
            map, alerting other users.
          </p>
          <Link
            to="/report"
            className="mt-4 inline-block bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Report an Incident
          </Link>
        </div>
        <div className="bg-blue-100 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-3">Safe Route Mapping</h3>
          <p>
            Enter your starting point and destination to receive suggested
            routes based on safety ratings, lighting conditions, and the
            presence of security features like CCTV cameras.
          </p>
          <Link
            to="/map"
            className="mt-4 inline-block bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Plan Safe Route
          </Link>
        </div>
        <div className="bg-blue-100 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-3">Collective Vigilance</h3>
          <p>
            Rate and review areas based on your safety experiences, creating a
            dynamic map that highlights safe zones and areas to avoid. Together,
            we can create a safer city.
          </p>
          <Link
            to="/map"
            className="mt-4 inline-block bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            View Safety Map
          </Link>
        </div>
      </div>
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">How SafePath Delhi Works</h2>
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-6 md:mb-0 md:pr-8">
            <img
              src="/api/placeholder/500/300"
              alt="SafePath Delhi Platform"
              className="rounded-lg shadow-md"
            />
          </div>
          <div className="md:w-1/2">
            <ol className="list-decimal list-inside space-y-4">
              <li>
                <span className="font-bold">Create a Profile:</span> Sign up
                anonymously to contribute to the community.
              </li>
              <li>
                <span className="font-bold">Plan Your Route:</span> Enter start
                and end points to get safety-optimized routes.
              </li>
              <li>
                <span className="font-bold">Report Incidents:</span> Share
                safety concerns in real-time to help others.
              </li>
              <li>
                <span className="font-bold">Rate Areas:</span> Contribute your
                safety experiences to improve our mapping.
              </li>
              <li>
                <span className="font-bold">Access Resources:</span> Find safety
                tips and emergency contact information.
              </li>
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
function SafeMap() {
  const [incidents, setIncidents] = useState([]);
  const [safetyRatings, setSafetyRatings] = useState([]);
  const [startPoint, setStartPoint] = useState("");
  const [endPoint, setEndPoint] = useState("");
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    // In a real app, this would fetch from backend
    const mockIncidents = [
      {
        id: 1,
        lat: 28.6139,
        lng: 77.209,
        type: "Harassment",
        description: "Verbal harassment reported",
        timestamp: "2025-02-28T14:30:00",
      },
      {
        id: 2,
        lat: 28.6246,
        lng: 77.2219,
        type: "Poor Lighting",
        description: "Street lights not working in this area",
        timestamp: "2025-02-27T19:45:00",
      },
      {
        id: 3,
        lat: 28.5355,
        lng: 77.24,
        type: "CCTV",
        description: "New CCTV camera installed",
        isPositive: true,
        timestamp: "2025-02-26T12:15:00",
      },
    ];
    const mockSafetyRatings = [
      {
        id: 1,
        area: "Connaught Place",
        lat: 28.6304,
        lng: 77.2177,
        rating: 4.2,
        reviews: 156,
      },
      {
        id: 2,
        area: "Chandni Chowk",
        lat: 28.6505,
        lng: 77.2303,
        rating: 3.1,
        reviews: 89,
      },
      {
        id: 3,
        area: "Hauz Khas",
        lat: 28.5494,
        lng: 77.2001,
        rating: 4.5,
        reviews: 210,
      },
    ];
    setIncidents(mockIncidents);
    setSafetyRatings(mockSafetyRatings);
  }, []);
  const handleRouteSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      // Mock routes data
      const mockRoutes = [
        {
          id: 1,
          name: "Safest Route",
          safetyScore: 4.8,
          distance: "5.2 km",
          estimatedTime: "25 min",
          points: [
            [28.6139, 77.209],
            [28.62, 77.215],
            [28.624, 77.22],
            [28.6304, 77.2177],
          ],
        },
        {
          id: 2,
          name: "Alternative Route",
          safetyScore: 4.2,
          distance: "4.8 km",
          estimatedTime: "23 min",
          points: [
            [28.6139, 77.209],
            [28.618, 77.21],
            [28.625, 77.212],
            [28.6304, 77.2177],
          ],
        },
      ];
      setRoutes(mockRoutes);
      setLoading(false);
    }, 1500);
  };
  function RouteRenderer({ routes }) {
    const map = useMap();
    useEffect(() => {
      if (routes.length > 0) {
        // Fit bounds can be handled using Google Maps bounds
        const bounds = new window.google.maps.LatLngBounds();
        routes.forEach(route => {
          route.points.forEach(point => {
            bounds.extend({ lat: point[0], lng: point[1] });
          });
        });
        mapRef.current?.fitBounds(bounds);
      }
    }, [routes]);
    return null;
  }
  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Safe Route Mapping</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 bg-white rounded-lg shadow-md p-4">
          <form onSubmit={handleRouteSearch}>
            <div className="mb-4">
              <label
                htmlFor="startPoint"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Starting Point
              </label>
              <input
                type="text"
                id="startPoint"
                value={startPoint}
                onChange={(e) => setStartPoint(e.target.value)}
                placeholder="Enter starting location"
                className="w-full p-2 border border-gray-300 rounded"
                required
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="endPoint"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Destination
              </label>
              <input
                type="text"
                id="endPoint"
                value={endPoint}
                onChange={(e) => setEndPoint(e.target.value)}
                placeholder="Enter destination"
                className="w-full p-2 border border-gray-300 rounded"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-800 text-white py-2 px-4 rounded hover:bg-blue-700 flex justify-center items-center"
              disabled={loading}
            >
              {loading ? (
                <span>Calculating Routes...</span>
              ) : (
                <span>Find Safe Routes</span>
              )}
            </button>
          </form>
          {routes.length > 0 && (
            <div className="mt-4">
              <h3 className="font-bold text-lg mb-2">Suggested Routes</h3>
              <div className="space-y-3">
                {routes.map((route) => (
                  <div
                    key={route.id}
                    className="border border-gray-200 rounded p-3"
                  >
                    <div className="font-medium">{route.name}</div>
                    <div className="text-sm">
                      <div className="flex justify-between mt-1">
                        <span>Safety Score:</span>
                        <span className="font-medium">
                          {route.safetyScore}/5
                        </span>
                      </div>
                      <div className="flex justify-between mt-1">
                        <span>Distance:</span>
                        <span>{route.distance}</span>
                      </div>
                      <div className="flex justify-between mt-1">
                        <span>Est. Time:</span>
                        <span>{route.estimatedTime}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="md:col-span-2">
          <div className="h-96 bg-gray-100 rounded-lg shadow-md overflow-hidden">
            <LoadScript googleMapsApiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY}>
              <GoogleMap
                mapContainerStyle={mapContainerStyle}
                center={{ lat: 28.6139, lng: 77.209 }}
                zoom={12}
              >
                {incidents.map((incident) => (
                  <Marker
                    key={incident.id}
                    position={{ lat: incident.lat, lng: incident.lng }}
                    icon={{
                      url: "/icons/incident-marker.png",
                      scaledSize: new window.google.maps.Size(25, 41)
                    }}
                  >
                    <InfoWindow>
                      <div>
                        <h3 className="font-bold">{incident.type}</h3>
                        <p>{incident.description}</p>
                        <p className="text-xs text-gray-500">
                          Reported: {new Date(incident.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </InfoWindow>
                  </Marker>
                ))}
                {safetyRatings.map((area) => (
                  <Marker
                    key={area.id}
                    position={{ lat: area.lat, lng: area.lng }}
                  >
                    <InfoWindow>
                      <div>
                        <h3 className="font-bold">{area.area}</h3>
                        <p>Safety Rating: {area.rating}/5</p>
                        <p className="text-xs">{area.reviews} reviews</p>
                      </div>
                    </InfoWindow>
                  </Marker>
                ))}
                {routes.map((route, index) => (
                  <Polyline
                    key={route.id}
                    path={route.points.map(point => ({
                      lat: point[0],
                      lng: point[1]
                    }))}
                    options={{
                      strokeColor: index === 0 ? "#0066CC" : "#6699CC",
                      strokeWeight: 5,
                      strokeOpacity: 0.8
                    }}
                  />
                ))}
              </GoogleMap>
            </LoadScript>
          </div>
          <div className="mt-4 bg-blue-50 p-4 rounded-lg shadow">
            <h3 className="font-bold mb-2">Map Legend</h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-red-500 rounded-full mr-2"></div>
                <span className="text-sm">Incident Report</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-green-500 rounded-full mr-2"></div>
                <span className="text-sm">Safety Feature</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-blue-800 rounded-full mr-2"></div>
                <span className="text-sm">Safest Route</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-blue-400 rounded-full mr-2"></div>
                <span className="text-sm">Alternative Route</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function IncidentReport() {
  const [formData, setFormData] = useState({
    incidentType: "",
    description: "",
    location: "",
    date: "",
    time: "",
    anonymous: true,
  });
  const [submitted, setSubmitted] = useState(false);
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would normally post to the API
    console.log("Submitting incident report:", formData);
    // Simulate successful submission
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };
  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto bg-green-50 border border-green-200 p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-green-800 mb-4">
            Report Submitted
          </h2>
          <p className="mb-4">
            Thank you for contributing to making Delhi safer! Your report has
            been submitted successfully.
          </p>
          <p className="mb-6">
            Your incident report will be reviewed and added to our safety map to
            help other users.
          </p>
          <div className="flex space-x-4">
            <Link
              to="/map"
              className="bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              View Safety Map
            </Link>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  incidentType: "",
                  description: "",
                  location: "",
                  date: "",
                  time: "",
                  anonymous: true,
                });
              }}
              className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
            >
              Submit Another Report
            </button>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Report an Incident</h2>
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
        <p className="mb-4 text-sm">
          Your reports help keep other women safe. Please provide as much detail
          as possible. All reports can be submitted anonymously.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="incidentType"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Type of Incident*
            </label>
            <select
              id="incidentType"
              name="incidentType"
              value={formData.incidentType}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded"
              required
            >
              <option value="">Select incident type</option>
              <option value="harassment">Verbal Harassment</option>
              <option value="physical">Physical Harassment</option>
              <option value="stalking">Stalking</option>
              <option value="lighting">Poor Lighting</option>
              <option value="unsafe">Generally Unsafe Area</option>
              <option value="positive">Positive Safety Feature</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="mb-4">
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Description*
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              placeholder="Please describe what happened or what you observed"
              className="w-full p-2 border border-gray-300 rounded"
              required
            ></textarea>
          </div>
          <div className="mb-4">
            <label
              htmlFor="location"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Location*
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter address or landmark"
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
            <p className="mt-1 text-xs text-gray-500">
              Or tap the map to select a location
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label
                htmlFor="date"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Date*
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded"
                required
              />
            </div>
            <div>
              <label
                htmlFor="time"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Time*
              </label>
              <input
                type="time"
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded"
                required
              />
            </div>
          </div>
          <div className="mb-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="anonymous"
                checked={formData.anonymous}
                onChange={handleChange}
                className="mr-2"
              />
              <span className="text-sm">Report anonymously</span>
            </label>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-800 text-white py-2 px-4 rounded hover:bg-blue-700"
          >
            Submit Report
          </button>
        </form>
      </div>
    </div>
  );
}
function SafetyTips() {
  const emergencyContacts = [
    { name: "Police Emergency", number: "100" },
    { name: "Women Helpline", number: "1091" },
    { name: "Delhi Women Commission", number: "011-23379181" },
    { name: "Delhi Police Women Helpline", number: "1096" },
    { name: "Ambulance", number: "102" },
  ];
  const safetyCategories = [
    {
      id: "public-transport",
      title: "Public Transportation",
      tips: [
        "Try to travel during daylight hours and peak times when possible",
        "Keep your phone charged and accessible",
        "Share your live location with a trusted friend or family member",
        "Sit near the driver or in women-only sections when available",
        "Be aware of the nearest exits in metros and buses",
      ],
    },
    {
      id: "walking",
      title: "Walking Alone",
      tips: [
        "Plan your route in advance using SafePath Delhi",
        "Stick to well-lit, busy streets even if the route is longer",
        "Walk confidently and be aware of your surroundings",
        "Avoid using headphones that prevent you from hearing your environment",
        "Consider carrying a personal safety alarm",
      ],
    },
    {
      id: "ride-sharing",
      title: "Using Ride-Sharing Services",
      tips: [
        "Verify the driver and vehicle details before entering",
        "Share your trip details with a trusted contact",
        "Sit in the backseat, preferably behind the passenger seat",
        "Keep the app open during your journey",
        "Rate your driver to help build safer community ratings",
      ],
    },
    {
      id: "general",
      title: "General Safety Practices",
      tips: [
        "Trust your instincts - if something feels wrong, remove yourself from the situation",
        "Keep emergency contacts easily accessible on your phone",
        "Use the SafePath Delhi platform to check area safety before traveling",
        "Learn basic self-defense techniques if possible",
        "Report incidents to help other women stay safe",
      ],
    },
  ];
  const localResources = [
    {
      name: "Delhi Commission for Women",
      description: "Government body for women's rights and safety",
      contact: "011-23379181",
      website: "http://dcw.delhigovt.nic.in",
    },
    {
      name: "Jagori",
      description: "Women's resource center working on safety issues",
      contact: "011-26692700",
      website: "http://www.jagori.org",
    },
    {
      name: "Shakti Shalini",
      description: "Organization supporting women affected by violence",
      contact: "011-24373737",
      website: "http://shaktishalini.org",
    },
  ];
  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Safety Tips & Resources</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 bg-blue-800 text-white">
              <h3 className="text-xl font-bold">Safety Tips by Category</h3>
            </div>
            <div className="p-6">
              {safetyCategories.map((category) => (
                <div key={category.id} className="mb-6">
                  <h4 className="text-lg font-bold mb-3">{category.title}</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    {category.tips.map((tip, index) => (
                      <li key={index}>{tip}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md mt-6 overflow-hidden">
            <div className="px-6 py-4 bg-blue-800 text-white">
              <h3 className="text-xl font-bold">Local Support Resources</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 gap-4">
                {localResources.map((resource, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded p-4"
                  >
                    <h4 className="font-bold">{resource.name}</h4>
                    <p className="text-sm">{resource.description}</p>
                    <div className="mt-2 text-sm">
                      <div>
                        <span className="font-medium">Contact:</span>{" "}
                        {resource.contact}
                      </div>
                      <div>
                        <span className="font-medium">Website:</span>{" "}
                        {resource.website}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="md:col-span-1">
          <div className="bg-red-50 border border-red-200 rounded-lg shadow-md overflow-hidden mb-6">
            <div className="px-6 py-4 bg-red-600 text-white">
              <h3 className="text-xl font-bold">Emergency Contacts</h3>
            </div>
            <div className="p-4">
              <ul className="space-y-3">
                {emergencyContacts.map((contact, index) => (
                  <li
                    key={index}
                    className="border-b border-red-100 pb-2 last:border-0 last:pb-0"
                  >
                    <div className="font-medium">{contact.name}</div>
                    <div className="text-xl font-bold text-red-600">
                      {contact.number}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 bg-blue-800 text-white">
              <h3 className="text-xl font-bold">What to Do in an Emergency</h3>
            </div>
            <div className="p-4">
              <ol className="list-decimal list-inside space-y-3">
                <li className="pb-2 border-b border-gray-100">
                  <span className="font-medium">
                    Stay calm and find a safe location
                  </span>
                  <p className="text-sm mt-1">
                    Move to a public place or somewhere with other people if
                    possible
                  </p>
                </li>
                <li className="pb-2 border-b border-gray-100">
                  <span className="font-medium">
                    Call emergency services (100)
                  </span>
                  <p className="text-sm mt-1">
                    Be clear about your location and the situation
                  </p>
                </li>
                <li className="pb-2 border-b border-gray-100">
                  <span className="font-medium">Alert people nearby</span>
                  <p className="text-sm mt-1">
                    Don't hesitate to shout for help or use a whistle/alarm if
                    you have one
                  </p>
                </li>
                <li className="pb-2 border-b border-gray-100">
                  <span className="font-medium">Contact a trusted person</span>
                  <p className="text-sm mt-1">
                    Let someone know about your situation and location
                  </p>
                </li>
                <li>
                  <span className="font-medium">Document the incident</span>
                  <p className="text-sm mt-1">
                    When safe, report the incident through SafePath Delhi to
                    help others
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function UserProfile() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState("login");
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    anonymous: true,
  });
  const [profile, setProfile] = useState({
    username: "SafetyUser123",
    joinDate: "January 15, 2025",
    contributions: {
      reports: 5,
      ratings: 12,
      routesSaved: 3,
    },
    preferences: {
      anonymous: true,
      notifications: true,
      safetyAlerts: true,
    },
  });
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // Simulate login
    console.log("Login attempted with:", loginForm);
    setIsLoggedIn(true);
  };
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    // Simulate registration
    console.log("Registration attempted with:", registerForm);
    setIsLoggedIn(true);
  };
  const handleLoginChange = (e) => {
    setLoginForm({
      ...loginForm,
      [e.target.name]: e.target.value,
    });
  };
  const handleRegisterChange = (e) => {
    const { name, value, type, checked } = e.target;
    setRegisterForm({
      ...registerForm,
      [name]: type === "checkbox" ? checked : value,
    });
  };
  const handleLogout = () => {
    setIsLoggedIn(false);
  };
  if (isLoggedIn) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md overflow-hidden max-w-4xl mx-auto">
          <div className="px-6 py-4 bg-blue-800 text-white">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">My Profile</h2>
              <button
                onClick={handleLogout}
                className="bg-white text-blue-800 px-4 py-1 rounded text-sm"
              >
                Logout
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/3 mb-6 md:mb-0 md:pr-6">
                <div className="bg-gray-100 p-4 rounded-lg">
                  <div className="text-center mb-4">
                    <div className="inline-block bg-blue-200 text-blue-800 rounded-full w-24 h-24 flex items-center justify-center text-3xl font-bold">
                      {profile.username.charAt(0).toUpperCase()}
                    </div>
                    <h3 className="font-bold mt-2">{profile.username}</h3>
                    <p className="text-sm text-gray-600">
                      Member since {profile.joinDate}
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                      <span>Reports Submitted:</span>
                      <span className="font-bold">
                        {profile.contributions.reports}
                      </span>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                      <span>Areas Rated:</span>
                      <span className="font-bold">
                        {profile.contributions.ratings}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Routes Saved:</span>
                      <span className="font-bold">
                        {profile.contributions.routesSaved}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-xl font-bold mb-4">Account Settings</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-2">Privacy Preferences</h4>
                    <div className="space-y-3">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={profile.preferences.anonymous}
                          onChange={() =>
                            setProfile({
                              ...profile,
                              preferences: {
                                ...profile.preferences,
                                anonymous: !profile.preferences.anonymous,
                              },
                            })
                          }
                          className="mr-2"
                        />
                        <span>Keep my profile anonymous to other users</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={profile.preferences.notifications}
                          onChange={() =>
                            setProfile({
                              ...profile,
                              preferences: {
                                ...profile.preferences,
                                notifications:
                                  !profile.preferences.notifications,
                              },
                            })
                          }
                          className="mr-2"
                        />
                        <span>Receive email notifications</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={profile.preferences.safetyAlerts}
                          onChange={() =>
                            setProfile({
                              ...profile,
                              preferences: {
                                ...profile.preferences,
                                safetyAlerts: !profile.preferences.safetyAlerts,
                              },
                            })
                          }
                          className="mr-2"
                        />
                        <span>
                          Receive safety alerts for areas I frequently visit
                        </span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Change Password</h4>
                    <form className="space-y-3">
                      <div>
                        <label
                          htmlFor="currentPassword"
                          className="block text-sm mb-1"
                        >
                          Current Password
                        </label>
                        <input
                          type="password"
                          id="currentPassword"
                          className="w-full p-2 border border-gray-300 rounded"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="newPassword"
                          className="block text-sm mb-1"
                        >
                          New Password
                        </label>
                        <input
                          type="password"
                          id="newPassword"
                          className="w-full p-2 border border-gray-300 rounded"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="confirmNewPassword"
                          className="block text-sm mb-1"
                        >
                          Confirm New Password
                        </label>
                        <input
                          type="password"
                          id="confirmNewPassword"
                          className="w-full p-2 border border-gray-300 rounded"
                        />
                      </div>
                      <button
                        type="submit"
                        className="bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-700"
                      >
                        Update Password
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="bg-blue-800 px-6 py-4">
          <div className="flex space-x-4">
            <button
              className={`text-white py-2 ${
                activeTab === "login" ? "font-bold border-b-2 border-white" : ""
              }`}
              onClick={() => setActiveTab("login")}
            >
              Login
            </button>
            <button
              className={`text-white py-2 ${
                activeTab === "register"
                  ? "font-bold border-b-2 border-white"
                  : ""
              }`}
              onClick={() => setActiveTab("register")}
            >
              Register
            </button>
          </div>
        </div>
        <div className="p-6">
          {activeTab === "login" ? (
            <form onSubmit={handleLoginSubmit}>
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={loginForm.email}
                  onChange={handleLoginChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="mb-6">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={loginForm.password}
                  onChange={handleLoginChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  required
                />
                <div className="mt-1 text-right">
                  <a href="#" className="text-sm text-blue-800 hover:underline">
                    Forgot password?
                  </a>
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-800 text-white py-2 rounded hover:bg-blue-700"
              >
                Login
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit}>
              <div className="mb-4">
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Username
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={registerForm.username}
                  onChange={handleRegisterChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="registerEmail"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="registerEmail"
                  name="email"
                  value={registerForm.email}
                  onChange={handleRegisterChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="registerPassword"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Password
                </label>
                <input
                  type="password"
                  id="registerPassword"
                  name="password"
                  value={registerForm.password}
                  onChange={handleRegisterChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={registerForm.confirmPassword}
                  onChange={handleRegisterChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="anonymous"
                    checked={registerForm.anonymous}
                    onChange={handleRegisterChange}
                    className="mr-2"
                  />
                  <span className="text-sm">
                    Keep my profile anonymous to other users
                  </span>
                </label>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-800 text-white py-2 rounded hover:bg-blue-700"
              >
                Register
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
function DataVisualization() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Safety Analytics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold mb-4">Incident Heatmap</h3>
          <div className="bg-gray-100 h-64 rounded flex items-center justify-center">
            <p className="text-gray-500">Map visualization would appear here</p>
          </div>
          <p className="mt-4 text-sm text-gray-600">
            This heatmap shows the concentration of reported incidents across
            Delhi. Red areas indicate higher incident frequency.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold mb-4">
            Incident Types Distribution
          </h3>
          <div className="bg-gray-100 h-64 rounded flex items-center justify-center">
            <p className="text-gray-500">Pie chart would appear here</p>
          </div>
          <p className="mt-4 text-sm text-gray-600">
            This chart shows the breakdown of reported incidents by type,
            helping identify the most common safety concerns.
          </p>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h3 className="text-lg font-bold mb-4">Monthly Incident Trends</h3>
        <div className="bg-gray-100 h-64 rounded flex items-center justify-center">
          <p className="text-gray-500">Line chart would appear here</p>
        </div>
        <p className="mt-4 text-sm text-gray-600">
          This graph shows the number of reported incidents over time, helping
          identify patterns and progress in improving safety.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold mb-4">Top Safety Concerns</h3>
          <ol className="list-decimal list-inside space-y-2">
            <li>Poor street lighting</li>
            <li>Verbal harassment</li>
            <li>Isolated areas</li>
            <li>Lack of police presence</li>
            <li>Unsafe public transportation</li>
          </ol>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold mb-4">Safest Times to Travel</h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span>Morning (6am - 9am)</span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                Safest
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span>Day (9am - 5pm)</span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                Safe
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span>Evening (5pm - 8pm)</span>
              <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">
                Moderate
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span>Night (8pm - 12am)</span>
              <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">
                Exercise Caution
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span>Late Night (12am - 6am)</span>
              <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">
                High Risk
              </span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold mb-4">Safety Improvements</h3>
          <div className="space-y-2">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
              <span>New CCTV cameras installed: 123</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
              <span>Improved street lighting: 56 areas</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
              <span>New police patrols: 12 routes</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
              <span>Safety workshops conducted: 28</span>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-bold mb-2">How We Use Data</h3>
        <p className="mb-4">
          All data collected through SafePath Delhi is used to identify safety
          concerns and improve women's safety in the city. We share anonymized
          data with:
        </p>
        <ul className="list-disc list-inside space-y-2 mb-4">
          <li>Delhi Police to enhance patrolling in high-risk areas</li>
          <li>
            Municipal authorities to improve infrastructure like lighting and
            CCTV coverage
          </li>
          <li>
            NGOs and women's safety organizations for targeted interventions
          </li>
          <li>Urban planners to design safer public spaces</li>
        </ul>
        <p className="text-sm text-gray-600">
          All personal information is kept confidential. Location data and
          incident reports are anonymized before being used for analysis or
          shared with authorities.
        </p>
      </div>
    </div>
  );
}
function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">SafePath Delhi</h3>
            <p className="text-blue-200 text-sm">
              A web-based platform empowering women with real-time safety
              information to navigate Delhi securely.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-blue-200 hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/map" className="text-blue-200 hover:text-white">
                  Safety Map
                </Link>
              </li>
              <li>
                <Link to="/report" className="text-blue-200 hover:text-white">
                  Report Incident
                </Link>
              </li>
              <li>
                <Link to="/tips" className="text-blue-200 hover:text-white">
                  Safety Tips
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-blue-200">
              <li>contact@safepathdelhi.org</li>
              <li>+91 11 XXXX XXXX</li>
              <li>Delhi, India</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Partners</h3>
            <ul className="space-y-2 text-blue-200">
              <li>Delhi Police</li>
              <li>Delhi Commission for Women</li>
              <li>UN Women</li>
              <li>Various Women's NGOs</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-blue-800 mt-8 pt-6 text-center text-blue-300 text-sm">
          <p>&copy; 2025 SafePath Delhi. All rights reserved.</p>
          <p className="mt-2">
            <Link to="#" className="hover:text-white">
              Privacy Policy
            </Link>{" "}
            |
            <Link to="#" className="hover:text-white ml-2">
              Terms of Service
            </Link>{" "}
            |
            <Link to="#" className="hover:text-white ml-2">
              Data Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
export default App;
