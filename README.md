# 🌱 Smart Farm AI - Digital Twin Monitoring Dashboard

> **"This system is designed with a mobile-first approach for farmers to monitor their farms remotely and intelligently."**

Smart Farm AI is a comprehensive, IoT-simulated, and AI-driven agricultural dashboard. The platform incorporates real-time telemetry, automated irrigation logic, a multilingual chatbot assistant, and a 3D digital twin farm interface to revolutionize modern farming operations.

---

## 📱 Mobile-First Design Philosophy
Built primarily for accessibility on phone screens, the UI features:
* **Bottom Navigation Bar**: Easy thumb access to all core modules (Home, Analytics, Irrigation, Settings).
* **Compact, Swipeable Sensor Cards**: View highly detailed data effortlessly on small screens.
* **Floating AI Assistant (FAB)**: Quick access to the Farm AI anywhere in the app.
* **Responsive Grid Layouts**: Fluid scaling from 4K desktop streams down to mobile portrait views.

---

## 🤖 Core AI & IoT Features

### 💧 Automated Smart Irrigation
A deterministic AI-based algorithm monitors soil moisture continually:
* **Automatic Activation**: Motor toggles **ON** when soil moisture drops `< 40%`.
* **Automatic Deactivation**: Motor toggles **OFF** when soil moisture climbs `> 60%`.
* **Intelligent Override**: Suspends irrigation automatically if raining, preventing over-watering.

### 🌤️ Live Weather Integration (OpenWeatherMap)
The system leverages external APIs to pull real weather data (Temperature, Humidity, Rain, and Wind) based on the specific location configured in the Farmer's profile.

### 🌐 Digital Twin Synchronization
A highly visual representation of the farm environment that adjusts dynamically to live conditions. If the API fetches data identifying it is raining or nighttime, the digital twin interface applies visual overlay filters rendering the exact environmental state!

### 📈 Live Telemetry Graphing
A dynamic, auto-updating area chart tracking live sensor feeds for **Moisture**, **Temperature**, and **Humidity** throughout the day.

### 💬 Multilingual Chatbot (English & Tamil)
An integrated farming assistant that supports Voice Input (🎙️) and Output (🔊). It is programmed to parse user queries, fetch the live IoT sensor metrics, calculate farm health, and provide actionable agricultural advice natively in both English and Tamil.

---

## 🛠️ Technology Stack
* **Frontend**: React.js
* **Styling**: Vanilla CSS (CSS Variables, Glassmorphism Aesthetics) & CSS Animations
* **Charting**: Recharts (Interactive Area/Line Graphs)
* **Icons**: Lucide-React
* **Routing**: React Router DOM
* **External API**: OpenWeather API

---

## 📁 Project Structure highlights
- `src/App.jsx`: Main routing, state container, and the core algorithmic logic for Automated Irrigation.
- `src/components/SensorCards.jsx`: Touch-friendly data visualization panels mapping IoT telemetry.
- `src/components/DigitalTwinView.jsx`: Condition-reactive 3D dashboard visualizer.
- `src/components/Chatbot.jsx`: Voice-capable AI assistant with integrated LLM-style decision mapping.
- `src/components/LiveChart.jsx`: Real-time data plotting engine using Recharts.

---

*Designed and engineered for precision agriculture.*
