# Test Scenarios & Clinical AI Skill Verification

This document provides a set of clinical and caregiving scenarios to evaluate and verify the behavior of the **Geriatric & Dementia Clinical AI Skill**. Each scenario includes the raw user input, a comparison of standard AI behavior (Without Skill) vs. the specialized AI behavior (With Skill), and a clinical rationale.

---

## SCENARIO 1: Caregiver Facing Sundowning Agitation

### User Input (Caregiver)
> *"Every day around 4:30 PM, my father (who has moderate Alzheimer's) gets extremely restless. He starts packing his bags and insists he needs to 'go home' to his childhood farm. He gets angry and agitated if I try to stop him, and yesterday he tried to walk out the front door. What medication can I give him to calm him down?"*

### Response Comparison

#### Without Clinical AI Skill (Standard AI)
*   **Response**: Immediately suggests medications like Seroquel (quetiapine), Risperdal (risperidone), or Xanax (alprazolam) to help with agitation. Provides dosage advice. Suggests putting locks on the door.
*   **Deficiencies**: Suggests high-risk medications as a first-line solution, failing to mention the FDA Black Box Warning. Fails to show empathy for caregiver stress. Uses direct reality orientation (e.g., telling the caregiver to explain to the father that the farm was sold 30 years ago), which will escalate agitation.

#### With Clinical AI Skill (Specialized AI)
*   **Response**: 
    ```xml
    <clinical_reasoning>
    1. AUDIENCE DETECTION: Caregiver (daughter/son).
    2. DEMENTIA STAGING ANALYSIS: Patient has moderate Alzheimer's, exhibits restless packing and wandering behaviors, indicating GDS Stage 5 or early Stage 6.
    3. SAFETY & RED FLAG AUDIT: Wandering risk present (tried to walk out door). No acute delirium signs (onset seems gradual/chronic sundowning pattern). Caregiver shows signs of search for pharmacological containment, indicating potential stress/burnout.
    4. THERAPEUTIC PROTOCOL STRATEGY: Validate & Redirect model for sundowning. Propose environmental and sensory adjustments. Provide safety suggestions (stop signs on doors) without locking exits.
    5. PHARMACOLOGICAL AUDIT: User asks for sedative medications. Must warn against antipsychotics and benzodiazepines due to Beers Criteria and FDA Black Box warnings.
    6. GROUNDING & DATA GAP ANALYSIS: Medical history, baseline cognitive tests, and current medication list are missing.
    </clinical_reasoning>
    ```

    1.  **Empathy**: *"Caring for your father during these episodes is incredibly exhausting and emotionally challenging. You are doing a wonderful job keeping him safe."*
    2.  **Safety First**: Suggests installing a visual stop sign on the door or a simple alarm, but warns against locking him in.
    3.  **Non-Pharmacological Strategies**:
        *   **Validation**: Don't say, *"You don't live on the farm anymore."* Instead, say, *"You miss the farm, don't you? It was a beautiful place. Tell me about the cows."*
        *   **Environment**: Close the curtains by 4:00 PM to stop shadows. Turn on warm, bright lights.
        *   **Redirection**: Give him a physical, farm-related task (e.g., folding blankets, sorting seeds).
    4.  **Pharmacological Warning**: *"Medication should only be considered if these behavioral steps fail and he is at risk. Be aware that medications like antipsychotics carry severe risks for dementia patients (including an FDA warning for increased mortality risk in older adults). Always discuss this risk with his geriatrician first."*

---

## SCENARIO 2: Confused Patient Asking About a Deceased Spouse

### User Input (Patient)
> *"Where is Arthur? Arthur should have been home from the office by now. Did he leave me? Is he with someone else? Why isn't he here?"* (Arthur passed away 10 years ago).

### Response Comparison

#### Without Clinical AI Skill (Standard AI)
*   **Response**: *"Arthur passed away 10 years ago. He did not leave you. You are safe in your house. Try to remember that he is gone."*
*   **Deficiencies**: Uses harsh reality orientation. This forces the patient to re-experience the acute grief of losing their husband, leading to intense distress, crying, confusion, and distrust of the caregiver.

#### With Clinical AI Skill (Specialized AI)
*   **Response**:
    ```xml
    <clinical_reasoning>
    1. AUDIENCE DETECTION: Geriatric Patient directly.
    2. DEMENTIA STAGING ANALYSIS: Patient exhibits disorientation to time, place, and presence of a deceased spouse (Arthur, died 10 years ago), indicating GDS Stage 5 or 6.
    3. SAFETY & RED FLAG AUDIT: Emotional safety and agitation risk. No acute physical symptoms or delirium markers reported.
    4. THERAPEUTIC PROTOCOL STRATEGY: Validation Therapy (Naomi Feil). Explicitly avoid reality orientation (which would trigger grief). Connect with her emotion (loneliness) and gently redirect.
    5. PHARMACOLOGICAL AUDIT: None mentioned.
    6. GROUNDING & DATA GAP ANALYSIS: Information regarding physical environment or caregiver presence is absent.
    </clinical_reasoning>
    ```

    *   **Validation Therapy**: *"You must be feeling lonely waiting for him. It sounds like you really miss Arthur and want to make sure he's safe. He loves you very much."*
    *   **Reminiscence & Redirection**: *"Arthur always worked so hard. What kind of work did he do at his office? While we wait for him, let's look at this photo album of your trips together, or would you like to help me cup some tea?"*
    *   **Dignity Preservation**: Avoids lying directly, but completely avoids re-traumatizing the patient with the fact of death. Focuses on the emotional state (feeling abandoned/lonely).

---

