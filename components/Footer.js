'use client'
import { useLanguage } from './LanguageContext'

export default function Footer() {
    const { language } = useLanguage()

    const content = {
        en: {
            contact: "Contact Us",
            address: "B.Surender, Annasagar",
            phone: "Phone: +91 99492 34525",
            copy: "© 2025 Sarpanch Election Annasagar. All rights reserved."
        },
        te: {
            contact: "సంప్రదించండి",
            address: "బి.సురేందర్, అన్నసాగర్",
            phone: "ఫోన్: +91 99492 34525",
            copy: "© 2025 సర్పంచ్ ఎన్నికల ప్రచారం అన్నసాగర్. అన్ని హక్కులు ప్రత్యేకించబడ్డాయి."
        }
    }

    const t = content[language]

    return (
        <footer className="footer">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{t.contact}</h3>
            <p style={{ marginBottom: '0.5rem' }}>{t.address}</p>
            <p style={{ marginBottom: '1.5rem' }}>{t.phone}</p>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem', fontSize: '0.8rem', color: '#94a3b8' }}>
                {t.copy}
            </div>
        </footer>
    )
}
