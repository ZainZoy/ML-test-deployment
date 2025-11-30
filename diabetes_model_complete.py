"""
Diabetes Prediction Model with Explainable AI
Complete implementation for training and deployment
"""

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, confusion_matrix, roc_auc_score, roc_curve
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
import shap
import joblib
import warnings
warnings.filterwarnings('ignore')

# Set style for plots
plt.style.use('default')
sns.set_palette('husl')

def load_and_explore_data():
    """Load and explore the diabetes dataset"""
    print("=== LOADING AND EXPLORING DATA ===")
    
    # Load the dataset
    df = pd.read_csv('diabetes_prediction_dataset.csv')
    
    print("Dataset Shape:", df.shape)
    print("\nFirst 5 rows:")
    print(df.head())
    
    print("\nDataset Info:")
    print(df.info())
    
    print("\nMissing Values:")
    print(df.isnull().sum())
    
    print("\nTarget Variable Distribution:")
    print(df['diabetes'].value_counts())
    print(f"\nDiabetes Rate: {df['diabetes'].mean():.2%}")
    
    # Statistical summary
    print("\nStatistical Summary:")
    print(df.describe())
    
    # Check unique values for categorical variables
    categorical_cols = ['gender', 'smoking_history']
    for col in categorical_cols:
        print(f"\n{col} unique values:")
        print(df[col].value_counts())
    
    return df

def visualize_data(df):
    """Create visualizations for the dataset"""
    print("\n=== CREATING VISUALIZATIONS ===")
    
    # Visualizations
    fig, axes = plt.subplots(2, 3, figsize=(18, 12))
    
    # Age distribution by diabetes
    sns.histplot(data=df, x='age', hue='diabetes', kde=True, ax=axes[0,0])
    axes[0,0].set_title('Age Distribution by Diabetes Status')
    
    # BMI distribution by diabetes
    sns.histplot(data=df, x='bmi', hue='diabetes', kde=True, ax=axes[0,1])
    axes[0,1].set_title('BMI Distribution by Diabetes Status')
    
    # HbA1c level by diabetes
    sns.boxplot(data=df, x='diabetes', y='HbA1c_level', ax=axes[0,2])
    axes[0,2].set_title('HbA1c Level by Diabetes Status')
    
    # Blood glucose level by diabetes
    sns.boxplot(data=df, x='diabetes', y='blood_glucose_level', ax=axes[1,0])
    axes[1,0].set_title('Blood Glucose Level by Diabetes Status')
    
    # Gender distribution
    pd.crosstab(df['gender'], df['diabetes']).plot(kind='bar', ax=axes[1,1])
    axes[1,1].set_title('Diabetes by Gender')
    axes[1,1].tick_params(axis='x', rotation=0)
    
    # Smoking history
    pd.crosstab(df['smoking_history'], df['diabetes']).plot(kind='bar', ax=axes[1,2])
    axes[1,2].set_title('Diabetes by Smoking History')
    axes[1,2].tick_params(axis='x', rotation=45)
    
    plt.tight_layout()
    plt.show()

def preprocess_data(df):
    """Preprocess the data for modeling"""
    print("\n=== PREPROCESSING DATA ===")
    
    # Create a copy for preprocessing
    df_processed = df.copy()
    
    # Encode categorical variables
    label_encoders = {}
    
    # Gender encoding
    le_gender = LabelEncoder()
    df_processed['gender_encoded'] = le_gender.fit_transform(df_processed['gender'])
    label_encoders['gender'] = le_gender
    
    # Smoking history encoding
    le_smoking = LabelEncoder()
    df_processed['smoking_history_encoded'] = le_smoking.fit_transform(df_processed['smoking_history'])
    label_encoders['smoking_history'] = le_smoking
    
    print("Gender encoding:")
    for i, label in enumerate(le_gender.classes_):
        print(f"{label}: {i}")
    
    print("\nSmoking history encoding:")
    for i, label in enumerate(le_smoking.classes_):
        print(f"{label}: {i}")
    
    # Select features for modeling
    feature_columns = ['gender_encoded', 'age', 'hypertension', 'heart_disease', 
                      'smoking_history_encoded', 'bmi', 'HbA1c_level', 'blood_glucose_level']
    
    X = df_processed[feature_columns]
    y = df_processed['diabetes']
    
    print(f"\nFeature matrix shape: {X.shape}")
    print(f"Target vector shape: {y.shape}")
    
    return X, y, label_encoders, feature_columns, df_processed

