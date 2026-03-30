from sqlalchemy import Column, Integer, String, Text, DateTime, JSON
from datetime import datetime
from pydantic import BaseModel
from typing import List, Optional
from database import Base

# --- DATABASE MODELS (SQLAlchemy) ---

class PatientModel(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(String, unique=True, index=True)
    conditions = Column(JSON)  # List of strings
    instructions = Column(Text)
    restrictions = Column(JSON)  # List of strings
    care_plan = Column(JSON)  # List of strings
    created_at = Column(DateTime, default=datetime.utcnow)

class GuidanceModel(Base):
    __tablename__ = "guidance_logs"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(String, index=True)
    date = Column(DateTime, default=datetime.utcnow)
    daily_message = Column(Text)
    tasks = Column(JSON)  # List of strings
    motivation = Column(Text)
    reminders = Column(JSON)  # List of strings
    risk_alert = Column(Text)

# --- API SCHEMAS (Pydantic) ---

class DoctorInput(BaseModel):
    patient_id: str
    conditions: List[str]
    instructions: str
    restrictions: List[str]
    care_plan: List[str]

class GuidanceResponse(BaseModel):
    daily_message: str
    tasks: List[str]
    motivation: str
    reminders: List[str]
    risk_alert: str

    class Config:
        from_attributes = True

class ChatRequest(BaseModel):
    patient_id: str
    message: str

class ChatResponse(BaseModel):
    reply: str
