import { useState } from 'react'
import Head from 'next/head'
import Header from '../components/Header'
import Hero from '../components/Hero'
import AboutSection from '../components/AboutSection'
import PredictionForm from '../components/PredictionForm'
import TechnicalDetails from '../components/TechnicalDetails'
import Footer from '../components/Footer'

export default function Home() {
    const [activeSection, setActiveSection] = useState('home')

    return (
        <>
            <Head>
                <title>Diabetes Prediction with Explainable AI | 99.7% Accuracy</title>
                <meta name="description" content="Advanced diabetes risk assessment using machine learning with 99.7% accuracy. Get instant predictions with detailed explanations powered by explainable AI (XAI)." />
                <meta name="keywords" content="diabetes prediction, machine learning, explainable AI, XAI, health assessment, medical AI" />
                <meta property="og:title" content="Diabetes Prediction with Explainable AI" />
                <meta property="og:description" content="Advanced diabetes risk assessment with 99.7% accuracy and explainable AI" />
                <meta property="og:type" content="website" />
            </Head>

            <div className="min-h-screen">
                <Header activeSection={activeSection} setActiveSection={setActiveSection} />

                <main>
                    <section id="home">
                        <Hero />
                    </section>

                    <section id="about" className="py-20">
                        <AboutSection />
                    </section>

                    <section id="predict" className="py-20 bg-gray-50">
                        <PredictionForm />
                    </section>

                    <section id="technical" className="py-20">
                        <TechnicalDetails />
                    </section>
                </main>

                <Footer />
            </div>
        </>
    )
}