def split_and_scale_data(X, y, feature_columns):
    """Split data and apply feature scaling"""
    print("\n=== SPLITTING AND SCALING DATA ===")
    
    # Split the data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    print(f"Training set size: {X_train.shape[0]}")
    print(f"Test set size: {X_test.shape[0]}")
    print(f"Training set diabetes rate: {y_train.mean():.2%}")
    print(f"Test set diabetes rate: {y_test.mean():.2%}")
    
    # Feature scaling
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Convert back to DataFrame for easier handling
    X_train_scaled = pd.DataFrame(X_train_scaled, columns=feature_columns, index=X_train.index)
    X_test_scaled = pd.DataFrame(X_test_scaled, columns=feature_columns, index=X_test.index)
    
    return X_train, X_test, y_train, y_test, X_train_scaled, X_test_scaled, scaler

def train_and_evaluate_models(X_train, X_test, y_train, y_test, X_train_scaled, X_test_scaled):
    """Train and evaluate multiple models"""
    print("\n=== TRAINING AND EVALUATING MODELS ===")
    
    # Initialize models
    models = {
        'Random Forest': RandomForestClassifier(n_estimators=100, random_state=42),
        'Gradient Boosting': GradientBoostingClassifier(n_estimators=100, random_state=42),
        'Logistic Regression': LogisticRegression(random_state=42, max_iter=1000)
    }
    
    # Train and evaluate models
    model_results = {}
    
    for name, model in models.items():
        print(f"\n=== {name} ===")
        
        # Use scaled data for Logistic Regression, original for tree-based models
        if name == 'Logistic Regression':
            model.fit(X_train_scaled, y_train)
            y_pred = model.predict(X_test_scaled)
            y_pred_proba = model.predict_proba(X_test_scaled)[:, 1]
        else:
            model.fit(X_train, y_train)
            y_pred = model.predict(X_test)
            y_pred_proba = model.predict_proba(X_test)[:, 1]
        
        # Calculate metrics
        accuracy = accuracy_score(y_test, y_pred)
        precision = precision_score(y_test, y_pred)
        recall = recall_score(y_test, y_pred)
        f1 = f1_score(y_test, y_pred)
        auc = roc_auc_score(y_test, y_pred_proba)
        
        model_results[name] = {
            'model': model,
            'accuracy': accuracy,
            'precision': precision,
            'recall': recall,
            'f1': f1,
            'auc': auc,
            'predictions': y_pred,
            'probabilities': y_pred_proba
        }
        
        print(f"Accuracy: {accuracy:.4f}")
        print(f"Precision: {precision:.4f}")
        print(f"Recall: {recall:.4f}")
        print(f"F1-Score: {f1:.4f}")
        print(f"AUC-ROC: {auc:.4f}")
        
        print("\nClassification Report:")
        print(classification_report(y_test, y_pred))
    
    return model_results

def tune_best_model(model_results, X_train, X_train_scaled, y_train):
    """Perform hyperparameter tuning on the best model"""
    print("\n=== HYPERPARAMETER TUNING ===")
    
    # Select best model based on AUC score
    best_model_name = max(model_results.keys(), key=lambda x: model_results[x]['auc'])
    print(f"Best model: {best_model_name} (AUC: {model_results[best_model_name]['auc']:.4f})")
    
    # Hyperparameter tuning for the best model
    if best_model_name == 'Random Forest':
        param_grid = {
            'n_estimators': [100, 200],
            'max_depth': [10, 20, None],
            'min_samples_split': [2, 5],
            'min_samples_leaf': [1, 2]
        }
        base_model = RandomForestClassifier(random_state=42)
        X_tune = X_train
        
    elif best_model_name == 'Gradient Boosting':
        param_grid = {
            'n_estimators': [100, 200],
            'learning_rate': [0.05, 0.1, 0.2],
            'max_depth': [3, 5, 7]
        }
        base_model = GradientBoostingClassifier(random_state=42)
        X_tune = X_train
        
    else:  # Logistic Regression
        param_grid = {
            'C': [0.1, 1, 10, 100],
            'penalty': ['l1', 'l2'],
            'solver': ['liblinear']
        }
        base_model = LogisticRegression(random_state=42, max_iter=1000)
        X_tune = X_train_scaled
    
    # Perform grid search
    grid_search = GridSearchCV(base_model, param_grid, cv=5, scoring='roc_auc', n_jobs=-1)
    grid_search.fit(X_tune, y_train)
    
    print(f"\nBest parameters: {grid_search.best_params_}")
    print(f"Best cross-validation AUC: {grid_search.best_score_:.4f}")
    
    return grid_search.best_estimator_, best_model_name

