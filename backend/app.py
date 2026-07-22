from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, UploadFile, File
from fastapi.responses import JSONResponse
from inference_sdk import InferenceHTTPClient
import shutil
import os

app = FastAPI(title="FabricIQ API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)
UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

CLIENT = InferenceHTTPClient(
    api_url="https://serverless.roboflow.com",
    api_key="LsN1gdD7m9NN27DjwFO7"
)

MODEL_ID = "fabric-defect-detection-f0chw/3"


@app.get("/")
def home():
    return {
        "status": "Running",
        "project": "FabricIQ"
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    filepath = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(filepath, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    result = CLIENT.infer(
        filepath,
        model_id=MODEL_ID
    )

    return JSONResponse(content=result)