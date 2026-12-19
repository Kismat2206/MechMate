/* MechMate V2.0 — staged expansion pack (isolated from core app) */
(() => {
  "use strict";
  const box = () => document.getElementById("result");
  const safeNum = (x) => Number.isFinite(x) ? Number(x.toPrecision(7)) : "—";

  // 1) Expanded engineering calculators. Each entry is appended to the existing selector.
  const extraCalculators = [
    {name:"Kinetic Energy",formula:"KE = ½mv²",fields:["Mass (kg)","Velocity (m/s)"],unit:"J",calculate:v=>0.5*v[0]*v[1]**2},
    {name:"Potential Energy",formula:"PE = mgh",fields:["Mass (kg)","Height (m)"],unit:"J",calculate:v=>v[0]*9.80665*v[1]},
    {name:"Angular Velocity",formula:"ω = 2πN / 60",fields:["Speed (RPM)"],unit:"rad/s",calculate:v=>2*Math.PI*v[0]/60},
    {name:"Centripetal Force",formula:"Fc = mv² / r",fields:["Mass (kg)","Velocity (m/s)","Radius (m)"],unit:"N",calculate:v=>v[0]*v[1]**2/v[2]},
    {name:"Shear Stress",formula:"τ = F / A",fields:["Shear force (N)","Area (m²)"],unit:"Pa",calculate:v=>v[0]/v[1]},
    {name:"Beam Bending Stress",formula:"σ = My / I",fields:["Bending moment M (N·m)","Distance y (m)","Second moment I (m⁴)"],unit:"Pa",calculate:v=>v[0]*v[1]/v[2]},
    {name:"Spring Force",formula:"F = kx",fields:["Spring rate (N/m)","Deflection (m)"],unit:"N",calculate:v=>v[0]*v[1]},
    {name:"Spring Energy",formula:"U = ½kx²",fields:["Spring rate (N/m)","Deflection (m)"],unit:"J",calculate:v=>0.5*v[0]*v[1]**2},
    {name:"Flow Rate",formula:"Q = A × v",fields:["Cross-sectional area (m²)","Flow velocity (m/s)"],unit:"m³/s",calculate:v=>v[0]*v[1]},
    {name:"Hydraulic Power",formula:"P = pQ",fields:["Pressure (Pa)","Flow rate (m³/s)"],unit:"W",calculate:v=>v[0]*v[1]},
    {name:"Heat Energy",formula:"Q = mcΔT",fields:["Mass (kg)","Specific heat (J/kg·K)","Temperature change (K)"],unit:"J",calculate:v=>v[0]*v[1]*v[2]},
    {name:"Belt Speed",formula:"v = πDN / 60",fields:["Pulley diameter (m)","Speed (RPM)"],unit:"m/s",calculate:v=>Math.PI*v[0]*v[1]/60},
    {name:"Machining Material Removal Rate",formula:"MRR = w × d × f",fields:["Width (mm)","Depth (mm)","Feed (mm/min)"],unit:"mm³/min",calculate:v=>v[0]*v[1]*v[2]},
    {name:"Electrical Power (DC)",formula:"P = VI",fields:["Voltage (V)","Current (A)"],unit:"W",calculate:v=>v[0]*v[1]},
    {name:"Factor of Safety",formula:"FOS = Failure strength / Working stress",fields:["Failure strength (MPa)","Working stress (MPa)"],unit:"Ratio",calculate:v=>v[0]/v[1]}
  ];
  if (typeof calculators !== "undefined" && Array.isArray(calculators)) {
    const existing = new Set(calculators.map(c=>c.name));
    extraCalculators.forEach(c=>{if(!existing.has(c.name)) calculators.push(c);});
  }

  // 2) Formula library: concise references with SI units.
  const formulaGroups = [
    ["Engineering mechanics",[["Newton's second law","F = ma","Force N; mass kg; acceleration m/s²"],["Work","W = Fs cos θ","Work J; force N; displacement m"],["Power","P = W/t","Power W; work J; time s"],["Kinetic energy","KE = ½mv²","Energy J; mass kg; velocity m/s"],["Potential energy","PE = mgh","Energy J; mass kg; height m"],["Momentum","p = mv","Momentum kg·m/s"],["Impulse","J = FΔt = Δp","Impulse N·s"],["Centripetal force","Fc = mv²/r","Force N; radius m"],["Angular velocity","ω = 2πN/60","ω rad/s; N rpm"],["Centripetal acceleration","ac = v²/r = ω²r","Acceleration m/s²"]]],
    ["Strength of materials",[["Normal stress","σ = F/A","Stress Pa; force N; area m²"],["Normal strain","ε = ΔL/L","Dimensionless"],["Young's modulus","E = σ/ε","Modulus Pa"],["Bending stress","σ = My/I","Moment N·m; y m; I m⁴"],["Torsion equation","T/J = τ/r = Gθ/L","T N·m; polar J m⁴; shear τ Pa"],["Shear stress","τ = V/A","Average shear stress Pa"],["Poisson's ratio","ν = −ε lateral / ε longitudinal","Dimensionless"],["Thermal stress","σ = EαΔT","Fully restrained bar; stress Pa"],["Bar elongation","δ = FL/AE","Uniform prismatic bar"],["Beam deflection","δmax = PL³/(48EI)","Simply supported beam with centre point load"]]],
    ["Machine design",[["Torque from power","T = 9550 P/N","T N·m; P kW; N rpm"],["Gear ratio","i = driven teeth / driver teeth","Ideal ratio; speed ratio magnitude"],["Belt speed","v = πDN/60","v m/s; D m; N rpm"],["Centrifugal force","Fc = mω²r","Force N"],["Factor of safety","FOS = failure strength / working stress","Ratio; use consistent units"],["Bearing life","L10 = (C/P)^p × 10⁶ rev","p = 3 for ball; 10/3 for roller bearings"],["Spring force","F = kx","Force N; spring rate N/m"],["Spring energy","U = ½kx²","Energy J"]]],
    ["Thermal engineering",[["Sensible heat","Q = mcΔT","Heat J; c J/(kg·K)"],["Linear expansion","ΔL = αLΔT","Expansion m; α 1/K"],["Thermal efficiency","η = Wout/Qin × 100","Efficiency percent"],["Heat conduction","Q̇ = kA(T1−T2)/L","Plane wall; heat rate W"],["Convection","Q̇ = hA(Ts−T∞)","Heat rate W"],["Ideal gas equation","pV = mRT","Absolute pressure Pa; temperature K"],["Carnot efficiency","η = 1 − TL/TH","Temperatures in kelvin"]]],
    ["Fluid mechanics",[["Continuity","A1V1 = A2V2","Incompressible flow"],["Volumetric flow rate","Q = AV","Flow m³/s"],["Pressure","p = F/A","Pressure Pa"],["Hydraulic power","P = pQ","Power W"],["Bernoulli equation","p/ρg + V²/2g + z = constant","Ideal steady incompressible flow"],["Reynolds number","Re = ρVD/μ","Dimensionless"],["Hydrostatic pressure","p = ρgh","Gauge pressure Pa"]]],
    ["Manufacturing & metrology",[["Cutting speed","V = πDN/60","V m/s; D m; N rpm"],["Turning MRR","MRR ≈ πDdfN","Approximate; use consistent units"],["Drilling MRR","MRR = (πD²/4)fN","D mm; feed mm/rev; N rpm gives mm³/min"],["Machining time","Tm = L/(fN)","L mm; f mm/rev; N rpm"],["Gear module","m = d/Z","Module mm; pitch diameter d mm; teeth Z"],["Percentage error","% error = |measured−true|/true × 100","Use matching units"]]],
    ["Electrical & basic engineering",[["Electrical power","P = VI","DC power W"],["Ohm's law","V = IR","Voltage V; resistance Ω; current A"],["Electrical energy","E = Pt","Energy J when P is W and t is s"],["Efficiency","η = output/input × 100","Use same type of input and output"]]]
  ];

  function renderFormulaLibrary() {
    const target=box(); if(!target)return;
    target.innerHTML='<h3>Engineering Formula Library</h3><p class="sub">Expanded mechanical engineering reference equations. Check assumptions, sign conventions and units before applying a formula.</p>'+
      '<input id="mmFormulaSearch" type="search" placeholder="Search formula, topic or symbol..." oninput="window.mmFilterFormulas()">'+
      '<div id="mmFormulaGroups">'+formulaGroups.map((group,i)=>'<div class="mm-reference-card" data-formula-group="'+i+'"><h3>'+group[0]+' <small>('+group[1].length+')</small></h3>'+
      group[1].map(item=>'<div class="mm-formula-item"><div class="mm-equation">'+item[1]+'</div><b>'+item[0]+'</b><p>'+item[2]+'</p></div>').join('')+'</div>').join('')+'</div>'+
      '<p class="sub">Reference only: simplified equations may not cover every boundary condition or design standard.</p>';
    window.mmFilterFormulas();
    target.style.display="block"; target.scrollIntoView({behavior:"smooth"});
  }
  window.mmFilterFormulas=function(){
    const q=(document.getElementById("mmFormulaSearch")?.value||"").toLowerCase();
    document.querySelectorAll("[data-formula-group]").forEach(card=>{
      let shown=0;
      card.querySelectorAll(".mm-formula-item").forEach(item=>{
        const match=item.textContent.toLowerCase().includes(q);
        item.style.display=match?"block":"none"; if(match)shown++;
      });
      card.style.display=shown?"block":"none";
    });
  };

  // 3) Materials database — indicative values only; verify exact grade and condition.
  const materials = [
    ["Mild steel","Ferrous metal","~7850","~200","Frames, brackets, general fabrication","Typical values; grade and processing change properties."],
    ["Carbon steel 1020","Low-carbon steel","~7870","~205","Shafts, pins, structural parts","Properties depend on heat treatment and product form."],
    ["Carbon steel 1045","Medium-carbon steel","~7850","~200","Shafts, gears, axles and pins","Heat treatment changes strength and hardness."],
    ["Alloy steel 4140","Chromium-molybdenum steel","~7850","~205","High-load shafts, bolts and machine parts","Use grade- and condition-specific design data."],
    ["Alloy steel 4340","Nickel-chromium-molybdenum steel","~7850","~205","Heavy-duty shafts, gears and aerospace parts","Mechanical properties vary with heat treatment."],
    ["Stainless steel 304","Austenitic stainless steel","~8000","~193","Corrosion-resistant equipment and fittings","Not a substitute for grade-specific design data."],
    ["Stainless steel 316","Austenitic stainless steel","~8000","~193","Chemical equipment, marine fittings and piping","Corrosion resistance depends on environment."],
    ["Stainless steel 410","Martensitic stainless steel","~7750","~200","Valve parts, fasteners and wear-resistant components","Heat treatment affects hardness and strength."],
    ["Tool steel D2","High-carbon high-chromium tool steel","~7700","~210","Dies, punches and wear-resistant tooling","Properties depend strongly on heat treatment."],
    ["Grey cast iron","Ferrous casting alloy","~7200","~100–170","Machine beds, housings and engine blocks","Grade and graphite structure affect properties."],
    ["Ductile cast iron","Nodular cast iron","~7100","~160–180","Pipes, hubs, brackets and automotive parts","Grade-specific strength values are essential."],
    ["Aluminium 6061-T6","Aluminium alloy","~2700","~69","Lightweight frames, fixtures and transport parts","Temper strongly affects strength."],
    ["Aluminium 2024-T3","Aluminium-copper alloy","~2780","~73","Aircraft structures and high-strength panels","Corrosion protection and temper matter."],
    ["Aluminium 5052-H32","Aluminium-magnesium alloy","~2680","~70","Sheet metal, tanks and marine panels","Forming condition affects properties."],
    ["Aluminium 7075-T6","High-strength aluminium alloy","~2810","~72","Aircraft fittings, fixtures and high-strength parts","Check corrosion and stress-corrosion requirements."],
    ["Copper","Non-ferrous metal","~8960","~117","Electrical conductors and heat exchangers","High thermal and electrical conductivity."],
    ["Brass","Copper-zinc alloy","~8500","~100","Valves, fittings, bushes and decorative parts","Composition affects machinability and strength."],
    ["Phosphor bronze","Copper-tin alloy","~8800","~110","Springs, bushes, bearings and electrical contacts","Properties vary by alloy designation."],
    ["Titanium Grade 2","Commercially pure titanium","~4510","~105","Chemical equipment, marine parts and medical components","Verify grade, environment and product form."],
    ["Titanium Ti-6Al-4V","Titanium alloy","~4430","~114","Aerospace, high-performance and medical components","Heat treatment and specification affect properties."],
    ["Magnesium AZ31B","Magnesium alloy","~1770","~45","Lightweight panels and housings","Requires appropriate corrosion and fire-safety controls."],
    ["Nylon 6","Engineering polymer","~1130","~2.5","Gears, rollers and wear pads","Moisture and temperature affect dimensions."],
    ["Acetal POM","Engineering polymer","~1410","~2.8","Precision gears, bearings and sliding parts","Grade and moisture conditions affect performance."],
    ["HDPE","Thermoplastic polymer","~950","~0.8","Tanks, pipes, liners and wear strips","Temperature and long-term creep are important."],
    ["Polypropylene (PP)","Thermoplastic polymer","~900","~1.5","Chemical tanks, containers and lightweight parts","Properties vary by grade and temperature."],
    ["PVC (rigid)","Thermoplastic polymer","~1400","~3.0","Pipes, ducts and protective housings","Formulation and temperature affect properties."],
    ["Polycarbonate (PC)","Engineering polymer","~1200","~2.3","Transparent guards, covers and impact-resistant panels","UV exposure and temperature can affect performance."],
    ["PEEK","High-performance polymer","~1320","~3.6","High-temperature bearings, seals and precision parts","Expensive specialty material; grade matters."],
    ["Alumina ceramic","Technical ceramic","~3900","~300","Electrical insulators, wear parts and ceramic bearings","Brittle behaviour requires careful design."],
    ["Borosilicate glass","Technical glass","~2230","~64","Laboratory equipment, sight glasses and thermal components","Avoid impact and unsuitable thermal shock."]
  ];
  function renderMaterials() {
    const target=box(); if(!target)return;
    target.innerHTML='<h3>Engineering Materials Database</h3><p class="sub">Indicative reference values. Density in kg/m³; Young’s modulus in GPa. Always use the exact supplier grade datasheet for design.</p>'+
      '<input id="mmMaterialSearch" placeholder="Search material or application..." oninput="window.mmFilterMaterials()">'+
      '<div class="mm-table-wrap"><table class="mm-table"><thead><tr><th>Material</th><th>Type</th><th>Density</th><th>Young’s modulus</th><th>Common uses</th></tr></thead><tbody id="mmMaterialsRows"></tbody></table></div>'+
      '<p class="sub">Values are approximate typical references, not certified design allowables.</p>';
    window.mmFilterMaterials(); target.style.display="block"; target.scrollIntoView({behavior:"smooth"});
  }
  window.mmFilterMaterials = function() {
    const rows=document.getElementById("mmMaterialsRows"); if(!rows)return;
    const q=(document.getElementById("mmMaterialSearch")?.value||"").toLowerCase();
    rows.innerHTML=materials.filter(m=>m.join(" ").toLowerCase().includes(q)).map(m=>
      '<tr><td><b>'+m[0]+'</b><small>'+m[5]+'</small></td><td>'+m[1]+'</td><td>'+m[2]+'</td><td>'+m[3]+'</td><td>'+m[4]+'</td></tr>'
    ).join("") || '<tr><td colspan="5">No matching materials found.</td></tr>';
  };

  // 4) Broaden workshop knowledge with practical overview topics.
  const extraWorkshop = {
    cnc:{title:"CNC Machining",description:"Computer-controlled machining used to produce repeatable components.",applications:"Milling, turning, drilling and contouring.",parts:"Machine frame, controller, drive system, spindle, tool holder and workholding."},
    casting:{title:"Casting Processes",description:"Molten material is poured or injected into a mould and solidified.",applications:"Sand casting, die casting, investment casting and permanent-mould casting.",parts:"Pattern, mould, gating system, risers and casting."},
    metrology:{title:"Metrology & Inspection",description:"Measurement and inspection help verify component dimensions and quality.",applications:"Dimensional checks, gauges, surface inspection and calibration.",parts:"Vernier caliper, micrometer, dial indicator, gauge blocks and surface plate."},
    bearings:{title:"Bearings",description:"Bearings support relative motion and reduce friction between components.",applications:"Radial support, axial support and combined loading.",parts:"Common types include ball, roller, needle and thrust bearings."},
    gears:{title:"Gears & Drives",description:"Gears transmit rotary motion and torque between shafts.",applications:"Speed reduction, speed increase and direction changes.",parts:"Spur, helical, bevel, worm and rack-and-pinion gear arrangements."},
    maintenance:{title:"Preventive Maintenance",description:"Planned inspections and servicing help maintain equipment condition.",applications:"Lubrication, cleaning, inspection and scheduled replacement.",parts:"Follow manufacturer procedures, isolate equipment before servicing, and record findings."}
  };
  if(typeof workshopData !== "undefined") {
    Object.assign(workshopData,extraWorkshop);
    // Workshop machine photos. Images are hosted by Wikimedia Commons; source credits are shown in-app.
    Object.assign(workshopData, {
      lathe:{...workshopData.lathe,image:"https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Lathe_machine.jpg/960px-Lathe_machine.jpg",imageCredit:"Gerardolagunes / Wikimedia Commons — CC BY-SA 3.0",imageSource:"https://commons.wikimedia.org/wiki/File:Lathe_machine.jpg"},
      drilling:{...workshopData.drilling,image:"https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/DrillMachine.jpg/960px-DrillMachine.jpg",imageCredit:"Audriusa / Wikimedia Commons — CC BY-SA 3.0 and GFDL",imageSource:"https://commons.wikimedia.org/wiki/File:DrillMachine.jpg"},
      milling:{...workshopData.milling,image:"https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Milling_machine.jpg/960px-Milling_machine.jpg",imageCredit:"Pavel Ševela / Wikimedia Commons — CC BY-SA 3.0",imageSource:"https://commons.wikimedia.org/wiki/File:Milling_machine.jpg"},
      cnc:{...workshopData.cnc,image:"https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/CNC_machine.jpg/960px-CNC_machine.jpg",imageCredit:"Elma Verhouden / Wikimedia Commons — Public domain",imageSource:"https://commons.wikimedia.org/wiki/File:CNC_machine.jpg"},
      bearings:{...workshopData.bearings,image:"https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Ball-bearing-plain.png/960px-Ball-bearing-plain.png",imageCredit:"Niabot / Wikimedia Commons — CC BY-SA 3.0",imageSource:"https://commons.wikimedia.org/wiki/File:Ball-bearing-plain.png"},
      gears:{...workshopData.gears,image:"https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Bevel_Gear_-_Straight_Spur_Gear_-_Helical_Gear_-_Herringbone_Gear_-_Mechanisms_-_Kolkata_2010-07-02_6456.JPG/1280px-Bevel_Gear_-_Straight_Spur_Gear_-_Helical_Gear_-_Herringbone_Gear_-_Mechanisms_-_Kolkata_2010-07-02_6456.JPG",imageCredit:"Biswarup Ganguly / Wikimedia Commons — GFDL or CC BY 3.0",imageSource:"https://commons.wikimedia.org/wiki/File:Bevel_Gear_-_Straight_Spur_Gear_-_Helical_Gear_-_Herringbone_Gear_-_Mechanisms_-_Kolkata_2010-07-02_6456.JPG"},
    });
    window.showWorkshopInfo = function() {
      const select=document.getElementById("workshopSelect");
      const output=document.getElementById("workshopInfo");
      if(!select || !output) return;
      const item=workshopData[select.value];
      if(!item) { output.innerHTML=""; return; }
      const imageBlock=item.image
        ? '<figure class="mm-machine-figure"><img src="'+item.image+'" alt="'+item.title+' in a mechanical workshop" loading="lazy" onerror="this.closest(\'figure\').style.display=\'none\'"><figcaption>Machine reference image · <a href="'+item.imageSource+'" target="_blank" rel="noopener">Image source and licence</a><br><small>'+item.imageCredit+'</small></figcaption></figure>'
        : "";
      output.innerHTML='<div class="mm-machine-panel">'+imageBlock+
        '<h3>'+item.title+'</h3><p><b>Description</b></p><p>'+item.description+'</p>'+
        '<p><b>Applications</b></p><p>'+item.applications+'</p>'+
        '<p><b>Main parts / information</b></p><p>'+item.parts+'</p></div>';
    };
    const style=document.createElement("style");
    style.textContent='.mm-machine-figure{margin:14px 0 18px;border:1px solid #3b4247;background:#090b0d;padding:8px;border-radius:4px}.mm-machine-figure img{display:block;width:100%;max-height:280px;object-fit:cover;border-radius:2px}.mm-machine-figure figcaption{padding:8px 3px 2px;color:#929a9e;font-size:11px;line-height:1.6}.mm-machine-figure a{color:#c5c9cb;text-decoration:underline}.mm-machine-panel{background:#202428;border:1px solid #353a3e;padding:16px;margin-top:14px;border-radius:4px}';
    document.head.appendChild(style);
  }

  // 5) Student Hub: keep existing notes/tasks and add revision cards.
  const revision = {
    "Thermodynamics":["System, surroundings and properties","First law: energy balance","Second law and entropy","Properties of pure substances and steam tables"],
    "Fluid Mechanics":["Fluid properties and pressure","Hydrostatic forces","Continuity and Bernoulli equation","Pipe flow and head losses"],
    "Strength of Materials":["Stress and strain","Axial loading and deformation","Shear force and bending moment","Torsion and beam deflection"],
    "Machine Design":["Design factors and failure theories","Shafts, keys and couplings","Gears and bearings","Springs and fasteners"],
    "Manufacturing":["Casting and forming","Welding and joining","Machining and cutting tools","Metrology and quality control"],
    "Heat Transfer":["Conduction and thermal resistance","Convection and dimensionless groups","Radiation heat transfer","Heat exchangers"]
  };
  function renderStudentHub() {
    const target=box(); if(!target)return;
    target.innerHTML='<h3>Student Hub</h3><p class="sub">Keep your notes and study tasks in the existing tools, and use these topic checklists to organise revision.</p>'+
      '<div class="mm-reference-card"><h3>Subject revision planner</h3><select id="mmRevisionSubject" onchange="window.mmShowRevision()">'+
      Object.keys(revision).map(s=>'<option>'+s+'</option>').join('')+'</select><div id="mmRevisionTopics"></div></div>'+
      '<div class="mm-reference-card"><h3>Study method</h3><p>Set a clear topic goal, review the concept, solve a worked example, practise independently, then note any doubts to revisit.</p></div>'+
      '<div class="mm-reference-card"><h3>My Notes & Tasks</h3><p>Use the Notes and Study Task Manager from the existing Student Hub module to save your own material and track assignments.</p><button onclick="window.mmOpenLegacyStudent()">OPEN NOTES & TASKS</button></div>';
    target.style.display="block"; window.mmShowRevision(); target.scrollIntoView({behavior:"smooth"});
  }
  window.mmShowRevision=function(){
    const select=document.getElementById("mmRevisionSubject"), out=document.getElementById("mmRevisionTopics");
    if(!select||!out)return;
    out.innerHTML=revision[select.value].map(t=>'<label class="mm-check"><input type="checkbox"> '+t+'</label>').join("");
  };
  window.mmOpenLegacyStudent=function(){ if(window.mmBaseOpenTool) window.mmBaseOpenTool("notes"); };

  // Route module entries through a guarded wrapper while retaining original core tools.
  const base = window.openTool;
  window.mmBaseOpenTool = base;
  window.openTool = function(name) {
    if(name==="formulas") return renderFormulaLibrary();
    if(name==="materials") return renderMaterials();
    if(name==="notes") return renderStudentHub();
    if(name==="workshop") {
      if(base) base(name);
      const select=document.getElementById("workshopSelect");
      if(select) {
        Object.keys(extraWorkshop).forEach(key=>{
          if(!Array.from(select.options).some(o=>o.value===key)) {
            const opt=document.createElement("option"); opt.value=key; opt.textContent=extraWorkshop[key].title; select.appendChild(opt);
          }
        });
      }
      return;
    }
    if(base) return base(name);
  };

  // Keep Materials as module 06 and About MechMate as module 07.
  const grid=document.querySelector(".module-grid");
  if(grid) {
    let materialCard=document.getElementById("mmMaterialsCard");
    if(!materialCard) {
      materialCard=document.createElement("button");
      materialCard.id="mmMaterialsCard"; materialCard.className="module-card"; materialCard.type="button";
      materialCard.innerHTML='<span class="module-number">06 / MAT</span><span class="module-icon">◈</span><strong>Materials database</strong><small>Properties and applications of materials</small><span class="module-arrow">↗</span>';
      materialCard.addEventListener("click",()=>window.openTool("materials"));
    }
    const aboutCard=Array.from(grid.querySelectorAll(".module-card")).find(card=>card.textContent.includes("About MechMate"));
    const materialNumber=materialCard.querySelector(".module-number");
    if(materialNumber) materialNumber.textContent="06 / MAT";
    if(aboutCard) {
      grid.insertBefore(materialCard,aboutCard);
      const aboutNumber=aboutCard.querySelector(".module-number");
      if(aboutNumber) aboutNumber.textContent="07 / INFO";
    } else if(!materialCard.parentElement) {
      grid.appendChild(materialCard);
    }
    const count=document.querySelector(".section-count");
    if(count) count.textContent="07 MODULES";
  }
  // Replace the existing Student Hub button label with the richer module title.
  const cards=Array.from(document.querySelectorAll(".module-card"));
  const student=cards.find(c=>c.textContent.includes("Student hub"));
  if(student){const small=student.querySelector("small");if(small)small.textContent="Notes, tasks and revision planner";}
})();