def evaluate_final_model(best_model, best_model_name, X_test, X_test_scaled, y_test):
    """Evaluate the final tuned model"""
    print("\n=== FINAL MODEL EVALUATION ===")
    
    # Make predictions with the best model
    if best_model_name == 'Logistic Regression':
        final_predictions = best_model.predict(X_test_scaled)
        final_probabilities = best_model.predict_proba(X_test_scaled)[:, 1]
    else:
        final_predictions = best_model.predict(X_test)
        final_probabilities = best_model.predict_proba(X_test)[:, 1]
    
    # Calculate final metrics
    final_accuracy = accuracy_score(y_test, final_predictions)
    final_precision = precision_score(y_test, final_predictions)
    final_recall = recall_score(y_test, final_predictions)
    final_f1 = f1_score(y_test, final_predictions)
    final_auc = roc_auc_score(y_test, final_probabilities)
    
    print("=== Final Model Performance ===")
    print(f"Model: {best_model_name}")
    print(f"Accuracy: {final_accuracy:.4f}")
    print(f"Precision: {final_precision:.4f}")
    print(f"Recall: {final_recall:.4f}")
    print(f"F1-Score: {final_f1:.4f}")
    print(f"AUC-ROC: {final_auc:.4f}")
    
    # Confusion Matrix
    cm = confusion_matrix(y_test, final_predictions)
    plt.figure(figsize=(8, 6))
    sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', 
                xticklabels=['No Diabetes', 'Diabetes'],
                yticklabels=['No Diabetes', 'Diabetes'])
    plt.title('Confusion Matrix')
    plt.ylabel('Actual')
    plt.xlabel('Predicted')
    plt.show()
    
    # ROC Curve
    fpr, tpr, _ = roc_curve(y_test, final_probabilities)
    plt.figure(figsize=(8, 6))
    plt.plot(fpr, tpr, color='darkorange', lw=2, label=f'ROC curve (AUC = {final_auc:.2f})')
    plt.plot([0, 1], [0, 1], color='navy', lw=2, linestyle='--')
    plt.xlim([0.0, 1.0])
    plt.ylim([0.0, 1.05])
    plt.xlabel('False Positive Rate')
    plt.ylabel('True Positive Rate')
    plt.title('Receiver Operating Characteristic (ROC) Curve')
    plt.legend(loc="lower right")
    plt.show()
    
    return final_predictions, final_probabilities, {
        'accuracy': final_accuracy,
        'precision': final_precision,
        'recall': final_recall,
        'f1_score': final_f1,
        'auc_roc': final_auc
    }

def setup_explainable_ai(best_model, best_model_name, X_train, X_test, X_train_scaled, X_test_scaled):
    """Setup SHAP explainer for the model"""
    print("\n=== SETTING UP EXPLAINABLE AI ===")
    
    # Initialize SHAP explainer
    if best_model_name == 'Logistic Regression':
        explainer = shap.LinearExplainer(best_model, X_train_scaled)
        shap_values = explainer.shap_values(X_test_scaled)
        X_explain = X_test_scaled
    else:
        explainer = shap.TreeExplainer(best_model)
        shap_values = explainer.shap_values(X_test)
        if isinstance(shap_values, list):  # For binary classification, take positive class
            shap_values = shap_values[1]
        X_explain = X_test
    
    print("SHAP explainer initialized successfully!")
    print(f"SHAP values shape: {shap_values.shape}")
    
    return explainer, shap_values, X_explain

def create_shap_visualizations(shap_values, X_explain):
    """Create SHAP visualizations"""
    print("\n=== CREATING SHAP VISUALIZATIONS ===")
    
    feature_names = ['Gender', 'Age', 'Hypertension', 'Heart Disease', 
                    'Smoking History', 'BMI', 'HbA1c Level', 'Blood Glucose Level']
    
    # Feature importance plot
    plt.figure(figsize=(10, 8))
    shap.summary_plot(shap_values, X_explain, feature_names=feature_names, show=False)
    plt.title('SHAP Feature Importance Summary')
    plt.tight_layout()
    plt.show()
    
    # Bar plot of mean absolute SHAP values
    plt.figure(figsize=(10, 6))
    shap.summary_plot(shap_values, X_explain, feature_names=feature_names, plot_type="bar", show=False)
    plt.title('Mean Absolute SHAP Values (Feature Importance)')
    plt.tight_layout()
    plt.show()

