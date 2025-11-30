import { useState } from 'react'
import { Loader2, AlertCircle, CheckCircle, Brain, TrendingUp, TrendingDown } from 'lucide-react'
import axios from 'axios'

interface PredictionResult {
    prediction: number
    prediction_text: string
    probability: number
    confidence: string
    explanation: string
    feature_contributions: [string, number][]
}

export default function PredictionForm() {
    const [formData, setFormData] = useState({
        gender: '',
        age: '',
        hypertension: '',
        heart_disease: '',
        smoking_history: '',
        bmi: '',
        hba1c_level: '',
        blood_glucose_level: ''
    })

    const [isLoading, setIsLoading] = useState(false)
    const [result, setResult] = useState<PredictionResult | null>(null)
    const [error, setError] = useState('')

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError('')
        setResult(null)

        try {
            // For demo purposes, we'll simulate the API call
            // In production, replace this with actual API call to your Flask backend
            await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate API delay

            // Mock prediction result based on form data
            const mockResult = generateMockPrediction(formData)
            setResult(mockResult)

            // Uncomment this for actual API call:
            // const response = await axios.post('/api/predict', formData)
            // setResult(response.data)

        } catch (err) {
            setError('Failed to get prediction. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }

    // Mock prediction function for demo
    const generateMockPrediction = (data: any): PredictionResult => {
        const hba1c = parseFloat(data.hba1c_level)
        const glucose = parseFloat(data.blood_glucose_level)
        const bmi = parseFloat(data.bmi)
        const age = parseFloat(data.age)

        // Simple risk calculation for demo
        let riskScore = 0
        if (hba1c > 6.5) riskScore += 0.4
        else if (hba1c > 5.7) riskScore += 0.2

        if (glucose > 140) riskScore += 0.3
        else if (glucose > 100) riskScore += 0.15

        if (bmi > 30) riskScore += 0.2
        else if (bmi > 25) riskScore += 0.1

        if (age > 45) riskScore += 0.1

        if (data.hypertension === '1') riskScore += 0.1
        if (data.heart_disease === '1') riskScore += 0.1

        const probability = Math.min(riskScore, 0.95)
        const prediction = probability > 0.5 ? 1 : 0

        const explanation = generateExplanation(data, probability)
        const contributions: [string, number][] = [
            ['HbA1c Level', hba1c > 6.5 ? 0.4 : hba1c > 5.7 ? 0.2 : -0.1],
            ['Blood Glucose Level', glucose > 140 ? 0.3 : glucose > 100 ? 0.15 : -0.05],
            ['BMI', bmi > 30 ? 0.2 : bmi > 25 ? 0.1 : -0.05],
            ['Age', age > 45 ? 0.1 : -0.02],
            ['Hypertension', data.hypertension === '1' ? 0.1 : 0],
            ['Heart Disease', data.heart_disease === '1' ? 0.1 : 0],
            ['Gender', 0.02],
            ['Smoking History', data.smoking_history === 'current' ? 0.05 : 0]
        ].sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))

        return {
            prediction,
            prediction_text: prediction === 1 ? 'Diabetes Risk Detected' : 'Low Diabetes Risk',
            probability,
            confidence: probability > 0.8 || probability < 0.2 ? 'High' : probability > 0.6 || probability < 0.4 ? 'Medium' : 'Low',
            explanation,
            feature_contributions: contributions
        }
    }

    const generateExplanation = (data: any, probability: number): string => {
        const prediction = probability > 0.5 ? 'diabetes risk' : 'low diabetes risk'
        const confidence = probability > 0.8 || probability < 0.2 ? 'high' : 'moderate'

        let explanation = `The model predicts ${prediction} with ${confidence} confidence (${(probability * 100).toFixed(1)}% probability).\\n\\n`
        explanation += 'Key factors influencing this prediction:\\n'

        const hba1c = parseFloat(data.hba1c_level)
        const glucose = parseFloat(data.blood_glucose_level)
        const bmi = parseFloat(data.bmi)

        if (hba1c > 6.5) {
            explanation += `• HbA1c level of ${hba1c} is high and increases diabetes risk\\n`
        } else if (hba1c > 5.7) {
            explanation += `• HbA1c level of ${hba1c} is elevated and moderately increases diabetes risk\\n`
        } else {
            explanation += `• HbA1c level of ${hba1c} is normal and decreases diabetes risk\\n`
        }

        if (glucose > 140) {
            explanation += `• Blood glucose level of ${glucose} mg/dL is high and increases diabetes risk\\n`
        } else if (glucose > 100) {
            explanation += `• Blood glucose level of ${glucose} mg/dL is elevated and moderately increases diabetes risk\\n`
        } else {
            explanation += `• Blood glucose level of ${glucose} mg/dL is normal and decreases diabetes risk\\n`
        }

        if (bmi > 30) {
            explanation += `• BMI of ${bmi} indicates obesity and increases diabetes risk\\n`
        } else if (bmi > 25) {
            explanation += `• BMI of ${bmi} indicates overweight status and moderately increases diabetes risk\\n`
        } else {
            explanation += `• BMI of ${bmi} indicates normal weight and decreases diabetes risk\\n`
        }

        return explanation
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                    Get Your <span className="gradient-text">Diabetes Risk Assessment</span>
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Enter your health information below to receive an instant, explainable diabetes risk prediction.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Form */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Gender
                                </label>
                                <select
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleInputChange}
                                    required
                                    className="select-field"
                                >
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Age (years)
                                </label>
                                <input
                                    type="number"
                                    name="age"
                                    value={formData.age}
                                    onChange={handleInputChange}
                                    min="1"
                                    max="120"
                                    required
                                    className="input-field"
                                    placeholder="e.g., 45"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    BMI (Body Mass Index)
                                </label>
                                <input
                                    type="number"
                                    name="bmi"
                                    value={formData.bmi}
                                    onChange={handleInputChange}
                                    min="10"
                                    max="60"
                                    step="0.1"
                                    required
                                    className="input-field"
                                    placeholder="e.g., 25.5"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    HbA1c Level (%)
                                </label>
                                <input
                                    type="number"
                                    name="hba1c_level"
                                    value={formData.hba1c_level}
                                    onChange={handleInputChange}
                                    min="3"
                                    max="15"
                                    step="0.1"
                                    required
                                    className="input-field"
                                    placeholder="e.g., 5.8"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Blood Glucose (mg/dL)
                                </label>
                                <input
                                    type="number"
                                    name="blood_glucose_level"
                                    value={formData.blood_glucose_level}
                                    onChange={handleInputChange}
                                    min="50"
                                    max="400"
                                    required
                                    className="input-field"
                                    placeholder="e.g., 120"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Smoking History
                                </label>
                                <select
                                    name="smoking_history"
                                    value={formData.smoking_history}
                                    onChange={handleInputChange}
                                    required
                                    className="select-field"
                                >
                                    <option value="">Select History</option>
                                    <option value="never">Never</option>
                                    <option value="former">Former</option>
                                    <option value="current">Current</option>
                                    <option value="No Info">No Info</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Hypertension
                                </label>
                                <select
                                    name="hypertension"
                                    value={formData.hypertension}
                                    onChange={handleInputChange}
                                    required
                                    className="select-field"
                                >
                                    <option value="">Select</option>
                                    <option value="0">No</option>
                                    <option value="1">Yes</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Heart Disease
                                </label>
                                <select
                                    name="heart_disease"
                                    value={formData.heart_disease}
                                    onChange={handleInputChange}
                                    required
                                    className="select-field"
                                >
                                    <option value="">Select</option>
                                    <option value="0">No</option>
                                    <option value="1">Yes</option>
                                </select>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full btn-primary flex items-center justify-center space-x-2 text-lg py-4"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                    <span>Analyzing<span className="loading-dots"></span></span>
                                </>
                            ) : (
                                <>
                                    <Brain className="h-5 w-5" />
                                    <span>Get Prediction & Explanation</span>
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {/* Results */}
                <div className="space-y-6">
                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-3">
                            <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                            <p className="text-red-700">{error}</p>
                        </div>
                    )}

                    {result && (
                        <div className="space-y-6">
                            {/* Main Result */}
                            <div className={`rounded-2xl p-6 ${result.prediction === 1
                                    ? 'bg-gradient-to-r from-red-50 to-orange-50 border border-red-200'
                                    : 'bg-gradient-to-r from-green-50 to-blue-50 border border-green-200'
                                }`}>
                                <div className="flex items-center space-x-3 mb-4">
                                    {result.prediction === 1 ? (
                                        <TrendingUp className="h-8 w-8 text-red-500" />
                                    ) : (
                                        <CheckCircle className="h-8 w-8 text-green-500" />
                                    )}
                                    <div>
                                        <h3 className={`text-2xl font-bold ${result.prediction === 1 ? 'text-red-700' : 'text-green-700'
                                            }`}>
                                            {result.prediction_text}
                                        </h3>
                                        <p className="text-gray-600">
                                            {(result.probability * 100).toFixed(1)}% probability • {result.confidence} confidence
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Feature Contributions */}
                            <div className="bg-white rounded-2xl shadow-lg p-6">
                                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                                    <Brain className="h-5 w-5 text-blue-600" />
                                    <span>Feature Importance Analysis</span>
                                </h4>
                                <div className="space-y-3">
                                    {result.feature_contributions.slice(0, 5).map(([feature, contribution], index) => (
                                        <div key={index} className="flex items-center space-x-3">
                                            <div className="w-24 text-sm text-gray-600 flex-shrink-0">{feature}</div>
                                            <div className="flex-1 bg-gray-200 rounded-full h-2 relative">
                                                <div
                                                    className={`h-2 rounded-full ${contribution > 0 ? 'bg-red-500' : 'bg-green-500'
                                                        }`}
                                                    style={{
                                                        width: `${Math.abs(contribution) * 100}%`,
                                                        marginLeft: contribution < 0 ? `${100 - Math.abs(contribution) * 100}%` : '0'
                                                    }}
                                                ></div>
                                            </div>
                                            <div className="w-16 text-sm text-gray-600 text-right">
                                                {contribution > 0 ? '+' : ''}{(contribution * 100).toFixed(1)}%
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Explanation */}
                            <div className="bg-white rounded-2xl shadow-lg p-6">
                                <h4 className="text-lg font-semibold text-gray-900 mb-4">
                                    Detailed Explanation
                                </h4>
                                <div className="prose prose-sm text-gray-600">
                                    {result.explanation.split('\\n').map((line, index) => (
                                        <p key={index} className="mb-2">{line}</p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Info Panel */}
                    <div className="bg-blue-50 rounded-2xl p-6 border border-blue-200">
                        <h4 className="text-lg font-semibold text-blue-900 mb-3">
                            Understanding Your Results
                        </h4>
                        <div className="space-y-2 text-sm text-blue-800">
                            <p><strong>HbA1c:</strong> Normal: &lt;5.7%, Prediabetes: 5.7-6.4%, Diabetes: ≥6.5%</p>
                            <p><strong>Blood Glucose:</strong> Normal: &lt;100 mg/dL, Prediabetes: 100-125 mg/dL, Diabetes: ≥126 mg/dL</p>
                            <p><strong>BMI:</strong> Normal: 18.5-24.9, Overweight: 25-29.9, Obese: ≥30</p>
                            <p className="text-xs text-blue-600 mt-3">
                                <strong>Disclaimer:</strong> This tool is for educational purposes only. Always consult healthcare professionals for medical advice.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}