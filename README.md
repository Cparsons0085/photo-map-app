# 🌍 Photo-Map App

Interactive mapping demo built with **Next.js 15, React-Leaflet, Tailwind CSS, and TypeScript**.  
Click the map, upload a photo + caption, and view it in a marker popup.  
Built as both a **portfolio project** and a **step-by-step tutorial kit** for learning geospatial coding.

<p align="left">
  <!-- Badges -->
  <a href="https://nextjs.org/"><img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs"></a>
  <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white"></a>
  <a href="https://leafletjs.com/"><img alt="Leaflet" src="https://img.shields.io/badge/Leaflet-map-199900?logo=leaflet&logoColor=white"></a>
  <a href="https://react-leaflet.js.org/"><img alt="React-Leaflet" src="https://img.shields.io/badge/React-Leaflet-Map%20UI-61DAFB?logo=react&logoColor=black"></a>
  <a href="https://tailwindcss.com/"><img alt="Tailwind" src="https://img.shields.io/badge/TailwindCSS-utility-06B6D4?logo=tailwindcss&logoColor=white"></a>
  <a href="./LICENSE"><img alt="License" src="https://img.shields.io/badge/License-MIT-green.svg"></a>
</p>

---

## 🎬 Quick Demo (GIF)
> Short loop: click the map → choose a photo → save → open popup.

![Demo of adding a pin and popup](docs/screenshots/demo.gif)

---

## 🚀 Getting Started

### Install & Run Locally
Clone the repo and install dependencies:

```bash
git clone https://github.com/<your-username>/photo-map-app.git
cd photo-map-app
npm install
npm run dev
```

## ✨ Features
- 🗺️ Interactive Leaflet map with OpenStreetMap tiles  
- 📸 Upload photos + captions tied to pins  
- 📍 Click anywhere on the map to drop a marker  
- 🔄 Real-time local preview (Day 1)  
- 🌐 Planned: ArcGIS Feature Layer storage + attachments (Day 2)  

---

## 📷 Screenshots

### Main App View
![Main map with sidebar](docs/screenshots/main-view.png)

### Pin Popup Example
![Marker popup with uploaded photo](docs/screenshots/pin-popup.png)

<!-- Optional -->
### Project Structure
![VS Code project folders](docs/screenshots/project-structure.png)
 

---

## 📚 Tutorial / Product Angle
This repo forms the base of the **“Build a Photo-Map App in a Weekend”** tutorial kit.  
The kit includes:  
- Step-by-step PDF walkthrough  
- Starter code & sample dataset  
- Deployment instructions (Netlify + Railway)  

---

## 🛠️ Tech Stack
- [Next.js 15](https://nextjs.org/)  
- [React-Leaflet](https://react-leaflet.js.org/)  
- [Leaflet](https://leafletjs.com/)  
- [Tailwind CSS](https://tailwindcss.com/)  

---

## 🗺️ Roadmap

 ArcGIS Hosted Feature Layer integration (applyEdits + addAttachment)

 Read pins from layer (query GeoJSON) & live refresh

 Deploy: Frontend (Vercel/Netlify) + API routes

## 📜 License
MIT License — free to use and modify.
