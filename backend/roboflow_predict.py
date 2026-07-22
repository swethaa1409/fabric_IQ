from inference_sdk import InferenceHTTPClient
import json

# -----------------------------
# Initialize Roboflow Client
# -----------------------------
CLIENT = InferenceHTTPClient(
    api_url="https://serverless.roboflow.com",
    api_key="LsN1gdD7m9NN27DjwFO7"
)

# -----------------------------
# Run Prediction
# -----------------------------
result = CLIENT.infer(
    "test.jpg",
    model_id="fabric-defect-detection-f0chw/3"
)

# -----------------------------
# Print Prediction
# -----------------------------
print(json.dumps(result, indent=4))