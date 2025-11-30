"""
Flask Web Application for Diabetes Prediction with Explainable AI
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import pandas as pd

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

# Load the trained model
try:
    model_components = joblib.load('diabetes_model_deployment.pkl')
    model = model_components['model']
    scaler = model_components['scaler']
    label_encoders = model_components['label_encoders']
    feature_columns = model_components['feature_columns']
    feature_names = model_components['feature_names']
    model_type = model_components['model_type']
    print("Model loaded successfully!")
except FileNotFoundError:
    print("Model file not found. Please run diabetes_model_complete.py first to train the model.")
    model = None

def generate_explanation_text(patient_data, feature_contributions, diabetes_probability):
    """Generate human-readable explanation text"""
    prediction = "diabetes" if diabetes_probability > 0.5 else "no diabetes"
    confidence = "high" if abs(diabetes_probability - 0.5) > 0.3 else "moderate"
    
    explanation = f"The model predicts {prediction} with {confidence} confidence ({diabetes_probability:.1%} probability).\n\n"
    
    # Top contributing factors
    top_factors = feature_contributions[:3]
    
    explanation += "Key factors influencing this prediction:\n"
    
    for i, (feature, contribution) in enumerate(top_factors, 1):
        if abs(contribution) > 0.01:  # Only mention significant contributions
            direction = "increases" if contribution > 0 else "decreases"
            
            if feature == 'HbA1c Level':
                value = patient_data['hba1c_level']
                risk_level = "high" if value > 6.5 else "elevated" if value > 5.7 else "normal"
                explanation += f"{i}. HbA1c level of {value:.1f} is {risk_level} and {direction} diabetes risk.\n"
            
            elif feature == 'Blood Glucose Level':
                value = patient_data['blood_glucose_level']
                risk_level = "high" if value > 140 else "elevated" if value > 100 else "normal"
                explanation += f"{i}. Blood glucose level of {value:.0f} mg/dL is {risk_level} and {direction} diabetes risk.\n"
            
            elif feature == 'BMI':
                value = patient_data['bmi']
                bmi_category = "obese" if value > 30 else "overweight" if value > 25 else "normal weight"
                explanation += f"{i}. BMI of {value:.1f} indicates {bmi_category} status and {direction} diabetes risk.\n"
            
            elif feature == 'Age':
                value = patient_data['age']
                age_risk = "higher" if value > 45 else "moderate" if value > 30 else "lower"
                explanation += f"{i}. Age of {value:.0f} represents {age_risk} age-related diabetes risk.\n"
            
            else:
                explanation += f"{i}. {feature} {direction} the diabetes risk.\n"
    
    return explanation

def predict_diabetes_with_explanation(gender, age, hypertension, heart_disease, 
                                    smoking_history, bmi, hba1c_level, blood_glucose_level):
    """
    Make diabetes prediction with explanation for new patient data
    """
    if model is None:
        return {"error": "Model not loaded"}
    
    # Encode categorical variables
    try:
        gender_encoded = label_encoders['gender'].transform([gender])[0]
    except ValueError:
        gender_encoded = 0  # Default to first class if unknown
    
    try:
        smoking_encoded = label_encoders['smoking_history'].transform([smoking_history])[0]
    except ValueError:
        smoking_encoded = 0  # Default to first class if unknown
    
    # Create feature array
    features = np.array([[gender_encoded, age, hypertension, heart_disease, 
                         smoking_encoded, bmi, hba1c_level, blood_glucose_level]])
    
    # Scale features if needed
    if model_type == 'Logistic Regression':
        features_scaled = scaler.transform(features)
        prediction_proba = model.predict_proba(features_scaled)[0]
        prediction = model.predict(features_scaled)[0]
    else:
        prediction_proba = model.predict_proba(features)[0]
        prediction = model.predict(features)[0]
    
    # Generate explanation (simplified version without SHAP for web deployment)
    patient_data = {
        'gender': gender,
        'age': age,
        'bmi': bmi,
        'hba1c_level': hba1c_level,
        'blood_glucose_level': blood_glucose_level,
        'hypertension': hypertension,
        'heart_disease': heart_disease,
        'smoking_history': smoking_history
    }
    
    # Simple feature importance based on medical knowledge
    feature_contributions = []
    
    # HbA1c Level (most important)
    if hba1c_level > 6.5:
        feature_contributions.append(('HbA1c Level', 0.3))
    elif hba1c_level > 5.7:
        feature_contributions.append(('HbA1c Level', 0.15))
    else:
        feature_contributions.append(('HbA1c Level', -0.1))
    
    # Blood Glucose Level
    if blood_glucose_level > 140:
        feature_contributions.append(('Blood Glucose Level', 0.25))
    elif blood_glucose_level > 100:
        feature_contributions.append(('Blood Glucose Level', 0.1))
    else:
        feature_contributions.append(('Blood Glucose Level', -0.05))
    
    # BMI
    if bmi > 30:
        feature_contributions.append(('BMI', 0.15))
    elif bmi > 25:
        feature_contributions.append(('BMI', 0.05))
    else:
        feature_contributions.append(('BMI', -0.05))
    
    # Age
    if age > 45:
        feature_contributions.append(('Age', 0.1))
    else:
        feature_contributions.append(('Age', -0.02))
    
    # Other factors
    if hypertension:
        feature_contributions.append(('Hypertension', 0.08))
    if heart_disease:
        feature_contributions.append(('Heart Disease', 0.06))
    
    feature_contributions.sort(key=lambda x: abs(x[1]), reverse=True)
    
    explanation = generate_explanation_text(patient_data, feature_contributions, prediction_proba[1])
    
    return {
        'prediction': int(prediction),
        'prediction_text': 'Diabetes' if prediction == 1 else 'No Diabetes',
        'probability': float(prediction_proba[1]),
        'confidence': 'High' if max(prediction_proba) > 0.8 else 'Medium' if max(prediction_proba) > 0.6 else 'Low',
        'explanation': explanation,
        'feature_contributions': feature_contributions
    }

@app.route('/')
def home():
    return jsonify({
        "message": "Diabetes Prediction API",
        "version": "1.0.0",
        "endpoints": {
            "predict": "/predict",
            "health": "/health"
        }
    })

@app.route('/health')
def health():
    return jsonify({"status": "healthy", "model_loaded": model is not None})

@app.route('/predict', methods=['POST'])
def predict():
    try:
        # Get form data
        data = request.get_json()
        
        # Extract features
        gender = data['gender']
        age = float(data['age'])
        hypertension = int(data['hypertension'])
        heart_disease = int(data['heart_disease'])
        smoking_history = data['smoking_history']
        bmi = float(data['bmi'])
        hba1c_level = float(data['hba1c_level'])
        blood_glucose_level = float(data['blood_glucose_level'])
        
        # Make prediction
        result = predict_diabetes_with_explanation(
            gender, age, hypertension, heart_disease,
            smoking_history, bmi, hba1c_level, blood_glucose_level
        )
        
        return jsonify(result)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True)