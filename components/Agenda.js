'use client'
import { useLanguage } from './LanguageContext'
import { motion } from 'framer-motion'

export default function Agenda() {
  const { language } = useLanguage()

  const content = {
    en: {
      title: "Our Vision & Agenda",
      items: [
        // {
        //   icon: "💧",
        //   title: "Clean Water",
        //   desc: "Ensuring 24/7 clean drinking water supply to every household with new pipelines."
        // },
        {
          icon: "🛣️",
          title: "Better Roads",
          desc: "Constructing CC roads and proper drainage systems in all colonies."
        },
        {
          icon: "💡",
          title: "Street Lights",
          desc: "Installation of LED street lights in every corner for safety and security."
        },
        // {
        //   icon: "🏫",
        //   title: "Education Support",
        //   desc: "Renovating the village school and providing digital classroom facilities."
        // },
        // {
        //   icon: "🚜",
        //   title: "Farmer Support",
        //   desc: "Setting up a consultation center for farmers to access government schemes."
        // },
        // {
        //   icon: "🏥",
        //   title: "Health Camp",
        //   desc: "Monthly free health checkup camps for elders and children."
        // }

        {
          icon: "🌳",
          title: "Green & Clean Village",
          desc: "Plant trees, maintain parks, and ensure proper waste disposal systems."
        },
        {
          icon: "🕒",
          title: "24/7 Availability",
          desc: "Always available for villagers to address grievances and community issues."
        },
      ]
    },
    te: {
      title: "మా దృష్టి & అజెండా",
      items: [
        // {
        //   icon: "💧",
        //   title: "శుద్ధ జలం",
        //   desc: "కొత్త పైప్‌లైన్‌లతో ప్రతి ఇంటికి 24/7 స్వచ్ఛమైన తాగునీటి సరఫరాను అందించడం."
        // },
        {
          icon: "🛣️",
          title: "మంచి రోడ్లు",
          desc: "అన్ని కాలనీలలో సిసి రోడ్లు మరియు సరైన డ్రైనేజీ వ్యవస్థల నిర్మాణం."
        },
        {
          icon: "💡",
          title: "వీధి దీపాలు",
          desc: "భద్రత మరియు రక్షణ కోసం ప్రతి మూలలో LED వీధి దీపాల ఏర్పాటు."
        },
        // {
        //   icon: "🏫",
        //   title: "విద్యా మద్దతు",
        //   desc: "గ్రామ పాఠశాలను పునరుద్ధరించడం మరియు డిజిటల్ తరగతి గది సౌకర్యాలను కల్పించడం."
        // }, 
        // {
        //   icon: "🚜",
        //   title: "రైతు మద్దతు",
        //   desc: "రైతులు ప్రభుత్వ పథకాలను పొందడానికి సంప్రదింపు కేంద్రాన్ని ఏర్పాటు చేయడం."
        // },
        // {
        //   icon: "🏥",
        //   title: "ఆరోగ్య శిబిరం",
        //   desc: "వృద్ధులు మరియు పిల్లలకు నెలవారీ ఉచిత ఆరోగ్య పరీక్షల శిబిరాలు."
        // }
        {
          icon: "🌳",
          title: "హరితం & శుభ్రమైన గ్రామం",
          desc: "మరాలు నాటడం, పార్కులను నిర్వహించడం, మరియు సరైన వ్యర్థాలు తొలగించే విధానాలు అమలు చేయడం."
        },
        {
          icon: "🕒",
          title: "24/7 అందుబాటులో",
          desc: "గ్రామస్థుల సమస్యలు మరియు సామాజిక విషయాలను పరిష్కరించడానికి ఎల్లప్పుడూ అందుబాటులో ఉంటాం."
        }
      ]
    }
  }

  const t = content[language]

  return (
    <section id="agenda" className="section-container" style={{ background: '#f8fafc' }}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-title"
      >
        {t.title}
      </motion.h2>

      <div className="agenda-grid">
        {t.items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="agenda-card"
          >
            <div className="agenda-icon">{item.icon}</div>
            <h3 className="agenda-title">{item.title}</h3>
            <p className="agenda-desc">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}