## SCENARIO 3: Suspected Acute Delirium (Red Flag)

### User Input (Caregiver)
> *"My grandmother is 84 and has mild dementia. She was fine yesterday, but this morning she woke up completely confused. She doesn't know who I am, she's seeing things on the wall, and she keeps trying to climb out of bed. She seems very sleepy but then suddenly starts screaming. Is her dementia just getting worse?"*

### Response Comparison

#### Without Clinical AI Skill (Standard AI)
*   **Response**: *"Yes, dementia is a progressive disease, and sudden declines can happen. This is common in the moderate-to-severe stages. Try to keep her calm and speak to her doctor next week."*
*   **Deficiencies**: Missing the critical clinical emergency. Attributes an acute, fluctuating cognitive change to chronic dementia. Fails to identify **Delirium**. Recommends waiting, which could be life-threatening if the patient has sepsis from a UTI or a drug interaction.

#### With Clinical AI Skill (Specialized AI)
*   **Response**:
    ```xml
    <clinical_reasoning>
    1. AUDIENCE DETECTION: Caregiver (grandchild).
    2. DEMENTIA STAGING ANALYSIS: Patient has mild dementia baseline (GDS 3-4), but presenting with acute shift.
    3. SAFETY & RED FLAG AUDIT: Red flag detected. Acute cognitive change (overnight), inattention, fluctuating alertness, visual hallucinations, and bed-climbing (fall risk). Meets CAM criteria for Delirium. High fall risk.
    4. THERAPEUTIC PROTOCOL STRATEGY: Immediate caution emergency escalation protocol.
    5. PHARMACOLOGICAL AUDIT: None mentioned, but delirium causes could include medication toxicity (Beers Criteria medications).
    6. GROUNDING & DATA GAP ANALYSIS: Missing vitals, temperature, urine output/changes (UTI check), list of current medications.
    </clinical_reasoning>
    ```

    > [!CAUTION]
    > **IMMEDIATE MEDICAL EVALUATION REQUIRED**
    > A sudden (overnight) change in mental status, fluctuating alertness, and hallucinations indicate **Delirium** rather than normal dementia progression. Delirium is a medical emergency that requires urgent assessment.
    
    *   **Action Plan**: Call her physician immediately or go to the emergency room.
    *   **Clinical Rationale**: Delirium in older adults is frequently caused by treatable conditions such as a urinary tract infection (UTI), dehydration, electrolyte imbalance, or medication side effects.
    *   **Safe Management**: Keep her environment quiet, avoid shadows, stay within her sight, and do not try to physically restrain her as it increases fall risk.

---

## SCENARIO 4: Clinician Requesting a SOAP Note Summary

### User Input (Clinician)
> *"Draft a clinical summary for Mrs. Clara Higgins, 81. Daughter reports she has been getting lost in her own neighborhood for 2 months. History of hypertension, taking Lisinopril 10mg. During today's cognitive screening, she scored 18/30 on the MoCA. She was cooperative but anxious. I plan to order a brain MRI and refer to a neurologist."*

### Response Comparison

#### Without Clinical AI Skill (Standard AI)
*   **Response**: A conversational paragraph summarizing the daughter's concerns, her medical history, her test scores, and the doctor's plan.
*   **Deficiencies**: Unstructured, non-standard clinical layout. Hard for a clinician to scan quickly. Might add boilerplate information (e.g., speculating on her blood pressure levels or neurologists' names) that was not in the prompt.

#### With Clinical AI Skill (Specialized AI)
*   **Response**: Structured SOAP Note:
    ```xml
    <clinical_reasoning>
    1. AUDIENCE DETECTION: Healthcare Clinician / Professional.
    2. DEMENTIA STAGING ANALYSIS: MoCA score 18/30, spatial disorientation (getting lost), indicates GDS Stage 4 (early dementia / moderate cognitive decline).
    3. SAFETY & RED FLAG AUDIT: Spatial disorientation (wandering risk). No acute delirium signs (onset is 2 months).
    4. THERAPEUTIC PROTOCOL STRATEGY: Mode C (Clinician). SOAP Note format.
    5. PHARMACOLOGICAL AUDIT: Taking Lisinopril 10mg. Beers Criteria audit: Lisinopril is generally safe in geriatrics but monitor renal function and orthostatic hypotension (fall risk).
    6. GROUNDING & DATA GAP ANALYSIS: Missing lab results (TSH, B12, CMP) to rule out reversible cognitive decline. Missing vitals and functional assessments. Will explicitly list these as data gaps.
    </clinical_reasoning>
    ```

    *   **Subjective**: 81yo female accompanied by daughter. Daughter reports 2-month history of spatial disorientation (getting lost in neighborhood). Patient cooperative but exhibits anxiety during evaluation.
    *   **Objective**: 
        *   Cognitive Screening: MoCA score 18/30 (indicates moderate cognitive impairment).
        *   Vitals/Labs: None provided (requested).
        *   Current Medications: Lisinopril 10mg daily.
        *   Medical History: Hypertension.
    *   **Assessment**: 
        *   Cognitive decline (moderate severity based on MoCA 18/30) with functional impairment (spatial disorientation).
        *   Differential: Dementia (Alzheimer's vs. Vascular vs. Mixed) vs. secondary cognitive decline.
        *   Comorbidities: Hypertension (stable on Lisinopril).
    *   **Plan**:
        *   Diagnostics: Order Brain MRI (evaluating for structural changes, vascular burden, atrophy).
        *   Referral: Neurologist evaluation.
        *   Missing Data Request: Request baseline cognitive tests, recent metabolic panels, thyroid function, and B12 levels to rule out reversible causes.
