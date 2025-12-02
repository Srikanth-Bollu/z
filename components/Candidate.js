'use client'
import { useLanguage } from './LanguageContext'
import { motion } from 'framer-motion'
// import sk from '../assets/sk.jpg' // Image should be in public folder
// import sk from '../public/sk.jpeg'

export default function Candidate() {
  const { language } = useLanguage()

  const content = {
    en: {
      title: "Meet Our Candidate",
      name: "B.Surender",
      role: "Sarpanch Candidate",
      bio: "A dedicated leader with 5+ years of social service experience. Committed to bringing transparency, development, and unity to our village. Previously served as Sarpanch and initiated multiple projects.",
      symbolTitle: "Election Symbol",
      symbolName: "Pot (Kunda)",
      appeal: "Vote for Pot Symbol!"
    },
    te: {
      title: "గ్రామం కోసం – మీ అభ్యర్థి!",
      name: "బి. సురేందర్",
      role: "సర్పంచ్ అభ్యర్థి",
      bio: "5+ సంవత్సరాల సామాజిక సేవ అనుభవం గల నిబద్ధ నాయకుడు. గ్రామానికి పారదర్శకత, అభివృద్ధి, ఐక్యత తీసుకురావడానికి కట్టుబడి ఉన్నారు. మునుపు సర్పంచ్‌గా అనేక ప్రాజెక్టులు ప్రారంభించారు.",
      symbolTitle: "ఎన్నికల గుర్తు",
      symbolName: "కుండ (Pot)",
      appeal: "కుండ గుర్తుకు ఓటు వేయండి!"
    }
  }

  const t = content[language]

  return (
    <section id="candidate" className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-title"
      >
        {t.title}
      </motion.h2>

      <div className="candidate-card">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="candidate-image-wrapper"
        >
          {/* Placeholder for Candidate Image */}

          {/* Candidate Image - Ensure sk.jpg is in the public folder */}
          <div style={{ width: '100%', height: '400px', overflow: 'hidden', borderRadius: '20px', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img
              src="/sk.jpeg"
              alt="Candidate - B.Surender"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
            {/* <span style={{ display: 'none', textAlign: 'center', color: '#64748b' }}>
              Candidate Photo<br />(Add sk.jpeg to public folder)
            </span> */}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b' }}>{t.name}</h3>
          <p style={{ color: '#ff9933', fontWeight: '600', fontSize: '1.2rem', marginBottom: '1.5rem' }}>{t.role}</p>
          <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: '1.8' }}>
            {t.bio}
          </p>

          <div className="symbol-container">
            <p style={{ fontSize: '0.9rem', textTransform: 'uppercase', color: '#64748b', marginBottom: '0.5rem' }}>{t.symbolTitle}</p>
            {/* Placeholder for Symbol Image */}
            <div style={{ width: '100px', height: '100px', background: '#dcfce7', borderRadius: '50%', margin: '0 auto 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
              🏺
            </div>
            <h4 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#166534' }}>{t.symbolName}</h4>
            <p style={{ fontWeight: 'bold', color: '#ff9933', marginTop: '0.5rem' }}>{t.appeal}</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}