
// ===================================
// MECHMATE - ENGINEERING CALCULATOR
// ===================================

const calculators = [
 {
  name:"Force",
  formula:"F = m × a",
  fields:["Mass (kg)","Acceleration (m/s²)"],
  unit:"N",
  calculate:v=>v[0]*v[1]
 },
 {
  name:"Pressure",
  formula:"P = F / A",
  fields:["Force (N)","Area (m²)"],
  unit:"Pa",
  calculate:v=>v[0]/v[1]
 },
 {
  name:"Torque",
  formula:"T = F × r",
  fields:["Force (N)","Radius (m)"],
  unit:"N·m",
  calculate:v=>v[0]*v[1]
 },
 {
  name:"Mechanical Power",
  formula:"P = T × 2πN / 60",
  fields:["Torque (N·m)","Speed (RPM)"],
  unit:"W",
  calculate:v=>v[0]*2*Math.PI*v[1]/60
 },
 {
  name:"Density",
  formula:"ρ = m / V",
  fields:["Mass (kg)","Volume (m³)"],
  unit:"kg/m³",
  calculate:v=>v[0]/v[1]
 },
 {
  name:"Normal Stress",
  formula:"σ = F / A",
  fields:["Force (N)","Area (m²)"],
  unit:"Pa",
  calculate:v=>v[0]/v[1]
 },
 {
  name:"Normal Strain",
  formula:"ε = ΔL / L",
  fields:["Change in length (m)","Original length (m)"],
  unit:"Dimensionless",
  calculate:v=>v[0]/v[1]
 },
 {
  name:"Young's Modulus",
  formula:"E = σ / ε",
  fields:["Stress (Pa)","Strain"],
  unit:"Pa",
  calculate:v=>v[0]/v[1]
 },
 {
  name:"Thermal Expansion",
  formula:"ΔL = α × L × ΔT",
  fields:[
   "Expansion coefficient (1/°C)",
   "Original length (m)",
   "Temperature change (°C)"
  ],
  unit:"m",
  calculate:v=>v[0]*v[1]*v[2]
 },
 {
  name:"Gear Ratio",
  formula:"i = Driven teeth / Driver teeth",
  fields:["Driven gear teeth","Driver gear teeth"],
  unit:"Ratio",
  calculate:v=>v[0]/v[1]
 },
 {
  name:"Rotational Speed",
  formula:"N = 60V / πD",
  fields:["Cutting speed (m/s)","Diameter (m)"],
  unit:"RPM",
  calculate:v=>60*v[0]/(Math.PI*v[1])
 },
 {
  name:"Efficiency",
  formula:"η = Output / Input × 100",
  fields:["Output power (W)","Input power (W)"],
  unit:"%",
  calculate:v=>v[0]/v[1]*100
 }
];

let selectedCalculator = null;

// OPEN DIFFERENT APP SECTIONS

function openTool(name) {

 const box = document.getElementById("result");

 if(name === "calculator") {
  showCalculator();
 }

else if(name === "converter") {
    showConverter();
}
  
 else if(name === "formulas") {
  box.innerHTML = `
   <h3>Engineering Formulas</h3>
   ${calculators.map(c=>`
    <p><b>${c.name}</b><br>${c.formula}</p>
   `).join("")}
  `;
 }

 
else if(name === "notes") {
 box.innerHTML = `
  <h3>Student Hub</h3>
  <p class="sub">Your personal engineering workspace.</p>

  <h3>My Notes</h3>

  <select id="noteSubject">
   <option value="Thermodynamics">Thermodynamics</option>
   <option value="Fluid Mechanics">Fluid Mechanics</option>
   <option value="Strength of Materials">Strength of Materials</option>
   <option value="Machine Design">Machine Design</option>
   <option value="Manufacturing">Manufacturing</option>
   <option value="Other">Other</option>
  </select>

  <input id="noteTitle"
   placeholder="Enter note title">

  <textarea id="noteBody"
   placeholder="Write your engineering notes..."
   rows="5"></textarea>

  <button onclick="saveNote()">Save Note</button>

  <div id="notesList"></div>

  <hr>

  <h3>Study Task Manager</h3>

  <input id="taskInput"
   placeholder="Enter assignment or task">

  <button onclick="addTask()">Add Task</button>

  <div id="tasksList"></div>
 `;

 displayNotes();
 displayTasks();
}





 
else if(name === "workshop") {
 box.innerHTML = `
  <h3>Workshop Tools</h3>
  <p class="sub">Mechanical manufacturing reference centre.</p>

  <select id="workshopSelect" onchange="showWorkshopInfo()">
   <option value="">Select a topic</option>
   <option value="lathe">Lathe Machine</option>
   <option value="drilling">Drilling Machine</option>
   <option value="milling">Milling Machine</option>
   <option value="welding">Welding Processes</option>
   <option value="manufacturing">Manufacturing Processes</option>
   <option value="safety">Workshop Safety</option>
  </select>

  <div id="workshopInfo"></div>
 `;
}


 else {
  box.innerHTML = `
   <h3>About MechMate</h3>
   <p>Your Mechanical Engineering Companion.</p>
   <p>Version 1.0</p>
  `;
 }

 box.style.display = "block";
 box.scrollIntoView({behavior:"smooth"});
}

