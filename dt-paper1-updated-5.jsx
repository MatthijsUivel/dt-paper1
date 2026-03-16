import { useState, useEffect, useRef, useCallback } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// QUESTION BANK  (135 questions — 15 per topic)
// ─────────────────────────────────────────────────────────────────────────────
const QUESTIONS = [

  // ── HUMAN FACTORS & ERGONOMICS ──────────────────────────────────────────────
  { id:1, topic:"Human Factors & Ergonomics",
    question:"A designer uses the 5th–95th percentile range when creating a new office chair. Which group is intentionally excluded?",
    options:["A. Average-sized adults","B. Children under 12","C. Extreme outliers at either end of the size spectrum","D. Users with physical disabilities"],
    answer:"C", explanation:"The 5th–95th range covers 90% of the target population. The extreme 5% at each end are excluded; designing for them would make the product impractical for the majority." },

  { id:2, topic:"Human Factors & Ergonomics",
    question:"Which type of anthropometric data is most relevant when designing the reach distance to a car's stereo controls?",
    options:["A. Static data — seated body height","B. Dynamic data — arm reach while seated","C. Static data — standing shoulder height","D. Dynamic data — walking stride length"],
    answer:"B", explanation:"Dynamic data captures the body in motion. Reaching for controls while seated requires dynamic measurement of the arm's range of motion, not a static measurement." },

  { id:3, topic:"Human Factors & Ergonomics",
    question:"Ergonomics is best defined as:",
    options:["A. The science of making products smaller and lighter","B. The study of colour and form in product design","C. The relationship between human beings and the systems, products or environments they use","D. The process of testing products for safety compliance"],
    answer:"C", explanation:"Ergonomics (human factors) is the scientific discipline concerned with the interaction between people and the products, systems, and environments they use." },

  { id:4, topic:"Human Factors & Ergonomics",
    question:"A designer measures the popliteal height of users. This is most useful for determining:",
    options:["A. The ideal desk width","B. The correct seat height of a chair","C. The maximum safe load of a shelf","D. The ideal screen brightness"],
    answer:"B", explanation:"Popliteal height (floor to back of knee when seated) is the primary anthropometric measure for determining correct seat height." },

  { id:5, topic:"Human Factors & Ergonomics",
    question:"Which statement best distinguishes comfort from fatigue?",
    options:["A. Comfort is a long-term measure; fatigue is only felt immediately","B. Comfort relates to physical ease at a given moment; fatigue refers to tiredness that accumulates over time","C. Comfort and fatigue are the same concept measured differently","D. Fatigue is only relevant in manufacturing, not consumer products"],
    answer:"B", explanation:"Comfort is the user's sense of physical or psychological ease at a point in time; fatigue is accumulated tiredness from sustained use. Good ergonomic design maximises comfort and minimises fatigue." },

  { id:6, topic:"Human Factors & Ergonomics",
    question:"User-centred design (UCD) is best described as:",
    options:["A. A process that places user needs, limitations, and goals at the centre of every design decision","B. Designing products based solely on the engineer's technical preferences","C. A process that prioritises reducing manufacturing costs above all else","D. A method of evaluating finished products against international safety standards"],
    answer:"A", explanation:"UCD prioritises the end user's needs, preferences, and limitations throughout every stage of the design process, resulting in more usable, accessible, and effective products." },

  { id:7, topic:"Human Factors & Ergonomics",
    question:"A designer conducts timed trials measuring how long users take to complete a task. This data is best described as:",
    options:["A. Secondary anthropometric data from published tables","B. Primary performance data collected for this specific design purpose","C. Static dimensional data from resting body measurements","D. A cognitive load assessment from existing research"],
    answer:"B", explanation:"Timed user trials generate primary data — collected specifically for this purpose. Performance data (task time, error rate) differs from anthropometric (body dimension) data." },

  { id:8, topic:"Human Factors & Ergonomics",
    question:"The layout of aircraft cockpit controls is designed to prevent confusion under stress. This is primarily a concern of:",
    options:["A. Physiological ergonomics — the controls cause physical strain","B. Environmental ergonomics — cockpit temperature and lighting","C. Cognitive ergonomics — how users process information and make decisions under load","D. Anthropometric measurement — matching controls to body dimensions"],
    answer:"C", explanation:"Cognitive ergonomics addresses how users process information, perceive interfaces, and make decisions. Reducing cognitive overload in safety-critical environments is its core challenge." },

  { id:9, topic:"Human Factors & Ergonomics",
    question:"An ergonome is most usefully employed to:",
    options:["A. Test the structural integrity of a prototype under load","B. Calculate the manufacturing cost of a product","C. Represent human body proportions when evaluating spatial relationships and clearance in a scale model","D. Generate a digital simulation of user behaviour"],
    answer:"C", explanation:"An ergonome is a scaled human figure placed within scale models or CAD environments to check clearance, reach, and spatial fit against human proportions." },

  { id:10, topic:"Human Factors & Ergonomics",
    question:"The primary purpose of inclusive (universal) design is to:",
    options:["A. Create products exclusively for users with physical disabilities","B. Standardise all products to a single size to reduce cost","C. Design only for the 50th percentile average user","D. Create products usable by the widest possible range of people, regardless of age, size, or ability"],
    answer:"D", explanation:"Inclusive design creates products and environments usable by all people, to the greatest extent possible, without adaptation — benefiting everyone, not just those with disabilities." },

  { id:11, topic:"Human Factors & Ergonomics",
    question:"Static anthropometric data is most appropriate for designing:",
    options:["A. The reach distance to a gear shift in a moving vehicle","B. The fixed height of a door handle from the floor","C. The force required to turn a steering wheel","D. The sweep angle of an arm during a throwing motion"],
    answer:"B", explanation:"Static data measures the body at rest. A fixed dimension like door handle height uses resting body measurements — no motion is involved." },

  { id:12, topic:"Human Factors & Ergonomics",
    question:"Prolonged use of a poorly designed workstation causes neck and shoulder pain. This is primarily a failure of:",
    options:["A. Physiological ergonomics — the product causes cumulative physical stress","B. Cognitive ergonomics — the product causes excessive mental overload","C. Sensory ergonomics — the product overstimulates the user's vision","D. Environmental ergonomics — the room temperature is too high"],
    answer:"A", explanation:"Physiological ergonomics addresses bodily stress and strain. Neck/shoulder pain from a workstation is a direct musculoskeletal response to poor physical design." },

  { id:13, topic:"Human Factors & Ergonomics",
    question:"The 'reach envelope' in workstation design defines:",
    options:["A. The maximum load a user can safely carry","B. The total dimensions of a workstation's storage space","C. The thermal comfort zone surrounding a seated worker","D. The three-dimensional space a user can comfortably access without changing posture"],
    answer:"D", explanation:"The reach envelope is the 3D space accessible to a user's hands and arms without moving their torso — critical when positioning controls, tools, and equipment." },

  { id:14, topic:"Human Factors & Ergonomics",
    question:"Which best illustrates sensory ergonomics in product design?",
    options:["A. Adjusting a chair's height to match popliteal height","B. Reducing the number of steps in a software task","C. Designing a tactile 'click' in a button to provide haptic confirmation it was pressed","D. Collecting reach data from 200 users using motion capture"],
    answer:"C", explanation:"Sensory ergonomics focuses on engaging human senses. A tactile 'click' provides haptic feedback confirming a button press — a sensory design decision that reduces errors." },

  { id:15, topic:"Human Factors & Ergonomics",
    question:"A toy manufacturer uses anthropometric data for children aged 3–8 rather than general adult data. The main reason is:",
    options:["A. Adult data is only available in imperial units","B. Adult data would make the product too expensive","C. Children's body proportions differ significantly from adults', so adult data would produce unsafe, unusable products","D. General adult data is only published for the 50th percentile"],
    answer:"C", explanation:"Children's body proportions are fundamentally different from adults' — not simply scaled-down versions. Using adult data would produce incorrectly sized, unsafe, and unusable products." },

  // ── MANUFACTURING & PRODUCTION ──────────────────────────────────────────────
  { id:16, topic:"Manufacturing & Production",
    question:"A company produces bespoke wedding rings to individual customer specifications. Which production method is most appropriate?",
    options:["A. Mass production","B. Batch production","C. Job production","D. Continuous production"],
    answer:"C", explanation:"Job production involves creating a single unique item to specific requirements. Bespoke products made individually are the classic example of job production." },

  { id:17, topic:"Manufacturing & Production",
    question:"Which is a key characteristic of mass production?",
    options:["A. High product variety and low volume","B. Skilled craftspeople making each item by hand","C. Continuous high-volume output of standardised, identical products","D. Short, easily modified production runs"],
    answer:"C", explanation:"Mass production involves continuous, high-volume manufacture of standardised products. It requires significant capital investment in dedicated tooling and machinery." },

  { id:18, topic:"Manufacturing & Production",
    question:"Multitask robots are considered clean technology primarily because:",
    options:["A. They operate faster than human workers","B. They produce no direct emissions and their precision reduces material waste","C. They eliminate the need for quality control","D. They are made from recyclable metals"],
    answer:"B", explanation:"Multitask robots generate no direct emissions and, due to their precision, produce less material waste than manual processes." },

  { id:19, topic:"Manufacturing & Production",
    question:"Just-in-Time (JIT) manufacturing is designed to:",
    options:["A. Maximise warehouse storage of raw materials","B. Deliver materials and components exactly when needed, reducing inventory waste and costs","C. Speed up the product design phase","D. Replace all human workers with automation"],
    answer:"B", explanation:"JIT receives goods only as they are needed, reducing inventory costs and eliminating waste associated with excess stock." },

  { id:20, topic:"Manufacturing & Production",
    question:"In batch production, the main cost advantage over job production is:",
    options:["A. Every product in the batch can be made entirely unique","B. The cost per unit is lower because fixed costs are shared across a group of identical items","C. There is zero setup time between batches","D. It eliminates quality inspections"],
    answer:"B", explanation:"Batch production spreads fixed costs across a group of identical items, reducing per-unit cost compared to making each item individually." },

  { id:21, topic:"Manufacturing & Production",
    question:"CNC machining is best described as:",
    options:["A. An automated subtractive process controlled by programmed computer instructions","B. A process where human operators manually guide cutting tools","C. An additive method building objects layer by layer","D. A casting process using computer-designed moulds"],
    answer:"A", explanation:"CNC machining is an automated subtractive process — computer programs precisely control cutting tool movement to remove material, enabling high accuracy and repeatability." },

  { id:22, topic:"Manufacturing & Production",
    question:"Injection moulding is classified as which type of process?",
    options:["A. Additive — material is deposited layer by layer","B. Subtractive — material is removed from a block","C. Formative — molten material is shaped within a precision mould","D. Separating — material is cut along defined lines"],
    answer:"C", explanation:"Injection moulding is formative — molten thermoplastic is forced into a mould, cooling and solidifying into the mould's shape. Neither additive nor subtractive." },

  { id:23, topic:"Manufacturing & Production",
    question:"A jig is used in manufacturing to:",
    options:["A. Hold and locate a workpiece in a fixed, repeatable position for accurate, consistent machining","B. Measure finished component dimensions against specifications","C. Heat metal billets before forming operations","D. Test material hardness before production"],
    answer:"A", explanation:"A jig holds and positions a workpiece accurately. It ensures every part is machined in the same location, increasing consistency across batch and mass production." },

  { id:24, topic:"Manufacturing & Production",
    question:"Lean manufacturing primarily aims to:",
    options:["A. Maximise inventory stockpiles to prevent supply shortages","B. Employ the maximum number of workers","C. Eliminate all forms of waste — time, material, motion, and defects — from the production process","D. Prioritise product variety over production speed"],
    answer:"C", explanation:"Lean (developed from Toyota's system) systematically identifies and eliminates all waste: overproduction, waiting, transport, excess processing, inventory, unnecessary motion, and defects." },

  { id:25, topic:"Manufacturing & Production",
    question:"'Tolerance' in manufacturing refers to:",
    options:["A. Worker rest breaks during a production shift","B. The maximum stress a product can withstand before failure","C. The amount of material wasted during production","D. The acceptable range of variation in a product's dimensions from the specified target"],
    answer:"D", explanation:"Tolerance specifies permissible limits of dimensional variation. A tolerance of ±0.5 mm means the actual dimension may be up to 0.5 mm either side of the nominal target." },

  { id:26, topic:"Manufacturing & Production",
    question:"Economies of scale in mass production means:",
    options:["A. Product quality improves automatically as volume increases","B. Fixed costs are spread across more units, reducing cost per unit as production volume rises","C. Workers become proportionally more skilled as runs grow longer","D. Material costs increase with higher volumes due to greater demand"],
    answer:"B", explanation:"Economies of scale distribute fixed costs (tooling, machinery, overheads) across a larger number of units. Greater output means lower cost per unit." },

  { id:27, topic:"Manufacturing & Production",
    question:"Quality assurance (QA) differs from quality control (QC) because QA is:",
    options:["A. Focused on inspecting finished products after production to detect defects","B. Only relevant in food and pharmaceutical industries","C. A proactive system of process management designed to prevent defects occurring in the first place","D. A replacement for QC in automated production lines"],
    answer:"C", explanation:"QA is proactive — it manages processes to prevent defects. QC is reactive — it inspects goods to detect defects. Both are part of a comprehensive quality management system." },

  { id:28, topic:"Manufacturing & Production",
    question:"A manufacturer switches from solvent-based to water-based adhesives. This is an example of:",
    options:["A. Cleaner production — addressing pollution at source by replacing a hazardous input","B. End-of-pipe technology — treating emissions at the end of the process","C. Batch production optimisation","D. A quality control improvement"],
    answer:"A", explanation:"Replacing a hazardous input with a less harmful alternative is cleaner production — it prevents pollution from being created, rather than treating it after the fact." },

  { id:29, topic:"Manufacturing & Production",
    question:"Which statement correctly describes additive manufacturing?",
    options:["A. Material is removed from a solid block using cutting tools","B. Molten material is forced into a closed mould to solidify","C. Objects are constructed layer by layer from digital data, progressively adding material","D. Sheet material is pressed into shape using dies and stamps"],
    answer:"C", explanation:"Additive manufacturing (3D printing) builds objects by depositing successive layers from a digital CAD file — adding material, rather than removing or reshaping existing material." },

  { id:30, topic:"Manufacturing & Production",
    question:"A product is stamped from sheet metal using a shaped die thousands of times per hour. This is best described as:",
    options:["A. CNC milling — a computer-controlled subtractive process","B. Press forming / die stamping — a high-volume formative process for sheet materials","C. Job production — each stamped part is unique","D. Additive manufacturing — material deposited layer by layer"],
    answer:"B", explanation:"Die stamping uses a shaped die to cut and form sheet material under pressure — a formative/separating process ideal for high-volume production of identical sheet components." },

  // ── MATERIALS & PROPERTIES ──────────────────────────────────────────────────
  { id:31, topic:"Materials & Properties",
    question:"Which property describes a material's ability to withstand a sudden impact without fracturing?",
    options:["A. Hardness","B. Toughness","C. Stiffness","D. Elasticity"],
    answer:"B", explanation:"Toughness is the ability to absorb energy and plastically deform without fracturing under impact — distinct from hardness (scratch resistance) and elasticity (returning to original shape)." },

  { id:32, topic:"Materials & Properties",
    question:"A designer needs a material that returns to its original shape after load removal. Which property matters most?",
    options:["A. Ductility","B. Malleability","C. Elasticity","D. Brittleness"],
    answer:"C", explanation:"Elasticity is the ability to return to original dimensions after deforming load is removed. Springs and rubber bands are classic examples." },

  { id:33, topic:"Materials & Properties",
    question:"Plywood is stronger than equivalent solid timber because:",
    options:["A. It contains synthetic fibres woven through the grain","B. Alternating cross-grain layers cancel out the directional weakness of any single layer","C. It is treated with a hardening resin after lamination","D. It is manufactured at much higher temperature than solid timber"],
    answer:"B", explanation:"Plywood's cross-grain lamination means each layer's weak direction is countered by adjacent layers' strength, resulting in improved and more uniform structural properties." },

  { id:34, topic:"Materials & Properties",
    question:"Which statement about composite materials is correct?",
    options:["A. A composite is a pure element with enhanced atomic properties","B. Composites are always made entirely from recycled materials","C. All commercial composites contain carbon fibre reinforcement","D. A composite combines two or more materials to achieve properties superior to either material alone"],
    answer:"D", explanation:"A composite material combines constituents with significantly different properties, yielding characteristics — such as high strength and low weight — not found in any individual component." },

  { id:35, topic:"Materials & Properties",
    question:"Steel alloyed with chromium (≥10.5%) produces stainless steel. The primary benefit is:",
    options:["A. Increased electrical conductivity","B. Reduced density","C. Improved corrosion resistance","D. Greater transparency"],
    answer:"C", explanation:"Chromium forms a thin, stable oxide layer on the surface, providing characteristic resistance to rust and corrosion." },

  { id:36, topic:"Materials & Properties",
    question:"The property allowing a material to be drawn into a wire is:",
    options:["A. Malleability — shaped by compressive force","B. Brittleness — fractures with little deformation","C. Ductility — deforms under tensile stress without fracturing","D. Hardness — resists surface indentation"],
    answer:"C", explanation:"Ductility allows plastic deformation under tensile stress without fracturing, enabling wire drawing. Copper and gold are highly ductile metals." },

  { id:37, topic:"Materials & Properties",
    question:"A ceramic mug shatters when dropped. This demonstrates:",
    options:["A. High toughness and low elasticity","B. High ductility and low hardness","C. High brittleness — fracture with little or no plastic deformation","D. High malleability and low tensile strength"],
    answer:"C", explanation:"Brittleness is the tendency to fracture suddenly with minimal plastic deformation. Ceramics are classic brittle materials — hard in compression but fracturing catastrophically under impact." },

  { id:38, topic:"Materials & Properties",
    question:"Which of the following is a thermosetting polymer?",
    options:["A. Polyethylene (PE)","B. Polypropylene (PP)","C. Nylon (PA)","D. Epoxy resin"],
    answer:"D", explanation:"Thermosetting polymers cure irreversibly — once set they cannot be remelted. Epoxy resin is a thermoset. PE, PP, and nylon are thermoplastics that can be re-formed with heat." },

  { id:39, topic:"Materials & Properties",
    question:"Carbon fibre reinforced polymer (CFRP) is valued in aerospace primarily because:",
    options:["A. It is cheaper than aluminium to source and process","B. It is simple to repair and weld in the field","C. It offers an exceptionally high strength-to-weight ratio","D. It is fully biodegradable at end of life"],
    answer:"C", explanation:"CFRP combines carbon fibre (high stiffness/strength) with a lightweight polymer matrix, yielding specific strength far superior to steel or aluminium — critical for reducing mass in aerospace." },

  { id:40, topic:"Materials & Properties",
    question:"Galvanising is applied to steel primarily to:",
    options:["A. Increase electrical conductivity","B. Harden the surface through heat treatment","C. Coat it with zinc, providing sacrificial corrosion protection","D. Reduce the component's weight"],
    answer:"C", explanation:"Galvanising applies zinc (typically by hot-dip). Zinc corrodes preferentially (sacrificially) before the steel, providing long-term rust protection." },

  { id:41, topic:"Materials & Properties",
    question:"A shape memory alloy (SMA) is distinctive because it:",
    options:["A. Returns to a pre-programmed shape when heated above a critical temperature after deformation","B. Conducts electricity better than standard metals","C. Changes colour permanently under ultraviolet light","D. Becomes dramatically stronger at very low temperatures"],
    answer:"A", explanation:"SMAs (e.g. nitinol) can be deformed at low temperatures and return to their original shape on heating above a transition temperature. Uses include medical stents and eyeglass frames." },

  { id:42, topic:"Materials & Properties",
    question:"Vacuum forming is best suited to which material category?",
    options:["A. Thermosetting polymers","B. Ferrous metals","C. Thermoplastic polymers","D. Ceramic composites"],
    answer:"C", explanation:"Vacuum forming heats a thermoplastic sheet until pliable, then draws it over a mould using vacuum. Only thermoplastics can be re-formed with heat; thermosets require different processes." },

  { id:43, topic:"Materials & Properties",
    question:"Tensile strength is defined as:",
    options:["A. Resistance to surface scratching","B. Maximum stress under compressive load","C. Ability to return to original shape after load removal","D. Maximum stress a material withstands when being stretched before failure"],
    answer:"D", explanation:"Tensile strength is the maximum stress under axial tension before fracture or failure, measured in megapascals (MPa)." },

  { id:44, topic:"Materials & Properties",
    question:"Hardness in materials science is quantified by:",
    options:["A. Energy absorbed before fracture under impact","B. Depth or area of indentation made by a standardised tool under a known force","C. Percentage elongation before fracture under tension","D. Maximum bending load before permanent deformation"],
    answer:"B", explanation:"Standardised indentation tests (Vickers, Brinell, Rockwell) measure the depth/size of an indent made by a hard indenter — indicating resistance to localised surface deformation." },

  { id:45, topic:"Materials & Properties",
    question:"Which material choice best reflects sustainability priorities?",
    options:["A. Selecting purely for aesthetic colour properties","B. Choosing the cheapest material regardless of origin","C. Selecting the strongest material without considering mass or lifecycle","D. Choosing a material from a rapidly renewable source with low environmental impact in extraction and processing"],
    answer:"D", explanation:"Sustainable material selection considers the full lifecycle: renewable sourcing, low-impact extraction, minimal processing energy, recyclability, and end-of-life management." },

  // ── MODELLING & PROTOTYPING ─────────────────────────────────────────────────
  { id:46, topic:"Modelling & Prototyping",
    question:"A designer creates a small-scale physical model of a building to show form and proportions. This is best described as:",
    options:["A. Mock-up","B. Virtual prototype","C. Scale model","D. Working prototype"],
    answer:"C", explanation:"A scale model is a physical representation at a reduced size, used to visualise form, proportion, and aesthetics — distinct from a mock-up (tests function) or working prototype (is functional)." },

  { id:47, topic:"Modelling & Prototyping",
    question:"The primary purpose of a mock-up in the design process is:",
    options:["A. To produce a final product ready for sale","B. To test the functionality, ergonomics, and usability of a design before full production","C. To present precise aesthetic detail using final materials","D. To calculate the exact manufacturing cost"],
    answer:"B", explanation:"A mock-up tests functional and ergonomic aspects, allowing problems to be identified and resolved early before expensive tooling or production commitments." },

  { id:48, topic:"Modelling & Prototyping",
    question:"Fused Deposition Modelling (FDM) is a type of:",
    options:["A. Subtractive manufacturing","B. Additive manufacturing","C. Casting process","D. Lamination joining process"],
    answer:"B", explanation:"FDM builds objects layer by layer by extruding molten thermoplastic — additive manufacturing; material is added progressively rather than removed." },

  { id:49, topic:"Modelling & Prototyping",
    question:"Which is an example of subtractive manufacturing?",
    options:["A. Selective laser sintering (SLS)","B. Stereolithography (SLA)","C. CNC milling","D. Fused deposition modelling (FDM)"],
    answer:"C", explanation:"CNC milling removes material from a solid block using rotating cutting tools — subtractive. SLS, SLA, and FDM are all additive (3D printing) variants." },

  { id:50, topic:"Modelling & Prototyping",
    question:"Why might a designer use iterative modelling during development?",
    options:["A. To jump from concept sketch directly to production tooling","B. To refine and improve a design through repeated cycles of making, testing, and evaluating","C. To reduce the total number of models built","D. To delay user testing until the final prototype is complete"],
    answer:"B", explanation:"Iterative modelling involves repeated design-make-test cycles. Each iteration incorporates improvements, progressively reducing risk before committing to production." },

  { id:51, topic:"Modelling & Prototyping",
    question:"CAD (Computer-Aided Design) is used primarily to:",
    options:["A. Manufacture final parts without further tooling","B. Automatically generate design specifications from a brief","C. Replace all physical modelling stages","D. Create precise 2D and 3D digital representations that can be modified, simulated, and communicated"],
    answer:"D", explanation:"CAD creates detailed, accurate digital models that can be rapidly modified, tested virtually (e.g. FEA stress analysis), and communicated to manufacturers." },

  { id:52, topic:"Modelling & Prototyping",
    question:"A designer produces a full-size foam model of a laptop to test how it feels in the hand. This is most accurately described as:",
    options:["A. A working prototype — represents full functionality","B. A scale model — produced at a different size","C. A foam mock-up — testing form and ergonomics without functional components","D. A virtual prototype — simulated in CAD software"],
    answer:"C", explanation:"A foam mock-up tests form, grip, and ergonomics at full size but without functional electronics — distinct from a scale model (different size) or working prototype (functional)." },

  { id:53, topic:"Modelling & Prototyping",
    question:"The primary advantage of virtual (digital) prototyping over physical prototyping is:",
    options:["A. Virtual models are always more accurate in every scenario","B. No specialist skills or software are needed","C. Simulations can test performance without consuming physical materials or production time","D. Virtual prototypes go directly to manufacturing with no further development"],
    answer:"C", explanation:"Digital simulation (FEA, CFD, thermal) allows performance evaluation on CAD models without physical materials, saving time and cost in early-stage design exploration." },

  { id:54, topic:"Modelling & Prototyping",
    question:"Laser cutting is best classified as:",
    options:["A. Additive — builds up material layer by layer","B. Formative — forces material into a mould","C. Subtractive — removes material by vaporising or melting it away","D. Joining — bonds two components together permanently"],
    answer:"C", explanation:"Laser cutting uses a focused beam to vaporise material away — a subtractive process that removes material to create a form or cut edge." },

  { id:55, topic:"Modelling & Prototyping",
    question:"A breadboard in electronics prototyping is used to:",
    options:["A. Test a final PCB under real operating conditions","B. Temporarily connect electronic components without soldering for rapid circuit testing","C. Print and scale circuit diagrams to component dimensions","D. Measure voltage drops across circuit components"],
    answer:"B", explanation:"A breadboard is a reusable, solderless platform allowing components to be quickly connected, tested, and repositioned — ideal for iterative circuit design." },

  { id:56, topic:"Modelling & Prototyping",
    question:"Which material is most suitable for quickly producing a concept model by hand?",
    options:["A. Mild steel bar stock","B. Glass-reinforced plastic (GRP/fibreglass)","C. High-density polystyrene foam","D. Carbon fibre composite requiring vacuum bagging"],
    answer:"C", explanation:"High-density foam is soft, lightweight, and rapidly shaped with hand tools or a hot wire — ideal for quick concept models exploring form and proportion." },

  { id:57, topic:"Modelling & Prototyping",
    question:"Which model type is most appropriate for testing a new car body's aerodynamic performance?",
    options:["A. A foam appearance mock-up built by hand","B. A scaled wind-tunnel model or virtual CFD simulation","C. A cardboard concept sketch rendered with markers","D. A fully working road-legal prototype"],
    answer:"B", explanation:"Aerodynamic testing requires precise quantitative airflow data. Scaled wind-tunnel models and CFD simulations provide accurate drag and lift measurements cost-effectively." },

  { id:58, topic:"Modelling & Prototyping",
    question:"'Tolerancing' in a CAD model refers to:",
    options:["A. The time schedule for the design phase","B. The maximum component count in a CAD assembly","C. The acceptable range of dimensional variation permitted during manufacture","D. The software's ability to handle complex surface geometry"],
    answer:"C", explanation:"Tolerancing defines permissible variation from a specified dimension. Tighter tolerances produce more accurate fits but require more precise (often more expensive) manufacturing." },

  { id:59, topic:"Modelling & Prototyping",
    question:"Rapid prototyping technologies are valued primarily because they:",
    options:["A. Produce finished, retail-ready products for immediate sale","B. Allow physical models to be produced directly from digital data quickly and at low cost, enabling rapid evaluation","C. Are the only method capable of producing curved organic forms","D. Permanently eliminate the need for design development"],
    answer:"B", explanation:"Rapid prototyping produces physical forms from CAD files in hours, allowing designers to evaluate form, fit, and function early and iterate quickly at relatively low cost." },

  { id:60, topic:"Modelling & Prototyping",
    question:"Using finite element analysis (FEA) to test how a bicycle frame responds to stress before building a prototype is an example of:",
    options:["A. Primary data collection through physical user testing","B. Subtractive prototype manufacturing","C. Virtual testing and digital simulation to evaluate structural performance without physical materials","D. Quality control of a finished production component"],
    answer:"C", explanation:"FEA predicts how a structure responds to forces, heat, or vibration by dividing it into a mesh of elements — enabling structural evaluation without manufacturing physical prototypes." },

  // ── RESOURCE MANAGEMENT & SUSTAINABILITY ───────────────────────────────────
  { id:61, topic:"Resource Management & Sustainability",
    question:"Which strategy sits at the top of the waste hierarchy (most preferred)?",
    options:["A. Recycle","B. Reuse","C. Reduce","D. Recover"],
    answer:"C", explanation:"The waste hierarchy: Reduce > Reuse > Recycle > Recover > Dispose. Reducing prevents waste from being created — always the most preferred approach." },

  { id:62, topic:"Resource Management & Sustainability",
    question:"End-of-pipe technology is less effective than cleaner production because it:",
    options:["A. Is too expensive for most manufacturers","B. Is reactive — treats pollution after it has already been created rather than preventing it","C. Only applies to heavy industry","D. Cannot remove CO₂ once released"],
    answer:"B", explanation:"End-of-pipe approaches deal with waste at the end of the production process. They do not address root causes and merely contain a problem that has already occurred." },

  { id:63, topic:"Resource Management & Sustainability",
    question:"Using waste fabric scraps from jeans production to create new tote bags is an example of:",
    options:["A. Downcycling","B. Upcycling","C. End-of-pipe processing","D. Biodegradation"],
    answer:"B", explanation:"Upcycling transforms waste materials into new products of equal or greater value. Using fabric scraps to create tote bags gives the material a purposeful new life." },

  { id:64, topic:"Resource Management & Sustainability",
    question:"The circular economy model differs from the linear economy primarily because it:",
    options:["A. Focuses exclusively on recycling plastic","B. Designs products and systems to keep materials in use as long as possible, eliminating waste","C. Encourages faster product replacement cycles","D. Relies entirely on government subsidies"],
    answer:"B", explanation:"The circular economy keeps products, components, and materials at their highest utility through design for longevity, reuse, remanufacture, and recycling — contrasting with linear take-make-dispose." },

  { id:65, topic:"Resource Management & Sustainability",
    question:"A product designed with a cradle-to-cradle (C2C) approach is best described as:",
    options:["A. Designed to be as cheap as possible","B. Carrying a very long commercial warranty","C. Manufactured and disposed of entirely within a local supply chain","D. One whose materials fully re-enter biological or technical cycles at end-of-life, producing zero waste"],
    answer:"D", explanation:"C2C ensures all materials safely re-enter either biological cycles (compostable) or technical cycles (recovered and reused indefinitely) — producing zero landfill waste." },

  { id:66, topic:"Resource Management & Sustainability",
    question:"Life Cycle Assessment (LCA) is a tool used to:",
    options:["A. Determine a product's retail price across its commercial life","B. Plan preventive maintenance for industrial machinery","C. Evaluate the environmental impacts of a product across all stages from raw material extraction to end-of-life disposal","D. Calculate factory output per shift"],
    answer:"C", explanation:"LCA evaluates all environmental inputs and outputs across a product's entire lifecycle — identifying hotspots and informing improvement priorities." },

  { id:67, topic:"Resource Management & Sustainability",
    question:"'Design for disassembly' (DfD) means:",
    options:["A. Products designed to self-destruct after a fixed period","B. Products whose components can be easily separated at end-of-life for reuse, repair, or material recovery","C. Products manufactured in modular sections solely to simplify transport","D. Reducing total component count to minimise assembly time"],
    answer:"B", explanation:"DfD ensures products can be efficiently taken apart at end-of-life so components and materials can be recovered, reused, or recycled — enabling circular material flows." },

  { id:68, topic:"Resource Management & Sustainability",
    question:"'Embodied energy' refers to:",
    options:["A. Electrical energy stored in a product's battery","B. Thermal energy passively stored in building masonry","C. The total energy consumed across all processes required to produce a material or product","D. Kinetic energy generated during a product's use phase"],
    answer:"C", explanation:"Embodied energy is the total energy input required to extract, process, manufacture, and transport a material or product — high-embodied-energy materials carry a larger manufacturing carbon footprint." },

  { id:69, topic:"Resource Management & Sustainability",
    question:"Bioplastics are considered more sustainable than petroleum-based plastics primarily because they:",
    options:["A. Are significantly stronger and more durable","B. Cost considerably less to manufacture","C. Are derived from renewable biological sources and may be compostable or biodegradable","D. Can conduct electricity, reducing the need for metal components"],
    answer:"C", explanation:"Bioplastics are made from renewable feedstocks (corn starch, sugarcane) rather than fossil fuels, reducing dependence on finite resources. Some are also compostable/biodegradable." },

  { id:70, topic:"Resource Management & Sustainability",
    question:"Extended Producer Responsibility (EPR) legislation requires manufacturers to:",
    options:["A. Extend warranty periods beyond five years","B. Take responsibility for the collection, recycling, or safe disposal of their products at end-of-life","C. Reduce retail prices by a fixed percentage each year","D. Source all materials from within the same country as their factory"],
    answer:"B", explanation:"EPR shifts end-of-life waste management responsibility from consumers to producers, incentivising manufacturers to design products that are easier to recycle and contain fewer hazardous substances." },

  { id:71, topic:"Resource Management & Sustainability",
    question:"Which is an example of downcycling?",
    options:["A. Melting aluminium cans back into new cans of equal purity","B. Repairing and reselling a second-hand bicycle in its original form","C. Shredding used cotton clothing into lower-grade industrial insulation padding","D. Disassembling a laptop to directly reuse its rare earth magnets"],
    answer:"C", explanation:"Downcycling converts a material into a lower-value product. Shredding clothing into insulation degrades quality — unlike true recycling (same quality) or upcycling (higher value)." },

  { id:72, topic:"Resource Management & Sustainability",
    question:"The 'triple bottom line' (TBL) framework considers:",
    options:["A. Three sequential manufacturing stages","B. Three tiers of product quality","C. Three alternative production routes","D. Environmental impact, social responsibility, and economic performance as equal measures of success"],
    answer:"D", explanation:"TBL (People, Planet, Profit) expands reporting beyond financial metrics to include social wellbeing and environmental performance." },

  { id:73, topic:"Resource Management & Sustainability",
    question:"'Planned obsolescence' as a design strategy involves:",
    options:["A. Planning a product's lifecycle to maximise recyclability","B. Intentionally limiting a product's functional or perceived lifespan to encourage repeat purchases","C. Scheduling preventive maintenance intervals","D. Designing products for incremental upgrades to avoid replacement"],
    answer:"B", explanation:"Planned obsolescence deliberately shortens a product's lifespan — through material degradation, software lock-out, or changing aesthetics — to drive repeat purchases at the cost of sustainability." },

  { id:74, topic:"Resource Management & Sustainability",
    question:"Biomimicry as a design approach involves:",
    options:["A. Using living tissues directly as structural materials","B. Growing products from genetically modified organisms","C. Studying and replicating strategies, structures, and processes found in nature to solve human design problems","D. Using biological decomposition to break down products at end-of-life"],
    answer:"C", explanation:"Biomimicry draws on natural evolution — examples include Velcro (burdock burrs), self-cleaning surfaces (lotus leaf), and wind turbine blades modelled on humpback whale fins." },

  { id:75, topic:"Resource Management & Sustainability",
    question:"Waste mitigation in product design means:",
    options:["A. Burning waste in an incinerator to generate heat energy","B. Designing systems and products to reduce the amount of waste generated throughout the product lifecycle","C. Sorting waste after production for separate disposal streams","D. Burying inert waste in lined landfill sites"],
    answer:"B", explanation:"Waste mitigation focuses on preventing or minimising waste generation at the design stage — through material efficiency, design for longevity, and reduced packaging — rather than managing waste after it's created." },

  // ── CLASSIC DESIGN ───────────────────────────────────────────────────────────
  // (questions focused on design principles, semantics, aesthetics — NOT art movement history)
  { id:76, topic:"Classic Design",
    question:"A classic design is most accurately described as one that:",
    options:["A. Was produced in the highest volume of any product of its era","B. Was awarded a major design prize within five years of launch","C. Has transcended its era to remain relevant, desirable, and influential across generations","D. Has remained in completely unchanged production for at least 100 years"],
    answer:"C", explanation:"A classic design transcends the moment of its creation. Its combination of functional excellence, aesthetic resolution, and cultural resonance keeps it relevant and influential long after its debut." },

  { id:77, topic:"Classic Design",
    question:"Retro-styling in a modern product is used primarily to:",
    options:["A. Reduce manufacturing costs by reusing old tooling","B. Meet safety regulations more easily","C. Appeal only to elderly consumers","D. Evoke nostalgia and associate the product with heritage, quality, and a beloved era"],
    answer:"D", explanation:"Retro-styling borrows visual cues from a past era to evoke nostalgia and connotations of quality or craftsmanship, creating emotional connections that drive purchasing decisions." },

  { id:78, topic:"Classic Design",
    question:"Dieter Rams' principle 'Good design is as little design as possible' advocates for:",
    options:["A. Products being physically as small as possible","B. Using the minimum number of colours in a product","C. Reducing manufacturing costs through fewer components","D. Stripping a design to its essential elements — removing anything that does not serve the user"],
    answer:"D", explanation:"This principle advocates restraint and honesty. Products should contain only purposeful elements; superfluous features or decoration are eliminated so that what remains is purely functional." },

  { id:79, topic:"Classic Design",
    question:"Dieter Rams' principle 'Good design is honest' means a product should:",
    options:["A. Be sold at a price that accurately reflects its manufacturing cost","B. Not make a product appear more innovative, powerful, or valuable than it actually is","C. Be designed by the same engineer who manufactures it","D. Be truthful in advertising claims by law"],
    answer:"B", explanation:"'Good design is honest' means a product must not misrepresent its capabilities, value, or innovation through styling. The design should be an accurate expression of what the product actually does." },

  { id:80, topic:"Classic Design",
    question:"Product semantics refers to:",
    options:["A. The technical instruction manual provided with a product","B. The legal language used in a product's warranty documentation","C. How a product's form, colour, and texture communicate its function and method of use intuitively to the user","D. The study of manufacturing processes used to produce a product"],
    answer:"C", explanation:"Product semantics examines how visual and tactile qualities communicate meaning. A well-shaped handle that says 'grip here' without words has strong semantic clarity." },

  { id:81, topic:"Classic Design",
    question:"A door handle shaped so that it naturally communicates 'push here' or 'pull here' without instructions is an example of:",
    options:["A. Strong product semantics — the form communicates its function","B. Inclusive design — it accommodates users of all abilities","C. Ergonomic optimisation — it is sized for the 50th percentile","D. Sustainable design — it requires no printed instruction materials"],
    answer:"A", explanation:"When a product's physical form directly communicates how it should be used, it demonstrates strong product semantics (or affordance). Good semantic design reduces errors and the need for instruction." },

  { id:82, topic:"Classic Design",
    question:"The Coca-Cola contour bottle is a classic of brand identity design because:",
    options:["A. It was the first bottle ever mass-produced using automated machinery","B. It has been completely redesigned every decade to stay contemporary","C. Its distinctive silhouette communicates the brand without a label — the form itself is the brand identity","D. It was originally designed as an early example of sustainable packaging"],
    answer:"C", explanation:"The contour bottle's unique shape is recognisable even in fragments or silhouette. The physical form acts as a trademark — a landmark example of design embedding brand identity." },

  { id:83, topic:"Classic Design",
    question:"The concept of 'design language' in product design refers to:",
    options:["A. The written brief and specification used at the start of a design project","B. A consistent visual vocabulary — shared forms, proportions, and details — that creates family resemblance across a range of products from one brand","C. The way technical drawings communicate dimensions to the manufacturer","D. The language used in patent applications to describe a new product's form"],
    answer:"B", explanation:"A design language is a consistent set of aesthetic principles — shapes, proportions, surfaces, and details — applied across a product range so all products are instantly recognisable as belonging to the same family." },

  { id:84, topic:"Classic Design",
    question:"Which statement best describes the relationship between aesthetics and function in classic design?",
    options:["A. Classic designs always prioritise aesthetic appeal over function","B. Classic designs always prioritise function and deliberately suppress aesthetic appeal","C. In the best classic designs, aesthetics and function are inseparable — the form is beautiful because it perfectly expresses its function","D. Aesthetics and function are entirely unrelated considerations in product design"],
    answer:"C", explanation:"The most enduring classic designs achieve a synthesis where aesthetic and functional qualities reinforce each other. The form is beautiful precisely because it perfectly, honestly expresses what the product does." },

  { id:85, topic:"Classic Design",
    question:"A product's 'emotional durability' means that it:",
    options:["A. Is manufactured from materials that resist physical wear over many years","B. Creates a lasting emotional bond with its user, reducing the desire to replace it even when functionally superseded","C. Passes a standardised durability test under simulated emotional stress conditions","D. Is designed to withstand use by children, who handle products less carefully than adults"],
    answer:"B", explanation:"Emotional durability (a sustainability-linked concept) means a product creates such a strong emotional connection that users want to keep it — resisting throwaway culture and extending product lifespan." },

  { id:86, topic:"Classic Design",
    question:"Semiotics in design is the study of:",
    options:["A. Efficient manufacturing processes and production scheduling","B. Signs, symbols, and visual language that communicate meaning and cultural associations to users","C. Quantitative measurement of user satisfaction with aesthetics","D. Digital tools for applying visual effects in product rendering"],
    answer:"B", explanation:"Semiotics examines how products communicate meaning through visual language — colour, form, branding, and cultural associations — influencing how users perceive and respond to products." },

  { id:87, topic:"Classic Design",
    question:"Which of the following is a characteristic shared by most iconic classic designs?",
    options:["A. They were the most expensive products available in their market segment","B. They were designed by a committee of engineers rather than an individual designer","C. They solve a problem with clarity and elegance, using exactly what is needed and nothing more","D. They are made from materials that were entirely new and unavailable before their launch"],
    answer:"C", explanation:"Iconic classic designs share a quality of clarity and elegance — they solve a problem with precisely the right form and materials, without excess. This honesty and resolution is central to their longevity." },

  { id:88, topic:"Classic Design",
    question:"Dieter Rams stated that 'Good design is long-lasting'. In the context of product design, this primarily means:",
    options:["A. The product must be manufactured from the most durable and hard-wearing materials available","B. The product must be given the longest possible warranty by the manufacturer","C. The design avoids being fashionable and therefore never appears dated, remaining relevant across time","D. The product must be capable of operating for at least 20 years without maintenance"],
    answer:"C", explanation:"'Long-lasting' for Rams means aesthetic longevity — not following fashion trends so the product never looks dated. The Braun shaver's timeless form remains credible today; a 1980s trend-led product does not." },

  { id:89, topic:"Classic Design",
    question:"When a product's styling intentionally references a previous era to appeal to consumers' nostalgia, this is known as:",
    options:["A. Vernacular design","B. Retro-styling","C. Inclusive design","D. Semantic styling"],
    answer:"B", explanation:"Retro-styling deliberately uses design cues from a past era — shapes, colours, details — to evoke nostalgia. Brands use it to borrow heritage, authenticity, and emotional associations from a beloved period." },

  { id:90, topic:"Classic Design",
    question:"Dieter Rams articulated ten principles of good design. Which of the following is one of his ten principles?",
    options:["A. Good design is always the most expensive solution","B. Good design is environmentally friendly","C. Good design is always produced in limited quantities","D. Good design is only achieved through computerised design tools"],
    answer:"B", explanation:"'Good design is environmentally friendly' is one of Rams' ten principles — anticipating sustainable design decades before it became mainstream. It addresses pollution, material efficiency, and product longevity." },

  // ── INTELLECTUAL PROPERTY ───────────────────────────────────────────────────
  { id:91, topic:"Intellectual Property",
    question:"A company develops a new manufacturing process and wants to prevent competitors using it for 20 years. Which IP protection is most appropriate?",
    options:["A. Trademark","B. Copyright","C. Patent","D. Registered design"],
    answer:"C", explanation:"A patent protects new inventions — including processes — for up to 20 years, granting exclusive rights to use, manufacture, or sell the invention." },

  { id:92, topic:"Intellectual Property",
    question:"Copyright differs from a patent because copyright:",
    options:["A. Requires formal registration before it applies","B. Arises automatically when an original creative work is produced and protects expression, not functional inventions","C. Lasts only five years","D. Only applies to physical objects, not digital content"],
    answer:"B", explanation:"Copyright arises automatically on creation of an original work. Unlike patents, no registration is needed. It protects creative expression rather than functional inventions." },

  { id:93, topic:"Intellectual Property",
    question:"A company registers its distinctive logo to prevent competitors using a confusingly similar mark. This is an example of:",
    options:["A. Patent registration","B. Copyright","C. Trade secret","D. Trademark registration"],
    answer:"D", explanation:"A trademark protects signs, logos, words, or symbols that distinguish a company's goods. Registered trademarks grant exclusive commercial use of that mark." },

  { id:94, topic:"Intellectual Property",
    question:"A fashion designer creates a unique woven pattern. The most suitable IP protection for this aesthetic feature is:",
    options:["A. Patent — protecting the functional weave construction","B. Trade secret — keeping the process confidential","C. Registered design or copyright — protecting the aesthetic visual appearance","D. Trademark — protecting the brand name used to sell the fabric"],
    answer:"C", explanation:"Registered design rights protect the visual/aesthetic appearance of products — patterns, shapes, ornamentation. Copyright also protects original artistic works like fabric prints and patterns." },

  { id:95, topic:"Intellectual Property",
    question:"Open-source software licensing means the source code is:",
    options:["A. Freely available for anyone to use, modify, and distribute under specific licence conditions","B. Owned by the government for approved organisations only","C. Available for commercial purchase at any price","D. Restricted to non-profit organisations and educational institutions"],
    answer:"A", explanation:"Open-source licences grant users rights to access, modify, and redistribute source code — often requiring derivative works to be shared under the same terms (copyleft)." },

  { id:96, topic:"Intellectual Property",
    question:"How long does a standard patent typically last from its filing date?",
    options:["A. 5 years","B. 10 years","C. 20 years","D. 50 years"],
    answer:"C", explanation:"A standard patent provides protection for up to 20 years from the filing date. After expiry, the invention enters the public domain and can be freely used by others." },

  { id:97, topic:"Intellectual Property",
    question:"Which of the following could NOT be protected by a patent?",
    options:["A. A new mechanical process for manufacturing composite panels","B. A novel chemical compound for medical use","C. A mathematical formula or abstract theoretical concept","D. A new electromechanical device for opening sliding doors automatically"],
    answer:"C", explanation:"Abstract ideas, mathematical formulae, and laws of nature cannot be patented. Patents require a novel, non-obvious, industrially applicable invention — not theoretical concepts." },

  { id:98, topic:"Intellectual Property",
    question:"A company licenses its patented technology to a foreign manufacturer. The primary benefit to the patent holder is:",
    options:["A. The patent is automatically extended for a further 20 years","B. The licensor receives royalty payments while retaining full ownership of the IP","C. The licensor permanently transfers all IP rights to the licensee","D. The licensor gains reciprocal rights to all of the licensee's technology"],
    answer:"B", explanation:"Licensing grants usage rights to another party in exchange for royalties, generating revenue while the patent holder retains full IP ownership." },

  { id:99, topic:"Intellectual Property",
    question:"Design rights protect which aspect of a product?",
    options:["A. How the product functions — its technical mechanism","B. The brand name and logo used to sell it","C. The raw materials and supply chain used in manufacture","D. The visual and aesthetic appearance — shape, configuration, pattern, and ornamentation"],
    answer:"D", explanation:"Design rights protect the external visual appearance of a product. Function is covered by patents; brand identity by trademarks; creative expression by copyright. Design rights cover how it looks, not how it works." },

  { id:100, topic:"Intellectual Property",
    question:"The Coca-Cola recipe is an example of which type of intellectual property?",
    options:["A. A registered trademark","B. A trade secret — confidential information kept secret rather than registered","C. A patent covering the chemical composition","D. Copyright applied to the written recipe document"],
    answer:"B", explanation:"A trade secret is protected by confidentiality, not registration. The Coca-Cola formula was never patented, because patent protection would have required public disclosure." },

  { id:101, topic:"Intellectual Property",
    question:"Copyright protection in most jurisdictions lasts for:",
    options:["A. 20 years from creation","B. The lifetime of the creator only","C. The life of the creator plus 70 years","D. 10 years, renewable on payment of annual fees"],
    answer:"C", explanation:"In most jurisdictions (UK, EU, US) copyright lasts for the life of the creator plus 70 years. After this, works enter the public domain and can be freely reproduced." },

  { id:102, topic:"Intellectual Property",
    question:"Passing off is most closely related to:",
    options:["A. Patent law — protecting new inventions","B. Copyright — preventing reproduction of creative works","C. Trademark law — it occurs when a business misrepresents its goods as those of another, damaging goodwill","D. Design rights — protecting visual appearance from imitation"],
    answer:"C", explanation:"Passing off (a common law tort) occurs when a business misrepresents its products as those of another, exploiting established goodwill. It provides trademark-like protection even without a registered mark." },

  { id:103, topic:"Intellectual Property",
    question:"The Madrid System is an international framework for:",
    options:["A. Filing patents in multiple countries through a single procedure","B. Resolving IP disputes between nations through arbitration","C. Granting registered design rights across all EU member states","D. Registering trademarks in multiple countries through a single international application"],
    answer:"D", explanation:"The Madrid System (WIPO) allows trademark holders to seek protection in 130+ countries via a single application — simplifying global trademark management." },

  { id:104, topic:"Intellectual Property",
    question:"Which action constitutes copyright infringement?",
    options:["A. Describing a novel's plot in your own words in a review","B. Reproducing and commercially distributing a designer's original poster artwork without permission","C. Designing a product inspired by a historical style without copying specific works","D. Manufacturing a product whose patent has expired"],
    answer:"B", explanation:"Copyright infringement occurs when copyrighted material is reproduced, distributed, or adapted without the rights holder's permission. Describing, being inspired by, or using expired IP is generally permissible." },

  { id:105, topic:"Intellectual Property",
    question:"A utility model ('petty patent') differs from a full patent primarily in that it:",
    options:["A. Provides stronger, 50-year protection","B. Protects brand identity rather than inventions","C. Offers shorter-term, lower-cost protection for incremental innovations with less rigorous examination","D. Is only available for software products"],
    answer:"C", explanation:"Utility models provide shorter-term protection (6–10 years) for incremental innovations, with a lower inventiveness threshold and faster, cheaper registration than full patents." },

  // ── ELECTRONICS & SMART PRODUCTS ───────────────────────────────────────────
  { id:106, topic:"Electronics & Smart Products",
    question:"The Internet of Things (IoT) refers to:",
    options:["A. A new type of high-speed fibre-optic internet connection","B. A network of physical devices embedded with sensors and connectivity to collect and exchange data","C. Software used exclusively for manufacturing robotics","D. A platform for streaming digital media content"],
    answer:"B", explanation:"The IoT describes a system of interconnected physical objects embedded with sensors, software, and communication hardware — enabling remote monitoring, control, and automation." },

  { id:107, topic:"Electronics & Smart Products",
    question:"A smart thermostat that learns a household's schedule and adjusts heating automatically is an example of:",
    options:["A. Open-loop passive control with no feedback","B. End-of-pipe environmental technology","C. Adaptive/intelligent technology that modifies behaviour based on collected data over time","D. Analogue feedback control using a bimetallic strip"],
    answer:"C", explanation:"A smart thermostat uses machine learning to adapt to user behaviour autonomously — intelligent adaptive technology that continuously updates its model from usage patterns." },

  { id:108, topic:"Electronics & Smart Products",
    question:"Which is a significant disadvantage of IoT-connected home devices?",
    options:["A. They cannot be controlled remotely","B. They must be connected by ethernet cables to function","C. They require structural modification to the building","D. They raise privacy and security concerns through continuous personal data collection and transmission"],
    answer:"D", explanation:"IoT devices continuously collect personal usage data and transmit it over networks, creating real risks: data misuse by manufacturers, hacking vulnerabilities, and unauthorised surveillance." },

  { id:109, topic:"Electronics & Smart Products",
    question:"A PCB (Printed Circuit Board) serves primarily to:",
    options:["A. Store electrical charge for release during peak demand","B. Convert AC current to DC for components","C. Mechanically support and electrically connect electronic components via copper traces","D. Amplify low-level audio signals"],
    answer:"C", explanation:"A PCB provides mechanical support and electrical interconnections (copper tracks/traces) for electronic components, enabling compact, reliable, and reproducible circuit assemblies." },

  { id:110, topic:"Electronics & Smart Products",
    question:"A sensor in an electronic product is a component that:",
    options:["A. Stores and releases electrical charge","B. Detects a physical stimulus and converts it into an electrical signal for processing","C. Increases voltage to the required operating level","D. Displays output information to the user"],
    answer:"B", explanation:"A sensor detects or measures a physical quantity (temperature, light, pressure, motion) and converts it into an electrical signal that a microcontroller or circuit can process and act on." },

  { id:111, topic:"Electronics & Smart Products",
    question:"A microcontroller differs from a standalone microprocessor because a microcontroller:",
    options:["A. Is exclusively used in personal computers and servers","B. Integrates a processor, memory, and I/O peripherals on a single chip for embedded control tasks","C. Is significantly more powerful and processes more instructions per second","D. Can only handle analogue signals"],
    answer:"B", explanation:"A microcontroller integrates CPU, RAM, flash memory, and I/O on one chip — designed for dedicated embedded tasks. A microprocessor is a standalone CPU requiring external support components." },

  { id:112, topic:"Electronics & Smart Products",
    question:"In a basic circuit, a resistor is used to:",
    options:["A. Store and release electrical charge","B. Allow current to flow in one direction only","C. Limit and control the flow of electrical current","D. Convert light energy into electrical current"],
    answer:"C", explanation:"A resistor opposes the flow of electrical current, controlling current levels and voltage distribution throughout a circuit — following Ohm's Law: V = IR." },

  { id:113, topic:"Electronics & Smart Products",
    question:"A capacitor in an electronic circuit primarily:",
    options:["A. Limits current flow in a specific direction","B. Converts mechanical vibration into an electrical signal","C. Stores electrical charge temporarily and releases it when required","D. Amplifies small electrical signals to a usable power level"],
    answer:"C", explanation:"A capacitor stores electrical energy in the electric field between two conductive plates — charging when voltage is applied and discharging into the circuit when needed." },

  { id:114, topic:"Electronics & Smart Products",
    question:"An actuator in an electronic system:",
    options:["A. Detects physical changes and converts them to electrical signals","B. Processes and stores digital instructions","C. Converts electrical signals into physical outputs — movement, sound, heat, or light","D. Regulates and stabilises voltage across the circuit"],
    answer:"C", explanation:"An actuator is an output transducer — it converts a control signal into a physical action. Examples include motors (movement), speakers (sound), LEDs (light), and heating elements." },

  { id:115, topic:"Electronics & Smart Products",
    question:"Bluetooth technology is primarily designed for:",
    options:["A. Long-range internet data transmission across cities","B. Short-range wireless data communication between devices, typically within 10 metres","C. GPS satellite positioning and navigation","D. Encrypted satellite communication between military systems"],
    answer:"B", explanation:"Bluetooth is a short-range wireless standard (2.4 GHz) for low-power data exchange between nearby devices — headphones, keyboards, smartwatches, and speakers." },

  { id:116, topic:"Electronics & Smart Products",
    question:"A diode's function in an electronic circuit is to:",
    options:["A. Store and release electrical charge based on circuit voltage","B. Allow current to flow in one direction only, blocking reverse current","C. Amplify a weak input signal","D. Convert AC mains voltage to a stable DC supply"],
    answer:"B", explanation:"A diode conducts current primarily in one direction (forward bias) and blocks reverse current — used in rectifiers, protection circuits, and logic gates." },

  { id:117, topic:"Electronics & Smart Products",
    question:"Human-Computer Interaction (HCI) design focuses primarily on:",
    options:["A. Increasing the raw processing speed of computer hardware","B. Optimising the interface between users and computing systems for usability, efficiency, and satisfaction","C. Reducing electrical energy consumption of data centres","D. Protecting computer systems from malicious software"],
    answer:"B", explanation:"HCI (applied as UX/UI design) studies how people interact with computers, aiming to design interfaces that are intuitive, learnable, efficient, and enjoyable." },

  { id:118, topic:"Electronics & Smart Products",
    question:"Wearable technology such as a fitness tracker is distinctive because it:",
    options:["A. Is used exclusively in industrial automation","B. Requires a permanent wired connection to a base station","C. Embeds sensors, processors, and wireless connectivity into products designed to be worn on the body","D. Only functions as an input device with no output to the user"],
    answer:"C", explanation:"Wearable technology integrates electronics into wearable products. Fitness trackers monitor heart rate, activity, and sleep, communicating data wirelessly to smartphones." },

  { id:119, topic:"Electronics & Smart Products",
    question:"An LDR (Light-Dependent Resistor) is a component whose resistance:",
    options:["A. Increases proportionally with rising temperature","B. Remains fixed regardless of environmental conditions","C. Decreases as light intensity increases","D. Increases when current flows in the forward direction"],
    answer:"C", explanation:"An LDR's resistance decreases as light intensity increases and rises in darkness — used as a light sensor in automatic lighting systems and cameras." },

  { id:120, topic:"Electronics & Smart Products",
    question:"Which is an example of a closed-loop (feedback) control system?",
    options:["A. A fixed-speed fan with no automatic adjustment","B. A washing machine running the same programme regardless of load","C. A room thermostat that measures temperature and adjusts heating to maintain a target","D. A light switch with no sensing capability"],
    answer:"C", explanation:"A closed-loop system uses feedback (the measured output) to automatically adjust inputs. A thermostat continuously compares actual temperature to the target — the classic feedback control example." },

  // ── ENERGY & POWER ──────────────────────────────────────────────────────────
  { id:121, topic:"Energy & Power",
    question:"Which energy source is classified as renewable?",
    options:["A. Natural gas","B. Coal","C. Nuclear fission","D. Solar photovoltaic"],
    answer:"C", explanation:"Solar PV converts sunlight — a continuously replenished resource — directly into electricity. Natural gas, coal, and nuclear fission rely on finite fuel sources." },

  { id:122, topic:"Energy & Power",
    question:"An electric motor converting electrical energy to kinetic energy demonstrates:",
    options:["A. The conservation of mass","B. Energy conversion from one form to another, consistent with the first law of thermodynamics","C. The creation of energy from mechanical motion","D. Thermal conduction through a solid medium"],
    answer:"B", explanation:"The first law of thermodynamics states energy cannot be created or destroyed — only converted. An electric motor converts electrical to kinetic energy, always with some losses as heat." },

  { id:123, topic:"Energy & Power",
    question:"LED lighting is preferred over incandescent bulbs in sustainable design primarily because:",
    options:["A. LEDs produce a warmer colour temperature for domestic use","B. LEDs convert a far higher proportion of electrical energy into light, reducing energy waste as heat","C. LED bulbs are significantly cheaper to manufacture","D. Incandescent bulbs contain toxic argon gas that is hazardous to dispose of"],
    answer:"B", explanation:"LEDs have luminous efficacy up to 200+ lm/W; incandescent bulbs waste ~95% of energy as heat. LEDs' higher efficiency dramatically reduces electricity consumption for equivalent light output." },

  { id:124, topic:"Energy & Power",
    question:"Passive solar design in architecture aims to:",
    options:["A. Install photovoltaic panels to generate electricity","B. Harness solar energy through building orientation, thermal mass, glazing, and insulation without mechanical systems","C. Reduce all sunlight entering the building to minimise overheating","D. Generate hot water using rooftop solar thermal collectors"],
    answer:"B", explanation:"Passive solar design uses the building's own structure to naturally regulate temperature — orientation maximises winter sun; thermal mass stores heat; insulation minimises losses. No active mechanical systems required." },

  { id:125, topic:"Energy & Power",
    question:"Energy efficiency is correctly calculated as:",
    options:["A. (Total energy input ÷ Useful output) × 100%","B. (Useful energy output ÷ Total energy input) × 100%","C. (Energy wasted ÷ Useful output) × 100%","D. (Total input − Energy wasted) ÷ Energy wasted × 100%"],
    answer:"B", explanation:"Efficiency = (Useful output ÷ Total input) × 100%. Higher percentage means less waste. No real device achieves 100% due to energy losses — typically as heat through friction or resistance." },

  { id:126, topic:"Energy & Power",
    question:"Which energy conversion occurs in a photovoltaic (PV) solar panel?",
    options:["A. Chemical energy → Electrical energy","B. Thermal energy → Kinetic energy","C. Light (radiant) energy → Electrical energy","D. Mechanical energy → Electrical energy"],
    answer:"C", explanation:"Photovoltaic cells use the photovoltaic effect to convert photons from light directly into electrical energy (DC) via the semiconductor properties of silicon." },

  { id:127, topic:"Energy & Power",
    question:"A wind turbine converts:",
    options:["A. Solar radiation → Electrical energy directly","B. Kinetic energy of moving air → Electrical energy via a generator","C. Chemical energy in atmospheric gases → Mechanical energy","D. Tidal potential energy → Rotational kinetic energy"],
    answer:"B", explanation:"A wind turbine captures kinetic energy from moving air using rotor blades. The rotating shaft drives a generator, converting kinetic (mechanical) energy into electrical energy." },

  { id:128, topic:"Energy & Power",
    question:"A heat pump achieves efficiencies greater than 100% (COP > 1) because:",
    options:["A. It generates heat by burning a renewable hydrogen fuel","B. It defies the laws of thermodynamics at low temperatures","C. It moves existing thermal energy from a cool source to a warm destination rather than generating heat from nothing","D. It stores surplus electrical energy in batteries during off-peak periods"],
    answer:"C", explanation:"A heat pump uses a small amount of electrical work to transfer (pump) heat from a cool environment to a warmer space. Because it moves rather than creates heat, its COP typically exceeds 3:1." },

  { id:129, topic:"Energy & Power",
    question:"A product's carbon footprint includes:",
    options:["A. Only CO₂ emitted during the use phase by the consumer","B. Only emissions from transportation and logistics","C. The total greenhouse gas emissions across the entire lifecycle, expressed as CO₂ equivalent","D. Only manufacturing emissions, excluding use and disposal"],
    answer:"C", explanation:"A carbon footprint encompasses all lifecycle greenhouse gas emissions — extraction, manufacturing, distribution, use, and end-of-life — expressed as CO₂ equivalent (CO₂e)." },

  { id:130, topic:"Energy & Power",
    question:"A hydrogen fuel cell is best described as:",
    options:["A. A rechargeable lithium-ion battery optimised for high energy density","B. An electrochemical device that converts hydrogen and oxygen directly into electricity, producing only water as a by-product","C. A pressurised tank storing compressed hydrogen for direct combustion","D. A small nuclear fission reactor for distributed power generation"],
    answer:"B", explanation:"A fuel cell generates electricity through an electrochemical reaction between hydrogen and oxygen, producing water and heat as by-products. Unlike batteries, fuel cells require a continuous hydrogen supply." },

  { id:131, topic:"Energy & Power",
    question:"Energy harvesting in product design refers to:",
    options:["A. The extraction of fossil fuels from geological deposits","B. Using large offshore wind farms to supply power to a national grid","C. Capturing small ambient energy sources — vibration, heat differentials, or light — to power low-energy devices without batteries","D. Storing surplus solar energy in large lithium battery arrays"],
    answer:"C", explanation:"Energy harvesting captures ambient energy (piezoelectric vibration, thermoelectric gradients, photovoltaics) to power small electronics like wireless sensors and wearables without traditional batteries." },

  { id:132, topic:"Energy & Power",
    question:"Building insulation is primarily an example of which energy principle?",
    options:["A. Energy generation — producing usable energy from a renewable resource","B. Energy conversion — changing energy from one form to another","C. Energy conservation — reducing wasteful heat transfer to lower heating system demand","D. Energy harvesting — capturing ambient thermal energy from the environment"],
    answer:"C", explanation:"Insulation reduces heat transfer through walls, roofs, and floors, retaining thermal energy and reducing the fuel needed to maintain comfortable temperature — a classic energy conservation strategy." },

  { id:133, topic:"Energy & Power",
    question:"Geothermal energy is derived from:",
    options:["A. Tidal water movement driven by lunar gravity","B. Biomass combustion of agricultural and forest waste","C. Heat energy originating from the Earth's interior, generated by radioactive decay and residual formation heat","D. Potential energy of water stored in elevated reservoirs"],
    answer:"C", explanation:"Geothermal energy taps the Earth's internal heat, originating from radioactive decay and residual planetary formation heat — used for electricity generation and direct heating in geothermally active regions." },

  { id:134, topic:"Energy & Power",
    question:"Smart grid technology improves energy system efficiency primarily by:",
    options:["A. Replacing all fossil fuel power stations with nuclear reactors","B. Using digital communication and automation to balance supply and demand across the electricity network in real time","C. Mandating solar panels on all residential properties","D. Converting all vehicles to hydrogen fuel cells simultaneously"],
    answer:"B", explanation:"A smart grid uses sensors, digital communication, and automation to monitor and dynamically manage electricity flow — integrating renewables, responding to demand fluctuations, and reducing transmission losses." },

  { id:135, topic:"Energy & Power",
    question:"Which fossil fuel has the highest CO₂ emissions per unit of energy produced?",
    options:["A. Natural gas (~490g CO₂/kWh)","B. Oil (~650g CO₂/kWh)","C. Coal (~820g CO₂/kWh)","D. Liquefied petroleum gas / LPG (~550g CO₂/kWh)"],
    answer:"C", explanation:"Coal has the highest carbon intensity of all fossil fuels — ~820g CO₂/kWh — due to its high carbon content and lower calorific value. Replacing coal is the largest single lever in decarbonisation." },

// 90 new Paper 1 questions — IDs 136–225
// Answer distribution: ~22–23 per letter (A/B/C/D)
// All options designed with similar character lengths to eliminate longest-answer bias

// ─── HUMAN FACTORS & ERGONOMICS  (IDs 136–145)  A:3 B:2 C:3 D:2 ───

  { id:136, topic:"Human Factors & Ergonomics",
    question:"Which scenario best illustrates the use of dynamic anthropometric data?",
    options:["A. Choosing door-handle height using standing eye-level measurements","B. Setting shelf depth using maximum forward arm reach while seated","C. Selecting seat padding thickness from published comfort tables","D. Specifying corridor width from shoulder-breadth population data"],
    answer:"B", explanation:"Dynamic anthropometric data captures the body in motion. Reaching forward from a seated position involves movement, making it dynamic rather than a static resting measurement." },

  { id:137, topic:"Human Factors & Ergonomics",
    question:"A poorly lit factory floor causes repeated operator errors. Which ergonomics branch does this primarily address?",
    options:["A. Cognitive ergonomics — poor lighting disrupts decision-making speed","B. Physiological ergonomics — lighting causes cumulative eye-muscle strain","C. Environmental ergonomics — workplace conditions affect human performance","D. Anthropometric ergonomics — illumination levels relate to visual reach"],
    answer:"C", explanation:"Environmental ergonomics addresses physical workplace conditions — lighting, temperature, noise — that influence performance and wellbeing. Inadequate illumination is a classic environmental ergonomic failure." },

  { id:138, topic:"Human Factors & Ergonomics",
    question:"Designing a smartphone for comfortable one-handed use requires prioritising which measurement?",
    options:["A. Standing hip breadth from standard adult population databases","B. Seated shoulder height taken from occupational health datasets","C. Hand breadth and thumb reach from a representative user sample","D. Foot length extrapolated from footwear industry size standards"],
    answer:"C", explanation:"One-handed phone use depends on hand breadth (grip) and thumb reach (screen access). These are the relevant dynamic anthropometric dimensions for this specific interaction." },

  { id:139, topic:"Human Factors & Ergonomics",
    question:"The concept of 'affordance' in product design refers to:",
    options:["A. Cost reductions achieved by simplifying a product's internal components","B. The degree to which a product's form communicates its correct use","C. Material durability expressed as mean time between product failures","D. The training hours required before a user can operate a product safely"],
    answer:"D", explanation:"Affordance describes perceived properties that signal how an object should be used. A door handle affords pulling; a flat plate affords pushing. Good affordance reduces user error." },

  { id:140, topic:"Human Factors & Ergonomics",
    question:"Colour-coded warning lights on a hospital monitoring device are an example of:",
    options:["A. Anthropometric design — dimensions are matched to the operator's body","B. Physiological ergonomics — the body's stress response is being managed","C. Sensory ergonomics — visual cues are used to reduce cognitive load","D. Inclusive design — the device accommodates users with motor impairments"],
    answer:"C", explanation:"Sensory ergonomics addresses how humans perceive their environment through sight, sound, and touch. Colour-coded alerts exploit the visual sense to convey status information rapidly." },

  { id:141, topic:"Human Factors & Ergonomics",
    question:"Why do designers use the 5th–95th percentile range rather than designing for the 50th percentile alone?",
    options:["A. The 50th percentile figure is absent from published anthropometric tables","B. The 5th–95th range meets mandatory international safety legislation","C. Designing only for the median ignores the majority of real users","D. The 5th–95th range covers 90% of the population, maximising usability"],
    answer:"C", explanation:"The 5th–95th percentile range captures 90% of the target population. Designing only for the median (50th percentile) leaves users at both extremes with uncomfortable or unsafe products." },

  { id:142, topic:"Human Factors & Ergonomics",
    question:"A wrist rest attached to a keyboard is primarily intended to address which ergonomic concern?",
    options:["A. Reducing cognitive load from complex keyboard shortcut sequences","B. Minimising physiological strain by supporting neutral wrist alignment","C. Providing sensory feedback through tactile texture during typing","D. Accommodating anthropometric variation in hand size across users"],
    answer:"B", explanation:"A wrist rest maintains the wrist in a neutral, non-deviated position during keyboard use, reducing cumulative musculoskeletal stress. This is a physiological ergonomic intervention." },

  { id:143, topic:"Human Factors & Ergonomics",
    question:"User testing reveals that a new medical device confuses users about which button to press first. This is best described as a failure of:",
    options:["A. Environmental ergonomics — workspace layout impedes button access","B. Physiological ergonomics — buttons cause discomfort when pressed","C. Anthropometric design — button size is poorly matched to finger width","D. Cognitive ergonomics — the interface creates ambiguity under pressure"],
    answer:"D", explanation:"Cognitive ergonomics addresses how users process information and make decisions. Confusion about sequence indicates poor interface design that overloads working memory, especially critical in medical contexts." },

  { id:144, topic:"Human Factors & Ergonomics",
    question:"Which statement most accurately describes the goal of user-centred design (UCD)?",
    options:["A. Reducing manufacturing costs by standardising components across product lines","B. Maximising the visual appeal of a product through iterative styling reviews","C. Placing user needs, goals, and limitations at the core of every design decision","D. Applying anthropometric data tables to determine all product dimensions"],
    answer:"C", explanation:"UCD is a design philosophy and process in which the needs, preferences, and limitations of users are the central driver of every decision, from early research through to final testing." },

  { id:145, topic:"Human Factors & Ergonomics",
    question:"A standing-height workbench is designed at 95th-percentile standing elbow height. Which user group is best served by this choice?",
    options:["A. Shorter users, who benefit from fewer reach constraints","B. Taller users, as the bench matches their comfortable working height","C. Average users, since the 95th percentile represents the median","D. All users equally, because any percentile choice is interchangeable"],
    answer:"B", explanation:"Designing to the 95th percentile standing elbow height suits taller users. Shorter users can adjust via platforms or stools. Designing too low forces tall users to stoop, causing back strain." },

// ─── MANUFACTURING & PRODUCTION  (IDs 146–155)  A:2 B:3 C:2 D:3 ───

  { id:146, topic:"Manufacturing & Production",
    question:"A fixture differs from a jig primarily because a fixture:",
    options:["A. Guides the cutting tool as well as holding the workpiece in position","B. Is always made from hardened tool steel for maximum wear resistance","C. Locates and holds the workpiece but does not guide the cutting tool","D. Is only used with CNC machines and cannot be used with manual tools"],
    answer:"C", explanation:"A jig both holds the workpiece AND guides the cutting tool (e.g. a drill jig with bushings). A fixture only locates and clamps the workpiece — tool guidance comes from the machine itself." },

  { id:147, topic:"Manufacturing & Production",
    question:"Vacuum forming is best suited for producing:",
    options:["A. Complex, thick-walled metal components requiring high dimensional accuracy","B. Large, shallow thermoplastic shells such as packaging trays or bath panels","C. Small, intricate jewellery items that require high surface-detail reproduction","D. Continuous lengths of thermoplastic profile using an extrusion die system"],
    answer:"B", explanation:"Vacuum forming heats a thermoplastic sheet then draws it over a mould using atmospheric pressure. It is ideal for relatively shallow, large-area forms — packaging, trays, and automotive panels." },

  { id:148, topic:"Manufacturing & Production",
    question:"'First-off' inspection in a production run involves:",
    options:["A. Checking the very first finished component against the specification before continuing","B. Inspecting every finished product before it leaves the production facility","C. Testing a random statistical sample from a completed batch after production","D. Reviewing the production schedule before manufacturing operations begin"],
    answer:"A", explanation:"First-off inspection checks the first produced component against specifications. If it meets requirements, production continues; if not, machine settings are adjusted before a costly batch is run." },

  { id:149, topic:"Manufacturing & Production",
    question:"A product that can be assembled and disassembled multiple times using standard tools is designed for:",
    options:["A. Continuous flow production using robotic assembly stations","B. Permanent joining, since disassembly conflicts with structural integrity","C. Planned obsolescence, to encourage replacement after a short time","D. Ease of maintenance, repair, and end-of-life component recovery"],
    answer:"B", explanation:"Design for disassembly (DfD) enables maintenance, repair, upgrade, and material recovery at end of life. It conflicts with permanent joining methods like welding or adhesive bonding." },

  { id:150, topic:"Manufacturing & Production",
    question:"Which statement correctly distinguishes quality assurance (QA) from quality control (QC)?",
    options:["A. QA tests finished products; QC manages production processes to prevent defects","B. QC tests finished products; QA manages production processes to prevent defects","C. QA and QC are interchangeable terms for the same inspection activity","D. QC applies only to raw materials; QA applies only to finished products"],
    answer:"A", explanation:"QC is reactive — it detects defects in finished goods through inspection. QA is proactive — it manages and improves processes to prevent defects from occurring in the first place." },

  { id:151, topic:"Manufacturing & Production",
    question:"Which production system is most appropriate for manufacturing aircraft fuselages?",
    options:["A. Continuous flow production — high volume, identical units, no downtime","B. Batch production — small identical groups produced in short, repeated runs","C. Cell production — workers complete a whole sub-assembly at one station","D. Job production — single unique units built to exact customer specification"],
    answer:"D", explanation:"Aircraft fuselages are highly complex, unique, and low-volume. Job production, where a single item is made to specific requirements by skilled teams, is the appropriate method." },

  { id:152, topic:"Manufacturing & Production",
    question:"Extrusion as a manufacturing process produces:",
    options:["A. Individual hollow moulds filled with liquid material that solidifies on cooling","B. Flat sheet material pressed between heated rollers to a uniform thickness","C. Continuous uniform cross-section profiles forced through a shaped die","D. Discrete net-shape components formed under high pressure in a closed die"],
    answer:"C", explanation:"Extrusion forces material (metal, polymer, food) through a shaped die, producing a continuous length with a constant cross-section. Window frames, pipes, and plastic rods are common extruded products." },

  { id:153, topic:"Manufacturing & Production",
    question:"In lean manufacturing, 'muda' refers to:",
    options:["A. A Japanese concept describing the standardised work sequence at each station","B. Any activity, process, or resource that consumes value without adding it","C. The maximum production rate achievable when running at full machine capacity","D. A quality circle meeting used to identify and resolve production bottlenecks"],
    answer:"B", explanation:"Muda is the Japanese term for waste — any activity that consumes time, materials, or effort without creating value for the customer. The seven wastes include overproduction, waiting, and defects." },

  { id:154, topic:"Manufacturing & Production",
    question:"Powder coating differs from liquid paint primarily because it:",
    options:["A. Requires no curing or heating — the dry powder adheres at room temperature","B. Can only be applied to non-conductive surfaces such as wood or plastic","C. Produces a solvent-free, durable finish when electrostatically applied then cured","D. Is applied by brush and achieves a thinner film thickness than liquid paint"],
    answer:"C", explanation:"Powder coating applies charged dry powder to an earthed metal substrate. The component is then oven-cured, producing a thick, even, solvent-free finish more durable than conventional liquid paint." },

  { id:155, topic:"Manufacturing & Production",
    question:"The primary purpose of annealing a metal component is to:",
    options:["A. Harden the surface layer by rapidly quenching from a high temperature","B. Increase surface hardness by introducing carbon into the outer layer","C. Restore ductility and relieve internal stress by slow controlled cooling","D. Improve corrosion resistance by creating an oxide barrier on the surface"],
    answer:"C", explanation:"Annealing heats metal to a specific temperature and cools it slowly, relieving internal stresses introduced by cold-working and restoring ductility. It is the opposite of quench-hardening." },

// ─── MATERIALS & PROPERTIES  (IDs 156–165)  A:3 B:2 C:2 D:3 ───

  { id:156, topic:"Materials & Properties",
    question:"A material that returns to its original shape after a deforming force is removed demonstrates:",
    options:["A. Elasticity — the ability to recover from deformation when load is removed","B. Ductility — the ability to be drawn into wire under tensile stress","C. Malleability — the ability to be shaped by compressive hammering or rolling","D. Toughness — the ability to absorb energy without fracturing on impact"],
    answer:"A", explanation:"Elasticity is the property that allows a material to return to its original dimensions once the applied load is removed. Springs and rubber bands are classic elastic materials." },

  { id:157, topic:"Materials & Properties",
    question:"Glass-reinforced plastic (GRP) achieves high strength-to-weight ratio because:",
    options:["A. The glass fibres are replaced by air pockets that reduce overall density","B. The polymer matrix transfers load to the high-stiffness glass fibre reinforcement","C. Glass fibres dissolve into the polymer, increasing molecular chain strength","D. The resin binder prevents crack propagation by filling all voids during curing"],
    answer:"B", explanation:"In GRP, the stiff glass fibres carry tensile and compressive loads while the polymer matrix binds fibres together and transfers stress between them, producing superior specific strength." },

  { id:158, topic:"Materials & Properties",
    question:"Hardwood is defined botanically as timber from:",
    options:["A. Any tree species that produces wood with a Brinell hardness above 40","B. Coniferous trees such as pine, spruce, and larch — fast-growing softwoods","C. Broad-leaved deciduous trees such as oak, ash, and beech","D. Any tree grown in a managed plantation regardless of species or growth rate"],
    answer:"C", explanation:"Hardwood is a botanical term referring to timber from broad-leaved angiosperms (deciduous trees). Confusingly, some 'hardwoods' like balsa are physically softer than some 'softwoods'." },

  { id:159, topic:"Materials & Properties",
    question:"Which heat treatment process is used to increase the surface hardness of steel while retaining a tough, ductile core?",
    options:["A. Annealing — slow cooling to relieve stress and restore full ductility throughout","B. Tempering — reheating after quenching to reduce brittleness in the bulk","C. Case hardening — introducing carbon to the surface layer before quenching","D. Normalising — air cooling from high temperature to refine grain structure"],
    answer:"C", explanation:"Case hardening (carburising) diffuses carbon into the outer surface of low-carbon steel, which is then quenched to form a hard martensitic case. The low-carbon core remains tough and ductile." },

  { id:160, topic:"Materials & Properties",
    question:"Which material property is most critical when selecting steel for a ship hull operating in cold sea water?",
    options:["A. High compressive strength to withstand water pressure at depth","B. Low coefficient of thermal expansion to prevent hull distortion","C. High toughness and impact resistance at low temperatures","D. High electrical conductivity to allow cathodic protection systems"],
    answer:"C", explanation:"At low temperatures some steels undergo a ductile-to-brittle transition. Ship hull steel must retain high toughness in cold water to resist crack initiation and propagation from wave impact." },

  { id:161, topic:"Materials & Properties",
    question:"Thermoplastic polymers differ from thermosetting polymers primarily in that thermoplastics:",
    options:["A. Are always transparent and optically clear when injection moulded","B. Contain cross-linked polymer chains that prevent re-melting after curing","C. Can be repeatedly softened and re-formed by heating without degradation","D. Are only produced from petroleum-based monomers, never from bio-sources"],
    answer:"A", explanation:"Thermoplastics soften when heated and harden on cooling, enabling re-forming and recycling. Thermosets cure irreversibly — heat breaks bonds rather than re-melting them, so they cannot be re-processed." },

  { id:162, topic:"Materials & Properties",
    question:"Which property is most important when selecting a material for a cutting tool that must operate at high speed without losing its edge?",
    options:["A. High ductility — the tool must deform plastically rather than fracture","B. High thermal conductivity — heat must be rapidly transferred away from the edge","C. High toughness — the tool must absorb impact energy during interrupted cuts","D. High hardness at elevated temperature — the cutting edge must resist softening"],
    answer:"D", explanation:"High-speed cutting generates heat. Tool materials (HSS, cemented carbide) must retain hardness at elevated temperatures — called 'hot hardness' — to avoid rapid edge wear and failure." },

  { id:163, topic:"Materials & Properties",
    question:"The main advantage of using aluminium alloys rather than pure aluminium in structural applications is:",
    options:["A. Pure aluminium corrodes rapidly; alloying prevents all oxidation reactions","B. Alloys are always significantly cheaper and more widely available than pure Al","C. Alloying elements dramatically increase strength while maintaining low density","D. Aluminium alloys can be welded; pure aluminium cannot be joined by welding"],
    answer:"C", explanation:"Pure aluminium is soft and weak (~70 MPa yield strength). Alloying with copper, zinc, or magnesium produces alloys exceeding 500 MPa, while retaining aluminium's low density — essential in aerospace." },

  { id:164, topic:"Materials & Properties",
    question:"A ceramic material is most likely to be selected for which application?",
    options:["A. A structural bracket requiring high impact resistance and toughness","B. A heat-exchanger tube requiring high thermal conductivity and ductility","C. A cutting tool insert requiring hardness and wear resistance at high temperature","D. A suspension spring requiring high elasticity and fatigue resistance over cycles"],
    answer:"C", explanation:"Ceramics combine extreme hardness with high-temperature stability, making them ideal for cutting tool inserts (e.g. alumina, silicon nitride). Their brittleness rules them out for impact or spring applications." },

  { id:165, topic:"Materials & Properties",
    question:"Shape memory alloys (SMAs) are most accurately described as materials that:",
    options:["A. Change colour reversibly when subjected to mechanical stress or strain","B. Become permanently magnetised when cooled below the Curie temperature","C. Return to a pre-set shape upon heating above a specific transition temperature","D. Gradually absorb moisture from the atmosphere to self-repair surface cracks"],
    answer:"C", explanation:"SMAs (e.g. nitinol) can be deformed at low temperature and will recover their original shape when heated above the austenite finish temperature. Applications include dental wires and pipe couplings." },

// ─── MODELLING & PROTOTYPING  (IDs 166–175)  A:2 B:3 C:2 D:3 ───

  { id:166, topic:"Modelling & Prototyping",
    question:"A designer uses SLA (stereolithography) to produce a prototype. SLA is classified as:",
    options:["A. Subtractive manufacturing — a laser removes material from a solid block","B. Additive manufacturing — a UV laser cures liquid photopolymer layer by layer","C. Formative manufacturing — heat and pressure shape a thermoplastic sheet","D. Casting — liquid resin is poured into a precision mould and allowed to cure"],
    answer:"B", explanation:"SLA is an additive process: a UV laser selectively cures a liquid photopolymer resin layer by layer, building up the part from a digital CAD file without removing or reshaping material." },

  { id:167, topic:"Modelling & Prototyping",
    question:"Which type of model would a designer use to quickly test whether a product sits comfortably in a user's hand?",
    options:["A. A CAD render — shows photorealistic lighting and surface materials","B. A mathematical model — calculates grip force and stress distribution","C. A mock-up — a rough physical representation used to test ergonomics","D. A systems model — maps inputs and outputs of the product's functions"],
    answer:"C", explanation:"A mock-up is a physical model used to test ergonomic and functional aspects quickly and cheaply. Holding a foam or cardboard mock-up reveals grip comfort before expensive tooling." },

  { id:168, topic:"Modelling & Prototyping",
    question:"Selective Laser Sintering (SLS) differs from Fused Deposition Modelling (FDM) primarily because SLS:",
    options:["A. Uses a moving print head to extrude molten thermoplastic filament","B. Requires a support material printed alongside complex overhanging features","C. Sinters powdered material with a laser, eliminating the need for support structures","D. Produces parts from photosensitive resin cured by an ultraviolet laser source"],
    answer:"C", explanation:"SLS uses a laser to sinter powdered nylon or metal. Unsintered powder supports the part during building, eliminating the need for separate support structures — unlike FDM, which requires them." },

  { id:169, topic:"Modelling & Prototyping",
    question:"In iterative design, each cycle of prototyping and testing primarily serves to:",
    options:["A. Confirm the final design is ready for immediate mass production","B. Identify remaining problems so each iteration improves the next version","C. Document that legal safety requirements have been satisfied before launch","D. Transfer responsibility for quality from the designer to the manufacturer"],
    answer:"B", explanation:"Iterative design involves repeated cycles of build–test–evaluate–refine. Each iteration uncovers issues; the feedback drives improvement in the next cycle, progressively reducing risk." },

  { id:170, topic:"Modelling & Prototyping",
    question:"A designer creates a 1:10 scale model of a proposed building to present to a client. The primary purpose is to:",
    options:["A. Test whether the building's structural calculations are correct","B. Demonstrate that all materials meet fire-resistance safety standards","C. Visualise form, proportion, and massing before committing to full size","D. Verify that the construction sequence can be performed by the build team"],
    answer:"A", explanation:"Scale models communicate three-dimensional form, proportion, and aesthetic to clients and stakeholders. They are not used to verify structural engineering calculations or safety compliance." },

  { id:171, topic:"Modelling & Prototyping",
    question:"Which advantage does virtual (CAD) prototyping offer over physical prototyping?",
    options:["A. Virtual prototypes provide the tactile feedback needed for ergonomic testing","B. CAD models allow rapid design iteration at lower cost before physical builds","C. Virtual tests always replace physical testing in regulated industries","D. CAD renders are accepted as legal evidence of a product meeting standards"],
    answer:"A", explanation:"Virtual (CAD) prototyping allows designers to evaluate proportions, simulate assembly, and explore variations rapidly and cheaply. Physical prototypes are still needed for ergonomic and structural testing." },

  { id:172, topic:"Modelling & Prototyping",
    question:"A breadboard is commonly used in electronics prototyping because it:",
    options:["A. Permanently solders components into a tested final circuit configuration","B. Etches copper tracks onto a fibreglass substrate using UV exposure","C. Allows components to be quickly inserted, removed, and rearranged without soldering","D. Automatically routes optimal circuit connections using software algorithms"],
    answer:"C", explanation:"A breadboard's spring-contact holes allow electronic components to be inserted and connected temporarily without soldering, enabling rapid circuit testing and modification during development." },

  { id:173, topic:"Modelling & Prototyping",
    question:"Rapid prototyping techniques are described as 'rapid' primarily because they:",
    options:["A. Produce higher-quality surface finishes than traditional machining processes","B. Allow part building directly from CAD data without custom tooling or fixturing","C. Require fewer raw materials compared to conventional subtractive methods","D. Enable several prototypes to be produced simultaneously in a single build cycle"],
    answer:"B", explanation:"Rapid prototyping builds parts directly from digital CAD files without the weeks or months required to design and manufacture custom moulds or tooling, drastically reducing development time." },

  { id:174, topic:"Modelling & Prototyping",
    question:"Why do designers conduct user testing with low-fidelity prototypes early in the design process?",
    options:["A. Low-fidelity prototypes meet product liability testing requirements at low cost","B. They allow the designer to register a design patent before competitors do so","C. Early physical models reduce the need for any subsequent user research","D. Identifying problems early minimises the cost and time of making corrections"],
    answer:"B", explanation:"Errors are cheapest to fix at the concept stage. Low-fidelity prototypes (foam, card, paper) allow quick user feedback that guides design decisions before expensive materials or tooling are committed." },

  { id:175, topic:"Modelling & Prototyping",
    question:"Metal 3D printing (DMLS/SLM) is most likely used in preference to CNC machining when:",
    options:["A. A high surface finish is needed with extremely tight dimensional tolerances","B. The component has internal lattice structures or channels impossible to machine","C. Large production volumes are required at minimum cost per unit","D. The material to be processed is a thermoplastic rather than a metal alloy"],
    answer:"B", explanation:"DMLS/SLM builds metal components layer by layer, enabling internal lattice structures, conformal cooling channels, and complex organic geometries that cannot be machined from solid stock." },

// ─── RESOURCE MANAGEMENT & SUSTAINABILITY  (IDs 176–185)  A:2 B:3 C:3 D:2 ───

  { id:176, topic:"Resource Management & Sustainability",
    question:"The 'cradle to cradle' design philosophy differs from 'cradle to grave' primarily because:",
    options:["A. Cradle to cradle designs are exclusively made from organic biological materials","B. End-of-life materials re-enter either biological or technical nutrient cycles","C. Cradle to grave products are always sent to landfill after consumer use","D. Cradle to cradle eliminates all manufacturing waste during the production phase"],
    answer:"A", explanation:"Cradle to cradle treats all material flows as nutrients: biological materials compost safely; technical materials are recovered and reused. 'Cradle to grave' ends in disposal/landfill." },

  { id:177, topic:"Resource Management & Sustainability",
    question:"Which strategy best exemplifies waste minimisation at the source (cleaner production)?",
    options:["A. Installing scrubber technology on factory chimneys to capture stack emissions","B. Sending sorted factory waste to a specialist recycling contractor weekly","C. Redesigning a production process to use less solvent during cleaning cycles","D. Reporting annual CO2 emissions to regulators under environmental legislation"],
    answer:"C", explanation:"Cleaner production addresses pollution prevention at source — redesigning processes to use fewer hazardous inputs. Scrubbers and recycling are end-of-pipe solutions, not source prevention." },

  { id:178, topic:"Resource Management & Sustainability",
    question:"The concept of 'dematerialisation' in sustainable product design means:",
    options:["A. Replacing physical products with digital equivalents to eliminate material use","B. Choosing biodegradable materials so products decompose rapidly after use","C. Designing products to last longer, reducing the frequency of replacement","D. Removing all non-structural decorative elements to reduce product weight"],
    answer:"A", explanation:"Dematerialisation replaces physical products or services with digital ones — streaming replacing CDs, e-tickets replacing paper. It eliminates material, energy, and transport impacts entirely." },

  { id:179, topic:"Resource Management & Sustainability",
    question:"A product's embodied energy is best defined as:",
    options:["A. The electricity consumed by the product during active use by the end user","B. The total energy used to extract, process, manufacture, and transport the product","C. The heat energy produced as a waste product during the manufacturing process","D. The energy that can be recovered by incinerating the product at end of life"],
    answer:"B", explanation:"Embodied energy is the cumulative energy used across all upstream stages — raw material extraction, processing, manufacturing, and transport — before the product reaches the consumer." },

  { id:180, topic:"Resource Management & Sustainability",
    question:"Life Cycle Assessment (LCA) is used to:",
    options:["A. Evaluate the financial return on investment over a product's commercial lifespan","B. Assess the probability that a product will fail within its design service life","C. Identify and quantify the environmental impacts across all stages of a product's life","D. Determine when a product should be replaced based on predicted maintenance costs"],
    answer:"C", explanation:"LCA systematically evaluates environmental impacts — energy, emissions, resource use, waste — from raw material extraction through manufacturing, use, and end-of-life disposal or recovery." },

  { id:181, topic:"Resource Management & Sustainability",
    question:"'Extended producer responsibility' (EPR) legislation requires that:",
    options:["A. Consumers pay a deposit on products that is refunded when items are returned","B. Governments fund all end-of-life recycling from general taxation revenues","C. Manufacturers take financial or physical responsibility for end-of-life management","D. Retailers must provide in-store collection points for all categories of packaging"],
    answer:"C", explanation:"EPR shifts end-of-life responsibility from governments and consumers to producers. Manufacturers must fund, organise, or physically manage take-back, recycling, or safe disposal of their products." },

  { id:182, topic:"Resource Management & Sustainability",
    question:"Which product design strategy is most aligned with reducing the impact of the 'use phase' in a product's lifecycle?",
    options:["A. Selecting recycled materials to reduce embodied energy in manufacturing","B. Designing the product for disassembly to simplify end-of-life material recovery","C. Improving energy efficiency during operation to reduce consumption over time","D. Reducing packaging weight to lower transport fuel use during product distribution"],
    answer:"C", explanation:"For products with long use phases (appliances, vehicles), use-phase energy consumption dominates lifecycle impact. Improving operational efficiency delivers the greatest total environmental benefit." },

  { id:183, topic:"Resource Management & Sustainability",
    question:"Upcycling differs from conventional recycling primarily because upcycling:",
    options:["A. Converts waste materials into a product of lower value or quality than the original","B. Converts waste materials into a product of equal or higher value than the original","C. Uses chemical processes to break polymers back down to raw monomer feedstocks","D. Requires industrial-scale processing facilities, unlike small-scale recycling schemes"],
    answer:"B", explanation:"Upcycling transforms waste into something of equal or greater value — turning denim offcuts into bags, or plastic bottles into performance fabrics. Downcycling produces lower-value outputs." },

  { id:184, topic:"Resource Management & Sustainability",
    question:"The 'repair economy' model most directly challenges which mainstream product design principle?",
    options:["A. Modular design, where components can be upgraded or replaced independently","B. Design for manufacture (DfM), which reduces production costs through simplification","C. Planned obsolescence, which deliberately limits product lifespan to drive replacement","D. Universal design, which prioritises accessibility across the widest user range"],
    answer:"C", explanation:"The repair economy extends product lifespans through maintenance and restoration, directly countering planned obsolescence strategies that generate revenue through forced replacement cycles." },

  { id:185, topic:"Resource Management & Sustainability",
    question:"Which characteristic of a material makes it most suitable for a circular economy?",
    options:["A. High hardness and resistance to deformation under mechanical loading","B. Availability as a low-cost abundant ore that can be easily mined globally","C. Ability to be recycled repeatedly without significant loss of material properties","D. High thermal conductivity enabling fast heat transfer during processing operations"],
    answer:"C", explanation:"The circular economy depends on materials that can cycle through multiple use phases without degradation. Aluminium is a strong example — infinitely recyclable with only 5% of original production energy." },

// ─── CLASSIC DESIGN  (IDs 186–195)  A:3 B:2 C:3 D:2 ───

  { id:186, topic:"Classic Design",
    question:"Dieter Rams' principle 'Good design is as little design as possible' most closely reflects which design philosophy?",
    options:["A. Minimalism — removing everything non-essential to function and clarity","B. Maximalism — layering forms and details to achieve visual richness","C. Biomimicry — taking formal inspiration directly from natural organisms","D. Retro styling — referencing historical design periods to evoke nostalgia"],
    answer:"A", explanation:"Rams advocated for reducing products to their essential functions, eliminating decoration that does not serve a purpose. This aligns directly with minimalist design philosophy." },

  { id:187, topic:"Classic Design",
    question:"Which statement best describes the concept of 'product semantics'?",
    options:["A. The technical vocabulary used by engineers to specify product tolerances","B. A method of calculating the production cost of a consumer product","C. The way a product's form, colour, and texture communicate meaning and use to the user","D. A framework for evaluating intellectual property claims in product design"],
    answer:"C", explanation:"Product semantics studies how the visual and tactile qualities of a product communicate its identity, function, and values. The form 'speaks' to the user about what the product is and how to use it." },

  { id:188, topic:"Classic Design",
    question:"Emotional durability in product design is achieved when:",
    options:["A. A product is manufactured from materials with a high resistance to fatigue failure","B. Users form a lasting emotional attachment that reduces the desire to replace the product","C. The product's surface coating resists scratching for longer than competing products","D. A product undergoes rigorous stress testing before being released to the market"],
    answer:"B", explanation:"Emotional durability extends product life through attachment rather than physical resilience. When users love and identify with a product, they are less likely to discard it even when newer alternatives exist." },

  { id:189, topic:"Classic Design",
    question:"The Braun SK4 record player, designed by Dieter Rams, became known as 'Snow White's coffin' because:",
    options:["A. It was the first consumer product to use a white ABS plastic housing","B. The transparent perspex lid over a white body created an unusual visual metaphor","C. It was considered dangerously fragile and was quickly withdrawn from sale","D. The product was designed specifically for children's entertainment in Germany"],
    answer:"B", explanation:"The SK4's transparent perspex lid on a clean white case prompted the nickname. It was radical for its time — honest materials, no unnecessary decoration — embodying Rams' functionalist principles." },

  { id:190, topic:"Classic Design",
    question:"A chair is described as a 'classic design' because it has sold continuously for over 60 years. This most likely reflects that the design:",
    options:["A. Was the first chair manufactured using injection-moulded polypropylene","B. Has maintained cultural relevance by balancing timeless principles with enduring utility","C. Has never been modified or updated since its original launch year","D. Was designed by a Bauhaus-trained designer working in the modernist tradition"],
    answer:"B", explanation:"Classic designs endure because they solve problems elegantly, age well aesthetically, and retain relevance across generations. Longevity reflects a successful balance of function, form, and meaning." },

  { id:191, topic:"Classic Design",
    question:"Dieter Rams argued that good design 'makes a product understandable'. In practice this means:",
    options:["A. Products should be sold with comprehensive instruction manuals in 20 languages","B. Every product should include a digital tutorial accessible via QR code on the packaging","C. The product's form should communicate its function so clearly that manuals are unnecessary","D. All technical specifications should be printed legibly on the product's outer casing"],
    answer:"C", explanation:"Rams believed good design should make a product self-explanatory through its form, layout, and visual cues. If users need an instruction manual to operate a product, its design has failed." },

  { id:192, topic:"Classic Design",
    question:"Which design characteristic most strongly contributes to a product being perceived as having 'brand identity'?",
    options:["A. The product is manufactured in a single country using traditional craft methods","B. Consistent use of visual language — colour, form, proportion — across all product lines","C. The product is endorsed by a celebrity or sports personality in advertising campaigns","D. The product's price point is the highest in its market segment, signalling exclusivity"],
    answer:"B", explanation:"Brand identity in product design is built through consistent visual language: recognisable proportions, colours, surface textures, and details that unify a product family and reinforce brand recognition." },

  { id:193, topic:"Classic Design",
    question:"The concept of 'form follows function' is most directly associated with which design thinker?",
    options:["A. Dieter Rams — who articulated ten principles of good design at Braun","B. Louis Sullivan — the American architect who coined the phrase in the 1890s","C. Raymond Loewy — who applied streamlining to American consumer products","D. Jonathan Ive — who led product design at Apple from 1996 to 2019"],
    answer:"B", explanation:"'Form ever follows function' was coined by American architect Louis Sullivan in 1896. It became the guiding maxim of modernist and functionalist design movements across architecture and product design." },

  { id:194, topic:"Classic Design",
    question:"A product's 'sign function' refers to:",
    options:["A. The digital display or indicator that shows the product's operational status","B. The meaning a product communicates about its owner's status, values, or identity","C. The regulatory markings required by law to be printed on consumer products","D. A product's ability to alert users through sound or light when malfunctioning"],
    answer:"B", explanation:"Sign function (from product semantics theory) describes the symbolic meaning a product conveys beyond its practical use — what owning or using it says about the user. A luxury watch signals status." },

  { id:195, topic:"Classic Design",
    question:"Which characteristic most clearly distinguishes a 'timeless' classic design from a merely fashionable product?",
    options:["A. The classic was more expensive to manufacture than competing products of its era","B. The classic product was manufactured in smaller quantities than mass-market rivals","C. The classic achieves cultural longevity by transcending the trends of its period","D. The classic was designed by a formally trained designer rather than an engineer"],
    answer:"C", explanation:"Timeless classics transcend their era because their form, function, and meaning remain relevant across generations. Fashionable products rely on trends that quickly become dated." },

// ─── INTELLECTUAL PROPERTY  (IDs 196–205)  A:2 B:3 C:2 D:3 ───

  { id:196, topic:"Intellectual Property",
    question:"A furniture manufacturer wants to protect the three-dimensional appearance of a newly designed chair. The most appropriate form of IP protection is:",
    options:["A. A trademark — to protect the brand name printed on the underside of the chair","B. A patent — to protect the novel mechanical joining technique used in the frame","C. A registered design — to protect the aesthetic appearance of the product","D. Copyright — to protect the technical drawings produced during the design process"],
    answer:"C", explanation:"Registered design protects the ornamental and aesthetic features of a product — its shape, lines, colours, and texture. It prevents others from making, selling, or importing identical or similar-looking products." },

  { id:197, topic:"Intellectual Property",
    question:"What distinguishes a utility patent from a design patent?",
    options:["A. A utility patent protects how a product works; a design patent protects how it looks","B. A utility patent covers software only; a design patent covers physical products only","C. Utility patents are granted for 10 years; design patents last for 25 years globally","D. Only utility patents require a novelty search; design patents are granted automatically"],
    answer:"A", explanation:"A utility (functional) patent protects the way an invention works or is used. A design patent protects the unique ornamental appearance. Both require novelty, but they protect different aspects." },

  { id:198, topic:"Intellectual Property",
    question:"Copyright protection differs from patent protection primarily because copyright:",
    options:["A. Must be formally registered with a government agency before it takes effect","B. Only applies to industrial products and not to artistic or literary works","C. Arises automatically at the moment a work is created, without registration","D. Lasts for only 10 years before the work enters the public domain for free use"],
    answer:"C", explanation:"Copyright arises automatically when an original work is created and fixed in a tangible form — no registration is required. Patents require a formal application, examination, and grant process." },

  { id:199, topic:"Intellectual Property",
    question:"Trade secrets differ from patents primarily because trade secrets:",
    options:["A. Provide stronger legal protection against infringement in all jurisdictions","B. Last for exactly 20 years, after which the information enters the public domain","C. Require the inventor to publicly disclose the invention in the patent application","D. Provide indefinite protection as long as the information is kept confidential"],
    answer:"D", explanation:"Trade secrets (e.g. Coca-Cola's formula) provide indefinite protection provided secrecy is maintained. Patents last 20 years but require public disclosure. Once a trade secret leaks, protection ends." },

  { id:200, topic:"Intellectual Property",
    question:"A designer in the UK creates an original logo for a client. Who owns the copyright?",
    options:["A. The client automatically, because they commissioned and paid for the work","B. The designer automatically, unless a written agreement assigns rights to the client","C. No one, because a logo is a commercial graphic rather than a creative work","D. The government registers copyright centrally; individual designers cannot own it"],
    answer:"B", explanation:"Under UK law, copyright vests automatically in the creator at the moment of creation. Commissioning and paying for a design does not transfer copyright; a written assignment or licence is required." },

  { id:201, topic:"Intellectual Property",
    question:"A competitor sells a product that performs the same function as a patented device, but uses a different technical mechanism. This is:",
    options:["A. A patent infringement — any product with the same function violates the patent","B. Not an infringement — patents protect specific claims, not general functional categories","C. A trademark violation — selling competing products infringes the brand's trademark","D. A design right violation — functional similarity constitutes registered design copying"],
    answer:"A", explanation:"Patent claims define specifically what is protected. An alternative mechanism that achieves the same function but uses different technical means does not infringe the original patent's claims." },

  { id:202, topic:"Intellectual Property",
    question:"The term 'patent pending' on a product indicates that:",
    options:["A. The patent has been fully granted and the invention is legally protected","B. A patent application has been filed but the patent has not yet been granted","C. The product has passed all safety tests and is approved for commercial sale","D. The designer has registered the design but has not yet applied for a patent"],
    answer:"B", explanation:"'Patent pending' means a patent application has been submitted to the relevant authority and is under examination. The invention is not yet legally protected, but infringers are put on notice." },

  { id:203, topic:"Intellectual Property",
    question:"Which scenario constitutes copyright infringement?",
    options:["A. Reading a copyrighted book purchased legally from a bookshop","B. Quoting three sentences from a published article in a student essay with attribution","C. Reproducing and selling printed copies of a photograph without the photographer's permission","D. Describing in your own words the plot of a copyrighted novel in a book review"],
    answer:"C", explanation:"Reproducing and selling copies of a photograph without authorisation infringes the photographer's copyright. Reading, quoting fairly with attribution, or describing content in your own words does not infringe." },

  { id:204, topic:"Intellectual Property",
    question:"A company uses the same distinctive red colour on all its products and packaging to identify its brand. This colour could be protected as:",
    options:["A. A utility patent, since colour selection involves a novel technical process","B. A registered design, protecting the aesthetic appearance of each product individually","C. Copyright, since the colour scheme is an original creative expression of the brand","D. A trademark, as it functions as a source identifier distinguishing goods in trade"],
    answer:"D", explanation:"A colour or combination of colours can function as a trademark if it identifies the source of goods and has acquired distinctiveness. Cadbury's purple and Tiffany's blue are registered colour trademarks." },

  { id:205, topic:"Intellectual Property",
    question:"Which best describes the concept of 'fair use' (or fair dealing) in copyright law?",
    options:["A. The right to sell any product as long as its price is considered fair by the market","B. Limited use of copyrighted material without permission for purposes such as education or criticism","C. A clause allowing manufacturers to copy patented designs after 20 years have elapsed","D. Permission to reproduce an entire work provided the original author is acknowledged"],
    answer:"B", explanation:"Fair use/fair dealing permits limited use of copyrighted material without permission for specific purposes — education, commentary, criticism, news reporting. It does not cover reproduction of entire works." },

// ─── ELECTRONICS & SMART PRODUCTS  (IDs 206–215)  A:3 B:2 C:2 D:3 ───

  { id:206, topic:"Electronics & Smart Products",
    question:"An Internet of Things (IoT) device differs from a conventional electronic product primarily because it:",
    options:["A. Connects to a network to send and receive data, enabling remote monitoring or control","B. Contains a microprocessor — all devices with processors qualify as IoT products","C. Is manufactured using surface-mount technology rather than through-hole components","D. Operates exclusively on battery power rather than mains electricity supply"],
    answer:"A", explanation:"IoT devices are 'things' embedded with sensors, software, and connectivity that allow them to exchange data with other devices or systems over the internet, enabling remote monitoring, automation, and data analysis." },

  { id:207, topic:"Electronics & Smart Products",
    question:"A resistor in a circuit is used primarily to:",
    options:["A. Store electrical energy in an electrostatic field between two conducting plates","B. Amplify a weak signal to a level suitable for driving a loudspeaker","C. Allow current to flow in one direction only, blocking reverse current flow","D. Limit current flow and reduce voltage to safe levels for other components"],
    answer:"D", explanation:"Resistors oppose current flow according to Ohm's Law (V = IR), limiting current and dropping voltage. They protect sensitive components like LEDs from excessive current that would destroy them." },

  { id:208, topic:"Electronics & Smart Products",
    question:"A capacitor is best described as a component that:",
    options:["A. Converts electrical energy into rotational mechanical energy","B. Stores electrical energy in an electrostatic field and releases it when needed","C. Measures the rate of current flow and converts it to a readable display","D. Generates a stable oscillating frequency for timing circuits and clocks"],
    answer:"B", explanation:"A capacitor stores electrical charge between two conductive plates separated by a dielectric. It charges when voltage is applied and discharges when the circuit demands it — used for filtering, smoothing, and timing." },

  { id:209, topic:"Electronics & Smart Products",
    question:"A thermistor is used in a circuit because its resistance:",
    options:["A. Remains perfectly constant regardless of temperature, providing stable reference values","B. Changes predictably with temperature, enabling temperature sensing and measurement","C. Varies with light intensity, enabling automatic switching in response to ambient brightness","D. Changes with applied pressure, enabling force or weight measurement in the circuit"],
    answer:"B", explanation:"A thermistor (thermal resistor) changes resistance with temperature. NTC types decrease resistance as temperature rises; PTC types increase. They are widely used in temperature sensing and control circuits." },

  { id:210, topic:"Electronics & Smart Products",
    question:"In a smart home system, a passive infrared (PIR) sensor is used to:",
    options:["A. Detect the level of carbon monoxide in the atmosphere and trigger an alarm","B. Measure ambient humidity and activate a dehumidifier when levels exceed a threshold","C. Detect movement by sensing changes in infrared radiation from warm bodies","D. Measure barometric pressure and transmit weather data to a central hub"],
    answer:"C", explanation:"PIR sensors detect changes in infrared radiation caused by warm objects (people, animals) moving through their field of view. They are used in motion-activated security lights and automatic doors." },

  { id:211, topic:"Electronics & Smart Products",
    question:"The primary function of a transistor in an electronic circuit is to act as:",
    options:["A. An energy storage device, accumulating charge for sudden release","B. A protective component that melts to interrupt current during overload","C. An amplifier or switch, controlling large currents with a small input signal","D. A frequency filter, passing only certain signal frequencies while blocking others"],
    answer:"C", explanation:"Transistors are semiconductor devices used as switches (on/off digital control) and amplifiers (small base/gate current controls large collector/drain current). They are the fundamental building block of all electronics." },

  { id:212, topic:"Electronics & Smart Products",
    question:"Which characteristic most clearly distinguishes analogue from digital signals?",
    options:["A. Digital signals travel faster than analogue signals over long distances","B. Analogue signals have a continuously varying value; digital signals use discrete binary states","C. Analogue signals require more power than digital signals to transmit reliably","D. Digital signals are only used in computing; analogue is used in all other electronics"],
    answer:"B", explanation:"Analogue signals vary continuously (like sound waves or temperature). Digital signals represent information as discrete binary values (0 or 1). Digital is more robust to noise; analogue captures continuous variation." },

  { id:213, topic:"Electronics & Smart Products",
    question:"A light-emitting diode (LED) is a more energy-efficient light source than an incandescent bulb because it:",
    options:["A. Operates at a higher voltage, which improves the efficiency of energy conversion","B. Contains no glass envelope, eliminating the energy lost in glass manufacturing","C. Uses a semiconductor junction to convert electrical energy directly to light with little heat waste","D. Consumes more power and therefore produces more lumens per device installed"],
    answer:"C", explanation:"LEDs convert electrical energy to light via electroluminescence in a semiconductor p-n junction. Very little energy is lost as heat, unlike incandescent bulbs where ~90% of energy is wasted as heat." },

  { id:214, topic:"Electronics & Smart Products",
    question:"Wearable health-monitoring devices raise privacy concerns primarily because they:",
    options:["A. Contain batteries that may cause skin irritation through direct contact","B. Require constant internet connectivity, which drains the device's battery rapidly","C. Emit low-level electromagnetic radiation that may affect nearby medical implants","D. Continuously collect sensitive personal biometric data that may be stored or shared without consent"],
    answer:"D", explanation:"Wearable health devices generate continuous streams of personal data — heart rate, location, sleep patterns. Concerns arise about who has access, how data is stored, and whether it could be sold or hacked." },

  { id:215, topic:"Electronics & Smart Products",
    question:"Surface-mount technology (SMT) has largely replaced through-hole assembly in PCB manufacture because SMT components:",
    options:["A. Are always less expensive than equivalent through-hole components to purchase","B. Can be soldered by hand more easily, reducing skilled labour requirements","C. Require larger drill holes in the PCB, increasing board structural strength","D. Allow much higher component density, enabling smaller and lighter circuit boards"],
    answer:"D", explanation:"SMT mounts components directly onto PCB pads, eliminating drilled holes and lead wires. This allows far higher component density, enabling miniaturised, lightweight electronics not possible with through-hole assembly." },

// ─── ENERGY & POWER  (IDs 216–225)  A:2 B:3 C:3 D:2 ───

  { id:216, topic:"Energy & Power",
    question:"A photovoltaic (PV) cell converts energy by:",
    options:["A. Heating water to produce steam that drives a turbine and generator","B. Using the photovoltaic effect in a semiconductor to convert light directly into electricity","C. Concentrating solar heat onto a thermal fluid that drives a Stirling engine","D. Splitting hydrogen and oxygen molecules using solar-powered electrolysis"],
    answer:"B", explanation:"PV cells use the photovoltaic effect: photons knock electrons loose in a semiconductor (usually silicon), generating direct current electricity. No heat, turbine, or moving parts are required." },

  { id:217, topic:"Energy & Power",
    question:"The efficiency of an energy conversion system is defined as:",
    options:["A. The ratio of input power to output power, expressed as a decimal fraction","B. The useful energy output divided by the total energy input, multiplied by 100","C. The total amount of energy the system produces over its operational lifetime","D. The rate at which the system converts energy, measured in watts or kilowatts"],
    answer:"B", explanation:"Efficiency = (useful output energy / total input energy) × 100%. It is always less than 100% because energy is inevitably lost as heat, sound, or friction during conversion." },

  { id:218, topic:"Energy & Power",
    question:"Which statement correctly describes a fuel cell?",
    options:["A. A device that burns hydrogen in an internal combustion engine with high efficiency","B. A rechargeable battery that stores hydrogen chemically in metallic hydride electrodes","C. An electrochemical device that converts hydrogen and oxygen directly into electricity and water","D. A catalytic converter that oxidises carbon monoxide into carbon dioxide in vehicle exhausts"],
    answer:"C", explanation:"A fuel cell combines hydrogen and oxygen through an electrochemical reaction, producing electricity, water, and heat. Unlike batteries, it generates power continuously from an external fuel supply." },

  { id:219, topic:"Energy & Power",
    question:"Tidal power differs from wave power primarily because tidal power:",
    options:["A. Uses the kinetic energy of water moving in a predictable, tide-driven flow pattern","B. Is powered by wind-driven surface waves and is therefore linked to weather patterns","C. Requires no turbines — electricity is generated through pressure differences alone","D. Can only be deployed in rivers and estuaries, not in open ocean environments"],
    answer:"B", explanation:"Tidal power harnesses the predictable, regular movement of water caused by gravitational forces from the moon and sun. Wave power depends on wind-driven surface waves, which are less predictable." },

  { id:220, topic:"Energy & Power",
    question:"Why is energy storage considered a critical challenge for large-scale renewable energy adoption?",
    options:["A. Renewable energy sources are too expensive and need subsidies to be commercially viable","B. The electrical grid cannot accommodate any electricity generated from renewable sources","C. Solar and wind energy are intermittent — storage is needed to supply power when they are not generating","D. Renewable energy sources have very low power density and cannot meet industrial energy demand"],
    answer:"C", explanation:"Solar and wind are intermittent — output depends on sunshine and wind speed. Grid-scale energy storage (batteries, pumped hydro) is essential to smooth supply, store surplus, and deliver power on demand." },

  { id:221, topic:"Energy & Power",
    question:"The power output of a wind turbine is most strongly influenced by:",
    options:["A. The colour and surface finish of the turbine blades affecting heat absorption","B. The direction the turbine faces relative to the prevailing wind on installation day","C. Wind speed — power output increases as the cube of wind speed","D. The height of the tower, which is more important than blade length for efficiency"],
    answer:"C", explanation:"Wind turbine power output is proportional to the cube of wind speed (P ∝ v³). Doubling wind speed increases power output eightfold. This is why turbines are sited in high-wind locations." },

  { id:222, topic:"Energy & Power",
    question:"Pumped hydro energy storage works by:",
    options:["A. Compressing air into underground caverns during off-peak periods for later release","B. Storing surplus electrical energy by pumping water uphill to a reservoir for later release","C. Converting electrical energy into hydrogen through electrolysis and storing it under pressure","D. Using excess electricity to heat a thermal mass that releases heat energy during peak periods"],
    answer:"B", explanation:"Pumped hydro stores surplus electricity by pumping water to an elevated reservoir. When electricity is needed, water flows downhill through turbines, converting potential energy back to electricity." },

  { id:223, topic:"Energy & Power",
    question:"The primary environmental advantage of electric vehicles (EVs) over petrol vehicles depends on:",
    options:["A. The weight of the vehicle — EVs are always lighter, reducing road wear and tyre emissions","B. The source of electricity used to charge the battery — renewable charging maximises benefits","C. The battery chemistry — lithium-ion batteries produce no carbon during manufacture","D. The driving speed — EVs are only more efficient at low urban speeds under 60 km/h"],
    answer:"B", explanation:"EVs produce zero tailpipe emissions, but their environmental benefit depends heavily on the electricity source. If charged from coal, lifecycle CO2 can match or exceed petrol vehicles. Renewable charging maximises advantage." },

  { id:224, topic:"Energy & Power",
    question:"The greenhouse effect refers to:",
    options:["A. The heat generated inside agricultural greenhouses used to grow crops out of season","B. The reflection of solar radiation back into space by white or mirrored surfaces","C. The warming of Earth's surface caused by greenhouse gases absorbing and re-emitting infrared radiation","D. The increased evaporation of ocean water caused by rising global average temperatures"],
    answer:"C", explanation:"Greenhouse gases (CO2, methane, water vapour) absorb outgoing infrared radiation from Earth's surface and re-emit it in all directions, including back toward the surface, warming it above its natural equilibrium." },

  { id:225, topic:"Energy & Power",
    question:"A geothermal power plant is most feasibly located where:",
    options:["A. Annual solar irradiance is highest, providing consistent thermal energy year-round","B. Large rivers exist, providing the water volume needed for heat-exchange cooling systems","C. Strong prevailing winds exist to cool the heat exchangers with minimal energy input","D. Geological heat from tectonic activity or magma brings high temperatures close to the surface"],
    answer:"D", explanation:"Geothermal energy taps heat from within the Earth. It is most accessible where tectonic activity, volcanic zones, or naturally high geothermal gradients bring usable heat close to the surface — Iceland, NZ, Kenya." },

];

