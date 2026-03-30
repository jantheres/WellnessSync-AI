from sqlalchemy.orm import Session
from models import PatientModel, GuidanceModel, DoctorInput, GuidanceResponse
from datetime import datetime

def get_patient_by_id(db: Session, patient_id: str):
    return db.query(PatientModel).filter(PatientModel.patient_id == patient_id).first()

def create_or_update_patient(db: Session, doctor_input: DoctorInput):
    db_patient = get_patient_by_id(db, doctor_input.patient_id)
    if db_patient:
        db_patient.conditions = doctor_input.conditions
        db_patient.instructions = doctor_input.instructions
        db_patient.restrictions = doctor_input.restrictions
        db_patient.care_plan = doctor_input.care_plan
        db_patient.created_at = datetime.utcnow()
    else:
        db_patient = PatientModel(
            patient_id=doctor_input.patient_id,
            conditions=doctor_input.conditions,
            instructions=doctor_input.instructions,
            restrictions=doctor_input.restrictions,
            care_plan=doctor_input.care_plan
        )
        db.add(db_patient)
    
    db.commit()
    db.refresh(db_patient)
    return db_patient

def save_guidance(db: Session, patient_id: str, guidance: GuidanceResponse):
    db_guidance = GuidanceModel(
        patient_id=patient_id,
        daily_message=guidance.daily_message,
        tasks=guidance.tasks,
        motivation=guidance.motivation,
        reminders=guidance.reminders,
        risk_alert=guidance.risk_alert
    )
    db.add(db_guidance)
    db.commit()
    db.refresh(db_guidance)
    return db_guidance

def get_latest_guidance(db: Session, patient_id: str):
    return db.query(GuidanceModel).filter(GuidanceModel.patient_id == patient_id).order_by(GuidanceModel.date.desc()).first()
