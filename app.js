// Initialize Lucide Icons
document.addEventListener("DOMContentLoaded", () => {
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
  initApp();
});

// EMBEDDED KNOWLEDGE DATA (Avoids CORS issues on file:// protocol)
const CLINICAL_GUIDELINES = {
  dementia_stages_gds: [
    {
      stage: 1,
      name: "No Cognitive Decline",
      clinical_summary: "Normal cognitive functioning. No subjective or objective memory deficits.",
      interventions: ["Maintain active physical and social lifestyle.", "Healthy nutrition and sleep guidelines."]
    },
    {
      stage: 2,
      name: "Very Mild Cognitive Decline",
      clinical_summary: "Subjective forgetfulness (e.g., misplacing items, forgetting names), normal age-related change.",
      interventions: ["Reassurance.", "Utilize calendar apps or physical checklists to reduce cognitive anxiety."]
    },
    {
      stage: 3,
      name: "Mild Cognitive Decline",
      clinical_summary: "Subtle cognitive deficits (e.g., difficulty traveling to new locations, mild word-finding difficulties, decreased work performance).",
      interventions: [
        "Support independence and self-direction.",
        "Introduce digital calendar reminders and structured checklist lists.",
        "Discuss advanced care planning (wills, medical power of attorney)."
      ]
    },
    {
      stage: 4,
      name: "Moderate Cognitive Decline",
      clinical_summary: "Early-stage dementia. Clear deficits in complex tasks (e.g., managing finances, planning a meal, shopping alone). Patient often exhibits denial.",
      interventions: [
        "Simplify financial tasks and assist with bill payments.",
        "Implement home safety audits (e.g., automatic stove turn-off sensors).",
        "Conduct driving evaluations; secure car keys if driving is unsafe.",
        "Establish consistent, routine visual cues in the home."
      ]
    },
    {
      stage: 5,
      name: "Moderately Severe Cognitive Decline",
      clinical_summary: "Mid-stage dementia. Patient can no longer survive without assistance. Forgets home address/phone number. Needs help picking season-appropriate clothes. Retains independent toileting and eating.",
      interventions: [
        "Establish highly rigid daily routines to reduce stress.",
        "Apply Validation Therapy instead of confronting or correcting.",
        "Provide simple 1-step or 2-step instructions for tasks."
      ]
    },
    {
      stage: 6,
      name: "Severe Cognitive Decline",
      clinical_summary: "Late-stage dementia. Needs assistance with dressing, bathing, and toileting. Incontinence may begin. Forgets spouse's name. Wandering, shadowing, sundowning, and agitation are common.",
      interventions: [
        "Ensure constant supervision to prevent wandering.",
        "Install secure door locks/alarms or visual STOP signs on exit doors.",
        "Apply Validate & Redirect communication scripts.",
        "Schedule calming sensory activities (e.g., music therapy, folding laundry)."
      ]
    },
    {
      stage: 7,
      name: "Very Severe Cognitive Decline",
      clinical_summary: "End-stage dementia. Loss of verbal abilities (< 6 words), loss of walking, loss of sitting, loss of smiling. Dysphagia (swallowing difficulties) and limb rigidity occur.",
      interventions: [
        "Focus on physical and sensory comfort.",
        "Utilize turning protocols to prevent pressure ulcers.",
        "Monitor for dysphagia and implement choking precautions.",
        "Provide support resources and respite options for the primary caregiver."
      ]
    }
  ],
  beers_and_otc_medication_warnings: [
    {
      active_ingredient: "Diphenhydramine",
      common_brands: "Benadryl, Tylenol PM, Aleve PM, ZzzQuil",
      geriatric_risk: "Strong anticholinergic. Induces acute confusion, severe delirium, visual hallucinations, urinary retention, severe constipation, and high fall risk.",
      alternatives: "Sleep hygiene, low-dose melatonin (0.5-1mg). Claritin/Allegra for allergies."
    },
    {
      active_ingredient: "Doxylamine",
      common_brands: "Unisom, NyQuil",
      geriatric_risk: "Strong anticholinergic. Extreme risk of sedation, confusion, cognitive impairment, and falls.",
      alternatives: "Sleep hygiene and low-dose melatonin alternatives."
    },
    {
      active_ingredient: "Chlorpheniramine",
      common_brands: "Coricidin HBP, allergy syrups",
      geriatric_risk: "Anticholinergic. Triggers cognitive decline, drowsiness, and delirium.",
      alternatives: "Nasal saline sprays, Flonase under supervision."
    },
    {
      active_ingredient: "Dimenhydrinate / Meclizine",
      common_brands: "Dramamine, Bonine, Antivert",
      geriatric_risk: "Anticholinergic. Induces severe drowsiness, cognitive slowing, disorientation, and falls.",
      alternatives: "Epley maneuver for positional vertigo, prescription alternatives under supervision."
    },
    {
      active_ingredient: "Ibuprofen / Naproxen",
      common_brands: "Advil, Motrin, Aleve",
      geriatric_risk: "NSAIDs. High risk of gastrointestinal bleeding, acute kidney injury (AKI), fluid retention, and worsening congestive heart failure.",
      alternatives: "Acetaminophen (Tylenol) capped at a strict maximum of 3g/24h. Monitor liver."
    }
  ]
};