def generate_explanation_text(patient_data, feature_contributions, diabetes_probability):
    """Generate human-readable explanation text"""
    prediction = "diabetes" if diabetes_probability > 0.5 else "no diabetes"
    confidence = "high" if abs(diabetes_probability - 0.5) > 0.3 else "moderate"
    
    explanation = f"The model predicts {prediction} with {confidence} confidence ({diabetes_probability:.1%} probability).\\n\\n"
    
    # Top contributing factors
    top_factors = feature_contributions[:3]
    
    explanation += "Key factors influencing this prediction:\\n"
    
    for i, (feature, contribution) in enumerate(top_factors, 1):
        if abs(contribution) > 0.01:  # Only mention significant contributions
            direction = "increases" if contribution > 0 else "decreases"
            
            if feature == 'HbA1c Level':
                value = patient_data['HbA1c_level']
                risk_level = "high" if value > 6.5 else "elevated" if value > 5.7 else "normal"
                explanation += f"{i}. HbA1c level of {value:.1f} is {risk_level} and {direction} diabetes risk.\\n"
            
            elif feature == 'Blood Glucose Level':
                value = patient_data['blood_glucose_level']
                risk_level = "high" if value > 140 else "elevated" if value > 100 else "normal"
                explanation += f"{i}. Blood glucose level of {value:.0f} mg/dL is {risk_level} and {direction} diabetes risk.\\n"
            
            elif feature == 'BMI':
                value = patient_data['bmi']
                bmi_category = "obese" if value > 30 else "overweight" if value > 25 else "normal weight"
                explanation += f"{i}. BMI of {value:.1f} indicates {bmi_category} status and {direction} diabetes risk.\\n"
            
            elif feature == 'Age':
                value = patient_data['age']
                age_risk = "higher" if value > 45 else "moderate" if value > 30 else "lower"
                explanation += f"{i}. Age of {value:.0f} represents {age_risk} age-related diabetes risk.\\n"
            
            else:
                explanation += f"{i}. {feature} {direction} the diabetes risk.\\n"
    
    return explanation

def explain_individual_prediction(patient_index, X_test, X_test_scaled, y_test, final_predictions, 
                                final_probabilities, shap_values, explainer, best_model_name, 
                                df_processed, show_plot=True):
    """Explain prediction for a specific patient"""
    feature_names = ['Gender', 'Age', 'Hypertension', 'Heart Disease', 
                    'Smoking History', 'BMI', 'HbA1c Level', 'Blood Glucose Level']
    
    # Get patient data
    if best_model_name == 'Logistic Regression':
        patient_data = X_test_scaled.iloc[patient_index]
    else:
        patient_data = X_test.iloc[patient_index]
    
    prediction = final_predictions[patient_index]
    actual = y_test.iloc[patient_index]
    prediction_proba = final_probabilities[patient_index]
    
    print(f"=== Patient {patient_index} Explanation ===")
    print(f"Actual: {'Diabetes' if actual == 1 else 'No Diabetes'}")
    print(f"Predicted: {'Diabetes' if prediction == 1 else 'No Diabetes'}")
    print(f"Prediction Probability: {prediction_proba:.3f}")
    print(f"Confidence: {'High' if prediction_proba > 0.8 or prediction_proba < 0.2 else 'Medium' if prediction_proba > 0.6 or prediction_proba < 0.4 else 'Low'}")
    
    # Get original patient data for interpretation
    original_patient = df_processed.iloc[X_test.index[patient_index]]
    print(f"\\nPatient Profile:")
    print(f"Gender: {original_patient['gender']}")
    print(f"Age: {original_patient['age']:.0f}")
    print(f"BMI: {original_patient['bmi']:.2f}")
    print(f"HbA1c Level: {original_patient['HbA1c_level']:.1f}")
    print(f"Blood Glucose: {original_patient['blood_glucose_level']:.0f}")
    print(f"Hypertension: {'Yes' if original_patient['hypertension'] == 1 else 'No'}")
    print(f"Heart Disease: {'Yes' if original_patient['heart_disease'] == 1 else 'No'}")
    print(f"Smoking History: {original_patient['smoking_history']}")
    
    # SHAP explanation
    patient_shap = shap_values[patient_index]
    
    print(f"\\nFeature Contributions (SHAP values):")
    feature_contributions = list(zip(feature_names, patient_shap))
    feature_contributions.sort(key=lambda x: abs(x[1]), reverse=True)
    
    for feature, contribution in feature_contributions:
        direction = "increases" if contribution > 0 else "decreases"
        print(f"{feature}: {contribution:.3f} ({direction} diabetes risk)")
    
    # Generate explanation text
    explanation_text = generate_explanation_text(original_patient, feature_contributions, prediction_proba)
    print(f"\\nExplanation:")
    print(explanation_text)
    
    if show_plot:
        # Waterfall plot for individual prediction
        plt.figure(figsize=(10, 6))
        if best_model_name == 'Logistic Regression':
            shap.waterfall_plot(explainer.expected_value, patient_shap, X_test_scaled.iloc[patient_index], 
                              feature_names=feature_names, show=False)
        else:
            shap.waterfall_plot(explainer.expected_value[1], patient_shap, X_test.iloc[patient_index], 
                              feature_names=feature_names, show=False)
        plt.title(f'SHAP Waterfall Plot - Patient {patient_index}')
        plt.tight_layout()
        plt.show()
    
    return explanation_text

