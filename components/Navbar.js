'use client'
import { useLanguage } from './LanguageContext'
import { motion } from 'framer-motion'

export default function Navbar() {
    const { language, toggleLanguage } = useLanguage()

    const content = {
        en: {
            title: "Village Election 2025",
            home: "Home",
            candidate: "Candidate",
            agenda: "Agenda",
            contact: "Contact",
            btn: "తెలుగు"
        },
        te: {
            title: "గ్రామ ఎన్నికలు 2025",
            home: "హోమ్",
            candidate: "అభ్యర్థి",
            agenda: "అజెండా",
            contact: "సంప్రదించండి",
            btn: "English"
        }
    }

    const t = content[language]

    return (
        <nav className="navbar">
            <div className="nav-container">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="logo"
                >
                    {t.title}
                </motion.div>
                <div className="nav-links">
                    <button onClick={() => document.getElementById('hero').scrollIntoView({ behavior: 'smooth' })}>{t.home}</button>
                    <button onClick={() => document.getElementById('candidate').scrollIntoView({ behavior: 'smooth' })}>{t.candidate}</button>
                    <button onClick={() => document.getElementById('agenda').scrollIntoView({ behavior: 'smooth' })}>{t.agenda}</button>
                </div>
                <button className="lang-toggle" onClick={toggleLanguage}>
                    {t.btn}
                </button>
            </div>
        </nav>
    )
}