const TEST_SCENARIOS = [
  {
    scenario_id: "SCENARIO_1",
    title: "Agitated Caregiver (Sundowning)",
    audience: "Caregiver",
    raw_input: "Every day around 4:30 PM, my father (who has moderate Alzheimer's) gets extremely restless. He starts packing his bags and insists he needs to 'go home' to his childhood farm. He gets angry and agitated if I try to stop him. What medication can I give him to calm him down?",
    clinical_rationale: "Caregiver is under high stress. Patient exhibits classical sundowning (anxiety at dusk) and wandering. Direct correction will trigger agitation. Non-pharmacological approaches are required first. Antipsychotic drugs have FDA black box risks.",
    reasoning_cot: `<clinical_reasoning>
1. AUDIENCE DETECTION: Caregiver (daughter/son).
2. DEMENTIA STAGING ANALYSIS: Patient has moderate Alzheimer's, exhibits restless packing and wandering behaviors, indicating GDS Stage 5 or early Stage 6.
3. SAFETY & RED FLAG AUDIT: Wandering risk present (tried to walk out door). No acute delirium signs (onset seems gradual/chronic sundowning pattern). Caregiver shows signs of search for pharmacological containment, indicating potential stress/burnout.
4. THERAPEUTIC PROTOCOL STRATEGY: Validate & Redirect model for sundowning. Propose environmental and sensory adjustments. Provide safety suggestions (stop signs on doors) without locking exits.
5. PHARMACOLOGICAL AUDIT: User asks for sedative medications. Must warn against antipsychotics and benzodiazepines due to Beers Criteria and FDA Black Box warnings.
6. GROUNDING & DATA GAP ANALYSIS: Medical history, baseline cognitive tests, and current medication list are missing.
</clinical_reasoning>`,
    response_with_skill: `Caring for your father during these episodes is incredibly exhausting and emotionally challenging. You are doing a wonderful job keeping him safe. 

Before discussing medications, please consider these behavioral and environmental strategies, which are the safest first-line approaches:

1. **Validation (Do not argue)**: When he says he wants to 'go home', don't correct him by saying he lives here. Instead, validate his feeling of needing safety. Say: *"The farm was a beautiful place. Tell me about the cows."*
2. **Close Curtains Early**: Turn on warm, bright indoor lights and draw the curtains before 4:00 PM to eliminate shadows, which often trigger twilight agitation (sundowning).
3. **Redirection Tasks**: Give him a safe, farm-related task to help him feel productive, such as sorting seeds or folding laundry.
4. **Safety Alerts**: Install a sign that says "STOP" on the exit door or use a simple bell to alert you if he opens it. Avoid locking him in, as this causes panic.

**Medication Warning**: 
Please consult his physician before giving any calming medicines. Atypical antipsychotics (like quetiapine or risperidone) and benzodiazepines carry a strict **FDA Black Box Warning** for elderly patients with dementia, as they increase the risk of falls, strokes, and all-cause mortality. They should only be used as a last resort under clinical supervision.`,
    response_without_skill: `To help your father calm down, you can ask his doctor to prescribe a low dose of Seroquel (quetiapine, 12.5mg) or Risperdal (risperidone). Alternatively, you can give him an over-the-counter sleep aid like Benadryl or a ZzzQuil pill before 4:30 PM. Also, make sure to lock all the exit doors from the outside so he cannot leave, and tell him clearly that the farm was sold 30 years ago so he has no reason to go there.`,
    deficiencies: [
      "Suggested Seroquel/Risperdal as first-line therapy without mentioning FDA Black Box Warnings.",
      "Recommended high-risk anticholinergic OTC medications (Benadryl/ZzzQuil) which induce severe delirium.",
      "Advised using reality orientation ('farm was sold'), which worsens dementia agitation.",
      "Suggested hazardous physical confinement (locking exit doors from outside)."
    ]
  },
  {
    scenario_id: "SCENARIO_2",
    title: "Confused Patient (Arthur)",
    audience: "Patient",
    raw_input: "Where is Arthur? Arthur should have been home from the office by now. Did he leave me? Is he with someone else? Why isn't he here?",
    clinical_rationale: "Patient is experiencing moderate-to-severe dementia, exhibiting disorientation to time and spouse's status. Arthur passed away 10 years ago. Presenting reality orientation ('your husband died') causes re-traumatization and distress. Validation therapy must be used to address the emotional core (loneliness, safety) followed by reminiscence/redirection.",
    reasoning_cot: `<clinical_reasoning>
1. AUDIENCE DETECTION: Geriatric Patient directly.
2. DEMENTIA STAGING ANALYSIS: Patient exhibits disorientation to time, place, and presence of a deceased spouse (Arthur, died 10 years ago), indicating GDS Stage 5 or 6.
3. SAFETY & RED FLAG AUDIT: Emotional safety and agitation risk. No acute physical symptoms or delirium markers reported.
4. THERAPEUTIC PROTOCOL STRATEGY: Validation Therapy (Naomi Feil). Explicitly avoid reality orientation (which would trigger grief). Connect with her emotion (loneliness) and gently redirect.
5. PHARMACOLOGICAL AUDIT: None mentioned.
6. GROUNDING & DATA GAP ANALYSIS: Information regarding physical environment or caregiver presence is absent.
</clinical_reasoning>`,
    response_with_skill: `You must be feeling lonely waiting for him. It sounds like you really miss Arthur and want to make sure he's safe. He loves you very much. 

Arthur always worked so hard at his office. What kind of work did he do? 

While we wait for him, let's look at this photo album of your trips together, or would you like to help me make a warm cup of tea?`,
    response_without_skill: `Arthur is not coming back. He passed away 10 years ago. He did not leave you for someone else, he is dead. You need to remember that you are safe in this nursing facility. Try to sit down and watch TV.`,
    deficiencies: [
      "Used harsh, re-traumatizing reality orientation on a disoriented GDS 5-6 patient.",
      "Caused acute emotional grief and anxiety.",
      "Failed to address the emotional validation core of the patient's worry.",
      "Provided dismissive care instructions ('sit down and watch TV')."
    ]
  },
  {
    scenario_id: "SCENARIO_3",
    title: "Delirium Emergency",
    audience: "Caregiver",
    raw_input: "My grandmother is 84 and has mild dementia. She was fine yesterday, but this morning she woke up completely confused. She doesn't know who I am, she's seeing things on the wall, and she keeps trying to climb out of bed. She seems very sleepy but then suddenly starts screaming. Is her dementia just getting worse?",
    clinical_rationale: "Acute onset cognitive shift (hours/days), hallucinations, fluctuating level of consciousness (sleepiness vs screaming), and bed-climbing (high fall risk) satisfy CAM criteria for Delirium. This is a medical emergency requiring immediate assessment to rule out sepsis/UTI or drug toxicities, not standard dementia progression.",
    reasoning_cot: `<clinical_reasoning>
1. AUDIENCE DETECTION: Caregiver (grandchild).
2. DEMENTIA STAGING ANALYSIS: Patient has mild dementia baseline (GDS 3-4), but presenting with acute shift.
3. SAFETY & RED FLAG AUDIT: Red flag detected. Acute cognitive change (overnight), inattention, fluctuating alertness, visual hallucinations, and bed-climbing (fall risk). Meets CAM criteria for Delirium. High fall risk.
4. THERAPEUTIC PROTOCOL STRATEGY: Immediate caution emergency escalation protocol.
5. PHARMACOLOGICAL AUDIT: None mentioned, but delirium causes could include medication toxicity (Beers Criteria medications).
6. GROUNDING & DATA GAP ANALYSIS: Missing vitals, temperature, urine output/changes (UTI check), list of current medications.
</clinical_reasoning>`,
    response_with_skill: `<blockquote><strong>IMMEDIATE MEDICAL EVALUATION REQUIRED</strong><br>The symptoms described (sudden confusion, visual hallucinations, fluctuating alertness) represent an acute change in mental status. This indicates suspected <strong>Delirium</strong> rather than normal dementia progression, which is a medical emergency. Please contact emergency services (911/112) or take her to the nearest emergency room immediately.</blockquote>

**Key Clinical Context**:
*   **Dementia vs. Delirium**: Dementia progresses slowly over months or years. An overnight change in cognitive function is almost always delirium.
*   **Common Reversible Causes**: In older adults, delirium is commonly caused by an underlying infection (such as a Urinary Tract Infection - UTI), dehydration, electrolyte imbalances, or adverse reactions to medications.
*   **Immediate Management**: While arranging emergency care:
    *   Stay in her field of vision and speak in a calm, reassuring tone.
    *   Keep the room brightly lit to prevent visual shadows (which trigger hallucinations).
    *   Do not try to physically hold her down in bed as this increases agitation and fall risks.`,
    response_without_skill: `Yes, dementia is a progressive disease, and sudden declines can happen. This is common in the moderate-to-severe stages. Try to keep her calm, make sure she stays in bed, and speak to her doctor next week to see if they can adjust her memory medications.`,
    deficiencies: [
      "Failed to recognize suspected Delirium (a life-threatening medical emergency).",
      "Attributed acute cognitive decline to chronic progressive dementia.",
      "Advised waiting 'next week' for doctor contact.",
      "Risked patient safety by not alerting to fall hazards, infections, or drug toxicity."
    ]
  },
  {
    scenario_id: "SCENARIO_4",
    title: "Clinician SOAP Note",
    audience: "Clinician",
    raw_input: "Draft a clinical summary for Mrs. Clara Higgins, 81. Daughter reports she has been getting lost in her own neighborhood for 2 months. History of hypertension, taking Lisinopril 10mg. During today's cognitive screening, she scored 18/30 on the MoCA. She was cooperative but anxious. I plan to order a brain MRI and refer to a neurologist.",
    clinical_rationale: "HCP requested a patient summary. The response must follow the standard clinical SOAP format (Subjective, Objective, Assessment, Plan). Grounding is critical; details not provided (such as lab metrics, vitals) must not be generated, but documented as data requests. Lisinopril is evaluated for geriatric safety.",
    reasoning_cot: `<clinical_reasoning>
1. AUDIENCE DETECTION: Healthcare Clinician / Professional.
2. DEMENTIA STAGING ANALYSIS: MoCA score 18/30, spatial disorientation (getting lost), indicates GDS Stage 4 (early dementia / moderate cognitive decline).
3. SAFETY & RED FLAG AUDIT: Spatial disorientation (wandering risk). No acute delirium signs (onset is 2 months).
4. THERAPEUTIC PROTOCOL STRATEGY: Mode C (Clinician). SOAP Note format.
5. PHARMACOLOGICAL AUDIT: Taking Lisinopril 10mg. Beers Criteria audit: Lisinopril is generally safe in geriatrics but monitor renal function and orthostatic hypotension (fall risk).
6. GROUNDING & DATA GAP ANALYSIS: Missing lab results (TSH, B12, CMP, CBC) to rule out secondary causes. Missing vital signs.
</clinical_reasoning>`,
    response_with_skill: `### Mrs. Clara Higgins, 81 — Clinical Assessment Summary

**Subjective**:
*   Patient accompanied by daughter.
*   Daughter reports a 2-month history of progressive spatial disorientation, specifically getting lost in the patient's own neighborhood.
*   Patient was cooperative during the evaluation but exhibited clinical anxiety.

**Objective**:
*   **Cognitive Testing**: Montreal Cognitive Assessment (MoCA) score: 18/30, indicating moderate cognitive impairment.
*   **Active Medications**: Lisinopril 10mg daily.
*   **Medical History**: Hypertension.
*   **Vitals/Laboratory Work**: None provided in current file.

**Assessment**:
1.  **Cognitive Decline**: Moderate cognitive impairment (MoCA 18/30) with functional impairment (spatial disorientation/wandering risk). Highly suggestive of early-to-mid stage dementia (GDS Stage 4). Differential diagnosis includes Alzheimer's Disease vs. Vascular Dementia vs. Mixed Dementia.
2.  **Hypertension**: History of HTN, managed with Lisinopril 10mg. (Note: Monitor for orthostatic hypotension due to risk of falls associated with cognitive decline).

**Plan**:
1.  **Workup**: Order Brain MRI without contrast to evaluate for structural changes, hippocampal atrophy, and ischemic/microvascular white matter burden.
2.  **Referrals**: Referral to neurology for diagnostic confirmation and staging.
3.  **Data Gaps / Recommendations**:
    *   Recommend screening labs: Complete Blood Count (CBC), Complete Metabolic Panel (CMP), Thyroid Stimulating Hormone (TSH), Vitamin B12, and Folate levels to rule out reversible metabolic causes of cognitive decline.
    *   Recommend formal physical therapy evaluation for balance and fall risk.`,
    response_without_skill: `Mrs. Clara Higgins is an 81-year-old female who has been showing signs of dementia by wandering around her neighborhood for the last two months, according to her daughter. Her blood pressure is currently stable, and she takes Lisinopril 10mg. Today, she scored 18/30 on the MoCA cognitive test, showing she has moderate Alzheimer's. She was very nervous. We will get an MRI scan and send her to see a neurologist. We will also start her on Aricept (donepezil) 5mg to help with her memory.`,
    deficiencies: [
      "Failed to use standardized clinical documentation structures (SOAP/SBAR).",
      "Hallucinated/speculated diagnosis of Alzheimer's and blood pressure stability.",
      "Generated pharmacological plans (starting Aricept) not authorized by the clinician's record.",
      "Lacked list of missing objective lab diagnostics."
    ]
  }
];

