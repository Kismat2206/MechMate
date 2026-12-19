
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

function mmBaseOpenTool(name) {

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
 length: {
  mm:0.001,
  cm:0.01,
  m:1,
  km:1000,
  inch:0.0254,
  feet:0.3048
 },

 mass: {
  mg:0.000001,
  g:0.001,
  kg:1,
  tonne:1000
 },

 force: {
  N:1,
  kN:1000,
  lbf:4.4482216153
 },

 pressure: {
  Pa:1,
  kPa:1000,
  MPa:1000000,
  bar:100000,
  psi:6894.757293
 },

 power: {
  W:1,
  kW:1000,
  hp:745.699872
 },

 energy: {
  J:1,
  kJ:1000,
  MJ:1000000,
  kWh:3600000
 },

 temperature: {
  C:"C",
  F:"F",
  K:"K"
 }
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
   <option value="mass">Mass</option>
   <option value="force">Force</option>
   <option value="pressure">Pressure</option>
   <option value="power">Power</option>
   <option value="energy">Energy</option>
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


/* MECHMATE V2.0 EXPANDED KNOWLEDGE PACK */
const mmExtraCalcs=[
["Kinetic Energy","KE = ½mv²",["Mass (kg)","Velocity (m/s)"],"J",v=>.5*v[0]*v[1]**2],
["Potential Energy","PE = mgh",["Mass (kg)","Height (m)"],"J",v=>v[0]*9.80665*v[1]],
["Momentum","p = mv",["Mass (kg)","Velocity (m/s)"],"kg·m/s",v=>v[0]*v[1]],
["Angular Velocity","ω = 2πN/60",["Speed (RPM)"],"rad/s",v=>2*Math.PI*v[0]/60],
["Centripetal Force","Fc = mv²/r",["Mass (kg)","Velocity (m/s)","Radius (m)"],"N",v=>v[0]*v[1]**2/v[2]],
["Spring Force","F = kx",["Spring rate (N/m)","Deflection (m)"],"N",v=>v[0]*v[1]],
["Spring Energy","U = ½kx²",["Spring rate (N/m)","Deflection (m)"],"J",v=>.5*v[0]*v[1]**2],
["Shear Stress","τ = F/A",["Shear force (N)","Area (m²)"],"Pa",v=>v[0]/v[1]],
["Bending Stress","σ = My/I",["Moment (N·m)","Distance y (m)","Second moment I (m⁴)"],"Pa",v=>v[0]*v[1]/v[2]],
["Cantilever Deflection","δ = FL³/3EI",["End load (N)","Length (m)","Young's modulus (Pa)","Second moment I (m⁴)"],"m",v=>v[0]*v[1]**3/(3*v[2]*v[3])],
["Volume Flow Rate","Q = Av",["Area (m²)","Mean velocity (m/s)"],"m³/s",v=>v[0]*v[1]],
["Mass Flow Rate","ṁ = ρQ",["Density (kg/m³)","Volume flow (m³/s)"],"kg/s",v=>v[0]*v[1]],
["Hydraulic Power","P = ρgQH",["Density (kg/m³)","Flow (m³/s)","Head (m)"],"W",v=>v[0]*9.80665*v[1]*v[2]],
["Reynolds Number","Re = ρvD/μ",["Density (kg/m³)","Velocity (m/s)","Diameter (m)","Viscosity (Pa·s)"],"Dimensionless",v=>v[0]*v[1]*v[2]/v[3]],
["Heat Energy","Q = mcΔT",["Mass (kg)","Specific heat (J/kg·K)","Temperature change (K)"],"J",v=>v[0]*v[1]*v[2]],
["Conduction Heat Rate","Q̇ = kAΔT/L",["Conductivity (W/m·K)","Area (m²)","Temperature difference (K)","Thickness (m)"],"W",v=>v[0]*v[1]*v[2]/v[3]],
["Ideal Gas Pressure","P = mRT/V",["Gas mass (kg)","Gas constant (J/kg·K)","Temperature (K)","Volume (m³)"],"Pa",v=>v[0]*v[1]*v[2]/v[3]],
["Mach Number","M = v/a",["Flow velocity (m/s)","Speed of sound (m/s)"],"Dimensionless",v=>v[0]/v[1]],
["Cutting Speed","Vc = πDN/1000",["Diameter (mm)","Spindle speed (RPM)"],"m/min",v=>Math.PI*v[0]*v[1]/1000],
["Milling Feed Rate","Vf = fz z N",["Feed/tooth (mm)","Teeth","Speed (RPM)"],"mm/min",v=>v[0]*v[1]*v[2]],
["Turning MRR","MRR ≈ πDdfN",["Diameter (mm)","Depth (mm)","Feed (mm/rev)","Speed (RPM)"],"mm³/min",v=>Math.PI*v[0]*v[1]*v[2]*v[3]],
["Factor of Safety","FOS = strength/stress",["Failure strength (MPa)","Working stress (MPa)"],"Ratio",v=>v[0]/v[1]]
].map(x=>({name:x[0],formula:x[1],fields:x[2],unit:x[3],calculate:x[4]}));
calculators.push(...mmExtraCalcs);

const mmFormulas=[
["Engineering Mechanics","Newton's second law","F = ma","Net force equals mass times acceleration.","N"],
["Engineering Mechanics","Work","W = Fs cosθ","Work by a constant force along displacement.","J"],
["Engineering Mechanics","Torque","T = Fr sinθ","Moment of a force about an axis.","N·m"],
["Strength of Materials","Normal stress","σ = F/A","Axial force divided by cross-sectional area.","Pa"],
["Strength of Materials","Normal strain","ε = ΔL/L","Change in length divided by original length.","Dimensionless"],
["Strength of Materials","Hooke's law","σ = Eε","Linear elastic relation within proportional limit.","Pa"],
["Strength of Materials","Bending equation","M/I = σ/y = E/R","Flexure relation for an elastic beam under standard assumptions.","SI units"],
["Strength of Materials","Torsion equation","T/J = τ/r = Gθ/L","Circular-shaft torsion relation within elastic assumptions.","SI units"],
["Thermodynamics","First law","Q − W = ΔU","For a closed system, heat added minus work done equals internal-energy change.","J"],
["Thermodynamics","Ideal gas","PV = mRT","Equation of state for an ideal gas.","SI units"],
["Thermodynamics","Sensible heat","Q = mcΔT","Heat for temperature change without phase change.","J"],
["Thermodynamics","Thermal efficiency","η = Wnet/Qin","Net work output divided by heat supplied.","Ratio"],
["Fluid Mechanics","Continuity","A₁V₁ = A₂V₂","Steady incompressible flow continuity relation.","SI units"],
["Fluid Mechanics","Bernoulli equation","P/ρg + V²/2g + z = constant","Ideal steady-flow energy relation along a streamline.","m"],
["Fluid Mechanics","Hydrostatic pressure","P = ρgh","Gauge pressure due to a static fluid column.","Pa"],
["Fluid Mechanics","Reynolds number","Re = ρVD/μ","Ratio of inertial to viscous effects.","Dimensionless"],
["Machine Design","Rotational power","P = 2πNT/60","Power with N in RPM and torque in N·m.","W"],
["Machine Design","Gear ratio","i = Ndriver/Ndriven = Tdriven/Tdriver","Ideal external gear pair relationship.","Ratio"],
["Manufacturing","Cutting speed","Vc = πDN/1000","D in mm and N in RPM gives Vc in m/min.","m/min"],
["Manufacturing","Milling feed","Vf = fz z N","Feed per tooth times tooth count times spindle speed.","mm/min"]
];
function mmFormulaView(q){
 const root=document.getElementById("result"),s=(q||"").toLowerCase();
 const rows=mmFormulas.filter(x=>x.join(" ").toLowerCase().includes(s));
 root.innerHTML='<h3>Engineering Formula Library</h3><p class="sub">Search core equations, meanings and units.</p><input id="mmFormulaSearch" placeholder="Search formula or subject" oninput="mmFormulaView(this.value)" value="'+escapeHTML(q||"")+'">'+(rows.map(x=>'<article class="mm-reference-card"><small>'+x[0]+'</small><h3>'+x[1]+'</h3><div class="mm-equation">'+x[2]+'</div><p>'+x[3]+'</p><small>Units: '+x[4]+'</small></article>').join("")||"<p>No matching formulas.</p>");
}
const mmWorkshop=[
["Lathe","Work rotates against a cutting tool.","Turning, facing, taper turning, threading and boring.","Bed, headstock, spindle, chuck, carriage and tailstock."],
["Drilling","Rotating drill produces or enlarges a hole.","Drilling, reaming and countersinking.","Base, column, table, spindle and chuck."],
["Milling","Rotating multi-edge cutter removes material.","Face, end, slot and profile milling.","Base, column, table, spindle and cutter."],
["Grinding","Abrasive wheel removes small amounts of material.","Surface, cylindrical and tool grinding.","Wheel, spindle, work support and guarding."],
["Welding","A permanent joint is formed using heat, pressure or both.","SMAW, GMAW/MIG, GTAW/TIG and resistance welding.","Power source, torch/electrode holder and work clamp."],
["Casting","Molten material solidifies in a mould.","Sand, die, investment and permanent-mould casting.","Pattern, mould, core, gating system and riser."],
["Sheet-metal work","Flat sheet is cut and formed into components.","Shearing, punching, bending and rolling.","Shear, punch/die, press brake and rollers."],
["CNC machining","Computer-controlled motions produce repeatable parts.","CNC turning, milling, drilling and probing.","Controller, axes, spindle, tool changer and enclosure."],
["Metrology","Measurement verifies dimensions against requirements.","Vernier, micrometer, dial indicator and height gauge.","Calibrated instrument, reference surface and standards."]
];
const mmMaterials=[
["Plain carbon steel (typical)","7850","~200","Grade-dependent","Typical only; grade and condition matter."],
["Aluminium 6061-T6","2700","~69","~276","Typical room-temperature handbook value."],
["Copper, annealed","8960","~110–130","~200–250","Purity and temper affect properties."],
["Grey cast iron (typical)","7100–7300","~100–150","Grade-dependent","Brittle; tensile properties vary widely."],
["Stainless steel 304","~8000","~193","~515","Typical annealed condition."],
["Brass (typical)","~8500","~100","~300","Composition and temper affect properties."]
];
function mmWorkshopView(q){
 const root=document.getElementById("result"),s=(q||"").toLowerCase();
 const rows=mmWorkshop.filter(x=>x.join(" ").toLowerCase().includes(s));
 root.innerHTML='<h3>Workshop & Manufacturing Centre</h3><p class="sub">Machine principles, applications and major components.</p><input placeholder="Search machine or process" oninput="mmWorkshopView(this.value)" value="'+escapeHTML(q||"")+'">'+rows.map(x=>'<article class="mm-reference-card"><h3>'+x[0]+'</h3><p>'+x[1]+'</p><p><b>Operations:</b> '+x[2]+'</p><p><b>Main elements:</b> '+x[3]+'</p><p><b>Practice:</b> Follow machine-specific procedures, guards, training and approved PPE.</p></article>').join("")+'<h3>Material property reference</h3><p class="sub">Indicative values only—not design allowables or purchasing specifications.</p><div class="mm-table-wrap"><table class="mm-table"><tr><th>Material</th><th>Density kg/m³</th><th>E GPa</th><th>Strength MPa</th></tr>'+mmMaterials.map(x=>'<tr><td>'+x[0]+'<small>'+x[4]+'</small></td><td>'+x[1]+'</td><td>'+x[2]+'</td><td>'+x[3]+'</td></tr>').join("")+'</table></div><p class="sub">Use certified datasheets for actual grade, product form and design temperature.</p>';
}
const mmSubjects=[
["Engineering Mechanics","Force systems, equilibrium, friction, kinematics, kinetics, work and energy."],
["Strength of Materials","Stress, strain, elastic constants, shear force, bending moment, torsion and columns."],
["Thermodynamics","Properties, first and second laws, gas cycles, compressors and refrigeration."],
["Fluid Mechanics","Fluid properties, pressure, flow measurement, pipe flow and turbomachinery."],
["Heat Transfer","Conduction, convection, radiation, heat exchangers and thermal resistance."],
["Machine Design","Failure theories, shafts, keys, couplings, springs, gears, bearings and fasteners."],
["Manufacturing Technology","Casting, forming, machining, joining, metrology, CNC and process planning."],
["Engineering Materials","Crystal structure, phase diagrams, heat treatment and engineering alloys."]
];
function mmStudentView(){
 const root=document.getElementById("result");
 root.innerHTML='<h3>Student Hub</h3><p class="sub">Subject-wise revision guides, personal notes and task tracking.</p><div class="mm-study-grid">'+mmSubjects.map(x=>'<article class="mm-reference-card"><b>'+x[0]+'</b><p>'+x[1]+'</p></article>').join("")+'</div><h3>My Notes</h3><label>Subject</label><select id="noteSubject">'+mmSubjects.map(x=>'<option>'+x[0]+'</option>').join("")+'<option>Other</option></select><input id="noteTitle" placeholder="Note title"><textarea id="noteBody" rows="5" placeholder="Write notes or revision points"></textarea><button onclick="saveNote()">Save Note</button><div id="notesList"></div><hr><h3>Study Task Manager</h3><input id="taskInput" placeholder="Assignment, revision or project task"><button onclick="addTask()">Add Task</button><div id="tasksList"></div><hr><h3>Revision checklist</h3>'+["Review lecture notes","Write key formulas with units","Solve a worked numerical example","Record doubts for the next class","Revise the previous topic"].map(x=>'<label class="mm-check"><input type="checkbox"> '+x+'</label>').join(""));
 displayNotes();displayTasks();
}
const mmOriginalOpenTool=mmBaseOpenTool;
function openTool(name){
 if(name==="formulas"){mmFormulaView("");const b=document.getElementById("result");b.style.display="block";b.scrollIntoView({behavior:"smooth"});return;}
 if(name==="workshop"){mmWorkshopView("");const b=document.getElementById("result");b.style.display="block";b.scrollIntoView({behavior:"smooth"});return;}
 if(name==="notes"){mmStudentView();const b=document.getElementById("result");b.style.display="block";b.scrollIntoView({behavior:"smooth"});return;}
 mmOriginalOpenTool(name);
}
Object.assign(unitData.length,{micrometre:0.000001,yard:0.9144,mile:1609.344});
Object.assign(unitData.mass,{ounce:0.028349523125,pound:0.45359237});
Object.assign(unitData.force,{kgf:9.80665});
Object.assign(unitData.pressure,{GPa:1000000000,mmHg:133.322387});
Object.assign(unitData.power,{MW:1000000});
Object.assign(unitData.energy,{cal:4.184,Wh:3600});
