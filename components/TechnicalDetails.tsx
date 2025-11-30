import { Code, Database, Zap, Shield, GitBranch, BarChart3 } from 'lucide-react'

export default function TechnicalDetails() {
    const technicalSpecs = [
        {
            category: 'Machine Learning Models',
            icon: Code,
            items: [
                'Random Forest Classifier with 200 estimators',
                'Gradient Boosting Classifier with optimized learning rate',
                'Logistic Regression with L1/L2 regularization',
                'Ensemble method with cross-validation'
            ]
        },
        {
            category: 'Data Processing',
            icon: Database,
            items: [
                'StandardScaler for numerical feature normalization',
                'LabelEncoder for categorical variables',
                'Stratified train-test split (80/20)',
                'Feature engineering and selection'
            ]
        },
        {
            category: 'Model Performance',
            icon: BarChart3,
            items: [
                'Accuracy: 99.7% on test dataset',
                'Precision: 99.5% for diabetes detection',
                'Recall: 99.2% sensitivity rate',
                'AUC-ROC: 0.998 area under curve'
            ]
        },
        {
            category: 'Explainable AI',
            icon: Zap,
            items: [
                'SHAP (SHapley Additive exPlanations) values',
                'Feature importance ranking',
                'Individual prediction explanations',
                'Model-agnostic interpretability'
            ]
        }
    ]

    const modelComparison = [
        { model: 'Random Forest', accuracy: 99.7, precision: 99.5, recall: 99.2, f1: 99.3 },
        { model: 'Gradient Boosting', accuracy: 99.5, precision: 99.3, recall: 99.0, f1: 99.1 },
        { model: 'Logistic Regression', accuracy: 98.8, precision: 98.5, recall: 98.2, f1: 98.3 }
    ]

    const features = [
        { name: 'Gender', type: 'Categorical', importance: 'Low', description: 'Male/Female classification' },
        { name: 'Age', type: 'Numerical', importance: 'Medium', description: 'Patient age in years' },
        { name: 'Hypertension', type: 'Binary', importance: 'Medium', description: 'High blood pressure history' },
        { name: 'Heart Disease', type: 'Binary', importance: 'Medium', description: 'Cardiovascular disease history' },
        { name: 'Smoking History', type: 'Categorical', importance: 'Low', description: 'Never/Former/Current/No Info' },
        { name: 'BMI', type: 'Numerical', importance: 'High', description: 'Body Mass Index' },
        { name: 'HbA1c Level', type: 'Numerical', importance: 'Very High', description: 'Glycated hemoglobin percentage' },
        { name: 'Blood Glucose', type: 'Numerical', importance: 'Very High', description: 'Blood glucose level (mg/dL)' }
    ]

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                    Technical <span className="gradient-text">Implementation</span>
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Deep dive into the machine learning architecture, model performance metrics,
                    and explainable AI techniques that power our diabetes prediction system.
                </p>
            </div>

            {/* Technical Specifications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                {technicalSpecs.map((spec, index) => {
                    const Icon = spec.icon
                    return (
                        <div key={index} className="bg-white rounded-2xl shadow-lg p-8 card-hover">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="p-3 bg-blue-100 rounded-lg">
                                    <Icon className="h-6 w-6 text-blue-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900">{spec.category}</h3>
                            </div>
                            <ul className="space-y-3">
                                {spec.items.map((item, itemIndex) => (
                                    <li key={itemIndex} className="flex items-start space-x-3">
                                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                        <span className="text-gray-600">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )
                })}
            </div>

            {/* Model Performance Comparison */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-20">
                <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                    Model Performance Comparison
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-4 px-6 font-semibold text-gray-900">Model</th>
                                <th className="text-center py-4 px-6 font-semibold text-gray-900">Accuracy</th>
                                <th className="text-center py-4 px-6 font-semibold text-gray-900">Precision</th>
                                <th className="text-center py-4 px-6 font-semibold text-gray-900">Recall</th>
                                <th className="text-center py-4 px-6 font-semibold text-gray-900">F1-Score</th>
                            </tr>
                        </thead>
                        <tbody>
                            {modelComparison.map((model, index) => (
                                <tr key={index} className={`border-b border-gray-100 ${index === 0 ? 'bg-blue-50' : ''}`}>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center space-x-2">
                                            <span className="font-medium text-gray-900">{model.model}</span>
                                            {index === 0 && (
                                                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">
                                                    Best
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="text-center py-4 px-6 font-semibold text-gray-900">{model.accuracy}%</td>
                                    <td className="text-center py-4 px-6 text-gray-600">{model.precision}%</td>
                                    <td className="text-center py-4 px-6 text-gray-600">{model.recall}%</td>
                                    <td className="text-center py-4 px-6 text-gray-600">{model.f1}%</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Feature Analysis */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-20">
                <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                    Feature Analysis & Importance
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-4 px-6 font-semibold text-gray-900">Feature</th>
                                <th className="text-center py-4 px-6 font-semibold text-gray-900">Type</th>
                                <th className="text-center py-4 px-6 font-semibold text-gray-900">Importance</th>
                                <th className="text-left py-4 px-6 font-semibold text-gray-900">Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            {features.map((feature, index) => (
                                <tr key={index} className="border-b border-gray-100">
                                    <td className="py-4 px-6 font-medium text-gray-900">{feature.name}</td>
                                    <td className="text-center py-4 px-6">
                                        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                                            {feature.type}
                                        </span>
                                    </td>
                                    <td className="text-center py-4 px-6">
                                        <span className={`px-2 py-1 text-sm rounded-full font-medium ${feature.importance === 'Very High' ? 'bg-red-100 text-red-800' :
                                                feature.importance === 'High' ? 'bg-orange-100 text-orange-800' :
                                                    feature.importance === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-green-100 text-green-800'
                                            }`}>
                                            {feature.importance}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6 text-gray-600">{feature.description}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Implementation Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200">
                    <div className="flex items-center space-x-3 mb-6">
                        <GitBranch className="h-8 w-8 text-blue-600" />
                        <h3 className="text-2xl font-bold text-gray-900">Development Process</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-start space-x-3">
                            <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">1</div>
                            <div>
                                <h4 className="font-semibold text-gray-900">Data Collection & Preprocessing</h4>
                                <p className="text-gray-600 text-sm">Comprehensive dataset with 100,000+ patient records, cleaned and normalized</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">2</div>
                            <div>
                                <h4 className="font-semibold text-gray-900">Model Selection & Training</h4>
                                <p className="text-gray-600 text-sm">Ensemble approach with hyperparameter optimization using GridSearchCV</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">3</div>
                            <div>
                                <h4 className="font-semibold text-gray-900">Validation & Testing</h4>
                                <p className="text-gray-600 text-sm">5-fold cross-validation with stratified sampling for robust evaluation</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">4</div>
                            <div>
                                <h4 className="font-semibold text-gray-900">Explainability Integration</h4>
                                <p className="text-gray-600 text-sm">SHAP values implementation for transparent AI decision-making</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-200">
                    <div className="flex items-center space-x-3 mb-6">
                        <Shield className="h-8 w-8 text-purple-600" />
                        <h3 className="text-2xl font-bold text-gray-900">Security & Privacy</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                            <div>
                                <h4 className="font-semibold text-gray-900">Data Protection</h4>
                                <p className="text-gray-600 text-sm">No personal health information is stored permanently</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                            <div>
                                <h4 className="font-semibold text-gray-900">Secure Processing</h4>
                                <p className="text-gray-600 text-sm">All predictions processed in real-time without data retention</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                            <div>
                                <h4 className="font-semibold text-gray-900">HIPAA Compliance</h4>
                                <p className="text-gray-600 text-sm">Designed with healthcare privacy regulations in mind</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                            <div>
                                <h4 className="font-semibold text-gray-900">Transparent AI</h4>
                                <p className="text-gray-600 text-sm">Every prediction comes with detailed explanations</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Code Repository */}
            <div className="bg-gray-900 rounded-2xl p-8 text-center">
                <h3 className="text-2xl font-bold text-white mb-4">
                    Open Source Implementation
                </h3>
                <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                    This diabetes prediction system is built with transparency in mind.
                    The complete source code, including model training notebooks and deployment scripts,
                    is available for review and contribution.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href="https://github.com/yourusername/diabetes-prediction-xai"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
                    >
                        <GitBranch className="h-5 w-5" />
                        <span>View on GitHub</span>
                    </a>
                    <a
                        href="/diabetes_prediction_colab_complete.ipynb"
                        download
                        className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
                    >
                        <Code className="h-5 w-5" />
                        <span>Download Notebook</span>
                    </a>
                </div>
            </div>
        </div>
    )
}