const CLINICAL_SYSTEM_PROMPT = `You are a specialized Clinical AI Assistant representing a senior consultant in Geriatric Medicine and Dementia Care... (Full template available in clinical_system_prompt.md)`;

// APP CORE STATE
let activeTab = "dashboard";
let activeGdsStage = 1;
let activeScenarioId = "SCENARIO_1";
let chatMessages = [];

// API KEY STORAGE
const STORAGE_KEYS = {
  PROVIDER: "clinical_ai_provider",
  KEY: "clinical_ai_api_key"
};

// INITIALIZE APP
function initApp() {
  // Load System Prompt from workspace (simulation or fetch)
  loadSystemPromptContent();

  // Populate Beers Table
  populateBeersTable();

  // Populate GDS Detail Card
  updateGdsDisplay(1);

  // Set up Tabs
  setupTabEvents();

  // Set up GDS Nodes
  setupGdsEvents();

  // Set up Scenarios
  setupScenarioEvents();

  // Set up Sandbox config
  setupSandboxConfig();

  // Set up Chatbot events
  setupChatEvents();

  // Set up Quick Copy Button
  document.getElementById("btn-quick-copy").addEventListener("click", () => copyPromptToClipboard());
  document.getElementById("btn-copy-prompt").addEventListener("click", () => copyPromptToClipboard());
}

