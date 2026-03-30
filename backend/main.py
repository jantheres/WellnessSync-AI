from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import os

# Import custom modules
from database import engine, Base, get_db
from models import DoctorInput, GuidanceResponse, GuidanceModel, ChatRequest, ChatResponse
from crud import create_or_update_patient, get_patient_by_id, save_guidance, get_latest_guidance
from ai_engine import generate_patient_guidance, chat_with_patient

# Create Database Tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Healthcare AI Mental Health Portal")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- DOCTOR ENDPOINTS ---

@app.post("/doctor/update-patient", response_model=dict)
async def update_patient(doctor_input: DoctorInput, db: Session = Depends(get_db)):
    """
    Doctor updates patient condition and care plan.
    """
    try:
        patient = create_or_update_patient(db, doctor_input)
        
        # Immediately generate first guidance based on update
        guidance_data = generate_patient_guidance(doctor_input)
        
        # Save to DB history
        save_guidance(db, doctor_input.patient_id, GuidanceResponse(**guidance_data))
        
        return {"status": "success", "message": "Patient profile and guidance updated."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to update patient: {str(e)}")

# --- PATIENT ENDPOINTS ---

@app.get("/patient/guidance/{patient_id}", response_model=GuidanceResponse)
async def get_patient_guidance_record(patient_id: str, db: Session = Depends(get_db)):
    """
    Patient retrieves their latest AI-generated guidance.
    """
    guidance = get_latest_guidance(db, patient_id)
    if not guidance:
        # If no guidance exists, try to generate it if we have patient data
        patient = get_patient_by_id(db, patient_id)
        if not patient:
            raise HTTPException(status_code=404, detail="Patient profile not found. Please contact your doctor.")
            
        # Re-generate from DB patient data
        doc_data = DoctorInput(
            patient_id=patient.patient_id,
            conditions=patient.conditions,
            instructions=patient.instructions,
            restrictions=patient.restrictions,
            care_plan=patient.care_plan
        )
        guidance_data = generate_patient_guidance(doc_data)
        saved = save_guidance(db, patient_id, GuidanceResponse(**guidance_data))
        return GuidanceResponse.from_orm(saved)
        
    return GuidanceResponse.from_orm(guidance)

@app.post("/patient/chat", response_model=ChatResponse)
async def patient_chat(request: ChatRequest, db: Session = Depends(get_db)):
    """
    Patient chats with the AI assistant, grounded in doctor instructions.
    """
    patient = get_patient_by_id(db, request.patient_id)
    if not patient:
        raise HTTPException(status_code=404, detail="Patient profile not found. Access denied.")
    
    # Build doctor context from DB
    doc_context = DoctorInput(
        patient_id=patient.patient_id,
        conditions=patient.conditions,
        instructions=patient.instructions,
        restrictions=patient.restrictions,
        care_plan=patient.care_plan
    )
    
    # Get conversational response from AI engine
    answer = chat_with_patient(request.patient_id, request.message, doc_context)
    
    return ChatResponse(reply=answer)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
