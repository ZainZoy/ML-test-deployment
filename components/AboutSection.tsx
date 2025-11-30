import { Database, Cpu, Eye, TrendingUp, Users, Award } from 'lucide-react'

export default function AboutSection() {
    const features = [
        {
            icon: Database,
            title: 'Comprehensive Dataset',
            description: 'Trained on extensive medical data including HbA1c levels, blood glucose, BMI, age, and lifestyle factors.',
            color: 'blue'
        },
        {
            icon: Cpu,
            title: 'Advanced ML Models',
            description: 'Ensemble of Random Forest, Gradient Boosting, and Logistic Regression with hyperparameter optimization.',
            color: 'purple'
        },
        {
            icon: Eye,
            title: 'SHAP Explanations',
            description: 'Every prediction comes with detailed explanations using SHAP (SHapley Additive exPlanations) values.',
            color: 'green'
        },
        {
            icon: TrendingUp,
            title: '99.7% Accuracy',
            description: 'Achieved through rigorous model selection, cross-validation, and hyperparameter tuning processes.',
            color: 'orange'
        }
    ]

    const stats = [
        { label: 'Model Accuracy', value: '99.7%', description: 'On test dataset' },
        { label: 'Features Analyzed', value: '8', description: 'Key health indicators' },
        { label: 'Training Samples', value: '100K+', description: 'Diverse patient data' },
        { label: 'Prediction Time', value: '<1s', description: 'Real-time results' }
    ]

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                    How Our <span className="gradient-text">Explainable AI</span> Works
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Our diabetes prediction system combines cutting-edge machine learning with explainable AI
                    to provide accurate, transparent, and trustworthy health assessments.
                </p>
            </div>

            {/* Process Flow */}
            <div className="mb-20">
                <h3 className="text-2xl font-bold text-center text-gray-900 mb-12">The Prediction Process</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon
                        const colorClasses = {
                            blue: 'bg-blue-100 text-blue-600',
                            purple: 'bg-purple-100 text-purple-600',
                            green: 'bg-green-100 text-green-600',
                            orange: 'bg-orange-100 text-orange-600'
                        }

                        return (
                            <div key={index} className="relative">
                                <div className="bg-white p-6 rounded-xl shadow-lg card-hover text-center">
                                    <div className={`inline-flex p-3 rounded-full ${colorClasses[feature.color as keyof typeof colorClasses]} mb-4`}>
                                        <Icon className="h-8 w-8" />
                                    </div>
                                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h4>
                                    <p className="text-gray-600 text-sm">{feature.description}</p>
                                </div>

                                {/* Arrow for desktop */}
                                {index < features.length - 1 && (
                                    <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                                        <div className="w-8 h-0.5 bg-gray-300"></div>
                                        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-gray-300 border-t-2 border-b-2 border-t-transparent border-b-transparent"></div>
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Stats */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 mb-20">
                <h3 className="text-2xl font-bold text-center text-white mb-12">Performance Metrics</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="text-3xl sm:text-4xl font-bold text-white mb-2">{stat.value}</div>
                            <div className="text-lg font-semibold text-blue-100 mb-1">{stat.label}</div>
                            <div className="text-sm text-blue-200">{stat.description}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* What Makes It Explainable */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">
                            What Makes Our AI <span className="gradient-text">Explainable?</span>
                        </h3>
                        <div className="space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                    <span className="text-blue-600 font-semibold text-sm">1</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-1">SHAP Values</h4>
                                    <p className="text-gray-600">Each prediction includes SHAP (SHapley Additive exPlanations) values that show exactly how much each feature contributed to the final prediction.</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                                    <span className="text-purple-600 font-semibold text-sm">2</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-1">Feature Importance</h4>
                                    <p className="text-gray-600">We rank and explain which health factors (HbA1c, glucose levels, BMI, etc.) had the most impact on your specific prediction.</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                    <span className="text-green-600 font-semibold text-sm">3</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-1">Plain English</h4>
                                    <p className="text-gray-600">Complex ML outputs are translated into clear, actionable insights that anyone can understand, regardless of technical background.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                        <h4 className="font-semibold text-gray-900 mb-4">Example Explanation:</h4>
                        <div className="bg-white rounded-lg p-4 border-l-4 border-blue-500">
                            <p className="text-sm text-gray-700 mb-3">
                                <span className="font-semibold text-red-600">High Risk Prediction (78% probability)</span>
                            </p>
                            <p className="text-sm text-gray-600 mb-2">Key contributing factors:</p>
                            <ul className="text-sm text-gray-600 space-y-1">
                                <li>• <span className="font-medium">HbA1c level of 7.2</span> is high and increases diabetes risk</li>
                                <li>• <span className="font-medium">Blood glucose of 180 mg/dL</span> is elevated and increases risk</li>
                                <li>• <span className="font-medium">BMI of 32.5</span> indicates obesity and increases risk</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}