def create_prediction_function(best_model, scaler, label_encoders, best_model_name, explainer):
    """Create a prediction function for deployment"""
    
    def predict_diabetes_with_explanation(gender, age, hypertension, heart_disease, 
                                        smoking_history, bmi, hba1c_level, blood_glucose_level):
        """
        Make diabetes prediction with explanation for new patient data
        
        Parameters:
        - gender: 'Male' or 'Female'
        - age: numeric age
        - hypertension: 0 or 1
        - heart_disease: 0 or 1
        - smoking_history: 'never', 'former', 'current', 'No Info', etc.
        - bmi: numeric BMI value
        - hba1c_level: numeric HbA1c level
        - blood_glucose_level: numeric blood glucose level
        
        Returns:
        - Dictionary with prediction, probability, and explanation
        """
        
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
        if best_model_name == 'Logistic Regression':
            features_scaled = scaler.transform(features)
            prediction_proba = best_model.predict_proba(features_scaled)[0]
            prediction = best_model.predict(features_scaled)[0]
            
            # Get SHAP values
            shap_vals = explainer.shap_values(features_scaled)[0]
        else:
            prediction_proba = best_model.predict_proba(features)[0]
            prediction = best_model.predict(features)[0]
            
            # Get SHAP values
            shap_vals = explainer.shap_values(features)
            if isinstance(shap_vals, list):
                shap_vals = shap_vals[1][0]
            else:
                shap_vals = shap_vals[0]
        
        # Generate explanation
        patient_data = {
            'gender': gender,
            'age': age,
            'bmi': bmi,
            'HbA1c_level': hba1c_level,
            'blood_glucose_level': blood_glucose_level,
            'hypertension': hypertension,
            'heart_disease': heart_disease,
            'smoking_history': smoking_history
        }
        
        feature_names = ['Gender', 'Age', 'Hypertension', 'Heart Disease', 
                        'Smoking History', 'BMI', 'HbA1c Level', 'Blood Glucose Level']
        feature_contributions = list(zip(feature_names, shap_vals))
        feature_contributions.sort(key=lambda x: abs(x[1]), reverse=True)
        
        explanation = generate_explanation_text(patient_data, feature_contributions, prediction_proba[1])
        
        return {
            'prediction': int(prediction),
            'prediction_text': 'Diabetes' if prediction == 1 else 'No Diabetes',
            'probability': float(prediction_proba[1]),
            'confidence': 'High' if max(prediction_proba) > 0.8 else 'Medium' if max(prediction_proba) > 0.6 else 'Low',
            'explanation': explanation,
            'feature_contributions': [(name, float(contrib)) for name, contrib in feature_contributions]
        }
    
    return predict_diabetes_with_explanation

def save_model_components(best_model, scaler, label_encoders, feature_columns, explainer, 
                         best_model_name, performance_metrics):
    """Save all model components for deployment"""
    print("\n=== SAVING MODEL COMPONENTS ===")
    
    feature_names = ['Gender', 'Age', 'Hypertension', 'Heart Disease', 
                    'Smoking History', 'BMI', 'HbA1c Level', 'Blood Glucose Level']
    
    # Save all model components
    model_components = {
        'model': best_model,
        'scaler': scaler,
        'label_encoders': label_encoders,
        'feature_columns': feature_columns,
        'feature_names': feature_names,
        'model_type': best_model_name,
        'explainer': explainer,
        'performance_metrics': performance_metrics
    }
    
    # Save the complete model
    joblib.dump(model_components, 'diabetes_prediction_model.pkl')
    print("Model saved successfully as 'diabetes_prediction_model.pkl'")
    
    # Save a simplified version for deployment
    deployment_model = {
        'model': best_model,
        'scaler': scaler,
        'label_encoders': label_encoders,
        'feature_columns': feature_columns,
        'feature_names': feature_names,
        'model_type': best_model_name
    }
    
    joblib.dump(deployment_model, 'diabetes_model_deployment.pkl')
    print("Deployment model saved as 'diabetes_model_deployment.pkl'")