// ─────────────────────────────────────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────
const ALASCA_LOGO = "data:image/jpeg;base64,/9j/4QAYRXhpZgAASUkqAAgAAAAAAAAAAAAAAP/sABFEdWNreQABAAQAAAA8AAD/4QMyaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLwA8P3hwYWNrZXQgYmVnaW49Iu+7vyIgaWQ9Ilc1TTBNcENlaGlIenJlU3pOVGN6a2M5ZCI/PiA8eDp4bXBtZXRhIHhtbG5zOng9ImFkb2JlOm5zOm1ldGEvIiB4OnhtcHRrPSJBZG9iZSBYTVAgQ29yZSAxMC4wLWMwMDAgNzkuZDA0Y2MxNjk4LCAyMDI1LzA3LzAyLTEyOjE4OjEzICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgMjcuMyAoTWFjaW50b3NoKSIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDo3N0M4RTRENDEwQTIxMUYxOUJDNzkxRTU4N0EzMDhFNSIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDo3N0M4RTRENTEwQTIxMUYxOUJDNzkxRTU4N0EzMDhFNSI+IDx4bXBNTTpEZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjc3QzhFNEQyMTBBMjExRjE5QkM3OTFFNTg3QTMwOEU1IiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjc3QzhFNEQzMTBBMjExRjE5QkM3OTFFNTg3QTMwOEU1Ii8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBtZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+/+4ADkFkb2JlAGTAAAAAAf/bAIQABgQEBAUEBgUFBgkGBQYJCwgGBggLDAoKCwoKDBAMDAwMDAwQDA4PEA8ODBMTFBQTExwbGxscHx8fHx8fHx8fHwEHBwcNDA0YEBAYGhURFRofHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8f/8AAEQgBnwMgAwERAAIRAQMRAf/EAMQAAQABBQEBAAAAAAAAAAAAAAAHAQMEBQYCCAEBAAIDAQEAAAAAAAAAAAAAAAUGAQMEAgcQAAIBAgMDCAMLCAgFBAMAAAABAgMEERIFITEGQVFhcZEyEweBIhShsdFCUnKCkiNUFWKyM3OTdBY2wdJDU7MkVReiYzQ1CMKjRHXxJjcRAQACAQIDBQMJCAAGAgIDAQABAgMRBDESBSFBUXETsSIyYYGRocHRUjMV8OFCciMUNAbxYoKSUxayJMJD0nODJf/aAAwDAQACEQMRAD8A3MpSzPa9588mV2iFM0udmNTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTQzS52NTRWMpZlte8zEkwpLvPrMSQoYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACse8uszBJLvPrEkKGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArHvLrMwSS7z6xJChgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKx7y6zMEku8+sSQoYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACse8uszBJLvPrEkKGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArHvLrMwSS7z6xJChgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKx7y6zMEku8+sSQoYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACse8uszBJLvPrEkKGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArHvLrMwSS7z6xJChgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKx7y6zMEku8+sSQoYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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ahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9HahoamV9Hahoaqxi8y3b+dGYgl//Z";