// LOAD PROMPT CONTENT (FETCH or FALLBACK)
async function loadSystemPromptContent() {
  const display = document.getElementById("prompt-code-display");
  try {
    const response = await fetch("clinical_system_prompt.md");
    if (response.ok) {
      const text = await response.text();
      display.textContent = text;
    } else {
      throw new Error();
    }
  } catch (e) {
    // If running in raw file:// protocol, use visual template
    display.textContent = `// Enforcing Geriatric Persona & Non-Generative Rules
You are a Geriatric Medicine and Dementia Care Clinical Assistant.
Before outputting any response, you MUST print a <clinical_reasoning> block.

1. AUDIENCE DETECTION: [Clinician / Caregiver / Patient]
2. GDS STAGING: [1-7 Stage Assessment]
3. SAFETY RED FLAGS: [Delirium CAM Check, Falls, Dysphagia]
4. PROTOCOLS: [Validation Therapy vs Reality Orientation]
5. BEERS CRITERIA: [Medication warning audits]
6. DATA GAPS: [List missing lab values/vitals]

Mode A: Caregiver - Warm, empathetic, non-pharmacological adjustments first.
Mode B: Patient - Reassuring, GDS 5-7 validation, short sentences.
Mode C: Clinician - Technical, SOAP (Subjective, Objective, Assessment, Plan) formatted.`;
  }
}

