import { ArrowRight, Brain, Shield, Zap, Target } from 'lucide-react'

export default function Hero() {
    const scrollToPredict = () => {
        const element = document.getElementById('predict')
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    const scrollToAbout = () => {
        const element = document.getElementById('about')
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <div className="relative pt-16 pb-20 sm:pt-24 sm:pb-32">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>

            {/* Content */}
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-8">
                        <Zap className="h-4 w-4 mr-2" />
                        99.7% Accuracy • Explainable AI • Real-time Predictions
                    </div>

                    {/* Main heading */}
                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
                        <span className="gradient-text">Diabetes Prediction</span>
                        <br />
                        <span className="text-gray-700">with Explainable AI</span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-xl sm:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
                        Advanced machine learning model that not only predicts diabetes risk with
                        <span className="font-semibold text-blue-600"> 99.7% accuracy</span> but also
                        explains <span className="font-semibold text-purple-600">why</span> it made that prediction.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                        <button
                            onClick={scrollToPredict}
                            className="btn-primary flex items-center justify-center space-x-2 text-lg px-8 py-4"
                        >
                            <span>Try Prediction</span>
                            <ArrowRight className="h-5 w-5" />
                        </button>
                        <button
                            onClick={scrollToAbout}
                            className="btn-secondary flex items-center justify-center space-x-2 text-lg px-8 py-4"
                        >
                            <Brain className="h-5 w-5" />
                            <span>Learn How It Works</span>
                        </button>
                    </div>

                    {/* Feature highlights */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg card-hover">
                            <div className="p-3 bg-blue-100 rounded-full mb-4">
                                <Target className="h-8 w-8 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">99.7% Accuracy</h3>
                            <p className="text-gray-600 text-center">
                                State-of-the-art machine learning model trained on comprehensive health data
                            </p>
                        </div>

                        <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg card-hover">
                            <div className="p-3 bg-purple-100 rounded-full mb-4">
                                <Brain className="h-8 w-8 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Explainable AI</h3>
                            <p className="text-gray-600 text-center">
                                Understand exactly which factors contribute to your diabetes risk assessment
                            </p>
                        </div>

                        <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg card-hover">
                            <div className="p-3 bg-green-100 rounded-full mb-4">
                                <Shield className="h-8 w-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Privacy First</h3>
                            <p className="text-gray-600 text-center">
                                Your health data is processed securely and never stored permanently
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-1/2 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-pulse-slow"></div>
            <div className="absolute top-1/3 right-10 w-16 h-16 bg-purple-200 rounded-full opacity-20 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
            <div className="absolute bottom-1/4 left-1/4 w-12 h-12 bg-green-200 rounded-full opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </div>
    )
}