const TOPIC_COLORS = {
  "Human Factors & Ergonomics":"#f59e0b","Manufacturing & Production":"#3b82f6",
  "Materials & Properties":"#10b981","Modelling & Prototyping":"#8b5cf6",
  "Resource Management & Sustainability":"#22d3ee","Classic Design":"#f97316",
  "Intellectual Property":"#ec4899","Electronics & Smart Products":"#a3e635","Energy & Power":"#fb923c"
};
const TOPIC_ICONS = {
  "Human Factors & Ergonomics":"👤","Manufacturing & Production":"⚙️",
  "Materials & Properties":"🔩","Modelling & Prototyping":"📐",
  "Resource Management & Sustainability":"♻️","Classic Design":"✏️",
  "Intellectual Property":"©️","Electronics & Smart Products":"📡","Energy & Power":"⚡"
};
const TOPICS = [...new Set(QUESTIONS.map(q => q.topic))];
const QUESTION_TIME_LIMIT = 90;   // seconds — Practice / Exam Sim
const SPRINT_TIME_LIMIT   = 20;   // seconds — Sprint mode
const SUDDEN_DEATH_COUNT  = 15;   // questions in a Sudden Death run

// ─── HINTS (one per question, -5 XP to reveal) ───────────────────────────────
const QUESTION_HINTS = {
  // Human Factors & Ergonomics
  1:"Which users fall completely outside a 5th–95th percentile range?",
  2:"Is reaching for controls while seated a static or a dynamic action?",
  3:"Focus on the word 'relationship' — between humans and what?",
  4:"Popliteal = the back of the knee. Which seat dimension does that determine?",
  5:"One describes ease at a moment in time; the other builds up over hours of use.",
  6:"Who is placed at the very centre of every decision in UCD?",
  7:"Primary data = collected by you, for this specific purpose. What did the designer collect?",
  8:"This is about processing information under load — not physical strain.",
  9:"An ergonome is a scaled human figure. What would you check with it in a model?",
  10:"Inclusive design targets the widest possible range — not any specific group.",
  11:"Static = at rest. Which dimension doesn't require movement to measure?",
  12:"Neck and shoulder pain from sustained posture is a physical stress, not a cognitive one.",
  13:"Think of the 3D zone your arms reach without your torso needing to shift.",
  14:"Sensory ergonomics engages the senses directly — touch, sound, sight.",
  15:"Children's body proportions are fundamentally different, not just smaller.",
  // Manufacturing & Production
  16:"One-off, bespoke, made to individual specification — which production method?",
  17:"High volume, identical items, continuous output — which method is that?",
  18:"Clean technology = low emissions + precision that reduces waste.",
  19:"JIT = stock arrives exactly when needed. What major cost does that eliminate?",
  20:"Batch production shares setup costs across all items in the run.",
  21:"CNC = Computer Numerical Control — the machine follows a digital programme.",
  22:"Injection moulding forces molten material into a sealed mould — formative, not additive.",
  23:"A jig guides or holds a workpiece to improve accuracy and repeatability.",
  24:"Lean = eliminating every step, material, or process that adds no value.",
  25:"Tolerance = the accepted upper and lower limits for a manufactured dimension.",
  26:"Fixed costs spread across more units → lower cost per individual item.",
  27:"QA is built into the process throughout; QC inspects the finished output.",
  28:"Switching from solvent to water-based adhesive = cutting harmful chemical emissions.",
  29:"Additive = building up material layer by layer, not machining it away.",
  30:"Shaped die, sheet metal, thousands per hour — which mass-forming process?",
  // Materials & Properties
  31:"Resisting sudden impact without fracturing = absorbing shock energy.",
  32:"Returns to original shape after load is removed — like a spring or elastic band.",
  33:"Alternating grain directions across plies distributes stress in multiple directions.",
  34:"A composite combines two materials to gain the advantages of both.",
  35:"Chromium forms a thin protective oxide layer on the steel surface — what does it prevent?",
  36:"Drawing into wire requires continuous stretching without the material snapping.",
  37:"Shatters without deforming first = no plastic deformation = brittle failure.",
  38:"Thermosetting = permanently set by heat and cannot be re-melted.",
  39:"Aerospace demands the highest possible strength-to-weight ratio.",
  40:"Galvanising coats steel in zinc. Zinc sacrificially protects the iron beneath.",
  41:"A shape memory alloy returns to a pre-programmed shape when triggered by heat.",
  42:"Vacuum forming uses heat to soften and suction to shape — which material group?",
  43:"Tensile strength = maximum stress a material can withstand while being pulled apart.",
  44:"Hardness = resistance to surface indentation — think Brinell or Vickers test.",
  45:"Consider renewability, recyclability, and the energy needed to process the material.",
  // Modelling & Prototyping
  46:"Small-scale, physical, showing form and proportion — which model type?",
  47:"A mock-up is rough and tests physical shape and scale, not working mechanism.",
  48:"FDM = filament melted and extruded layer by layer — the common desktop 3D printing process.",
  49:"Subtractive = start with a solid block and remove material until the form is reached.",
  50:"Iterative = repeated cycles of build → test → refine → repeat.",
  51:"CAD creates accurate digital drawings and 3D models for development and manufacture.",
  52:"Full-size, foam, testing how it feels in the hand — which model category?",
  53:"Virtual prototyping removes the cost of physical materials and fabrication time.",
  54:"Laser cutting uses a focused beam to remove material — additive or subtractive?",
  55:"Breadboard = temporary, no-solder circuit building for testing and iteration.",
  56:"Concept models need to be made quickly by hand — which material cuts and shapes easily?",
  57:"Aerodynamic testing needs a model tested under controlled airflow conditions.",
  58:"Tolerancing in CAD sets the acceptable dimensional variation for manufactured parts.",
  59:"Rapid prototyping shrinks the time between digital design and physical object.",
  60:"FEA simulates stress digitally — no physical prototype or testing required.",
  // Resource Management & Sustainability
  61:"The waste hierarchy: the most preferred option prevents waste from being created at all.",
  62:"End-of-pipe treats pollution after it's produced; cleaner production eliminates it at source.",
  63:"Taking waste from one process and making something new from it — which term applies?",
  64:"Circular = materials loop back into use; linear = take, make, dispose.",
  65:"Cradle-to-cradle: every material at end of life becomes a resource for something new.",
  66:"LCA measures total environmental impact from raw material extraction through to disposal.",
  67:"Design for disassembly makes it easy to separate components and materials at end of life.",
  68:"Bioplastics are derived from plants, not petroleum — what does their origin affect?",
  69:"EPR shifts responsibility for end-of-life disposal and recycling to the manufacturer.",
  70:"Downcycling = recycled into a product of lower quality or reduced function.",
  71:"Triple bottom line has three pillars — two are planet and profit. What's the third?",
  72:"Planned obsolescence deliberately shortens lifespan to drive repeat purchases.",
  73:"Biomimicry looks to nature's evolved solutions to solve human design problems.",
  74:"Biomimicry draws on nature — think of Velcro, lotus-effect surfaces, or whale-fin turbine blades.",
  75:"Waste mitigation targets the source — reducing waste before it is created.",
  // Classic Design
  76:"A classic design transcends its era — what quality allows it to remain relevant across generations?",
  77:"Retro-styling borrows visual cues from the past — what emotional response does it target?",
  78:"Rams said 'as little as possible' — which design value does minimal form serve?",
  79:"Honest design doesn't deceive about what a product is, does, or is made of.",
  80:"Semantics = meaning. What does a product 'communicate' through its form?",
  81:"A door handle that shows you how to use it without any instructions — which design concept?",
  82:"The Coke contour bottle — what makes it instantly identifiable even in the dark?",
  83:"Design language = consistent visual and formal vocabulary across a product range.",
  84:"In classic design, do aesthetics and function compete, complement, or override each other?",
  85:"Emotional durability = users keep a product long-term because they form a bond with it.",
  86:"Semiotics = signs and their meaning. In design, this covers how form communicates.",
  87:"What quality do most iconic designs share — trend-following, or something more enduring?",
  88:"'Long-lasting' in Rams' sense is about relevance over time, not just physical durability.",
  89:"Retro = deliberately referencing a past era. What is the specific term for this?",
  90:"Rams' ten principles are specific — look for the one that matches exactly.",
  // Intellectual Property
  91:"Patents protect inventions and manufacturing processes, with a fixed term of protection.",
  92:"Copyright is automatic upon creation — no registration required.",
  93:"Registering a logo to stop confusingly similar marks = which IP right?",
  94:"A distinctive woven pattern is a surface aesthetic feature — which right protects appearance?",
  95:"Open-source means the source code is freely available and can be modified.",
  96:"Standard patents last 20 years from the filing date, not from when they are granted.",
  97:"A patent cannot protect something abstract, mathematical, or naturally occurring.",
  98:"Licensing = allowing others to use your IP in exchange for royalty payments.",
  99:"Design rights protect the visual/aesthetic appearance of a product, not how it works.",
  100:"A recipe kept secret and never filed = which type of IP protection?",
  101:"Copyright in most jurisdictions lasts much longer than a 20-year patent.",
  102:"Passing off = making your product appear to be someone else's — which IP right is most relevant?",
  103:"The Madrid System is an international registration system for a specific IP right.",
  104:"Using someone else's work without permission or licence = infringement of which right?",
  105:"Utility models have shorter protection periods and lower novelty requirements than full patents.",
  // Electronics & Smart Products
  106:"IoT = physical objects embedded with sensors, connected to the internet to share data.",
  107:"Learns your schedule, adjusts automatically = uses feedback and artificial intelligence.",
  108:"Always-connected devices = potential vulnerability. What type of risk does that create?",
  109:"A PCB physically mounts and electrically connects all the components in a circuit.",
  110:"A sensor detects something from the environment and converts it into an electrical signal.",
  111:"A microcontroller integrates processor, memory, and I/O into a single chip.",
  112:"A resistor resists — what does it limit the flow of in a circuit?",
  113:"A capacitor stores — what does it store and then release when needed?",
  114:"An actuator converts an electrical signal into physical movement or action.",
  115:"Bluetooth is a short-range wireless standard — what is its primary use case?",
  116:"A diode allows current to flow in one direction only — like a one-way valve.",
  117:"HCI focuses on how users interact with computer systems and digital interfaces.",
  118:"Wearable technology is distinctive because it is worn directly on the body.",
  119:"LDR = Light-Dependent Resistor. What happens to its resistance in bright light?",
  120:"Closed-loop = uses output feedback to correct and adjust the system automatically.",
  // Energy & Power
  121:"Renewable = replenished naturally and indefinitely. Which source on the list qualifies?",
  122:"A motor outputs motion — kinetic energy is the energy of movement.",
  123:"LEDs convert more electrical energy into light and less into wasted heat.",
  124:"Passive solar uses the building's own fabric — orientation, glazing, thermal mass — to capture heat.",
  125:"Efficiency = useful energy output divided by total energy input, expressed as a percentage.",
  126:"PV = photovoltaic. 'Photo' = light. What does a solar panel convert light directly into?",
  127:"A wind turbine's blades rotate when pushed by moving air — what type of energy is wind?",
  128:"A heat pump moves heat from outside to inside — it doesn't generate heat, it relocates it.",
  129:"Carbon footprint = all greenhouse gas emissions across a product's or organisation's lifecycle.",
  130:"A fuel cell generates electricity from a chemical reaction between hydrogen and oxygen.",
  131:"Energy harvesting captures ambient energy (vibration, light, heat) that would otherwise be wasted.",
  132:"Insulation slows heat transfer — which energy principle does that represent?",
  133:"Geothermal energy comes from heat stored within the Earth itself.",
  134:"Smart grid uses digital communication to match supply to demand in real time.",
  135:"Among coal, oil, and natural gas — which releases the most CO₂ per unit of energy?",
};

