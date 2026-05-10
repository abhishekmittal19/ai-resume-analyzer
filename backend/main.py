import os 
import pdfplumber
import io
import json
from dotenv import load_dotenv
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from openai import OpenAI


# Load environment variables
load_dotenv()

# Gemini Client
client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("OPENROUTER_API_KEY")
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Backend Running"}

@app.post("/analyze")
async def analyze_resume(file: UploadFile = File(...)):

    try:
        # Read uploaded file
        content = await file.read()

        # Extract text
        text = ""

        # PDF Support
        if file.filename.endswith(".pdf"):

            pdf_file = io.BytesIO(content)

            with pdfplumber.open(pdf_file) as pdf:
                for page in pdf.pages:
                    extracted = page.extract_text()

                    if extracted:
                        text += extracted

        # TXT Support
        else:
            text = content.decode("utf-8", errors="ignore")

        # Prompt
        prompt = f"""
        Analyze this resume carefully.

        Return the response ONLY in this exact JSON format:

        {{
          "skills": ["skill1", "skill2"],
          "missing_skills": ["skill1", "skill2"],
          "career_suggestions": ["suggestion1", "suggestion2"],
          "projects": ["project1", "project2"],
          "resume_tips": ["tip1", "tip2"],
          "resume_score": 85
        }}

        Resume:
        {text}
        """

        # AI Response
        response = client.chat.completions.create(
            model="openai/gpt-3.5-turbo",
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        ai_response = response.choices[0].message.content
        parsed_response = json.loads(ai_response)


        return parsed_response

    except Exception as e:
        return {
            "analysis": f"AI Error: {str(e)}"
        }