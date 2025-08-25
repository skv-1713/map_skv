// 📍 Madurai Locations
const locations = {
  "Meenakshi Amman Temple": [9.9195, 78.1193],
  "Madurai Junction": [9.9174, 78.1196],
  "Periyar Bus Stand": [9.9179, 78.1230],
  "Goripalayam": [9.9320, 78.1252],
  "Anna Nagar": [9.9440, 78.1382],
  "Mattuthavani Bus Stand": [9.9508, 78.1680],
  "Thiruparankundram": [9.8810, 78.0737]
};

// 🚍🛺🚶 Routes
const routeInfo = [
  {
    start: "Meenakshi Amman Temple",
    end: "Madurai Junction",
    busStop: "Periyar Bus Stand 🚌",
    busNumber: "Bus 1A 🚍",
    autoFare: "₹150 🛺",
    walkingTime: "15 mins 🚶"
  },
  {
    start: "Madurai Junction",
    end: "Anna Nagar",
    busStop: "Junction Stop 🚌",
    busNumber: "Bus 48M 🚍",
    autoFare: "₹250 🛺",
    walkingTime: "60 mins 🚶"
  },
  {
    start: "Periyar Bus Stand",
    end: "Mattuthavani Bus Stand",
    busStop: "Periyar Bus Stand 🚌",
    busNumber: "Bus 77P 🚍",
    autoFare: "₹150 🛺",
    walkingTime: "3 hours 🚶"
  },
  {
    start: "Meenakshi Amman Temple",
    end: "Thiruparankundram",
    busStop: "Periyar Bus Stop 🚌",
    busNumber: "Bus 48P 🚍",
    autoFare: "₹300 🛺",
    walkingTime: "2 hours 🚶"
  },
  {
    start: "Thiruparankundram",
    end: "Mattuthavani Bus Stand",
    busStop: "Thiruparankundram Bus Stop 🚌",
    busNumber: "Bus 77C 🚍",
    autoFare: "₹250 🛺",
    walkingTime: "3 hours 🚶"
  }
];

// 🌍 Map
const map = L.map('map').setView([9.9195, 78.1193], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap'
}).addTo(map);

// 📍 Markers
for (let place in locations) {
  L.marker(locations[place]).addTo(map).bindPopup(`<b>${place}</b>`);
}

// 📝 Fill dropdowns
const startSelect = document.getElementById("start");
const endSelect = document.getElementById("end");
Object.keys(locations).forEach(loc => {
  startSelect.innerHTML += `<option value="${loc}">${loc}</option>`;
  endSelect.innerHTML += `<option value="${loc}">${loc}</option>`;
});

// ⭐ Recommended Routes (left panel)
const recommendedDiv = document.getElementById("recommended-list");
routeInfo.forEach(route => {
  recommendedDiv.innerHTML += `
    <div class="route-card">
      <strong>${route.start} ➝ ${route.end}</strong><br>
      ${route.busStop}<br>
      ${route.busNumber}<br>
      ${route.autoFare}<br>
      ${route.walkingTime}
    </div>`;
});

// 🔎 Search Route (right panel)
document.getElementById("search-form").addEventListener("submit", function(e){
  e.preventDefault();
  const start = startSelect.value;
  const end = endSelect.value;
  const resultDiv = document.getElementById("search-result");
  resultDiv.innerHTML = "";

  const foundRoutes = routeInfo.filter(r => r.start === start && r.end === end);
  if(foundRoutes.length){
    foundRoutes.forEach(route => {
      resultDiv.innerHTML += `
        <div class="route-card">
          <strong>${route.start} ➝ ${route.end}</strong><br>
          ${route.busStop}<br>
          ${route.busNumber}<br>
          ${route.autoFare}<br>
          ${route.walkingTime}
        </div>`;
      // Draw line
      L.polyline([locations[route.start], locations[route.end]], {color:'red'}).addTo(map);
    });
  } else {
    resultDiv.innerHTML = "<p>No route found 🚫</p>";
  }
});