// ─── DID YOU KNOW? FACTS (one per topic, shown on results for weakest area) ───
const DYK_FACTS = {
  "Human Factors & Ergonomics": "Did you know? The term 'ergonomics' comes from the Greek words ergon (work) and nomos (natural laws). It was first used in 1949 by Wojciech Jastrzębowski.",
  "Manufacturing & Production": "Did you know? Toyota's famous Just-in-Time system was inspired by how American supermarkets restock shelves — only replacing what customers had already taken.",
  "Materials & Properties": "Did you know? Aerogel, the lightest solid material ever created, is 99.8% air and can support 4,000 times its own weight. It was first made in 1931.",
  "Modelling & Prototyping": "Did you know? The first 3D-printed object was created by Chuck Hull in 1983. He invented stereolithography (SLA) and went on to co-found 3D Systems.",
  "Resource Management & Sustainability": "Did you know? The Ellen MacArthur Foundation estimates that adopting a circular economy globally could generate $4.5 trillion in economic benefits by 2030.",
  "Classic Design": "Did you know? Dieter Rams' ten principles of good design, developed at Braun in the 1960s, were a direct inspiration for Apple's design philosophy under Jony Ive.",
  "Intellectual Property": "Did you know? The world's first patent law was enacted in Venice in 1474, granting inventors a 10-year exclusive right over their creations.",
  "Electronics & Smart Products": "Did you know? There are estimated to be over 15 billion IoT-connected devices in the world today — more than double the global human population.",
  "Energy & Power": "Did you know? Solar panels are now the cheapest source of electricity in history. The cost of solar power has fallen by over 90% in the last decade alone.",
};