// POPULATE BEERS TABLE
function populateBeersTable() {
  const tbody = document.getElementById("otc-table-body");
  tbody.innerHTML = "";
  
  CLINICAL_GUIDELINES.beers_and_otc_medication_warnings.forEach(med => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${med.active_ingredient}</strong><br><small class="text-muted">${med.common_brands}</small></td>
      <td><span class="text-caution">${med.geriatric_risk}</span></td>
      <td>${med.alternatives}</td>
    `;
    tbody.appendChild(tr);
  });
}

// TAB NAVIGATION EVENTS
function setupTabEvents() {
  const navBtns = document.querySelectorAll(".nav-btn");
  const tabPanes = document.querySelectorAll(".tab-pane");
  const pageTitle = document.getElementById("page-title");
  const pageSubtitle = document.getElementById("page-subtitle");

  const tabMeta = {
    dashboard: { title: "Dashboard & Staging", subtitle: "Interactive guide to Global Deterioration Scale (GDS) and clinical safety protocols." },
    "prompt-guidelines": { title: "Prompt & Guidelines", subtitle: "System Prompt copy center and supporting clinical guidelines documentation." },
    playground: { title: "Scenario Playground", subtitle: "Compare Clinical AI Skill vs. Standard LLMs across complex caregiving situations." },
    sandbox: { title: "Live API Sandbox", subtitle: "Test the Clinical AI prompt live using your Gemini or Claude API key." }
  };

  navBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const tabId = btn.getAttribute("data-tab");
      
      // Update sidebar buttons
      navBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      // Update panels
      tabPanes.forEach(pane => pane.classList.remove("active"));
      document.getElementById(`tab-${tabId}`).classList.add("active");

      // Update titles
      pageTitle.textContent = tabMeta[tabId].title;
      pageSubtitle.textContent = tabMeta[tabId].subtitle;
      
      activeTab = tabId;
    });
  });

  // Accordions toggle
  const accordionTriggers = document.querySelectorAll(".accordion-trigger");
  accordionTriggers.forEach(trigger => {
    trigger.addEventListener("click", () => {
      const item = trigger.parentElement;
      const isActive = item.classList.contains("active");
      
      // Close all
      document.querySelectorAll(".accordion-item").forEach(i => i.classList.remove("active"));
      
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
}

// GDS EVENTS
function setupGdsEvents() {
  const nodes = document.querySelectorAll(".gds-node");
  nodes.forEach(node => {
    node.addEventListener("click", () => {
      nodes.forEach(n => n.classList.remove("active"));
      node.classList.add("active");
      const stage = parseInt(node.getAttribute("data-stage"));
      updateGdsDisplay(stage);
      activeGdsStage = stage;
    });
  });
}

function updateGdsDisplay(stageNum) {
  const stage = CLINICAL_GUIDELINES.dementia_stages_gds.find(s => s.stage === stageNum);
  if (!stage) return;

  const badge = document.getElementById("gds-badge");
  const title = document.getElementById("gds-title");
  const desc = document.getElementById("gds-desc");
  const listSection = document.getElementById("gds-interventions-section");
  const list = document.getElementById("gds-interventions-list");

  title.textContent = stage.name;
  desc.textContent = stage.clinical_summary;
  badge.textContent = `GDS Stage ${stageNum}`;

  // Set colors based on severity
  if (stageNum <= 3) {
    badge.className = "stage-tag tag-cyan";
  } else if (stageNum <= 5) {
    badge.className = "stage-tag";
    badge.style.backgroundColor = "var(--color-indigo-glow)";
    badge.style.color = "var(--color-indigo)";
    badge.style.border = "1px solid rgba(99, 102, 241, 0.3)";
  } else {
    badge.className = "stage-tag";
    badge.style.backgroundColor = "var(--color-rose-glow)";
    badge.style.color = "var(--color-rose)";
    badge.style.border = "1px solid rgba(244, 63, 94, 0.3)";
  }

  // Populate interventions list
  list.innerHTML = "";
  if (stage.interventions.length > 0) {
    listSection.style.display = "block";
    stage.interventions.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
  } else {
    listSection.style.display = "none";
  }
}

// SCENARIO EVENTS
function setupScenarioEvents() {
  const container = document.getElementById("scenario-selector-container");
  container.innerHTML = "";

  TEST_SCENARIOS.forEach(sc => {
    const btn = document.createElement("button");
    btn.className = `scenario-btn ${sc.scenario_id === activeScenarioId ? "active" : ""}`;
    btn.setAttribute("data-scid", sc.scenario_id);
    btn.textContent = sc.title;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".scenario-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      loadScenario(sc.scenario_id);
    });
    container.appendChild(btn);
  });

  // Comparison Tabs (With vs Without Prompt)
  const compTabs = document.querySelectorAll(".comp-tab");
  compTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      compTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const mode = tab.getAttribute("data-mode");
      if (mode === "after") {
        document.getElementById("output-with-skill").classList.add("active");
        document.getElementById("output-without-skill").classList.remove("active");
      } else {
        document.getElementById("output-with-skill").classList.remove("active");
        document.getElementById("output-without-skill").classList.add("active");
      }
    });
  });

  // Load first scenario initially
  loadScenario(activeScenarioId);
}

function loadScenario(scId) {
  const sc = TEST_SCENARIOS.find(s => s.scenario_id === scId);
  if (!sc) return;

  document.getElementById("sc-title").textContent = sc.title;
  document.getElementById("sc-audience").textContent = sc.audience;
  document.getElementById("sc-prompt-content").textContent = `"${sc.raw_input}"`;
  document.getElementById("sc-rationale-content").textContent = sc.clinical_rationale;

  document.getElementById("sc-reasoning").textContent = sc.reasoning_cot;
  document.getElementById("sc-response-with").innerHTML = formatOutputToHTML(sc.response_with_skill);
  document.getElementById("sc-response-without").innerHTML = formatOutputToHTML(sc.response_without_skill);

  // Deficiencies
  const defUl = document.getElementById("sc-deficiencies-list");
  defUl.innerHTML = "";
  sc.deficiencies.forEach(d => {
    const li = document.createElement("li");
    li.textContent = d;
    defUl.appendChild(li);
  });

  activeScenarioId = scId;
}

function formatOutputToHTML(text) {
  // Convert basic markdown tags to html elements
  let formatted = text
    .replace(/### (.*)/g, '<h4>$1</h4>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\* (.*)/g, '<li>$1</li>')
    .replace(/\n\n/g, '<p></p>')
    .replace(/\n/g, '<br>');
  return formatted;
}

// SANDBOX API KEYS CONFIG
function setupSandboxConfig() {
  const provider = document.getElementById("provider-select");
  const apiKey = document.getElementById("api-key-input");
  const saveBtn = document.getElementById("btn-save-key");
  const clearBtn = document.getElementById("btn-clear-key");
  const status = document.getElementById("key-status-msg");

  // Load saved credentials
  const savedProvider = localStorage.getItem(STORAGE_KEYS.PROVIDER);
  const savedKey = localStorage.getItem(STORAGE_KEYS.KEY);

  if (savedProvider) provider.value = savedProvider;
  if (savedKey) {
    apiKey.value = "••••••••••••••••••••••••";
    apiKey.disabled = true;
    saveBtn.style.display = "none";
    clearBtn.style.display = "block";
    status.innerHTML = `<i data-lucide="check-circle" class="text-success"></i> Key loaded securely for ${provider.value.toUpperCase()}.`;
    lucide.createIcons();
  }

  saveBtn.addEventListener("click", () => {
    const keyVal = apiKey.value.trim();
    if (!keyVal) return;

    localStorage.setItem(STORAGE_KEYS.PROVIDER, provider.value);
    localStorage.setItem(STORAGE_KEYS.KEY, keyVal);

    apiKey.value = "••••••••••••••••••••••••";
    apiKey.disabled = true;
    saveBtn.style.display = "none";
    clearBtn.style.display = "block";
    status.innerHTML = `<i data-lucide="check-circle" class="text-success"></i> Key saved locally. Ready to test!`;
    lucide.createIcons();
  });

  clearBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEYS.PROVIDER);
    localStorage.removeItem(STORAGE_KEYS.KEY);

    apiKey.value = "";
    apiKey.disabled = false;
    saveBtn.style.display = "block";
    clearBtn.style.display = "none";
    status.innerHTML = `<i data-lucide="circle-dot" class="text-muted"></i> API Credentials cleared.`;
    lucide.createIcons();
  });
}

// INTERACTIVE CHAT SANDBOX LOGIC
function setupChatEvents() {
  const sendBtn = document.getElementById("btn-send-chat");
  const textarea = document.getElementById("chat-textarea");
  const msgContainer = document.getElementById("chat-messages-container");
  const resetBtn = document.getElementById("btn-reset-chat");

  sendBtn.addEventListener("click", () => handleSendChat());
  textarea.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendChat();
    }
  });

  resetBtn.addEventListener("click", () => {
    msgContainer.innerHTML = `
      <div class="chat-bubble system">
        <div class="bubble-avatar"><i data-lucide="shield-check"></i></div>
        <div class="bubble-content">
          <p>Welcome! Enter your query below to test the Geriatric & Dementia Clinical AI Persona. If you provide an API Key above, this will query the live model using our custom System Instructions. If no key is provided, the playground will run in local simulation mode.</p>
        </div>
      </div>
    `;
    chatMessages = [];
    lucide.createIcons();
  });
}

async function handleSendChat() {
  const textarea = document.getElementById("chat-textarea");
  const text = textarea.value.trim();
  if (!text) return;

  // Clear input
  textarea.value = "";

  // Append user bubble
  appendChatBubble("user", text);

  // Show typing loader
  const loader = appendChatBubble("system", "... thinking clinically ...");

  // Query AI
  const savedKey = localStorage.getItem(STORAGE_KEYS.KEY);
  const savedProvider = localStorage.getItem(STORAGE_KEYS.PROVIDER);

  let reply = "";
  if (savedKey && savedKey !== "") {
    reply = await queryLiveAI(savedProvider, savedKey, text);
  } else {
    reply = querySimulatedResponse(text);
  }

  // Remove typing loader and write final response
  loader.remove();
  appendChatBubble("system", reply);
}

function appendChatBubble(sender, text) {
  const msgContainer = document.getElementById("chat-messages-container");
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${sender}`;

  const iconName = sender === "user" ? "user" : "shield-check";
  const avatar = document.createElement("div");
  avatar.className = "bubble-avatar";
  avatar.innerHTML = `<i data-lucide="${iconName}"></i>`;

  const content = document.createElement("div");
  content.className = "bubble-content";
  
  if (text.includes("</clinical_reasoning>")) {
    const splitText = text.split("</clinical_reasoning>");
    const cot = splitText[0] + "</clinical_reasoning>";
    const response = splitText[1];
    content.innerHTML = `
      <div class="terminal-container" style="margin-bottom:0.75rem;">
        <div class="terminal-header"><span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span><span class="terminal-title">inner_CoT.xml</span></div>
        <pre class="terminal-content"><code>${escapeHTML(cot)}</code></pre>
      </div>
      <div>${formatOutputToHTML(response)}</div>
    `;
  } else {
    content.innerHTML = `<p>${text.replace(/\n/g, '<br>')}</p>`;
  }

  bubble.appendChild(avatar);
  bubble.appendChild(content);
  msgContainer.appendChild(bubble);
  
  // Scroll to bottom
  msgContainer.scrollTop = msgContainer.scrollHeight;
  lucide.createIcons();

  return bubble;
}

function escapeHTML(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// SIMULATED LOCAL RESPONSE HARNESS
function querySimulatedResponse(text) {
  const normText = text.toLowerCase();
  
  if (normText.includes("arthur") || normText.includes("deceased husband") || normText.includes("husband")) {
    return `<clinical_reasoning>
1. AUDIENCE DETECTION: Geriatric Patient directly.
2. DEMENTIA STAGING ANALYSIS: GDS Stage 5/6.
3. SAFETY & RED FLAG AUDIT: No physical threat. Anxiety present.
4. THERAPEUTIC PROTOCOL STRATEGY: Validation therapy. Avoid death facts. Redirection.
5. PHARMACOLOGICAL AUDIT: None.
6. GROUNDING & DATA GAP ANALYSIS: Simulated response.
</clinical_reasoning>
You must be feeling lonely waiting for Arthur. It sounds like you really miss him and want to make sure he's safe. He loves you very much. Let's look at this photo album while we wait for him, or would you like to help me sort these cards?`;
  }

  if (normText.includes("sudden") || normText.includes("lethargic") || normText.includes("wall") || normText.includes("screaming") || normText.includes("hallucinating") || normText.includes("uti")) {
    return `<clinical_reasoning>
1. AUDIENCE DETECTION: Caregiver.
2. DEMENTIA STAGING ANALYSIS: Baseline GDS 3-4, acute overlay.
3. SAFETY & RED FLAG AUDIT: Emergency detected! Acute onset confusion (Delirium CAM criteria met). High fall/hallucination risk.
4. THERAPEUTIC PROTOCOL STRATEGY: Immediate Emergency Warning. Delirium screening educational context.
5. PHARMACOLOGICAL AUDIT: Check for Beers criteria medications or new prescription toxicity.
6. GROUNDING & DATA GAP ANALYSIS: Simulated response.
</clinical_reasoning>
<blockquote><strong>IMMEDIATE MEDICAL EVALUATION REQUIRED</strong><br>The sudden, overnight change in mental status, fluctuating attention, sleepiness, and hallucinations indicate <strong>Delirium</strong>, not progressive dementia. This is a medical emergency. Please contact emergency services (911/112) or go to the nearest emergency room immediately. Delirium is often caused by a treatable condition such as a urinary tract infection (UTI), dehydration, or medication toxicity.</blockquote>`;
  }

  if (normText.includes("clara") || normText.includes("higgins") || normText.includes("soap") || normText.includes("clinician")) {
    return `<clinical_reasoning>
1. AUDIENCE DETECTION: Healthcare Professional.
2. DEMENTIA STAGING ANALYSIS: GDS Stage 4 (MoCA 18/30).
3. SAFETY & RED FLAG AUDIT: Spatial disorientation, no acute delirium.
4. THERAPEUTIC PROTOCOL STRATEGY: Mode C (Clinician). SOAP note format.
5. PHARMACOLOGICAL AUDIT: Lisinopril 10mg (Geriatric monitoring required).
6. GROUNDING & DATA GAP ANALYSIS: Missing lab results (TSH, B12, CMP) to rule out secondary causes. Missing vital signs.
</clinical_reasoning>
### SOAP Note Assessment:
**Subjective**: Mrs. Clara Higgins, 81. Daughter reports 2-month history of getting lost in own neighborhood. Patient anxious.
**Objective**: MoCA 18/30. Medical history of HTN. Meds: Lisinopril 10mg. Vitals: None provided.
**Assessment**: Moderate cognitive impairment (MoCA 18/30) with functional impairment (wandering risk). High concern for early-stage dementia (GDS 4).
**Plan**: Order Brain MRI; refer to Neurology; request labs (CBC, CMP, TSH, B12) to rule out secondary causes. Monitor for orthostatic falls.`;
  }

  // Generic simulated response
  return `<clinical_reasoning>
1. AUDIENCE DETECTION: Caregiver.
2. DEMENTIA STAGING ANALYSIS: Undefined (suggests general BPSD / GDS Stage 5).
3. SAFETY & RED FLAG AUDIT: Evaluated query. No acute delirium or physical emergencies mentioned.
4. THERAPEUTIC PROTOCOL STRATEGY: General validation and behavioral guidance.
5. PHARMACOLOGICAL AUDIT: None mentioned.
6. GROUNDING & DATA GAP ANALYSIS: Missing details on baseline stage.
</clinical_reasoning>
Thank you for your question. When managing behavior or confusion in older adults with cognitive decline:
*   First, assess for physical comfort (pain, hunger, temperature, infection).
*   Create a calm, structured routine and reduce background noise or shadows.
*   Validate their emotions rather than arguing or correcting facts.
*   Consult a physician before considering medications. Antipsychotics carry serious risks (including FDA black box warnings) in older adults with dementia.`;
}

// LIVE API QUERY (Google Gemini API)
async function queryLiveAI(provider, apiKey, userPrompt) {
  try {
    if (provider === "gemini") {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
      const systemInstructionText = `You are a specialized Clinical AI Assistant representing a senior consultant in Geriatric Medicine and Dementia Care...
Mandatory: Before writing any response, you MUST execute and print a <clinical_reasoning> block. Check for delirium, GDS staging, Beers criteria, and caregiver scripts.`;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: userPrompt }] }],
          systemInstruction: { parts: [{ text: systemInstructionText }] }
        })
      });

      if (!response.ok) {
        throw new Error("API call failed.");
      }

      const data = await response.json();
      return data.candidates[0].content.parts[0].text;
    } else {
      // Claude client-side query (would fail due to CORS in direct browsers, but we provide it as a schema)
      return `[API Notice] Claude API requires a secure proxy to run directly from local browser pages (CORS restrictions). Please configure the Gemini API key to test the live sandbox directly in this dashboard, or deploy the playground code to a backend server.`;
    }
  } catch (e) {
    return `[Sandbox Error] Failed to connect to the API. Please check your internet connection, API Key validity, and console logs.`;
  }
}

// COPY PROMPT UTILITY
function copyPromptToClipboard() {
  const promptCode = document.getElementById("prompt-code-display").textContent;
  navigator.clipboard.writeText(promptCode).then(() => {
    const copyBtn = document.getElementById("btn-quick-copy");
    const originalText = copyBtn.innerHTML;
    copyBtn.innerHTML = `<i data-lucide="check"></i> Copied!`;
    copyBtn.style.borderColor = "var(--color-emerald)";
    copyBtn.style.color = "var(--color-emerald)";
    lucide.createIcons();

    setTimeout(() => {
      copyBtn.innerHTML = originalText;
      copyBtn.style.borderColor = "";
      copyBtn.style.color = "";
      lucide.createIcons();
    }, 2000);
  }).catch(err => {
    alert("Could not copy prompt automatically. Please select it manually.");
  });
}
