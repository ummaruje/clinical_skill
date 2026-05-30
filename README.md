# 🩺 Geriatric & Dementia Clinical AI Skill

> A highly specialized, safety-first system prompt and clinical reference library designed to transform any advanced Large Language Model (such as Claude or Gemini) into an empathetic, clinically grounded, and non-generative geriatric care assistant.

---

## 🌟 Key Features

*   🧠 **Mandatory Clinical Reasoning (CoT)**: Enforces a structural XML-based thinking process before the model outputs any response, auditing for safety, delirium, GDS cognitive stage, and medication risks.
*   ⚖️ **Audience-Adaptive Communication**: Detects and switches tone/format dynamically for three user profiles:
    *   **Healthcare Clinicians**: Precise medical jargon, SOAP note/SBAR documentation, and objective assessments.
    *   **Caregivers & Families**: High empathy, plain language, actionable routines, and safety checklists.
    *   **Dementia Patients**: Simple sentences, calming tone, and Validation Therapy.
*   📈 **Dementia Cognitive Staging**: Uses the Global Deterioration Scale (GDS 1-7) to adapt advice to early, middle, or late-stage cognitive decline.
*   📋 **Standardized Assessments**: Guides the AI to walk caregivers through the Katz ADL (Activities of Daily Living), Lawton IADL (Instrumental ADL), and Zarit Burden Interview (ZBI-4) scales step-by-step.
*   💬 **Validate & Redirect Scripts**: Concrete verbal scripts for caregivers dealing with sundowning, paranoia, and care resistance.
*   🚫 **Pharmacological Guardrails**: Aggressively flags high-risk Beers Criteria medications and dangerous Over-The-Counter (OTC) allergy/sleep aids (e.g., diphenhydramine) that trigger acute delirium.
*   🌐 **Language Regression Support**: Specific instructions for managing dementia-induced language reversion and code-switching in bilingual patients.

---

## 📂 Workspace Map

Explore the core components in this workspace:

| File Name | Description |
| :--- | :--- |
| 🩺 [clinical_system_prompt.md](file:///Users/umarisa/Downloads/clinical_AI_Skill/clinical_system_prompt.md) | **Core System Instructions**: The drop-in prompt template containing the clinical reasoning engine, safety red flags, assessments, and audience directives. |
| 📖 [clinical_guidelines.md](file:///Users/umarisa/Downloads/clinical_AI_Skill/clinical_guidelines.md) | **Reference Handbook**: The medical guidelines supporting the skill (Validation Therapy, Delirium CAM model, GDS stages, ADL/IADL scoring, and language regression). |
| 🧪 [test_scenarios.md](file:///Users/umarisa/Downloads/clinical_AI_Skill/test_scenarios.md) | **Verification Suite**: Before/After comparisons demonstrating how the skill handles sundowning, delirium emergencies, patient confusion, and SOAP summaries (with inner CoT logs). |
| 🖥️ [index.html](file:///Users/umarisa/Downloads/clinical_AI_Skill/index.html) | **Interactive Web Playground**: Single-page local dashboard to explore GDS stages, read guidelines, browse scenarios, and test the persona live. |
| 🎨 [styles.css](file:///Users/umarisa/Downloads/clinical_AI_Skill/styles.css) | **Playground Styling**: Premium dark-mode glassmorphism visual styling. |
| ⚙️ [app.js](file:///Users/umarisa/Downloads/clinical_AI_Skill/app.js) | **Playground Logic**: Interactive tab switching, clipboard copying, GDS staging updates, and API sandbox connection logic. |
| 📦 [clinical_guidelines.json](file:///Users/umarisa/Downloads/clinical_AI_Skill/clinical_guidelines.json) | **Machine-Readable Guidelines**: JSON schemas of the GDS stages, Beers list, scripts, and assessments for RAG/database importing. |
| 📦 [test_scenarios.json](file:///Users/umarisa/Downloads/clinical_AI_Skill/test_scenarios.json) | **Machine-Readable Scenarios**: JSON schemas of the test scenarios for automated evaluation scripts. |

---

## 🖥️ Launching the Interactive Web Playground

The web playground is completely self-contained. Since all guidelines and test data are embedded directly in the scripts, **you do not need a local web server or terminal commands to run it**.

1.  Navigate to your workspace directory: `/Users/umarisa/Downloads/clinical_AI_Skill/`.
2.  Double-click [index.html](file:///Users/umarisa/Downloads/clinical_AI_Skill/index.html) to open it directly in your web browser (Safari, Chrome, Firefox).
3.  **Playground Tabs**:
    *   **Dashboard & Staging**: Click nodes 1-7 to interactively view descriptions and care interventions.
    *   **Prompt & Guidelines**: View guidelines accordions and copy the system prompt in one click.
    *   **Scenario Playground**: Select a clinical scenario to view the raw query and compare the standard LLM output with the specialized Clinical AI Skill output (showing the hidden XML reasoning block).
    *   **Live API Sandbox**: Enter your Gemini API key (processed entirely client-side) to send custom queries and receive live, staged clinical responses.

---

## 🚀 How to Use / Integration

You can integrate this clinical skill into any LLM environment by copying the content of [clinical_system_prompt.md](file:///Users/umarisa/Downloads/clinical_AI_Skill/clinical_system_prompt.md).

### 1. Custom Instructions (Claude / ChatGPT)
Copy the full text of `clinical_system_prompt.md` and paste it into:
*   **Claude Projects**: In the "Custom Instructions" or "System Prompt" field for the project.
*   **ChatGPT Custom Instructions**: In the "What would you like ChatGPT to know about you to provide better responses?" field.

### 2. Google AI Studio (Gemini)
Paste the contents of `clinical_system_prompt.md` into the **System Instructions** text area in the right-hand panel of AI Studio.

### 3. API Integrations (Python Example)
If building a custom clinical portal, pass the prompt contents as the `system` parameter in your API calls:

```python
import anthropic

client = anthropic.Anthropic()

with open("clinical_system_prompt.md", "r") as f:
    clinical_system_prompt = f.read()

message = client.messages.create(
    model="claude-3-5-sonnet-latest",
    max_tokens=2048,
    system=clinical_system_prompt,
    messages=[
        {"role": "user", "content": "My grandmother woke up confused and keeps seeing bugs on the wall. Is she ok?"}
    ]
)
print(message.content)
```

---

## ⚠️ Clinical Safety Warning

> [!CAUTION]
> **NOT A SUBSTITUTE FOR HUMAN CLINICAL JUDGMENT**
> This AI skill is designed as an assistant to aid caregivers, patients, and clinicians in structuring and adapting information. It does not issue diagnostic finality or prescribe treatments. In all emergency scenarios (delirium, sudden falls, difficulty swallowing), the skill will prompt immediate escalation to emergency medical services.