const BADGES = [
  { id:"first_blood",   icon:"🎯", label:"First Point",       desc:"Get your first correct answer",                  check:(s,st,a)=>a.filter(x=>x.correct).length===1 },
  { id:"streak3",       icon:"🔥", label:"On Fire",           desc:"3 correct answers in a row",                     check:(s,st,a)=>s>=3 },
  { id:"streak5",       icon:"⚡", label:"Lightning",         desc:"5 correct answers in a row",                     check:(s,st,a)=>s>=5 },
  { id:"streak10",      icon:"💥", label:"Unstoppable",       desc:"10 correct in a row",                            check:(s,st,a)=>s>=10 },
  { id:"perfect_topic", icon:"🏅", label:"Topic Master",      desc:"100% on all questions in one topic",             check:(s,st,a,q,done)=>done && (() => { const t=q.topic; const all=a.filter(x=>x.q.topic===t); return all.length>0 && all.every(x=>x.correct); })() },
  { id:"speed",         icon:"⏩", label:"Speed Reader",      desc:"Answer correctly in under 8 seconds",            check:(s,st,a,q,done,elapsed)=>a[a.length-1]?.correct && elapsed<=8 },
  { id:"halfway",       icon:"🌗", label:"Halfway There",     desc:"Complete 50% of the quiz",                       check:(s,st,a,q,done,e,idx,total)=>idx===Math.floor(total/2) },
  { id:"perfect_run",   icon:"🌟", label:"Perfect Run",       desc:"Complete a quiz with 100% score",                check:(s,st,a,q,done)=>done && a.length>0 && a.every(x=>x.correct) },
  { id:"comeback",      icon:"🔄", label:"Comeback",          desc:"Get 3 right in a row after a wrong",             check:(s,st,a)=>{ const l=a.length; return l>=4 && !a[l-4].correct && a[l-3].correct && a[l-2].correct && a[l-1].correct; } },
  // ── Sprint badges ──────────────────────────────────────────────────────────
  { id:"sprint_clear",  icon:"🚀", label:"Sprint Cleared",    desc:"Complete a Sprint with 15+ correct",             check:(s,st,a,q,done,e,idx,total,mode)=>done && mode==="sprint" && a.filter(x=>x.correct).length>=15 },
  { id:"sprint_flawless",icon:"⚡",label:"Flawless Sprint",   desc:"Complete a Sprint with 100% — no time-outs",     check:(s,st,a,q,done,e,idx,total,mode)=>done && mode==="sprint" && a.length>0 && a.every(x=>x.correct && !x.timedOut) },
  { id:"sprint_5",      icon:"💨", label:"Fast Five",         desc:"5 correct in a row in Sprint mode",              check:(s,st,a,q,done,e,idx,total,mode)=>mode==="sprint" && s>=5 },
  // ── Sudden Death badges ────────────────────────────────────────────────────
  { id:"sd_survive5",   icon:"💀", label:"Survived 5",        desc:"Reach Q5 in Sudden Death",                       check:(s,st,a,q,done,e,idx,total,mode)=>mode==="sudden" && a.length>=5 },
  { id:"sd_survive10",  icon:"☠️", label:"Survived 10",       desc:"Reach Q10 in Sudden Death",                      check:(s,st,a,q,done,e,idx,total,mode)=>mode==="sudden" && a.length>=10 },
  { id:"sd_flawless",   icon:"🏆", label:"Sudden Death Master",desc:"Complete all 15 Sudden Death questions unbeaten", check:(s,st,a,q,done,e,idx,total,mode)=>done && mode==="sudden" && a.length===SUDDEN_DEATH_COUNT && a.every(x=>x.correct) },
];

