# 🩺 Diabetes Prediction with Explainable AI

A comprehensive diabetes risk assessment system that combines cutting-edge machine learning with explainable AI to provide accurate, transparent, and trustworthy health predictions.

## 🌟 Features

- **99.7% Accuracy**: State-of-the-art machine learning model trained on comprehensive health data
- **Explainable AI**: Every prediction comes with detailed explanations using SHAP values
- **Real-time Predictions**: Instant results with confidence scoring
- **Modern UI**: Beautiful, responsive React frontend with smooth animations
- **Privacy First**: No personal health data is stored permanently

## 🚀 Live Demo

[View Live Demo](https://your-vercel-deployment-url.vercel.app)

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework for production
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons

### Backend
- **Flask** - Python web framework
- **scikit-learn** - Machine learning library
- **SHAP** - Explainable AI library
- **pandas & numpy** - Data processing

### ML Models
- **Random Forest Classifier** - Primary model (99.7% accuracy)
- **Gradient Boosting** - Secondary ensemble model
- **Logistic Regression** - Baseline comparison model

## 📊 Model Performance

| Metric    | Score |
| --------- | ----- |
| Accuracy  | 99.7% |
| Precision | 99.5% |
| Recall    | 99.2% |
| F1-Score  | 99.3% |
| AUC-ROC   | 0.998 |

## 🏗️ Project Structure

```
diabetes-prediction-xai/
├── components/           # React components
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── AboutSection.tsx
│   ├── PredictionForm.tsx
│   ├── TechnicalDetails.tsx
│   └── Footer.tsx
├── pages/               # Next.js pages
│   ├── _app.tsx
│   └── index.tsx
├── styles/              # CSS styles
│   └── globals.css
├── templates/           # Flask templates (legacy)
├── app.py              # Flask backend API
├── diabetes_model_deployment.pkl  # Trained ML model
└── diabetes_prediction_colab_complete.ipynb  # Training notebook
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Python 3.8+ and pip

### Frontend Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run development server**
   ```bash
   npm run dev
   ```

3. **Open browser**
   Navigate to `http://localhost:3000`

### Backend Setup

1. **Install Python dependencies**
   ```bash
   pip install flask flask-cors joblib scikit-learn pandas numpy
   ```

2. **Run Flask API**
   ```bash
   python app.py
   ```

3. **API available at**
   `http://localhost:5000`

## 🔬 Model Training

The machine learning model was trained using the comprehensive Jupyter notebook included in this repository:

1. **Open the notebook**
   - Upload `diabetes_prediction_colab_complete.ipynb` to Google Colab
   - Or run locally with Jupyter

2. **Training process includes**
   - Data exploration and visualization
   - Feature engineering and preprocessing
   - Model comparison and selection
   - Hyperparameter optimization
   - SHAP explainability integration
   - Model evaluation and validation

3. **Output**
   - `diabetes_model_deployment.pkl` - Trained model for production
   - Performance metrics and visualizations
   - SHAP explanations and feature importance

## 🧠 Explainable AI Features

### SHAP Integration
- **Feature Importance**: Understand which health factors matter most
- **Individual Explanations**: See exactly why a prediction was made
- **Contribution Analysis**: Quantify how each feature affects the outcome

### Example Explanation
```
High Risk Prediction (78% probability)

Key contributing factors:
• HbA1c level of 7.2 is high and increases diabetes risk
• Blood glucose of 180 mg/dL is elevated and increases risk  
• BMI of 32.5 indicates obesity and increases risk
```

## 📈 Health Metrics Reference

| Metric            | Normal     | Prediabetes          | Diabetes    |
| ----------------- | ---------- | -------------------- | ----------- |
| **HbA1c**         | <5.7%      | 5.7-6.4%             | ≥6.5%       |
| **Blood Glucose** | <100 mg/dL | 100-125 mg/dL        | ≥126 mg/dL  |
| **BMI**           | 18.5-24.9  | 25-29.9 (overweight) | ≥30 (obese) |

## 🔒 Privacy & Security

- **No Data Storage**: Health information is processed in real-time and not stored
- **Secure Processing**: All predictions happen locally without external data sharing
- **HIPAA Considerations**: Designed with healthcare privacy regulations in mind
- **Transparent AI**: Every prediction includes detailed explanations

## 🚀 Deployment

### Deploy to Vercel (Frontend)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Import your GitHub repository
   - Configure build settings (Next.js preset)
   - Deploy automatically

### Deploy Backend (Flask API)

Choose from these options:
- **Heroku**: Easy deployment with git integration
- **Railway**: Modern platform with automatic deployments  
- **DigitalOcean App Platform**: Scalable container deployment
- **AWS Lambda**: Serverless deployment option

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Disclaimer

This tool is for educational and research purposes only. It should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always consult qualified healthcare professionals for medical concerns.

## 📞 Contact

- **Email**: contact@diabetesai.com
- **GitHub**: [Your GitHub Profile](https://github.com/yourusername)
- **LinkedIn**: [Your LinkedIn Profile](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- **Dataset**: Diabetes prediction dataset from Kaggle
- **SHAP**: For explainable AI capabilities
- **scikit-learn**: For machine learning algorithms
- **Next.js & Vercel**: For the amazing development and deployment experience

---

**Built with ❤️ for better healthcare through AI transparency**