// SAVE ENGINEERING NOTES

function saveNote() {

 const subject = document.getElementById("noteSubject").value;
 const title = document.getElementById("noteTitle").value.trim();
 const body = document.getElementById("noteBody").value.trim();

 if(!title || !body) {
  alert("Enter note title and content.");
  return;
 }

 let notes = JSON.parse(
  localStorage.getItem("mechmateNotes") || "[]"
 );

 notes.push({
  id:Date.now(),
  subject:subject,
  title:title,
  body:body
 });

 localStorage.setItem(
  "mechmateNotes",
  JSON.stringify(notes)
 );

 document.getElementById("noteTitle").value = "";
 document.getElementById("noteBody").value = "";

 displayNotes();

 alert("Note saved successfully!");
}


// DISPLAY SAVED NOTES

function displayNotes() {

 const notes = JSON.parse(
  localStorage.getItem("mechmateNotes") || "[]"
 );

 const list = document.getElementById("notesList");

 if(!list) return;

 list.innerHTML = notes.map(note => `
  <div style="
   background:#293c52;
   padding:14px;
   margin-top:12px;
   border-radius:12px;
  ">
   <small>${escapeHTML(note.subject || "Other")}</small>

   <h3>${escapeHTML(note.title)}</h3>

   <p>${escapeHTML(note.body)}</p>

   <button onclick="deleteNote(${note.id})">
    Delete
   </button>
  </div>
 `).join("") || "<p>No saved notes yet.</p>";
}


// DELETE NOTE

function deleteNote(id) {

 if(!confirm("Delete this note?")) return;

 let notes = JSON.parse(
  localStorage.getItem("mechmateNotes") || "[]"
 );

 notes = notes.filter(note => note.id !== id);

 localStorage.setItem(
  "mechmateNotes",
  JSON.stringify(notes)
 );

 displayNotes();
}
// SHOW CALCULATOR LIST

function showCalculator() {

 const box = document.getElementById("result");

 box.innerHTML = `
  <h3>Engineering Calculators</h3>
  <p class="sub">Select a calculator.</p>

  <select id="calcSelect" onchange="selectCalculator()">
   <option value="">Choose calculator</option>
   ${calculators.map((c,i)=>`
    <option value="${i}">${c.name}</option>
   `).join("")}
  </select>

  <div id="calculatorForm"></div>
 `;

 box.style.display = "block";
}

// SELECT CALCULATOR

function selectCalculator() {

 const index = document.getElementById("calcSelect").value;

 if(index === "") return;

 selectedCalculator = calculators[Number(index)];

 const form = document.getElementById("calculatorForm");

 form.innerHTML = `
  <h3>${selectedCalculator.name}</h3>

  <p class="sub">
   Formula: ${selectedCalculator.formula}
  </p>

  ${selectedCalculator.fields.map((field,i)=>`
   <input
    type="number"
    step="any"
    id="value${i}"
    placeholder="${field}"
   >
  `).join("")}

  <button onclick="calculateEngineering()">
   Calculate
  </button>

  <div id="calcAnswer"></div>
 `;
}

// CALCULATE ENGINEERING RESULT

function calculateEngineering() {

 if(!selectedCalculator) return;

 const values = [];

 for(let i=0;i<selectedCalculator.fields.length;i++) {

  const input = document.getElementById("value"+i);

  if(input.value.trim()==="") {
   alert("Please enter all values.");
   return;
  }

  const number = Number(input.value);

  if(!Number.isFinite(number)) {
   alert("Please enter valid numbers.");
   return;
  }

  values.push(number);
 }

 const denominatorIndexes = {
  "Pressure":[1],
  "Density":[1],
  "Normal Stress":[1],
  "Normal Strain":[1],
  "Young's Modulus":[1],
  "Gear Ratio":[1],
  "Rotational Speed":[1],
  "Efficiency":[1]
 };

 const forbidden = denominatorIndexes[selectedCalculator.name] || [];

 if(forbidden.some(i=>values[i]===0)) {
  alert("Denominator must not be zero.");
  return;
 }

 const result = selectedCalculator.calculate(values);

 if(!Number.isFinite(result)) {
  alert("Invalid calculation.");
  return;
 }

 document.getElementById("calcAnswer").innerHTML = `
  <div style="
   background:#293c52;
   padding:18px;
   border-radius:12px;
   margin-top:15px;
  ">
   <p class="sub">CALCULATION RESULT</p>
   <h2>${Number(result.toPrecision(8))}</h2>
   <p>${selectedCalculator.unit}</p>
  </div>
 `;
}

