const { contextBridge } = require("electron");
const fs = require("fs");
const path = require("path");

const dataFile = path.join(__dirname, "data", "activities.json");

contextBridge.exposeInMainWorld("activityAPI", {
  readActivities: () => {
    if (!fs.existsSync(dataFile)) return [];
    const raw = fs.readFileSync(dataFile);
    return JSON.parse(raw);
  },

  saveActivities: (activities) => {
    fs.writeFileSync(dataFile, JSON.stringify(activities, null, 2));
  }
});
