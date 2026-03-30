import whisper
import os

# Load Whisper model (base version for speed)
# Note: This will download the model weights (approx 140MB) on first run
model = whisper.load_model("base")

def transcribe_audio(file_path: str) -> str:
    """
    Transcribes audio into text using local Whisper.
    """
    try:
        if not os.path.exists(file_path):
            raise FileNotFoundError(f"Audio file not found at: {file_path}")

        # Perform transcription
        result = model.transcribe(file_path)
        return result.get("text", "").strip()
    except Exception as e:
        print(f"Error In Transcription: {str(e)}")
        return "Transcription error occurred. Please try again."