// UNIT CONVERTER

function convert() {

 const input = document.getElementById("km");

 if(input.value.trim()==="") {
  alert("Enter a value.");
  return;
 }

 const value = Number(input.value);

 document.getElementById("conversion").innerText =
  value + " km = " + (value*1000) + " metres";
}

// STUDENT NOTES

function saveNote() {

 const title = document.getElementById("noteTitle").value.trim();
 const body = document.getElementById("noteBody").value.trim();

 if(!title || !body) {
  alert("Enter note title and content.");
  return;
 }

 let notes = JSON.parse(
  localStorage.getItem("mechmateNotes") || "[]"
 );

 notes.push({
  title:title,
  body:body
 });

 localStorage.setItem(
  "mechmateNotes",
  JSON.stringify(notes)
 );

 document.getElementById("noteTitle").value="";
 document.getElementById("noteBody").value="";

 displayNotes();

 alert("Note saved successfully!");
}

function displayNotes() {

 const notes = JSON.parse(
  localStorage.getItem("mechmateNotes") || "[]"
 );

 const list = document.getElementById("notesList");

 if(!list) return;

 list.innerHTML = notes.map(note=>`
  <div style="
   background:#293c52;
   padding:12px;
   margin-top:10px;
   border-radius:10px;
  ">
   <b>${escapeHTML(note.title)}</b>
   <p>${escapeHTML(note.body)}</p>
  </div>
 `).join("");
}

function escapeHTML(value) {
 return String(value).replace(/[&<>"']/g, c => ({
  "&":"&amp;",
  "<":"&lt;",
  ">":"&gt;",
  '"':"&quot;",
  "'":"&#39;"
 }[c]));
}

// ==================================
// MECHMATE - ADVANCED UNIT CONVERTER
// ==================================

const unitData = {
 length: { nm:1e-9, micrometre:1e-6, mm:0.001, cm:0.01, m:1, km:1000, inch:0.0254, feet:0.3048, yard:0.9144, mile:1609.344 },
 area: { mm2:1e-6, cm2:1e-4, m2:1, km2:1e6, hectare:10000, acre:4046.8564224, inch2:0.00064516, feet2:0.09290304 },
 volume: { mm3:1e-9, cm3:1e-6, mL:1e-6, L:0.001, m3:1, inch3:0.000016387064, feet3:0.0283168466, US_gallon:0.0037854118 },
 mass: { mg:1e-6, g:0.001, kg:1, quintal:100, tonne:1000, ounce:0.0283495231, pound:0.45359237 },
 time: { ms:0.001, second:1, minute:60, hour:3600, day:86400 },
 speed: { 'm/s':1, 'km/h':1/3.6, 'km/s':1000, 'ft/s':0.3048, mph:0.44704 },
 acceleration: { 'm/s2':1, 'cm/s2':0.01, 'ft/s2':0.3048, g:9.80665 },
 force: { mN:0.001, N:1, kN:1000, MN:1e6, kgf:9.80665, lbf:4.4482216153 },
 pressure: { Pa:1, kPa:1000, MPa:1e6, GPa:1e9, bar:100000, mbar:100, atm:101325, psi:6894.757293, 'kgf/cm2':98066.5, mmHg:133.322387 },
 power: { mW:0.001, W:1, kW:1000, MW:1e6, hp:745.699872, 'metric_hp':735.49875 },
 energy: { J:1, kJ:1000, MJ:1e6, cal:4.184, kcal:4184, Wh:3600, kWh:3600000, 'BTU':1055.05585 },
 torque: { 'N·m':1, 'N·mm':0.001, 'kN·m':1000, 'kgf·m':9.80665, 'lbf·ft':1.35581795, 'lbf·in':0.112984829 },
 density: { 'kg/m3':1, 'g/cm3':1000, 'g/mL':1000, 'kg/L':1000, 'lb/ft3':16.0184634 },
 flow: { 'm3/s':1, 'm3/min':1/60, 'm3/h':1/3600, 'L/s':0.001, 'L/min':1/60000, 'L/h':1/3600000 },
 angle: { degree:Math.PI/180, radian:1, revolution:2*Math.PI },
 frequency: { Hz:1, kHz:1000, MHz:1e6, rpm:1/60 },
 temperature: { C:"C", F:"F", K:"K" }
};

