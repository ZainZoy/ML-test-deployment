import { Activity, Github, Mail, ExternalLink } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                                <Activity className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold">DiabetesAI</h3>
                                <p className="text-sm text-gray-400">Explainable Predictions</p>
                            </div>
                        </div>
                        <p className="text-gray-300 mb-6 max-w-md">
                            Advanced diabetes risk assessment using machine learning with 99.7% accuracy
                            and explainable AI. Empowering individuals with transparent health insights.
                        </p>
                        <div className="flex space-x-4">
                            <a
                                href="https://github.com/yourusername/diabetes-prediction-xai"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors duration-200"
                            >
                                <Github className="h-5 w-5" />
                            </a>
                            <a
                                href="mailto:contact@diabetesai.com"
                                className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors duration-200"
                            >
                                <Mail className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <a href="#home" className="text-gray-300 hover:text-white transition-colors duration-200">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a href="#about" className="text-gray-300 hover:text-white transition-colors duration-200">
                                    About
                                </a>
                            </li>
                            <li>
                                <a href="#predict" className="text-gray-300 hover:text-white transition-colors duration-200">
                                    Prediction Tool
                                </a>
                            </li>
                            <li>
                                <a href="#technical" className="text-gray-300 hover:text-white transition-colors duration-200">
                                    Technical Details
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Resources</h4>
                        <ul className="space-y-2">
                            <li>
                                <a
                                    href="/diabetes_prediction_colab_complete.ipynb"
                                    download
                                    className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center space-x-1"
                                >
                                    <span>Training Notebook</span>
                                    <ExternalLink className="h-3 w-3" />
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.diabetes.org/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center space-x-1"
                                >
                                    <span>Diabetes Information</span>
                                    <ExternalLink className="h-3 w-3" />
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://shap.readthedocs.io/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center space-x-1"
                                >
                                    <span>SHAP Documentation</span>
                                    <ExternalLink className="h-3 w-3" />
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://scikit-learn.org/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center space-x-1"
                                >
                                    <span>Scikit-learn</span>
                                    <ExternalLink className="h-3 w-3" />
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom section */}
                <div className="border-t border-gray-800 mt-12 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="text-gray-400 text-sm mb-4 md:mb-0">
                            © 2024 DiabetesAI. Built with Next.js, TailwindCSS, and scikit-learn.
                        </div>
                        <div className="text-gray-400 text-sm">
                            <p className="mb-2">
                                <strong>Disclaimer:</strong> This tool is for educational and research purposes only.
                            </p>
                            <p>
                                Always consult qualified healthcare professionals for medical advice and diagnosis.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}