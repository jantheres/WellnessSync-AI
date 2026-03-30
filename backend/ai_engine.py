import os
import json
from openai import OpenAI
from typing import Dict, Any
from dotenv import load_dotenv
from models import DoctorInput, GuidanceResponse, ChatRequest

# Load environment variables from .env file
load_dotenv()

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
client = OpenAI(api_key=OPENAI_API_KEY)

# OpenAI Model
MODEL = "gpt-4o"

SYSTEM_PROMPT = """You are a senior healthcare AI assistant. 
Your objective is to generate structured daily mental wellness guidance for a patient based ONLY on data provided by their doctor.

STRICT RULES:
1. DAILY MESSAGE: Supportive, human-like, based on doctor instructions.
2. TASKS: Derived from care_plan. Max 3 tasks. Simple and actionable.
3. MOTIVATION: Short encouraging message.
4. REMINDERS: Based on habits/restrictions (sleep, hydration, etc.).
5. RISK ALERT: If condition includes anxiety/depression, add a gentle caution message.

STRICT CONSTRAINTS:
- Follow doctor instructions as the highest authority.
- Do NOT contradict the doctor.
- Do NOT generate a medical diagnosis.
- Return ONLY valid JSON.
- No markdown, no extra text.

EXAMPLE OUTPUT:
{
  "daily_message": "Today, focus on slowing down your thoughts and creating a calm routine.",
  "tasks": ["5-minute breathing exercise", "Walk for 10 minutes", "No caffeine after 2 PM"],
  "motivation": "Small steps lead to big change.",
  "reminders": ["Drink 2L water", "Sleep by 10 PM"],
  "risk_alert": "If you feel overwhelmed, please talk to a trusted friend."
}
"""

def generate_patient_guidance(doctor_data: DoctorInput) -> Dict[str, Any]:
    try:
        # Construct the context for the AI
        context = f"""
        Condition(s): {', '.join(doctor_data.conditions)}
        Doctor Instructions: {doctor_data.instructions}
        Restrictions: {', '.join(doctor_data.restrictions)}
        Care Plan: {', '.join(doctor_data.care_plan)}
        """

        response = client.chat.completions.create(
            model=MODEL,
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": f"Generate today's guidance based on the following clinical data: {context}"}
            ],
            temperature=0.3,
            response_format={ "type": "json_object" }
        )
        
        # Extract and parse response
        output_text = response.choices[0].message.content.strip()
        result = json.loads(output_text)
        
        # Enforce max 3 tasks
        if len(result.get("tasks", [])) > 3:
            result["tasks"] = result["tasks"][:3]
            
        return result
    except Exception as e:
        import traceback
        print(f"--- AI Guidance ERROR ---\n{traceback.format_exc()}")
        return {
            "daily_message": "We are preparing your daily guidance. Please check back in a moment.",
            "tasks": ["Stay hydrated", "Take deep breaths"],
            "motivation": "Every day is a fresh start.",
            "reminders": ["Follow your care plan"],
            "risk_alert": "If you feel unsafe, please contact emergency services."
        }

def chat_with_patient(patient_id: str, message: str, doctor_data: DoctorInput) -> str:
    try:
        # Build the grounding context for the chat session
        clinical_context = f"""
        Condition(s): {', '.join(doctor_data.conditions)}
        Doctor Orders: {doctor_data.instructions}
        Mandatory Restrictions: {', '.join(doctor_data.restrictions)}
        Current Care Plan: {', '.join(doctor_data.care_plan)}
        """

        chat_prompt = f"""You are a professional, calm, and supportive wellness assistant for this patient.
Your responses MUST be grounded in the following clinical data provided by their doctor:
{clinical_context}

FORMATTING RULES (IMPORTANT):
1. Use **bold text** for the most important actions or advice.
2. Use bullet points (-) for any lists of suggestions.
3. **NEVER** put a bullet point on its own line. Always follow it with text on the same line.
4. Keep paragraphs very short (1-2 sentences) for "breathability".
5. Structure your response into:
   - A supportive acknowledgement.
   - Clinical suggestions (grounded in the doctor's plan).
   - A clear safety reminder if the patient is distressed.

RULES:
1. Always prioritize the doctor's orders.
2. If the patient asks for something the doctor restricted, EXPLICITLY state: "Your doctor has restricted [Item] because [Reason from Care Plan/Instructions]." 
3. Always suggest a "Substitute" from the care plan (e.g., "Instead of [Item], your doctor recommends [Alternative]").
4. Keep answers simple, practical, and non-clinical.
5. Do NOT attempt to diagnose the patient.
6. If the patient is in distress, remind them to contact their doctor or a professional.
"""

        response = client.chat.completions.create(
            model=MODEL,
            messages=[
                {"role": "system", "content": chat_prompt},
                {"role": "user", "content": message}
            ],
            temperature=0.4
        )
        
        return response.choices[0].message.content.strip()
    except Exception as e:
        import traceback
        print(f"--- Chat AI ERROR ---\n{traceback.format_exc()}")
        return "I'm sorry, I'm having trouble responding right now. Please follow your doctor's care plan or contact them directly if you have an urgent question."