// OPEN CONVERTER

function showConverter() {

 const box = document.getElementById("result");

 box.innerHTML = `
  <h3>Unit Converter</h3>

  <p class="sub">
   Convert engineering measurements.
  </p>

  <label>Measurement type</label>

  <select id="unitType" onchange="updateUnits()">
   <option value="length">Length</option>
   <option value="area">Area</option>
   <option value="volume">Volume</option>
   <option value="mass">Mass</option>
   <option value="time">Time</option>
   <option value="speed">Speed</option>
   <option value="acceleration">Acceleration</option>
   <option value="force">Force</option>
   <option value="torque">Torque</option>
   <option value="density">Density</option>
   <option value="flow">Volumetric flow rate</option>
   <option value="pressure">Pressure</option>
   <option value="power">Power</option>
   <option value="energy">Energy</option>
   <option value="angle">Angle</option>
   <option value="frequency">Frequency</option>
   <option value="temperature">Temperature</option>
  </select>

  <label>Enter value</label>

  <input
   id="unitValue"
   type="number"
   step="any"
   placeholder="Enter measurement"
  >

  <label>Convert from</label>

  <select id="unitFrom"></select>

  <label>Convert to</label>

  <select id="unitTo"></select>

  <button onclick="convertEngineering()">
   Convert
  </button>

  <div id="unitAnswer"></div>
 `;

 updateUnits();
}

// UPDATE AVAILABLE UNITS

function updateUnits() {

 const type = document.getElementById("unitType").value;

 const units = Object.keys(unitData[type]);

 const from = document.getElementById("unitFrom");
 const to = document.getElementById("unitTo");

 from.innerHTML = "";
 to.innerHTML = "";

 units.forEach(unit => {

  from.innerHTML +=
   `<option value="${unit}">${unit}</option>`;

  to.innerHTML +=
   `<option value="${unit}">${unit}</option>`;

 });

 // Useful default conversion

 if(type === "length") to.value = "mm";
 if(type === "mass") to.value = "g";
 if(type === "area") to.value = "mm2";
 if(type === "volume") to.value = "L";
 if(type === "time") to.value = "minute";
 if(type === "speed") to.value = "km/h";
 if(type === "acceleration") to.value = "g";
 if(type === "force") to.value = "kN";
 if(type === "torque") to.value = "N·m";
 if(type === "density") to.value = "kg/m3";
 if(type === "flow") to.value = "L/min";
 if(type === "energy") to.value = "kJ";
 if(type === "power") to.value = "kW";
 if(type === "angle") to.value = "degree";
 if(type === "frequency") to.value = "rpm";
 if(type === "pressure") to.value = "bar";
 if(type === "temperature") to.value = "F";

 document.getElementById("unitAnswer").innerHTML = "";
}

// TEMPERATURE CONVERSION

function temperatureToC(value,unit) {

 if(unit === "C") return value;

 if(unit === "F") {
  return (value - 32) * 5 / 9;
 }

 return value - 273.15;
}

function cToTemperature(value,unit) {

 if(unit === "C") return value;

 if(unit === "F") {
  return value * 9 / 5 + 32;
 }

 return value + 273.15;
}

// PERFORM CONVERSION

function convertEngineering() {

 const type = document.getElementById("unitType").value;

 const input = document.getElementById("unitValue");

 if(input.value.trim() === "") {
  alert("Please enter a value.");
  return;
 }

 const value = Number(input.value);

 if(!Number.isFinite(value)) {
  alert("Enter a valid number.");
  return;
 }

 const from = document.getElementById("unitFrom").value;
 const to = document.getElementById("unitTo").value;

 let result;

 if(type === "temperature") {

  const celsius = temperatureToC(value,from);

  result = cToTemperature(celsius,to);

 } else {

  const baseValue = value * unitData[type][from];

  result = baseValue / unitData[type][to];

 }

 if(!Number.isFinite(result)) {
  alert("Conversion error.");
  return;
 }

 const formatted = Number(result.toPrecision(10));

 document.getElementById("unitAnswer").innerHTML = `
  <div style="
   background:#293c52;
   padding:18px;
   border-radius:12px;
   margin-top:15px;
  ">

   <p class="sub">CONVERSION RESULT</p>

   <h2>${formatted}</h2>

   <p>${from} → ${to}</p>

  </div>
 `;
}