def main():
    """Main function to run the complete pipeline"""
    print("🚀 STARTING DIABETES PREDICTION MODEL TRAINING")
    print("=" * 60)
    
    # Load and explore data
    df = load_and_explore_data()
    
    # Create visualizations
    visualize_data(df)
    
    # Preprocess data
    X, y, label_encoders, feature_columns, df_processed = preprocess_data(df)
    
    # Split and scale data
    X_train, X_test, y_train, y_test, X_train_scaled, X_test_scaled, scaler = split_and_scale_data(X, y, feature_columns)
    
    # Train and evaluate models
    model_results = train_and_evaluate_models(X_train, X_test, y_train, y_test, X_train_scaled, X_test_scaled)
    
    # Tune best model
    best_model, best_model_name = tune_best_model(model_results, X_train, X_train_scaled, y_train)
    
    # Evaluate final model
    final_predictions, final_probabilities, performance_metrics = evaluate_final_model(
        best_model, best_model_name, X_test, X_test_scaled, y_test)
    
    # Setup explainable AI
    explainer, shap_values, X_explain = setup_explainable_ai(
        best_model, best_model_name, X_train, X_test, X_train_scaled, X_test_scaled)
    
    # Create SHAP visualizations
    create_shap_visualizations(shap_values, X_explain)
    
    # Example individual explanations
    print("\n=== EXAMPLE PATIENT EXPLANATIONS ===")
    for i in [0, 1, 2]:  # Explain first 3 patients
        explain_individual_prediction(i, X_test, X_test_scaled, y_test, final_predictions, 
                                    final_probabilities, shap_values, explainer, best_model_name, 
                                    df_processed, show_plot=False)
        print("\n" + "="*50 + "\n")
    
    # Create prediction function
    predict_function = create_prediction_function(best_model, scaler, label_encoders, best_model_name, explainer)
    
    # Test the prediction function
    print("=== TESTING PREDICTION FUNCTION ===")
    test_result = predict_function(
        gender='Female',
        age=45,
        hypertension=1,
        heart_disease=0,
        smoking_history='former',
        bmi=28.5,
        hba1c_level=6.8,
        blood_glucose_level=160
    )
    
    print(f"Prediction: {test_result['prediction_text']}")
    print(f"Probability: {test_result['probability']:.3f}")
    print(f"Confidence: {test_result['confidence']}")
    print(f"\nExplanation:\n{test_result['explanation']}")
    
    # Save model components
    save_model_components(best_model, scaler, label_encoders, feature_columns, explainer, 
                         best_model_name, performance_metrics)
    
    # Final summary
    print("\n" + "="*60)
    print("🎉 MODEL TRAINING COMPLETE!")
    print("="*60)
    print(f"\nBest Model: {best_model_name}")
    print(f"Final Performance Metrics:")
    print(f"  - Accuracy: {performance_metrics['accuracy']:.4f}")
    print(f"  - Precision: {performance_metrics['precision']:.4f}")
    print(f"  - Recall: {performance_metrics['recall']:.4f}")
    print(f"  - F1-Score: {performance_metrics['f1_score']:.4f}")
    print(f"  - AUC-ROC: {performance_metrics['auc_roc']:.4f}")
    
    print(f"\nFiles Created:")
    print(f"  - diabetes_prediction_model.pkl (complete model with explainer)")
    print(f"  - diabetes_model_deployment.pkl (lightweight deployment model)")
    
    print(f"\nNext Steps for Deployment:")
    print(f"  1. Create a web application (Flask/FastAPI) using the prediction function")
    print(f"  2. Load the saved model: joblib.load('diabetes_model_deployment.pkl')")
    print(f"  3. Implement the predict_diabetes_with_explanation() function in your app")
    print(f"  4. Create a user-friendly interface for input collection")
    print(f"  5. Display predictions with explanations to users")
    
    print(f"\nModel is ready for deployment! 🚀")
    
    return predict_function, best_model, performance_metrics

if __name__ == "__main__":
    predict_function, model, metrics = main()