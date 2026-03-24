import os
import cv2
import numpy as np
import onnxruntime as ort

# Path to the model
MODEL_PATH = os.path.join('deploy', 'AnimeGANv3_Hayao_36.onnx')

def process_image(input_img_path, output_img_path):
    """
    Process the input image using AnimeGANv3 ONNX model 
    and save it to the output_img_path.
    """
    if not os.path.exists(MODEL_PATH):
        raise FileNotFoundError(f"Model not found at {MODEL_PATH}. Please make sure the ONNX file is present.")
    
    # Initialize the ONNX session
    session = ort.InferenceSession(MODEL_PATH)
    
    # Load and preprocess the image
    img = cv2.imread(input_img_path)
    if img is None:
        raise ValueError("Could not read the input image.")
    
    # Convert BGR to RGB
    img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    
    # Resize image to fit model's typical input size (e.g., multiples of 32)
    h, w = img.shape[:2]
    
    # Scale down if the image is too large to avoid OOM
    MAX_SIZE = 1024
    if max(h, w) > MAX_SIZE:
        scale = MAX_SIZE / max(h, w)
        h = int(h * scale)
        w = int(w * scale)
    
    # Define a target size that's multiple of 32
    def to_32s(x):
        return 256 if x < 256 else x - x % 32
    
    img = cv2.resize(img, (to_32s(w), to_32s(h)))
    
    # Normalize image to [-1, 1]
    img = (img.astype(np.float32) / 127.5) - 1.0
    
    # Add batch dimension (keep NHWC layout)
    img = np.expand_dims(img, axis=0)
    
    # Inference
    input_name = session.get_inputs()[0].name
    out = session.run(None, {input_name: img})[0]
    
    # Detach and postprocess
    out = np.squeeze(out, axis=0) # remove batch
    
    # Un-normalize from [-1, 1] to [0, 255]
    out = (out + 1.0) * 127.5
    out = np.clip(out, 0, 255).astype(np.uint8)
    
    # Convert RGB back to BGR for OpenCV saving
    out = cv2.cvtColor(out, cv2.COLOR_RGB2BGR)
    
    # Save the result
    cv2.imwrite(output_img_path, out)
    return True