// ===============================
// MECHMATE - STUDY TASK MANAGER
// ===============================

function addTask() {

 const input = document.getElementById("taskInput");
 const title = input.value.trim();

 if(!title) {
  alert("Enter a task first.");
  return;
 }

 let tasks = JSON.parse(
  localStorage.getItem("mechmateTasks") || "[]"
 );

 tasks.push({
  id:Date.now(),
  title:title,
  completed:false
 });

 localStorage.setItem(
  "mechmateTasks",
  JSON.stringify(tasks)
 );

 input.value = "";

 displayTasks();
}


function displayTasks() {

 const list = document.getElementById("tasksList");

 if(!list) return;

 const tasks = JSON.parse(
  localStorage.getItem("mechmateTasks") || "[]"
 );

 list.innerHTML = tasks.map(task => `
  <div style="
   background:#293c52;
   padding:12px;
   margin-top:10px;
   border-radius:10px;
  ">

   <input
    type="checkbox"
    ${task.completed ? "checked" : ""}
    onchange="toggleTask(${task.id})"
    style="width:auto"
   >

   <span style="
    text-decoration:${task.completed ? "line-through" : "none"};
   ">
    ${escapeHTML(task.title)}
   </span>

   <button onclick="deleteTask(${task.id})">
    Delete
   </button>

  </div>
 `).join("") || "<p>No study tasks yet.</p>";
}


function toggleTask(id) {

 let tasks = JSON.parse(
  localStorage.getItem("mechmateTasks") || "[]"
 );

 tasks = tasks.map(task => {
  if(task.id === id) {
   task.completed = !task.completed;
  }
  return task;
 });

 localStorage.setItem(
  "mechmateTasks",
  JSON.stringify(tasks)
 );

 displayTasks();
}


function deleteTask(id) {

 let tasks = JSON.parse(
  localStorage.getItem("mechmateTasks") || "[]"
 );

 tasks = tasks.filter(task => task.id !== id);

 localStorage.setItem(
  "mechmateTasks",
  JSON.stringify(tasks)
 );

 displayTasks();
}

// MECHMATE WORKSHOP INFORMATION

const workshopData = {
 lathe: {
  title:"Lathe Machine",
  description:"Produces cylindrical components by rotating a workpiece against a cutting tool.",
  applications:"Turning, facing, threading, taper turning and boring.",
  parts:"Bed, headstock, tailstock, carriage and chuck."
 },

 drilling: {
  title:"Drilling Machine",
  description:"Creates circular holes in workpieces.",
  applications:"Drilling, reaming, tapping and countersinking.",
  parts:"Base, column, table, spindle and drill chuck."
 },

 milling: {
  title:"Milling Machine",
  description:"Removes material using a rotating multi-point cutting tool.",
  applications:"Slot milling, face milling, gear cutting and profile milling.",
  parts:"Base, column, table, spindle and arbor."
 },

 welding: {
  title:"Welding Processes",
  description:"Joins materials using heat, pressure or both.",
  applications:"Arc welding, gas welding, MIG and TIG welding.",
  parts:"Power source, electrode, workpiece and protective equipment."
 },

 manufacturing: {
  title:"Manufacturing Processes",
  description:"Converts raw materials into useful products.",
  applications:"Casting, forming, machining, joining and additive manufacturing.",
  parts:"Process selection depends on material, geometry and production volume."
 },

 safety: {
  title:"Workshop Safety",
  description:"Safe working practices help prevent workshop accidents.",
  applications:"Use suitable PPE, follow machine instructions and maintain a clean workspace.",
  parts:"Safety glasses, suitable footwear, machine guards and emergency stop awareness."
 }
};

function showWorkshopInfo() {

 const select = document.getElementById("workshopSelect");
 const output = document.getElementById("workshopInfo");

 if(!select || !output) return;

 const item = workshopData[select.value];

 if(!item) {
  output.innerHTML = "";
  return;
 }

 output.innerHTML = `
  <div style="
   background:#293c52;
   padding:18px;
   margin-top:15px;
   border-radius:12px;
  ">
   <h3>${item.title}</h3>

   <p><b>Description</b></p>
   <p>${item.description}</p>

   <p><b>Applications</b></p>
   <p>${item.applications}</p>

   <p><b>Main parts / information</b></p>
   <p>${item.parts}</p>
  </div>
 `;
}


// Explicitly expose the navigation handler for all dashboard buttons.
window.openTool = openTool;