function shuffle(arr) {
  const a = [...arr];
  const rnd = new Uint32Array(a.length);
  crypto.getRandomValues(rnd);
  for (let i = a.length - 1; i > 0; i--) {
    const j = rnd[i] % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─────────────────────────────────────────────────────────────────────────────
// TIMER
// ─────────────────────────────────────────────────────────────────────────────
function Timer({ running, seconds, setSeconds }) {
  const ref = useRef(null);
  useEffect(() => {
    if (running) ref.current = setInterval(() => setSeconds(s => s + 1), 1000);
    else clearInterval(ref.current);
    return () => clearInterval(ref.current);
  }, [running]);
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return <span style={{ fontFamily:"monospace", fontSize:"13px", color: seconds>3600?"#ef4444":"#9ca3af", letterSpacing:"0.1em" }}>⏱ {m}:{s}</span>;
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────
const S = {
  root: { minHeight:"100vh", background:"#1e2235", color:"#e8e3dc", fontFamily:"'Georgia','Times New Roman',serif", padding:0 },
  header: { borderBottom:"1px solid #2e3450", padding:"16px 24px", display:"flex", alignItems:"center", justifyContent:"space-between", background:"#181c2e" },
  logo: { fontFamily:"Georgia,serif", fontSize:"15px", fontWeight:"700", letterSpacing:"0.15em", color:"#f59e0b", textTransform:"uppercase" },
  logoSub: { color:"#6b7280", fontSize:"11px", letterSpacing:"0.1em" },
  container: { maxWidth:"800px", margin:"0 auto", padding:"32px 24px" },
  card: { background:"#252a40", border:"1px solid #2e3450", borderRadius:"8px", padding:"28px", marginBottom:"20px" },
  btn: { background:"#f59e0b", color:"#0f0f0f", border:"none", borderRadius:"6px", padding:"12px 24px", fontFamily:"Georgia,serif", fontWeight:"700", fontSize:"15px", cursor:"pointer", letterSpacing:"0.05em" },
  btnSec: { background:"transparent", color:"#9ca3af", border:"1px solid #3a4060", borderRadius:"6px", padding:"10px 20px", fontFamily:"Georgia,serif", fontSize:"14px", cursor:"pointer" },
  select: { background:"#252a40", border:"1px solid #3a4060", borderRadius:"6px", color:"#e8e3dc", padding:"10px 16px", fontFamily:"Georgia,serif", fontSize:"14px", cursor:"pointer", outline:"none" },
  tag: (t) => ({ display:"inline-block", background:(TOPIC_COLORS[t]||"#6b7280")+"22", color:TOPIC_COLORS[t]||"#9ca3af", border:`1px solid ${(TOPIC_COLORS[t]||"#6b7280")}44`, padding:"3px 10px", borderRadius:"4px", fontSize:"11px", fontWeight:"700", letterSpacing:"0.08em", textTransform:"uppercase", fontFamily:"monospace" }),
};

// ─────────────────────────────────────────────────────────────────────────────
// BADGE TOAST
// ─────────────────────────────────────────────────────────────────────────────
function BadgeToast({ badge, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 3200); return () => clearTimeout(t); }, []);
  return (
    <div style={{ position:"fixed", bottom:"32px", left:"50%", transform:"translateX(-50%)", zIndex:999,
      background:"#2a2040", border:"2px solid #f59e0b", borderRadius:"12px", padding:"14px 24px",
      display:"flex", alignItems:"center", gap:"12px", boxShadow:"0 8px 32px #0008",
      animation:"slideUp 0.4s ease" }}>
      <style>{`@keyframes slideUp{from{opacity:0;transform:translateX(-50%) translateY(20px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}`}</style>
      <span style={{ fontSize:"28px" }}>{badge.icon}</span>
      <div>
        <div style={{ color:"#f59e0b", fontFamily:"monospace", fontSize:"11px", letterSpacing:"0.12em", textTransform:"uppercase" }}>Badge Unlocked!</div>
        <div style={{ color:"#fff", fontWeight:"700", fontSize:"15px" }}>{badge.label}</div>
        <div style={{ color:"#9ca3af", fontSize:"12px" }}>{badge.desc}</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// XP FLASH
// ─────────────────────────────────────────────────────────────────────────────
function XPFlash({ xp, streak }) {
  return (
    <div style={{ position:"fixed", top:"80px", right:"24px", zIndex:998,
      textAlign:"right", pointerEvents:"none" }}>
      <style>{`@keyframes floatUp{0%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(-40px)}}`}</style>
      <div style={{ animation:"floatUp 0.9s ease forwards", color:"#f59e0b", fontFamily:"monospace", fontWeight:"700", fontSize:"22px" }}>+{xp} XP</div>
      {streak >= 3 && <div style={{ animation:"floatUp 0.9s 0.1s ease forwards", color:"#ef4444", fontFamily:"monospace", fontSize:"13px" }}>🔥 {streak} streak!</div>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// APP
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("home");
  const [selectedTopics, setSelectedTopics] = useState([]);
  const toggleTopic = (t) => setSelectedTopics(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);
  const [quizMode, setQuizMode] = useState("r10");
  const [queue, setQueue] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [timerSecs, setTimerSecs] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [streak, setStreak] = useState(0);
  const [xp, setXP] = useState(0);
  const [earnedBadges, setEarnedBadges] = useState([]);
  const [toastBadge, setToastBadge] = useState(null);
  const [showXPFlash, setShowXPFlash] = useState(false);
  const [xpFlashKey, setXPFlashKey] = useState(0);
  const [qTimer, setQTimer] = useState(0);
  const [timeExpired, setTimeExpired] = useState(false);
  const [lastTopicScores, setLastTopicScores] = useState(null);
  const [hintShown, setHintShown] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [sessionHistory, setSessionHistory] = useState(null); // last completed session summary
  const [questionAnimKey, setQuestionAnimKey] = useState(0);
  const [suddenDeathOver, setSuddenDeathOver] = useState(false);
  const qTimerRef = useRef(null);

  // ── FLAG SYSTEM ──────────────────────────────────────────
  const FLAG_ENDPOINT = "https://script.google.com/macros/s/AKfycbxHaFtFjydMUSO-U-GTNLx3yV4d-3DNmdX5i_31unLXQacFrpXY7A_tBs9MvpnjITDB/exec";
  const [flagOpen, setFlagOpen] = useState(false);
  const [flagType, setFlagType] = useState("");
  const [flagNote, setFlagNote] = useState("");
  const [flagStatus, setFlagStatus] = useState("idle"); // idle | sending | done | error

  const submitFlag = (flag) => {
    setFlagStatus("sending");
    const params = new URLSearchParams({
      id:        flag.id,
      topic:     flag.topic,
      question:  flag.question,
      answer:    flag.correctAnswer,
      issueType: flag.issueType,
      note:      flag.note,
      quizMode:  flag.quizMode,
    });
    fetch(FLAG_ENDPOINT + "?" + params.toString(), { method:"GET", mode:"no-cors" })
      .then(() => { setFlagStatus("done"); setFlagOpen(false); })
      .catch(() => { setFlagStatus("error"); });
  };
  const resetFlagPanel = () => { setFlagOpen(false); setFlagType(""); setFlagNote(""); setFlagStatus("idle"); };
  const filteredQs = selectedTopics.length === 0 ? QUESTIONS : QUESTIONS.filter(q => selectedTopics.includes(q.topic));

  const startQuiz = () => {
    let pool;
    if (quizMode === "weak" && lastTopicScores) {
      // Pick bottom 3 topics by score, then shuffle all their questions
      const sorted = TOPICS
        .filter(t => lastTopicScores[t] !== undefined)
        .sort((a, b) => lastTopicScores[a] - lastTopicScores[b]);
      const weakTopics = sorted.slice(0, 3);
      pool = shuffle(QUESTIONS.filter(q => weakTopics.includes(q.topic)));
    } else {
      pool = selectedTopics.length === 0 ? QUESTIONS : QUESTIONS.filter(q => selectedTopics.includes(q.topic));
      if (quizMode === "r10") pool = shuffle(pool).slice(0, 10);
      else if (quizMode === "r15") pool = shuffle(pool).slice(0, 15);
      else if (quizMode === "r20") pool = shuffle(pool).slice(0, 20);
      else if (quizMode === "sprint") pool = shuffle(pool).slice(0, 20);
      else if (quizMode === "sudden") pool = shuffle(pool).slice(0, SUDDEN_DEATH_COUNT);
      else pool = shuffle(pool);
    }
    setQueue(pool); setQIndex(0); setSelected(null); setRevealed(false);
    setAnswers([]); setTimerSecs(0); setTimerRunning(true);
    setStreak(0); setXP(0); setEarnedBadges([]); setToastBadge(null);
    setQTimer(0); setTimeExpired(false); setHintShown(false); setHintUsed(false);
    setSuddenDeathOver(false);
    resetFlagPanel();
    setQuestionAnimKey(k => k + 1); setScreen("quiz");
  };

  const currentQ = queue[qIndex];

  // Per-question countdown timer
  useEffect(() => {
    if (screen === "quiz" && !revealed) {
      setQTimer(0);
      setTimeExpired(false);
      qTimerRef.current = setInterval(() => setQTimer(t => t + 1), 1000);
    } else {
      clearInterval(qTimerRef.current);
    }
    return () => clearInterval(qTimerRef.current);
  }, [qIndex, screen, revealed]);

  // Auto-submit when time runs out
  useEffect(() => {
    const timeLimit = quizMode === "sprint" ? SPRINT_TIME_LIMIT : QUESTION_TIME_LIMIT;
    if (screen === "quiz" && !revealed && qTimer >= timeLimit) {
      clearInterval(qTimerRef.current);
      setTimeExpired(true);
      setRevealed(true);
      setStreak(0);
      const newAnswers = [...answers, { id: currentQ?.id, correct: false, selected: null, q: currentQ, timedOut: true }];
      setAnswers(newAnswers);
      // Sudden death: time-out = wrong = game over
      if (quizMode === "sudden") setSuddenDeathOver(true);
    }
  }, [qTimer, screen, revealed, quizMode]);

  const checkBadges = useCallback((newStreak, newAnswers, isDone, qTimerVal) => {
    const ctx = [newStreak, null, newAnswers, currentQ, isDone, qTimerVal, qIndex, queue.length, quizMode];
    BADGES.forEach(b => {
      if (!earnedBadges.includes(b.id) && b.check(...ctx)) {
        setEarnedBadges(prev => [...prev, b.id]);
        setToastBadge(b);
      }
    });
  }, [earnedBadges, currentQ, qIndex, queue.length, quizMode]);

  const handleSelect = (letter) => { if (!revealed) setSelected(letter); };

  const handleCheck = () => {
    if (!selected) return;
    setRevealed(true);
    const correct = selected === currentQ.answer;
    const newStreak = correct ? streak + 1 : 0;
    let gained = correct ? Math.max(10, 10 + (newStreak - 1) * 5) : 0;
    if (correct && hintUsed) gained = Math.max(0, gained - 5); // hint penalty
    const newAnswers = [...answers, { id: currentQ.id, correct, selected, q: currentQ, hintUsed }];
    setAnswers(newAnswers);
    setStreak(newStreak);
    if (correct) {
      setXP(x => x + gained);
      setShowXPFlash(true); setXPFlashKey(k => k + 1);
      setTimeout(() => setShowXPFlash(false), 1000);
    }
    checkBadges(newStreak, newAnswers, false, qTimer);
    // Sudden death: wrong answer ends the run after a brief delay
    if (quizMode === "sudden" && !correct) {
      setTimeout(() => setSuddenDeathOver(true), 800);
    }
  };

  const handleNext = () => {
    // In sudden death, if game is over just go to results
    if (quizMode === "sudden" && suddenDeathOver) {
      setTimerRunning(false);
      checkBadges(streak, answers, true, qTimer);
      const scores = {};
      TOPICS.forEach(t => {
        const qs = answers.filter(a => a.q?.topic === t);
        if (qs.length > 0) scores[t] = Math.round((qs.filter(a => a.correct).length / qs.length) * 100);
      });
      if (Object.keys(scores).length > 0) setLastTopicScores(scores);
      const correct = answers.filter(a => a.correct).length;
      const sorted = Object.entries(scores).sort((a,b) => b[1]-a[1]);
      setSessionHistory({
        mode: quizMode, total: answers.length, correct,
        pct: Math.round((correct / (answers.length || 1)) * 100),
        topTopic: sorted[0]?.[0], topPct: sorted[0]?.[1],
        botTopic: sorted[sorted.length-1]?.[0], botPct: sorted[sorted.length-1]?.[1],
        secs: timerSecs,
      });
      setScreen("results");
      return;
    }
    const isDone = qIndex + 1 >= queue.length;
    if (isDone) {
      setTimerRunning(false);
      checkBadges(streak, answers, true, qTimer);
      const scores = {};
      TOPICS.forEach(t => {
        const qs = answers.filter(a => a.q?.topic === t);
        if (qs.length > 0) scores[t] = Math.round((qs.filter(a => a.correct).length / qs.length) * 100);
      });
      if (Object.keys(scores).length > 0) setLastTopicScores(scores);
      const correct = answers.filter(a => a.correct).length;
      const sorted = Object.entries(scores).sort((a,b) => b[1]-a[1]);
      setSessionHistory({
        mode: quizMode, total: answers.length, correct,
        pct: Math.round((correct / answers.length) * 100),
        topTopic: sorted[0]?.[0], topPct: sorted[0]?.[1],
        botTopic: sorted[sorted.length-1]?.[0], botPct: sorted[sorted.length-1]?.[1],
        secs: timerSecs,
      });
      setScreen("results");
    } else {
      setQIndex(i => i + 1); setSelected(null); setRevealed(false);
      setTimeExpired(false); setHintShown(false); setHintUsed(false);
      resetFlagPanel();
      setQuestionAnimKey(k => k + 1);
    }
  };

  const progressPct = queue.length > 0 ? (qIndex / queue.length) * 100 : 0;
  const correctCount = answers.filter(a => a.correct).length;

  const optionStyle = (letter) => {
    const isSelected = selected === letter;
    const correct = currentQ?.answer;
    let bg = "#1a1f33", border = "#3a4060", color = "#c9c3bc";
    if (revealed) {
      if (letter === correct) { bg = "#10b98133"; border = "#10b981"; color = "#6ee7b7"; }
      else if (isSelected) { bg = "#ef444433"; border = "#ef4444"; color = "#fca5a5"; }
    } else if (isSelected) { bg = "#f59e0b22"; border = "#f59e0b"; color = "#fde68a"; }
    return { display:"flex", alignItems:"flex-start", gap:"14px", padding:"14px 18px", borderRadius:"6px", marginBottom:"10px", background:bg, border:`1.5px solid ${border}`, color, cursor:revealed?"default":"pointer", transition:"all 0.15s ease", fontSize:"15px", lineHeight:"1.6" };
  };

  const badgeStyle = (letter) => {
    const isSelected = selected === letter;
    const correct = currentQ?.answer;
    let bg = "#252a40", color = "#6b7280", border = "#3a4060";
    if (revealed) {
      if (letter === correct) { bg = "#10b981"; color = "#fff"; border = "#10b981"; }
      else if (isSelected) { bg = "#ef4444"; color = "#fff"; border = "#ef4444"; }
    } else if (isSelected) { bg = "#f59e0b"; color = "#000"; border = "#f59e0b"; }
    return { minWidth:"28px", height:"28px", borderRadius:"4px", background:bg, border:`1.5px solid ${border}`, color, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"monospace", fontWeight:"700", fontSize:"13px", flexShrink:0, marginTop:"1px" };
  };

  // ── HOME ──────────────────────────────────────────────────────────────────
  if (screen === "home") return (
    <div style={S.root}>
      <div style={S.header}>
        <div style={{ display:"flex", alignItems:"center", gap:"16px" }}>
          <img src={ALASCA_LOGO} alt="ALASCA" style={{ height:"36px", objectFit:"contain", opacity:0.9 }} />
          <div style={{ width:"1px", height:"32px", background:"#2e3450" }} />
          <div>
            <div style={S.logo}>IB Design Technology</div>
            <div style={S.logoSub}>Paper 1 · Multiple Choice Practice</div>
          </div>
        </div>
        <div style={{ color:"#6b7280", fontFamily:"monospace", fontSize:"13px" }}>{QUESTIONS.length} questions · {TOPICS.length} topics</div>
      </div>
      <div style={S.container}>
        <div style={{ marginBottom:"36px" }}>
          <h1 style={{ fontSize:"32px", fontWeight:"400", marginBottom:"8px", color:"#fff" }}>Paper 1<br /><span style={{ color:"#f59e0b" }}>Multiple Choice</span></h1>
          <p style={{ color:"#9ca3af", fontSize:"16px", lineHeight:"1.8", marginBottom:"0" }}>{QUESTIONS.length} questions across all 9 exam topics — 15 per topic. Answer, get instant feedback, earn XP and badges as you go. Complete the <strong style={{ color:"#f59e0b" }}>Exam Sim (20 questions)</strong> to unlock your Predicted IB Grade.</p>
        </div>

        {/* Start card */}
        <div style={{ ...S.card, borderColor:"#f59e0b44" }}>
          <div style={{ marginBottom:"20px" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"8px" }}>
              <div style={{ color:"#9ca3af", fontSize:"12px", letterSpacing:"0.08em", textTransform:"uppercase" }}>
                Topics {selectedTopics.length > 0 && <span style={{ color:"#f59e0b", marginLeft:"6px" }}>({selectedTopics.length} selected)</span>}
              </div>
              {selectedTopics.length > 0 && <button onClick={()=>setSelectedTopics([])} style={{ background:"none", border:"none", color:"#6b7280", fontSize:"11px", cursor:"pointer", textDecoration:"underline", padding:0 }}>Clear all</button>}
            </div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:"6px" }}>
              {TOPICS.map(t => {
                const active = selectedTopics.includes(t);
                return (
                  <button key={t} onClick={()=>toggleTopic(t)} style={{ background: active ? "#f59e0b" : "#252a40", color: active ? "#1e2235" : "#9ca3af", border: active ? "1px solid #f59e0b" : "1px solid #3a4060", borderRadius:"20px", padding:"5px 12px", fontSize:"12px", fontFamily:"Georgia,serif", cursor:"pointer", fontWeight: active ? "700" : "400" }}>
                    {TOPIC_ICONS[t]} {t}
                  </button>
                );
              })}
            </div>
          </div>
          <div style={{ marginBottom:"20px" }}>
            <div style={{ color:"#9ca3af", fontSize:"12px", marginBottom:"6px", letterSpacing:"0.08em", textTransform:"uppercase" }}>Quiz Mode</div>
            <select style={{ ...S.select, width:"100%" }} value={quizMode} onChange={e=>setQuizMode(e.target.value)}>
              <option value="r10">Quick quiz — 10 questions</option>
              <option value="r15">Standard quiz — 15 questions</option>
              <option value="r20">Exam sim — 20 questions ★</option>
              <option value="sprint">⚡ Sprint — 20 questions · 20 sec per question</option>
              <option value="sudden">💀 Sudden Death — 15 questions · one wrong and it's over</option>
              {lastTopicScores && <option value="weak">⚠️ Weak topics — targeted practice</option>}
            </select>
          </div>
          {/* Weak topics preview */}
          {quizMode === "weak" && lastTopicScores && (() => {
            const sorted = TOPICS
              .filter(t => lastTopicScores[t] !== undefined)
              .sort((a, b) => lastTopicScores[a] - lastTopicScores[b])
              .slice(0, 3);
            return (
              <div style={{ background:"#1e1828", border:"1px solid #ef444444", borderRadius:"6px", padding:"14px 16px", marginBottom:"16px" }}>
                <div style={{ color:"#ef4444", fontFamily:"monospace", fontSize:"11px", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"10px" }}>⚠️ Targeting your 3 weakest topics</div>
                {sorted.map(t => (
                  <div key={t} style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"6px" }}>
                    <span style={{ fontSize:"14px" }}>{TOPIC_ICONS[t]}</span>
                    <span style={{ fontSize:"13px", color:"#c9c3bc", flex:1 }}>{t}</span>
                    <span style={{ fontFamily:"monospace", fontSize:"12px", fontWeight:"700", color:"#ef4444" }}>{lastTopicScores[t]}%</span>
                  </div>
                ))}
              </div>
            );
          })()}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:"12px" }}>
            <div style={{ color:"#9ca3af", fontSize:"13px" }}>
              {quizMode==="weak" ? "All questions from weak topics" : quizMode==="r10"?10:quizMode==="r15"?15:quizMode==="r20"?20:quizMode==="sprint"?20:quizMode==="sudden"?SUDDEN_DEATH_COUNT:filteredQs.length} {quizMode !== "weak" && "questions"}{selectedTopics.length > 0 ? " from " + selectedTopics.length + " topic" + (selectedTopics.length > 1 ? "s" : "") : " across all topics"}{quizMode==="sprint"?" · 20 seconds per question":quizMode==="sudden"?" · one wrong answer ends the run":""}{quizMode==="r20" && " · unlocks Predicted Grade"}
            </div>
            <button style={S.btn} onClick={startQuiz}>Begin Quiz →</button>
          </div>
        </div>

        {/* Session history */}
        {sessionHistory && (
          <div style={{ ...S.card, borderLeft:"3px solid #10b981", background:"#151e1a" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"14px" }}>
              <div style={{ color:"#10b981", fontFamily:"monospace", fontSize:"11px", letterSpacing:"0.1em", textTransform:"uppercase" }}>📋 Last Session</div>
              <div style={{ color:"#6b7280", fontFamily:"monospace", fontSize:"11px" }}>
                {sessionHistory.mode==="r20"?"Exam Sim":sessionHistory.mode==="r15"?"Standard":sessionHistory.mode==="r10"?"Quick":sessionHistory.mode==="sprint"?"⚡ Sprint":sessionHistory.mode==="sudden"?"💀 Sudden Death":sessionHistory.mode==="weak"?"Weak Topics":"Full"} · {Math.floor(sessionHistory.secs/60)}m {sessionHistory.secs%60}s
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"10px" }}>
              <div style={{ background:"#1e2338", borderRadius:"6px", padding:"12px", textAlign:"center" }}>
                <div style={{ fontSize:"28px", fontWeight:"700", fontFamily:"monospace", color: sessionHistory.pct>=70?"#10b981":sessionHistory.pct>=50?"#f59e0b":"#ef4444" }}>{sessionHistory.pct}%</div>
                <div style={{ fontSize:"11px", color:"#6b7280", marginTop:"4px" }}>{sessionHistory.correct}/{sessionHistory.total} correct</div>
              </div>
              <div style={{ background:"#1e2338", borderRadius:"6px", padding:"12px" }}>
                <div style={{ fontSize:"10px", color:"#10b981", fontFamily:"monospace", letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:"4px" }}>🏆 Strongest</div>
                <div style={{ fontSize:"12px", color:"#c9c3bc", lineHeight:"1.4" }}>{sessionHistory.topTopic}</div>
                <div style={{ fontFamily:"monospace", fontSize:"11px", color:"#10b981", marginTop:"2px" }}>{sessionHistory.topPct}%</div>
              </div>
              <div style={{ background:"#1e2338", borderRadius:"6px", padding:"12px" }}>
                <div style={{ fontSize:"10px", color:"#ef4444", fontFamily:"monospace", letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:"4px" }}>⚠️ Weakest</div>
                <div style={{ fontSize:"12px", color:"#c9c3bc", lineHeight:"1.4" }}>{sessionHistory.botTopic}</div>
                <div style={{ fontFamily:"monospace", fontSize:"11px", color:"#ef4444", marginTop:"2px" }}>{sessionHistory.botPct}%</div>
              </div>
            </div>
          </div>
        )}

        {/* Badges reference */}
        <div style={S.card}>
          <div style={{ color:"#9ca3af", fontSize:"12px", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"16px", fontFamily:"monospace" }}>Badges to Earn</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:"10px" }}>
            {BADGES.map(b=>(
              <div key={b.id} style={{ background:"#1e2338", borderRadius:"6px", padding:"12px", display:"flex", alignItems:"center", gap:"10px" }}>
                <span style={{ fontSize:"22px", opacity:0.6 }}>{b.icon}</span>
                <div>
                  <div style={{ fontSize:"12px", color:"#c9c3bc", fontWeight:"700" }}>{b.label}</div>
                  <div style={{ fontSize:"11px", color:"#6b7280" }}>{b.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Paper info */}
        <div style={{ ...S.card, borderTop:"3px solid #3b82f6" }}>
          <div style={{ color:"#3b82f6", fontSize:"12px", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:"12px", fontFamily:"monospace" }}>About Paper 1</div>
          <p style={{ color:"#c9c3bc", fontSize:"15px", lineHeight:"1.7", margin:"0 0 16px" }}>30 multiple-choice questions, 1 mark each, sat in 45 minutes. Tests broad knowledge across all DT topics using product contexts and stimulus material.</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"10px" }}>
            {[{l:"Standard",t:"45 min",c:"#e8e3dc"},{l:"+25% Extra Time",t:"56 min",c:"#f59e0b"},{l:"+50% Extra Time",t:"67 min",c:"#f97316"}].map(x=>(
              <div key={x.l} style={{ background:"#1e2338", borderRadius:"6px", padding:"14px", textAlign:"center" }}>
                <div style={{ fontSize:"22px", fontWeight:"700", color:x.c, fontFamily:"monospace" }}>{x.t}</div>
                <div style={{ fontSize:"12px", color:"#9ca3af", marginTop:"6px" }}>{x.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
        <div style={{ borderTop:"1px solid #2e3450", marginTop:"32px", paddingTop:"16px", paddingBottom:"32px", textAlign:"center", color:"#ffffff", fontSize:"12px", fontFamily:"monospace" }}>
          Created by Matt Uivel ·{' '}<a href='mailto:m.uivel@alasca.espritscholen.nl' style={{ color:'#ffffff', textDecoration:'none' }}>m.uivel@alasca.espritscholen.nl</a>
        </div>
    </div>
  );

  // ── QUIZ ──────────────────────────────────────────────────────────────────
  if (screen === "quiz" && currentQ) return (
    <div style={S.root}>
      {/* Badge toast */}
      {toastBadge && <BadgeToast badge={toastBadge} onDone={() => setToastBadge(null)} />}
      {/* XP flash */}
      {showXPFlash && <XPFlash key={xpFlashKey} xp={Math.max(10, 10 + (streak-1)*5)} streak={streak} />}

      <div style={S.header}>
        <div>
          <div style={S.logo}>IB Design Technology</div>
          <div style={S.logoSub}>Q {qIndex+1} / {queue.length}
            {quizMode==="sprint" && <span style={{ marginLeft:8, color:"#f59e0b", fontFamily:"monospace", fontSize:"10px", letterSpacing:"0.08em" }}>⚡ SPRINT</span>}
            {quizMode==="sudden" && <span style={{ marginLeft:8, color:"#ef4444", fontFamily:"monospace", fontSize:"10px", letterSpacing:"0.08em" }}>💀 SUDDEN DEATH</span>}
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:"16px" }}>
          <Timer running={timerRunning} seconds={timerSecs} setSeconds={setTimerSecs} />
          {/* Pace indicator — exam sim only */}
          {quizMode === "r20" && (() => {
            const expected = qIndex * QUESTION_TIME_LIMIT;
            const diff = timerSecs - expected;
            const paceLabel = diff > 20 ? "Behind pace" : diff < -20 ? "Ahead of pace" : "On pace";
            const paceColor = diff > 20 ? "#ef4444" : diff < -20 ? "#10b981" : "#f59e0b";
            const paceIcon = diff > 20 ? "🐢" : diff < -20 ? "⚡" : "✓";
            return <span style={{ fontFamily:"monospace", fontSize:"12px", color:paceColor }}>{paceIcon} {paceLabel}</span>;
          })()}
          {/* Streak indicator */}
          {streak >= 2 && (
            <span style={{ fontFamily:"monospace", fontSize:"13px", color:"#ef4444", fontWeight:"700" }}>
              {streak >= 5 ? "💥" : streak >= 3 ? "🔥" : "✨"} {streak}
            </span>
          )}
          {/* XP total */}
          <span style={{ fontFamily:"monospace", fontSize:"13px", color:"#f59e0b", fontWeight:"700" }}>{xp} XP</span>
          <span style={{ fontFamily:"monospace", fontSize:"13px", color:"#10b981" }}>{correctCount}/{answers.length}</span>
          <button style={S.btnSec} onClick={()=>{ setTimerRunning(false); setScreen("home"); }}>← Exit</button>
        </div>
      </div>

      {/* Segmented progress bar — one segment per question */}
      <div style={{ display:"flex", gap:"2px", padding:"0 0", height:"6px", background:"#1a1f33" }}>
        {queue.map((q,i) => {
          const ans = answers.find(a => a.id === q.id);
          let bg = "#2e3450";
          if (ans) bg = ans.correct ? "#10b981" : "#ef4444";
          else if (i === qIndex) bg = TOPIC_COLORS[currentQ.topic] || "#f59e0b";
          return <div key={i} style={{ flex:1, background:bg, transition:"background 0.3s" }} />;
        })}
      </div>

      <div style={S.container}>
        {/* Meta row */}
        <div style={{ display:"flex", gap:"8px", alignItems:"center", marginBottom:"20px", flexWrap:"wrap" }}>
          <span style={S.tag(currentQ.topic)}>{TOPIC_ICONS[currentQ.topic]} {currentQ.topic}</span>
          {earnedBadges.length > 0 && (
            <div style={{ marginLeft:"auto", display:"flex", gap:"4px" }}>
              {BADGES.filter(b => earnedBadges.includes(b.id)).map(b=>(
                <span key={b.id} title={b.label} style={{ fontSize:"18px", cursor:"default" }}>{b.icon}</span>
              ))}
            </div>
          )}
        </div>

        {/* Animated question wrapper */}
        <div key={questionAnimKey} style={{ animation:"questionSlide 0.35s ease" }}>
          <style>{`@keyframes questionSlide{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}`}</style>

          {/* Question */}
          <div style={{ ...S.card, borderLeft:`3px solid ${TOPIC_COLORS[currentQ.topic]||"#6b7280"}`, marginBottom:"10px" }}>
            <p style={{ margin:0, fontSize:"18px", lineHeight:"1.7", color:"#fff" }}>{currentQ.question}</p>
          </div>

          {/* Countdown timer bar */}
          {!revealed && (() => {
            const timeLimit = quizMode === "sprint" ? SPRINT_TIME_LIMIT : QUESTION_TIME_LIMIT;
            const remaining = timeLimit - qTimer;
            const pct = (remaining / timeLimit) * 100;
            const barColor = quizMode === "sprint"
              ? (remaining > 12 ? "#10b981" : remaining > 6 ? "#f59e0b" : "#ef4444")
              : (remaining > 30 ? "#10b981" : remaining > 15 ? "#f59e0b" : "#ef4444");
            return (
              <div style={{ marginBottom:"16px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"4px" }}>
                  <span style={{ fontFamily:"monospace", fontSize:"11px", color:"#6b7280", letterSpacing:"0.08em", textTransform:"uppercase" }}>
                    {quizMode==="sprint" ? "⚡ Sprint timer" : "Time remaining"}
                  </span>
                  <span style={{ fontFamily:"monospace", fontSize:"13px", fontWeight:"700", color: barColor, transition:"color 0.5s" }}>{remaining}s</span>
                </div>
                <div style={{ height:"4px", background:"#1a1f33", borderRadius:"2px", overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${pct}%`, background:barColor, borderRadius:"2px", transition:"width 1s linear, background 0.5s" }} />
                </div>
              </div>
            );
          })()}

          {/* Hint */}
          {!revealed && (
            <div style={{ marginBottom:"12px" }}>
              {!hintShown
                ? <button style={{ ...S.btnSec, fontSize:"12px", padding:"6px 14px", color:"#f59e0b", borderColor:"#f59e0b44" }}
                    onClick={() => { setHintShown(true); setHintUsed(true); setXP(x => Math.max(0, x - 5)); }}>
                    💡 Show hint <span style={{ color:"#6b7280", marginLeft:"4px" }}>(-5 XP)</span>
                  </button>
                : <div style={{ background:"#1c1a0e", border:"1px solid #f59e0b44", borderRadius:"6px", padding:"10px 14px", fontSize:"13px", color:"#fde68a", lineHeight:"1.6" }}>
                    💡 {QUESTION_HINTS[currentQ.id] || "Think carefully about each option before selecting."}
                  </div>
              }
            </div>
          )}

          {/* Options */}
          <div style={{ marginBottom:"20px" }}>
            {currentQ.options.map(opt => {
              const letter = opt.charAt(0);
              const text = opt.slice(3);
              return (
                <div key={letter} style={optionStyle(letter)} onClick={()=>handleSelect(letter)}>
                  <div style={badgeStyle(letter)}>{letter}</div>
                  <span style={{ flex:1 }}>{text}</span>
                  {revealed && letter === currentQ.answer && <span style={{ color:"#10b981", fontSize:"18px", flexShrink:0 }}>✓</span>}
                  {revealed && letter === selected && letter !== currentQ.answer && <span style={{ color:"#ef4444", fontSize:"18px", flexShrink:0 }}>✗</span>}
                </div>
              );
            })}
          </div>

          {/* Sudden Death — game over banner */}
          {quizMode === "sudden" && suddenDeathOver && (
            <div style={{ background:"#1a0808", border:"2px solid #ef4444", borderRadius:"8px", padding:"18px 22px", marginBottom:"18px", textAlign:"center" }}>
              <div style={{ fontSize:"32px", marginBottom:"4px" }}>💀</div>
              <div style={{ color:"#ef4444", fontFamily:"monospace", fontWeight:"700", fontSize:"14px", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"4px" }}>SUDDEN DEATH — GAME OVER</div>
              <div style={{ color:"#9ca3af", fontSize:"13px" }}>You survived {answers.filter(a=>a.correct).length} correct answer{answers.filter(a=>a.correct).length!==1?"s":""}.</div>
            </div>
          )}

          {/* Explanation */}
          {revealed && (
            <div style={{ ...S.card, borderLeft:"3px solid #8b5cf6", background:"#1e1828", marginBottom:"20px" }}>
              <div style={{ color:"#a78bfa", fontSize:"12px", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"8px", fontFamily:"monospace" }}>
                {timeExpired
                  ? `⏱ Time's up! — Answer: ${currentQ.answer}`
                  : selected === currentQ.answer
                    ? `✓ Correct! +${Math.max(hintUsed?5:10,(hintUsed?5:10)+(streak-1)*5)} XP${hintUsed?" · hint used":""}`
                    : `✗ Incorrect — Answer: ${currentQ.answer}`}
                {streak >= 3 && selected === currentQ.answer && <span style={{ color:"#ef4444", marginLeft:"10px" }}>🔥 {streak} streak!</span>}
              </div>
              <p style={{ margin:0, color:"#c9c3bc", fontSize:"15px", lineHeight:"1.7" }}>{currentQ.explanation}</p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div style={{ display:"flex", gap:"12px" }}>
          {!revealed
            ? <button style={{ ...S.btn, opacity:selected?1:0.4, cursor:selected?"pointer":"not-allowed" }} onClick={handleCheck} disabled={!selected}>Check Answer</button>
            : <button style={{ ...S.btn, ...(quizMode==="sudden" && suddenDeathOver ? { background:"#ef4444" } : {}) }} onClick={handleNext}>
                {quizMode==="sudden" && suddenDeathOver ? "See Results \u2192" : qIndex+1>=queue.length?"See Results \u2192":"Next Question \u2192"}
              </button>
          }
          {!revealed && quizMode !== "sudden" && (
            <button style={S.btnSec} onClick={()=>{ setStreak(0); setTimeExpired(false); setHintShown(false); setHintUsed(false); setAnswers(prev=>[...prev,{id:currentQ.id,correct:false,selected:null,q:currentQ}]); handleNext(); }}>Skip</button>
          )}
        </div>

                {/* ── Flag an issue ───────────────────────────────────── */}
        <div style={{ marginTop:"18px" }}>
          {flagStatus === "done" && (
            <div style={{ fontSize:"12px", color:"#10b981", fontFamily:"monospace", letterSpacing:"0.06em" }}>
              ✓ Flag sent \u2014 thank you!
            </div>
          )}
          {flagStatus !== "done" && (
            <div>
              <button
                onClick={() => setFlagOpen(o => !o)}
                style={{ background:"none", border:"none", cursor:"pointer", color: flagOpen ? "#f59e0b" : "#4b5563", fontSize:"12px", fontFamily:"monospace", letterSpacing:"0.06em", padding:0, display:"flex", alignItems:"center", gap:"6px", transition:"color 0.15s" }}>
                {flagOpen ? "\u25b2" : "\u25bc"} {"\uD83D\uDEA9"} Flag an issue with this question
              </button>
              {flagOpen && (
                <div style={{ marginTop:"10px", background:"#161a28", border:"1px solid #3a4060", borderRadius:"8px", padding:"14px 16px" }}>
                  <div style={{ fontSize:"11px", color:"#6b7280", letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:"8px", fontFamily:"monospace" }}>Issue type</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:"6px", marginBottom:"12px" }}>
                    {["Wrong answer / mark scheme error", "Unclear or ambiguous wording", "General suggestion"].map(type => (
                      <button key={type} onClick={() => setFlagType(type)}
                        style={{ background: flagType===type ? "#f59e0b22" : "#1e2235", border: "1px solid " + (flagType===type ? "#f59e0b" : "#3a4060"), borderRadius:"20px", color: flagType===type ? "#f59e0b" : "#9ca3af", fontSize:"11px", padding:"5px 12px", cursor:"pointer", transition:"all 0.15s", fontFamily:"Georgia,serif" }}>
                        {type}
                      </button>
                    ))}
                  </div>
                  <div style={{ fontSize:"11px", color:"#6b7280", letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:"6px", fontFamily:"monospace" }}>Your note</div>
                  <textarea
                    value={flagNote}
                    onChange={e => setFlagNote(e.target.value)}
                    placeholder="Describe the issue briefly..."
                    rows={3}
                    style={{ width:"100%", background:"#1a1f33", border:"1px solid #3a4060", borderRadius:"6px", color:"#c9c3bc", fontSize:"13px", padding:"10px", resize:"vertical", fontFamily:"Georgia,serif", lineHeight:"1.6", boxSizing:"border-box" }}
                  />
                  <div style={{ display:"flex", gap:"8px", marginTop:"10px", alignItems:"center" }}>
                    <button
                      disabled={!flagType || !flagNote.trim() || flagStatus === "sending"}
                      onClick={() => submitFlag({ id:currentQ.id, question:currentQ.question, topic:currentQ.topic, correctAnswer:currentQ.answer, issueType:flagType, note:flagNote.trim(), quizMode })}
                      style={{ background:(!flagType||!flagNote.trim()||flagStatus==="sending") ? "#1e2235" : "#f59e0b22", border:"1px solid " + ((!flagType||!flagNote.trim()||flagStatus==="sending") ? "#2e3450" : "#f59e0b"), color:(!flagType||!flagNote.trim()||flagStatus==="sending") ? "#4b5563" : "#f59e0b", borderRadius:"6px", padding:"7px 16px", fontSize:"12px", cursor:(!flagType||!flagNote.trim()||flagStatus==="sending") ? "not-allowed" : "pointer", fontFamily:"monospace", letterSpacing:"0.06em" }}>
                      {flagStatus === "sending" ? "Sending..." : "Submit flag"}
                    </button>
                    <button onClick={() => setFlagOpen(false)} style={{ background:"none", border:"1px solid #2e3450", color:"#6b7280", borderRadius:"6px", padding:"7px 12px", fontSize:"12px", cursor:"pointer", fontFamily:"monospace" }}>Cancel</button>
                    {flagStatus === "error" && (
                      <span style={{ fontSize:"11px", color:"#ef4444", fontFamily:"monospace" }}>Could not send — check connection</span>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // ── RESULTS ──────────────────────────────────────────────────────────────
  if (screen === "results") {
    const correct = answers.filter(a=>a.correct).length;
    const total = answers.length;
    const finalPct = total>0 ? Math.round((correct/total)*100) : 0;
    const grade = finalPct>=80?"Excellent":finalPct>=65?"Good":finalPct>=50?"Developing":"Needs Work";
    const gradeColor = finalPct>=80?"#10b981":finalPct>=65?"#f59e0b":finalPct>=50?"#f97316":"#ef4444";
    const mins = Math.floor(timerSecs/60), secs = timerSecs%60;

    // ── IB Predicted Grade (exam sim only) ──────────────────────────────────
    const gradeColors7 = { 7:"#10b981", 6:"#34d399", 5:"#f59e0b", 4:"#fbbf24", 3:"#f97316", 2:"#ef4444", 1:"#dc2626" };
    const gradeDescriptions7 = { 7:"Distinguished", 6:"Proficient", 5:"Competent", 4:"Developing", 3:"Emerging", 2:"Approaching", 1:"Beginning" };
    function pctToIBGrade(p) { if(p>=80)return 7; if(p>=70)return 6; if(p>=60)return 5; if(p>=50)return 4; if(p>=40)return 3; if(p>=30)return 2; return 1; }
    const isExamSim = quizMode === "r20" && total === 20;
    const ibGrade = isExamSim ? pctToIBGrade(finalPct) : null;

    const topicBreakdown = TOPICS.map(t => {
      const qs = answers.filter(a=>a.q.topic===t);
      if(!qs.length) return null;
      const c = qs.filter(a=>a.correct).length;
      return { topic:t, correct:c, total:qs.length, pct:Math.round((c/qs.length)*100) };
    }).filter(Boolean);

    return (
      <div style={S.root}>
        <div style={S.header}>
          <div style={{ display:"flex", alignItems:"center", gap:"16px" }}>
            <img src={ALASCA_LOGO} alt="ALASCA" style={{ height:"28px", objectFit:"contain", opacity:0.8 }} />
            <div style={{ width:"1px", height:"28px", background:"#2e3450" }} />
            <div>
              <div style={S.logo}>IB Design Technology</div>
              <div style={S.logoSub}>Paper 1 · Results</div>
            </div>
          </div>
          <button style={S.btnSec} onClick={()=>setScreen("home")}>← Home</button>
        </div>
        <div style={S.container}>

          {/* Score */}
          <div style={{ ...S.card, borderColor:gradeColor }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"16px" }}>
              <div>
                <div style={{ color:"#6b7280", fontSize:"11px", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"4px" }}>Final Score</div>
                <div style={{ fontSize:"52px", fontWeight:"700", color:"#fff", lineHeight:1 }}>{correct}<span style={{ fontSize:"24px", color:"#6b7280" }}>/{total}</span></div>
                <div style={{ color:"#9ca3af", fontSize:"14px", marginTop:"4px" }}>{mins}m {secs}s · ~{total>0?Math.round(timerSecs/total):0}s/question</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:"28px", fontWeight:"700", color:gradeColor }}>{grade}</div>
                <div style={{ fontSize:"40px", fontWeight:"700", color:gradeColor, fontFamily:"monospace" }}>{finalPct}%</div>
                <div style={{ color:"#f59e0b", fontFamily:"monospace", fontWeight:"700", fontSize:"18px" }}>{xp} XP</div>
              </div>
            </div>
            <div style={{ height:"8px", background:"#1a1f33", borderRadius:"4px", marginTop:"16px", overflow:"hidden" }}>
              <div style={{ height:"100%", width:`${finalPct}%`, background:gradeColor, borderRadius:"4px", transition:"width 1s ease" }} />
            </div>
          </div>

          {/* Badges earned */}
          {earnedBadges.length > 0 && (
            <div style={S.card}>
              <div style={{ color:"#f59e0b", fontSize:"12px", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"16px", fontFamily:"monospace" }}>Badges Earned This Session 🏆</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:"12px" }}>
                {BADGES.filter(b=>earnedBadges.includes(b.id)).map(b=>(
                  <div key={b.id} style={{ background:"#2a2040", border:"2px solid #f59e0b", borderRadius:"8px", padding:"12px 16px", display:"flex", alignItems:"center", gap:"10px" }}>
                    <span style={{ fontSize:"24px" }}>{b.icon}</span>
                    <div>
                      <div style={{ color:"#f59e0b", fontWeight:"700", fontSize:"13px" }}>{b.label}</div>
                      <div style={{ color:"#9ca3af", fontSize:"11px" }}>{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}


          {/* ── IB Predicted Grade Card (exam sim only) ── */}
          {isExamSim && ibGrade !== null && (
            <div style={{ ...S.card, border:"2px solid " + gradeColors7[ibGrade], background:"#14182a", marginBottom:"20px" }}>
              <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"16px" }}>
                <div style={{ fontFamily:"monospace", fontSize:"11px", letterSpacing:"0.12em", textTransform:"uppercase", color:"#9ca3af" }}>Predicted IB Grade — Paper 1</div>
                <div style={{ marginLeft:"auto", fontFamily:"monospace", fontSize:"11px", color:"#6b7280" }}>{total} / 20 questions answered</div>
              </div>
              <div style={{ display:"flex", alignItems:"stretch", gap:"24px", flexWrap:"wrap" }}>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", background:gradeColors7[ibGrade]+"15", border:"1px solid "+gradeColors7[ibGrade]+"44", borderRadius:"10px", padding:"16px 28px", minWidth:"100px" }}>
                  <div style={{ fontSize:"80px", fontWeight:"700", color:gradeColors7[ibGrade], lineHeight:1, fontFamily:"monospace" }}>{ibGrade}</div>
                  <div style={{ fontSize:"13px", fontWeight:"700", color:gradeColors7[ibGrade], marginTop:"4px" }}>{gradeDescriptions7[ibGrade]}</div>
                  <div style={{ fontSize:"12px", color:"#9ca3af", marginTop:"2px" }}>{finalPct}% avg</div>
                </div>
                <div style={{ display:"flex", flexDirection:"column", justifyContent:"space-between", gap:"3px", minWidth:"110px" }}>
                  {[7,6,5,4,3,2,1].map(g => (
                    <div key={g} style={{ display:"flex", alignItems:"center", gap:"6px" }}>
                      <div style={{ width:"22px", height:"22px", borderRadius:"4px", background:g===ibGrade?gradeColors7[g]:gradeColors7[g]+"22", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"monospace", fontWeight:"700", fontSize:"12px", color:g===ibGrade?"#000":gradeColors7[g]+"99", border:g===ibGrade?"2px solid "+gradeColors7[g]:"1px solid "+gradeColors7[g]+"33", flexShrink:0 }}>{g}</div>
                      <div style={{ height:"4px", flex:1, background:"#1a1f33", borderRadius:"2px", overflow:"hidden" }}>
                        <div style={{ height:"100%", width:g===ibGrade?"100%":"0%", background:gradeColors7[g], borderRadius:"2px" }} />
                      </div>
                      <div style={{ fontSize:"10px", color:g===ibGrade?gradeColors7[g]:"#3a4060", fontFamily:"monospace", minWidth:"38px" }}>
                        {g===7?"80%+":g===6?"70-79":g===5?"60-69":g===4?"50-59":g===3?"40-49":g===2?"30-39":"0-29%"}
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ flex:1, minWidth:"200px" }}>
                  <div style={{ color:"#6b7280", fontSize:"10px", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"8px", fontFamily:"monospace" }}>By Topic</div>
                  {topicBreakdown.map(t => (
                    <div key={t.topic} style={{ marginBottom:"7px" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"2px" }}>
                        <span style={{ fontSize:"11px", color:"#c9c3bc" }}>{TOPIC_ICONS[t.topic]} {t.topic}</span>
                        <span style={{ fontFamily:"monospace", fontSize:"11px", fontWeight:"700", color:t.pct>=70?"#10b981":t.pct>=50?"#f59e0b":"#ef4444" }}>{t.pct}%</span>
                      </div>
                      <div style={{ height:"3px", background:"#1a1f33", borderRadius:"2px", overflow:"hidden" }}>
                        <div style={{ height:"100%", width:t.pct+"%", background:TOPIC_COLORS[t.topic]||"#6b7280", borderRadius:"2px" }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ marginTop:"12px", color:"#6b7280", fontSize:"11px", lineHeight:"1.5", borderTop:"1px solid #2e3450", paddingTop:"10px" }}>
                Based on your full 20-question exam simulation. Retake the exam sim to update your predicted grade.
              </div>
            </div>
          )}

          {/* Topic breakdown */}
          <div style={S.card}>
            <div style={{ color:"#9ca3af", fontSize:"12px", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"16px", fontFamily:"monospace" }}>Performance by Topic</div>
            {topicBreakdown.map(t=>(
              <div key={t.topic} style={{ marginBottom:"14px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"5px" }}>
                  <span style={{ fontSize:"13px", color:"#c9c3bc" }}>{TOPIC_ICONS[t.topic]} {t.topic}</span>
                  <span style={{ fontFamily:"monospace", fontSize:"13px", color:t.pct>=75?"#10b981":t.pct>=50?"#f59e0b":"#ef4444", fontWeight:"700" }}>{t.correct}/{t.total} ({t.pct}%)</span>
                </div>
                <div style={{ height:"5px", background:"#1a1f33", borderRadius:"3px", overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${t.pct}%`, background:TOPIC_COLORS[t.topic]||"#6b7280", borderRadius:"3px", opacity:0.8 }} />
                </div>
              </div>
            ))}
          </div>

          {/* Wrong answers review */}
          {answers.some(a=>!a.correct) && (() => {
            const wrongAnswers = answers.filter(a=>!a.correct);
            // Closest miss: wrong answer where selected letter is adjacent to correct letter
            const letterPos = {A:0,B:1,C:2,D:3};
            const closestMiss = wrongAnswers
              .filter(a => a.selected && a.q?.answer)
              .sort((a,b) => Math.abs(letterPos[a.selected]-letterPos[a.q.answer]) - Math.abs(letterPos[b.selected]-letterPos[b.q.answer]))[0];
            return (
              <div style={S.card}>
                <div style={{ color:"#ef4444", fontSize:"12px", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"16px", fontFamily:"monospace" }}>Review Incorrect ({wrongAnswers.length})</div>
                {closestMiss && Math.abs((letterPos[closestMiss.selected]||0)-(letterPos[closestMiss.q.answer]||0)) <= 1 && (
                  <div style={{ background:"#1a1220", border:"1px solid #ec489944", borderRadius:"6px", padding:"12px 14px", marginBottom:"14px", display:"flex", gap:"10px", alignItems:"flex-start" }}>
                    <span style={{ fontSize:"20px", flexShrink:0 }}>🎯</span>
                    <div>
                      <div style={{ color:"#ec4899", fontFamily:"monospace", fontSize:"11px", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"4px" }}>Closest Miss</div>
                      <div style={{ fontSize:"13px", color:"#c9c3bc", lineHeight:"1.5" }}>You chose <strong style={{color:"#ec4899"}}>{closestMiss.selected}</strong> but the answer was <strong style={{color:"#10b981"}}>{closestMiss.q.answer}</strong> — adjacent options. Review this one carefully.</div>
                      <div style={{ fontSize:"12px", color:"#9ca3af", marginTop:"4px", fontStyle:"italic" }}>{closestMiss.q.question}</div>
                    </div>
                  </div>
                )}
                {wrongAnswers.map((a,i)=>(
                  <div key={i} style={{ padding:"14px", background:"#1e2338", borderRadius:"6px", marginBottom:"10px", borderLeft:`3px solid ${TOPIC_COLORS[a.q.topic]||"#ef4444"}` }}>
                    <div style={{ display:"flex", gap:"8px", marginBottom:"8px", flexWrap:"wrap", alignItems:"center" }}>
                      <span style={S.tag(a.q.topic)}>{a.q.topic}</span>
                      <span style={{ fontFamily:"monospace", fontSize:"12px", color:"#ef4444" }}>{a.timedOut ? "⏱ Time's up ·" : a.selected?`You chose: ${a.selected} ·`:"Skipped ·"} Correct: {a.q.answer}</span>
                    </div>
                    <p style={{ margin:"0 0 8px", fontSize:"14px", color:"#c9c3bc", lineHeight:"1.6" }}>{a.q.question}</p>
                    <p style={{ margin:0, fontSize:"13px", color:"#9ca3af", fontStyle:"italic", lineHeight:"1.5" }}>{a.q.explanation}</p>
                  </div>
                ))}
              </div>
            );
          })()}

          {/* Did You Know — weakest topic */}
          {topicBreakdown.length > 0 && (() => {
            const weakest = [...topicBreakdown].sort((a,b) => a.pct - b.pct)[0];
            const fact = DYK_FACTS[weakest?.topic];
            if (!fact) return null;
            return (
              <div style={{ ...S.card, borderLeft:"3px solid #8b5cf6", background:"#14102a" }}>
                <div style={{ color:"#a78bfa", fontFamily:"monospace", fontSize:"11px", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"10px" }}>
                  💡 Did You Know? · {weakest.topic}
                </div>
                <p style={{ margin:0, color:"#c9c3bc", fontSize:"14px", lineHeight:"1.7", fontStyle:"italic" }}>{fact}</p>
                <div style={{ marginTop:"10px", fontSize:"11px", color:"#6b7280" }}>Based on your results, this is your weakest area this session.</div>
              </div>
            );
          })()}

          <div style={{ display:"flex", gap:"12px", marginTop:"8px", flexWrap:"wrap" }}>
            <button style={S.btn} onClick={startQuiz}>Try Again →</button>
            {lastTopicScores && <button style={{ ...S.btn, background:"#ef4444" }} onClick={()=>{ setQuizMode("weak"); setTimeout(startQuiz, 0); }}>⚠️ Train Weak Topics →</button>}
            <button style={S.btnSec} onClick={()=>setScreen("home")}>← Home</button>
          </div>
        <div style={{ borderTop:"1px solid #2e3450", marginTop:"32px", paddingTop:"16px", paddingBottom:"32px", textAlign:"center", color:"#ffffff", fontSize:"12px", fontFamily:"monospace" }}>
          Created by Matt Uivel ·{' '}<a href='mailto:m.uivel@alasca.espritscholen.nl' style={{ color:'#ffffff', textDecoration:'none' }}>m.uivel@alasca.espritscholen.nl</a>
        </div>
        </div>
      </div>
    );
  }

  return null;
}
