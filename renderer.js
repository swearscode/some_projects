const fs = require("fs");
const path = require("path");

const dataFile = path.join(__dirname, "data", "activities.json");
let activities = fs.existsSync(dataFile) ? JSON.parse(fs.readFileSync(dataFile)) : [];

// Elements
const dateInput = document.getElementById("activityDate");
const themeToggle = document.getElementById("themeToggle");
const categorySelect = document.getElementById("category");
const durationInput = document.getElementById("duration");
const addBtn = document.getElementById("addBtn");
const activityList = document.getElementById("activityList");
const emptyState = document.getElementById("emptyState");
const totalTimeEl = document.getElementById("totalTime");
const achievementsEl = document.getElementById("achievements");

// Default date
dateInput.value = new Date().toISOString().split("T")[0];

// Theme toggle
themeToggle.onclick = () => {
  document.documentElement.classList.toggle("dark");
  themeToggle.textContent = document.documentElement.classList.contains("dark") ? "Light" : "Dark";
  updateChart();
};

// Colors
const categoryColors = { Work:"#3B82F6", Study:"#10B981", Exercise:"#F59E0B", Leisure:"#8B5CF6", Other:"#EF4444" };

// Chart setup
const ctx = document.getElementById("activityChart");
const chart = new Chart(ctx, {
  type:"pie",
  data:{ labels:[], datasets:[{ data:[], backgroundColor:[] }] },
  options:{ plugins:{ legend:{ labels:{ color:"#1F2937" } }, tooltip:{ titleColor:"#1F2937", bodyColor:"#1F2937" } }, animation:{ animateRotate:true, animateScale:true } }
});

// Helpers
const saveActivities = () => fs.writeFileSync(dataFile, JSON.stringify(activities,null,2));
const selectedDate = () => dateInput.value;
const filteredActivities = () => activities.filter(a=>a.date===selectedDate());

// Render list & totals
function renderList(){
  const filtered = filteredActivities();
  activityList.innerHTML="";
  if(filtered.length===0){
    emptyState.style.display="block";
    totalTimeEl.textContent="Total Today: 0 min";
  } else {
    emptyState.style.display="none";
    let total = 0;
    filtered.forEach(act=>{
      total += act.duration;
      const div = document.createElement("div");
      div.className=`flex justify-between items-center p-3 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 border-l-4 shadow transition hover:scale-[1.02]`;
      div.style.borderColor = categoryColors[act.category];
      div.innerHTML = `<span class="font-medium">${act.category} — ${act.duration} min</span>
                       <button class="text-red-500 hover:text-red-400 transition">✕</button>`;
      div.querySelector("button").onclick = () => {
        activities = activities.filter(a=>a!==act);
        saveActivities(); renderAll();
      };
      activityList.appendChild(div);
    });
    totalTimeEl.textContent=`Total Today: ${total} min`;
  }
}

// Chart update
function updateChart(){
  const summary={};
  filteredActivities().forEach(a=>summary[a.category]=(summary[a.category]||0)+a.duration);
  chart.data.labels = Object.keys(summary);
  chart.data.datasets[0].data = Object.values(summary);
  chart.data.datasets[0].backgroundColor = chart.data.labels.map(l=>categoryColors[l]);
  chart.options.plugins.legend.labels.color = document.documentElement.classList.contains("dark") ? "#E5E7EB":"#1F2937";
  chart.options.plugins.tooltip.titleColor = chart.options.plugins.tooltip.bodyColor = chart.options.plugins.legend.labels.color;
  chart.update();
}

// Achievements
function updateAchievements(){
  achievementsEl.innerHTML="";
  const total = filteredActivities().reduce((a,b)=>a+b.duration,0);
  if(total>=60) achievementsEl.innerHTML+=`<span class="px-3 py-1 bg-yellow-300 rounded-lg font-medium">1 Hour Logged!</span>`;
  if(total>=120) achievementsEl.innerHTML+=`<span class="px-3 py-1 bg-green-300 rounded-lg font-medium">2 Hours Logged!</span>`;
}

// Add activity
function addActivity(duration){
  const dur = parseInt(duration);
  if(!dur) return;
  activities.push({ category: categorySelect.value, duration: dur, date: selectedDate() });
  saveActivities();
  durationInput.value="";
  renderAll();
}

// Quick add
document.querySelectorAll(".quickAddBtn").forEach(btn=>btn.onclick=()=>addActivity(btn.textContent.replace(" min","")));

// Add button
addBtn.onclick=()=>addActivity(durationInput.value);

// Date change
dateInput.onchange = renderAll;

// Export CSV
document.getElementById("exportCSV").onclick=()=>{
  const filtered = filteredActivities();
  if(filtered.length===0) return;
  let csv="Category,Duration,Date\n";
  filtered.forEach(a=>csv+=`${a.category},${a.duration},${a.date}\n`);
  const filePath = path.join(__dirname,"activities_export.csv");
  fs.writeFileSync(filePath,csv);
  alert(`CSV exported to ${filePath}`);
};

// Backup JSON
document.getElementById("backupBtn").onclick=()=>{
  const backupPath = path.join(__dirname,"activities_backup.json");
  fs.writeFileSync(backupPath,JSON.stringify(activities,null,2));
  alert(`Backup created at ${backupPath}`);
};

// Render all
function renderAll(){ renderList(); updateChart(); updateAchievements(); }

// Initial render
renderAll();
