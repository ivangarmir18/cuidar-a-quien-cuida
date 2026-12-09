/* ==========================================================================
   Cuidar a quien cuida — Lógica bilingüe (ES/EN), accesibilidad y pausa visual
   ========================================================================== */

(() => {
  const TRANSLATIONS = {
    es: {
      pageTitle: "Cuidar a quien cuida · Claves de crianza positiva",
      skip: "Saltar al contenido principal",
      a11yRegion: "Accesibilidad e idioma",
      a11yNote: "Web visual, bilingüe y accesible para personas sordas",
      btnEasyRead: "Lectura fácil",
      btnContrast: "Alto contraste",
      fontDecAria: "Reducir tamaño de texto",
      fontIncAria: "Aumentar tamaño de texto",
      navAria: "Navegación principal",
      brand: "Cuidar a quien cuida",
      menuBtn: "Menú",
      navHome: "Inicio",
      navOverload: "No estás solo/a",
      navTips: "Pautas",
      navSelfcare: "Cuidarte",
      navEval: "Valoración",
      navHelp: "Dónde pedir ayuda",

      heroEyebrow: "Campaña de crianza positiva · València 2026–2027",
      heroTitle: "Criar cansa. Pedir ayuda también es cuidar.",
      heroLead: "Un espacio breve, visual y sin juicios para madres, padres y otras personas cuidadoras de niños y niñas de 3 a 12 años.",
      heroCtaStart: "Empezar",
      heroCtaResources: "Ver recursos en València",
      pillNoGuilt: "Sin culpa ni juicios",
      pillVisual: "100% visual (sin audio obligatorio)",
      pillFree: "Recursos gratuitos en València",
      heroCaption: "No hace falta hacerlo perfecto: cuando cuidas tu bienestar, también proteges a la infancia.",

      s1Eyebrow: "01 · Reconocer la sobrecarga",
      s1Title: "No estás solo/a",
      s1P1: "A veces falta tiempo, falta dinero o falta alguien que eche una mano. Todo eso pesa, y se nota en el día a día.",
      s1P2: "Sentirse desbordado no hace a nadie un mal padre o una mala madre. Muchas veces es sobrecarga, y tiene que ver con las circunstancias en las que se cuida más que con las ganas o la capacidad.",
      s1P3: "Reconocerlo es el primer paso. No hace falta hacerlo perfecto: ya haces mucho.",
      s1C1Title: "El contexto pesa",
      s1C1Text: "Horarios extensos, presión económica o falta de apoyo generan agotamiento real. No es un fallo personal.",
      s1C2Title: "Todas las familias cuentan",
      s1C2Text: "Monoparentales, biparentales, homoparentales, reconstituidas o familias extensas: esta campaña es para todas.",
      s1C3Title: "Cuidar también protege",
      s1C3Text: "Cuando las personas cuidadoras tienen respiro y apoyo, baja la tensión en casa y mejora el vínculo con los menores.",

      s2Eyebrow: "02 · En los momentos de tensión",
      s2Title: "Pautas sencillas para el día a día",
      s2Intro: "Ideas cortas para los momentos difíciles. Prueba la que te venga bien hoy y deja el resto.",
      s2P1Title: "Cuando todo se acelera, para unos segundos",
      s2P1Text: "Antes de responder, respira hondo. Unos segundos bastan para bajar el pulso y contestar con más calma.",
      s2P1Tip: "Frase útil: «Necesito un minuto para calmarme y ahora hablamos».",
      s2P2Title: "Escucha antes de corregir",
      s2P2Text: "Pregunta «¿qué te ha pasado?» y deja que termine de contarlo. Muchas veces la conducta intenta decirnos algo que no sabe expresar.",
      s2P2Tip: "Frase útil: «Veo que estás enfadado/a, cuéntame qué ha pasado».",
      s2P3Title: "Pon límites con calma",
      s2P3Text: "Explica el porqué de la norma, sin humillar ni usar castigo físico. Se puede ser firme y cariñoso a la vez.",
      s2P3Tip: "Frase útil: «No se pega porque hace daño; vamos a buscar otra solución».",

      breathReady: "Listo/a",
      breathInhale: "Inhala",
      breathHold: "Mantén",
      breathExhale: "Exhala",
      breathDone: "¡Hecho!",
      breathTitle: "Prueba ahora: pausa visual de 10 segundos",
      breathDesc: "Guía 100% visual (sin sonido) para frenar en un momento de estrés. Sigue el ritmo del círculo: inhala 4 s, mantén 2 s y exhala 4 s.",
      breathStart: "Iniciar pausa",
      breathStop: "Detener",
      breathHint: "Pulsa para empezar un ciclo suave.",
      breathStatusInhale: "Inhala despacio por la nariz (4 s)...",
      breathStatusHold: "Mantén el aire con suavidad (2 s)...",
      breathStatusExhale: "Suelta el aire poco a poco (4 s)...",
      breathStatusDone: "Bien hecho. Ya puedes responder con más calma.",

      s3Eyebrow: "03 · Autocuidado realista",
      s3Title: "Cuidarte también es criar",
      s3Intro: "Para cuidar bien hay que estar bien. Descansar, pedir ayuda o hablar con alguien de confianza no es egoísmo: forma parte de una crianza positiva.",
      s3C1Title: "Un rato corto solo para ti",
      s3C1Text: "Busca un rato al día solo para ti, aunque sean 10 minutos para tomar algo tranquilo/a o despejar la mente.",
      s3C2Title: "Pide relevo sin culpa",
      s3C2Text: "Pide relevo a alguien cercano —pareja, familia, amistades o red vecinal— cuando notes que estás al límite.",
      s3C3Title: "Ponle palabras a cómo estás",
      s3C3Text: "Cuenta cómo te sientes a una persona de confianza o acude a un recurso profesional. Compartirlo alivia.",
      s3Banner: "¿Necesitas orientación profesional o un espacio gratuito en València?",
      s3BannerBtn: "Explorar recursos de apoyo",

      s4Eyebrow: "04 · Red de apoyo en València",
      s4Title: "Dónde pedir ayuda",
      s4Intro: "Si necesitas orientación, formación o que alguien te acompañe, estos son los recursos reales y gratuitos o sociales a los que puedes acudir en València.",
      deafTitle: "Accesibilidad para personas sordas o con discapacidad auditiva",
      deafDesc: "Todos los recursos incluyen <strong>contacto por escrito (correo electrónico o WhatsApp/SMS)</strong> para que no necesites hacer llamadas de voz. Si deseas llamar a un servicio público en Lengua de Signos Española (LSE), puedes usar gratuitamente la plataforma de videointerpretación <a href=\"https://www.svisual.org/\" target=\"_blank\" rel=\"noopener noreferrer\">SVIsual</a>.",

      filterAria: "Filtrar recursos por tipo",
      filterAll: "Todos (6)",
      filterPublic: "Públicos",
      filterSocial: "Entidad social",
      filterDirect: "Entorno y campaña",

      badgePublicFree: "Recurso público y gratuito",
      badgePublic13: "Recurso público · 13 sedes",
      badgeSocial: "Entidad social",
      badgeCampaign: "Contacto de la campaña",
      badgeHealth: "Sanidad pública · GVA Salut",
      badgeSchool: "Entorno educativo",
      badgeText: "Contacto por email",
      badgeWhatsapp: "WhatsApp / SMS",

      lblPhone: "Teléfonos:",
      lblPhoneFree: "Central gratuita:",
      lblMobile: "Móvil:",
      lblEmail: "Correo:",
      lblAddress: "Dirección:",
      lblContact: "Contacto:",
      lblCoverage: "Cobertura:",
      lblAccess: "Acceso:",

      r1Title: "Escuela de Madres y Padres · Ayuntamiento de València",
      r1Desc: "Programa del Servicio de Adicciones y el Área de Prevención Familiar para familias con hijos e hijas en escuelas infantiles, Primaria y Secundaria. Trabaja habilidades parentales, educación emocional, normas y límites, autoestima, resolución de conflictos y prevención de adicciones en 6–8 sesiones presenciales (90 min).",
      r1Hours: "L–V, 8:30 a 14:00 h",
      r1Area: "Área de Prevención Familiar",
      r1Note: "Curso 2026–2027: plazo ordinario del 21 de septiembre al 30 de octubre de 2026. Conviene consultar por teléfono o correo posibles plazas o nuevas convocatorias.",

      r2Title: "Centros Municipales de Servicios Sociales (CMSS)",
      r2Desc: "Puerta de entrada a los servicios sociales de València según tu zona de residencia. Ofrecen información sobre ayudas y prestaciones, apoyo ante dificultades familiares, prevención ante vulnerabilidad infantil y derivación a recursos especializados.",
      r2Hours: "L–V laborables, 9:00 a 14:00 h",
      r2Coverage: "13 sedes en València (cita previa según domicilio)",

      r3Title: "EMAFI Cooperativa",
      r3Desc: "Cooperativa de iniciativa social en València que desarrolla programas de intervención y acompañamiento familiar: escuelas de familia y talleres para madres y padres sobre parentalidad positiva, vínculos afectivos y resolución de conflictos.",
      r3Appt: "con cita previa",

      r4Title: "Teléfono y mensajería de la campaña",
      r4Desc: "Punto de consulta directa sobre los materiales de la campaña «Cuidar a quien cuida» y orientación inicial hacia los recursos disponibles en València. Disponible por texto (WhatsApp y SMS) para garantizar la accesibilidad de personas sordas.",

      r5Title: "Centro de salud de referencia",
      r5Desc: "Tu equipo de pediatría, enfermería y trabajo social sanitario en el centro de salud asignado puede orientarte sobre descanso, desarrollo infantil, salud emocional y derivación a apoyo familiar.",
      r5Access: "Cita previa en tu centro de salud o mediante la app GVA +Salut",

      r6Title: "Orientación escolar y AFA · CEIP Benimaclet",
      r6Desc: "Punto de referencia educativo para familias de Primaria e Infantil: tutorías, departamento de orientación escolar y actividades de la Asociación de Familias del Alumnado (AFA) del barrio.",
      r6Example: "centro colaborador de ejemplo",

      actEmail: "Escribir correo",
      actCopyEmail: "Copiar email",
      actCopyPhone: "Copiar teléfono",
      actOfficial: "Web oficial",
      actGva: "Portal GVA Salut",

      qrTitle: "Lleva esta guía en tu móvil o compártela",
      qrDesc: "Escanea este código QR desde cualquier teléfono para volver a las pautas y teléfonos de València cuando lo necesites, o imprime esta página como hoja de consulta.",
      qrPrint: "Imprimir / Guardar PDF",
      qrCopy: "Copiar enlace",

      footerCourse: "Trabajo académico de Trabajo Social con Menores (Gr.G-XAPOYO, 33546), Universitat de València · Curso 2026–2027.",
      footerAuthors: "<strong>Autoría:</strong> Rubén Cabello de Alba Miranda · Facultad de Ciencias Sociales, Universitat de València.",
      footerA11y: "Diseñada con criterios de lectura clara, alto contraste opcional, navegación por teclado y contacto escrito accesible para personas sordas.",
      footerSources: "Fuentes y referencias bibliográficas (APA 7.ª ed.)",
      toastCopied: "Copiado al portapapeles",
      easyReadBanner: "Modo Lectura fácil activado: textos simplificados, una sola columna y menos elementos visuales.",
      easyReadExit: "Salir de Lectura fácil",

      s5Eyebrow: "05 · Tu opinión nos ayuda",
      s5Title: "Cuestionario de valoración · Campaña «Cuidar a quien cuida»",
      s5Intro: "¡Hola! Esta web forma parte de un proyecto piloto académico de la asignatura Trabajo Social con Menores (Universitat de València). Tu opinión anónima nos ayuda a evaluar si estos materiales son claros, útiles y accesibles para madres, padres y personas cuidadoras. No te llevará más de 2 minutos.",
      s5Disclaimer: "Nota: Este formulario tiene fines exclusivamente académicos y de evaluación; si necesitas apoyo profesional inmediato, consulta los recursos oficiales incluidos en la guía.",
      evalBlockA: "Bloque A · Perfil básico",
      evalBlockB: "Bloque B · Valoración de la campaña",
      evalBlockC: "Bloque C · Mejora (opcional)",
      evalScaleHint: "Escala del 1 al 5, donde 1 es Nada y 5 es Mucho.",
      scaleLow: "1 · Nada",
      scaleHigh: "5 · Mucho",
      q1Label: "1. ¿Cuál es tu relación con la crianza?",
      q1Opt1: "Madre / Padre / Persona cuidadora de menores (3–12 años)",
      q1Opt2: "Madre / Padre / Persona cuidadora de menores de otras edades",
      q1Opt3: "Profesional del ámbito educativo, social o sanitario",
      q1Opt4: "Otro",
      q2Label: "2. ¿Cómo has accedido a esta guía?",
      q2Opt1: "Centro educativo / AFA",
      q2Opt2: "Centro de salud",
      q2Opt3: "Entidad social / Asociación vecinal",
      q2Opt4: "Redes sociales / Entorno cercano",
      q3Label: "3. Claridad y accesibilidad: ¿Te ha resultado fácil de leer, entender y navegar desde el móvil?",
      q4Label: "4. Sensibilización: ¿Crees que los mensajes ayudan a reducir la culpa y normalizar la sobrecarga en la crianza?",
      q5Label: "5. Utilidad práctica: ¿Consideras aplicables en tu día a día las pautas propuestas (pausa de 10 s, escuchar antes de corregir, límites con calma)?",
      q6Label: "6. Conocimiento de recursos: ¿Has descubierto algún recurso gratuito o de apoyo en València que no conocías antes?",
      q6Opt1: "Sí",
      q6Opt2: "No",
      q6Opt3: "Ya los conocía todos",
      q7Label: "7. ¿Qué mejorarías, añadirías o quitarías de esta web para que fuera más útil para las familias?",
      q7Placeholder: "Escribe tu sugerencia aquí (opcional)...",
      evalSubmit: "Enviar valoración anónima",
      evalErrorMissing: "Por favor, responde a las preguntas 1 a 6 antes de enviar.",
      evalThanksTitle: "¡Muchas gracias por tu valoración!",
      evalThanksText: "Tu respuesta anónima se ha registrado correctamente. Ayudará a evaluar la claridad y utilidad de esta campaña de crianza positiva.",
      evalDownload: "Descargar respuesta (.csv)",
      evalReset: "Enviar otra respuesta",
      evalChipClarity: "Claridad",
      evalChipAwareness: "Sensibilización",
      evalChipUseful: "Utilidad",
      evalChipResources: "Nuevos recursos"
    },

    en: {
      pageTitle: "Caring for the Caregiver · Positive Parenting Keys",
      skip: "Skip to main content",
      a11yRegion: "Accessibility and language",
      a11yNote: "Visual, bilingual website — accessible for deaf & hard-of-hearing users",
      btnEasyRead: "Easy Read",
      btnContrast: "High contrast",
      fontDecAria: "Decrease text size",
      fontIncAria: "Increase text size",
      navAria: "Main navigation",
      brand: "Caring for the Caregiver",
      menuBtn: "Menu",
      navHome: "Home",
      navOverload: "You're not alone",
      navTips: "Daily tips",
      navSelfcare: "Self-care",
      navEval: "Feedback",
      navHelp: "Where to get help",

      heroEyebrow: "Positive parenting campaign · València 2026–2027",
      heroTitle: "Parenting is tiring. Asking for help is caring too.",
      heroLead: "A brief, visual, judgment-free space for mothers, fathers, and caregivers of children aged 3 to 12.",
      heroCtaStart: "Get started",
      heroCtaResources: "See resources in València",
      pillNoGuilt: "Zero guilt or judgment",
      pillVisual: "100% visual (no audio required)",
      pillFree: "Free local resources in València",
      heroCaption: "You don't have to be perfect: caring for your own well-being protects children too.",

      s1Eyebrow: "01 · Recognizing overload",
      s1Title: "You are not alone",
      s1P1: "Sometimes there isn't enough time, money, or someone nearby to lend a hand. All of that weighs heavily on daily life.",
      s1P2: "Feeling overwhelmed does not make anyone a bad parent. Most of the time it is overload—shaped by the circumstances in which you care, not by your love or ability.",
      s1P3: "Acknowledging it is the first step. You don't have to do it perfectly: you are already doing a lot.",
      s1C1Title: "Context matters",
      s1C1Text: "Long work hours, financial strain, or lack of a support network cause real exhaustion. It is not a personal failure.",
      s1C2Title: "Every family belongs",
      s1C2Text: "Single-parent, two-parent, same-sex, blended, or extended families: this campaign is built for every family.",
      s1C3Title: "Support protects children",
      s1C3Text: "When caregivers get breathing room and support, household tension drops and family bonds grow stronger.",

      s2Eyebrow: "02 · In tense moments",
      s2Title: "Simple tips for everyday life",
      s2Intro: "Short, practical ideas for hard moments. Try whichever helps today and leave the rest.",
      s2P1Title: "When everything speeds up, pause for a few seconds",
      s2P1Text: "Before reacting, take a slow deep breath. A few seconds are enough to lower tension and respond more calmly.",
      s2P1Tip: "Helpful phrase: \"I need one minute to calm down, and then we'll talk.\"",
      s2P2Title: "Listen before correcting",
      s2P2Text: "Ask \"What happened?\" and let them finish. Behavior is often a child's way of expressing a feeling they can't put into words.",
      s2P2Tip: "Helpful phrase: \"I can see you're upset—tell me what happened.\"",
      s2P3Title: "Set calm, clear boundaries",
      s2P3Text: "Explain the reason behind the rule without shaming or physical punishment. You can be firm and loving at the same time.",
      s2P3Tip: "Helpful phrase: \"Hitting hurts; let's find another way to solve this.\"",

      breathReady: "Ready",
      breathInhale: "Inhale",
      breathHold: "Hold",
      breathExhale: "Exhale",
      breathDone: "Done!",
      breathTitle: "Try now: 10-second visual pause",
      breathDesc: "100% visual guide (no sound required) to slow down in a stressful moment. Follow the circle: inhale 4 s, hold 2 s, exhale 4 s.",
      breathStart: "Start pause",
      breathStop: "Stop",
      breathHint: "Press to begin a gentle breathing cycle.",
      breathStatusInhale: "Breathe in slowly through your nose (4 s)...",
      breathStatusHold: "Hold gently (2 s)...",
      breathStatusExhale: "Breathe out slowly (4 s)...",
      breathStatusDone: "Well done. You can respond with a little more calm now.",

      s3Eyebrow: "03 · Realistic self-care",
      s3Title: "Caring for yourself is parenting too",
      s3Intro: "To care well, you need to be well. Resting, asking for help, or talking to someone you trust is not selfish—it is part of positive parenting.",
      s3C1Title: "A short moment just for you",
      s3C1Text: "Carve out a small daily break for yourself—even 10 quiet minutes to breathe or have a warm drink counts.",
      s3C2Title: "Ask for backup without guilt",
      s3C2Text: "Ask someone close—a partner, relative, friend, or neighbor—to step in when you feel stretched thin.",
      s3C3Title: "Share how you feel",
      s3C3Text: "Tell someone you trust or reach out to a professional service. Putting it into words brings real relief.",
      s3Banner: "Looking for free guidance or family support in València?",
      s3BannerBtn: "Explore support resources",

      s4Eyebrow: "04 · Support network in València",
      s4Title: "Where to get help",
      s4Intro: "If you need guidance, workshops, or someone to walk alongside your family, here are real public and community resources in València.",
      deafTitle: "Accessibility for deaf & hard-of-hearing people",
      deafDesc: "Every resource includes <strong>written contact options (email or WhatsApp/SMS)</strong> so you never need to make a voice call. To contact Spanish public services in Spanish Sign Language (LSE), you can use the free video-interpreting service <a href=\"https://www.svisual.org/\" target=\"_blank\" rel=\"noopener noreferrer\">SVIsual</a>.",

      filterAria: "Filter resources by type",
      filterAll: "All (6)",
      filterPublic: "Public",
      filterSocial: "Community",
      filterDirect: "Local & campaign",

      badgePublicFree: "Free public resource",
      badgePublic13: "Public resource · 13 centers",
      badgeSocial: "Social cooperative",
      badgeCampaign: "Campaign contact",
      badgeHealth: "Public healthcare · GVA Salut",
      badgeSchool: "School environment",
      badgeText: "Email available",
      badgeWhatsapp: "WhatsApp / SMS",

      lblPhone: "Phone:",
      lblPhoneFree: "Toll-free line:",
      lblMobile: "Mobile:",
      lblEmail: "Email:",
      lblAddress: "Address:",
      lblContact: "Contact:",
      lblCoverage: "Coverage:",
      lblAccess: "Access:",

      r1Title: "Parents' School · València City Council",
      r1Desc: "Free municipal program run by the Addiction Prevention & Family Prevention Area for families with children in preschool, primary, and secondary school. Covers parenting skills, emotional education, boundaries, self-esteem, conflict resolution, and prevention across 6–8 in-person sessions (90 min).",
      r1Hours: "Mon–Fri, 8:30–14:00",
      r1Area: "Family Prevention Area",
      r1Note: "2026–2027 term: regular registration ran Sept 21 – Oct 30, 2026. Contact them by phone or email to ask about late openings or upcoming rounds.",

      r2Title: "Municipal Social Services Centers (CMSS)",
      r2Desc: "First point of contact for municipal social services by neighborhood in València. Offers guidance on financial aid and benefits, family support, child vulnerability prevention, and referrals to specialized services.",
      r2Hours: "Mon–Fri (working days), 9:00–14:00",
      r2Coverage: "13 centers across València (by home address)",

      r3Title: "EMAFI Cooperative",
      r3Desc: "Social-initiative cooperative in València running family support programs, family schools, and parent workshops focused on positive parenting, emotional bonds, and conflict resolution.",
      r3Appt: "by appointment",

      r4Title: "Campaign Phone & Messaging",
      r4Desc: "Direct point of contact for questions about the \"Caring for the Caregiver\" campaign materials and initial guidance to València resources. Available via WhatsApp and SMS text for deaf accessibility.",

      r5Title: "Local Public Health Center",
      r5Desc: "Your assigned pediatrics, nursing, and healthcare social work team can guide you on rest, child development, emotional well-being, and family support referrals.",
      r5Access: "Book at your local health center or via the GVA +Salut app",

      r6Title: "School Counseling & Family Assoc. · CEIP Benimaclet",
      r6Desc: "Everyday educational support point for early childhood and primary families: teacher meetings, school counseling, and neighborhood family association (AFA) activities.",
      r6Example: "sample partner school",

      actEmail: "Send email",
      actCopyEmail: "Copy email",
      actCopyPhone: "Copy phone",
      actOfficial: "Official site",
      actGva: "GVA Salut portal",

      qrTitle: "Take this guide on your phone or share it",
      qrDesc: "Scan this QR code from any phone to return to these tips and València contacts anytime, or print this page as a handy reference sheet.",
      qrPrint: "Print / Save PDF",
      qrCopy: "Copy link",

      footerCourse: "Academic project for Social Work with Minors (Gr.G-XAPOYO, 33546), Universitat de València · 2026–2027.",
      footerAuthors: "<strong>Author:</strong> Rubén Cabello de Alba Miranda · Faculty of Social Sciences, Universitat de València.",
      footerA11y: "Built with clear typography, optional high contrast, keyboard navigation, and written contact options accessible for deaf users.",
      footerSources: "Sources & academic references (APA 7th ed.)",
      toastCopied: "Copied to clipboard",
      easyReadBanner: "Easy Read mode enabled: shorter sentences, single-column layout, and fewer visual distractions.",
      easyReadExit: "Exit Easy Read",

      s5Eyebrow: "05 · Your feedback helps",
      s5Title: "Evaluation survey · \"Caring for the Caregiver\" campaign",
      s5Intro: "Hi! This website is part of an academic pilot project for Social Work with Minors (Universitat de València). Your anonymous feedback helps us evaluate whether these materials are clear, useful, and accessible for parents and caregivers. It takes under 2 minutes.",
      s5Disclaimer: "Note: This form is strictly for academic evaluation purposes; if you need immediate professional support, please use the official resources listed above.",
      evalBlockA: "Block A · Basic profile",
      evalBlockB: "Block B · Campaign evaluation",
      evalBlockC: "Block C · Suggestions (optional)",
      evalScaleHint: "Scale from 1 to 5, where 1 is Not at all and 5 is Very much.",
      scaleLow: "1 · Not at all",
      scaleHigh: "5 · Very much",
      q1Label: "1. What is your relationship to parenting?",
      q1Opt1: "Mother / Father / Caregiver of children (aged 3–12)",
      q1Opt2: "Mother / Father / Caregiver of children of other ages",
      q1Opt3: "Education, social work, or healthcare professional",
      q1Opt4: "Other",
      q2Label: "2. How did you access this guide?",
      q2Opt1: "School / Family Association (AFA)",
      q2Opt2: "Health center",
      q2Opt3: "Community organization / Neighborhood association",
      q2Opt4: "Social media / Personal network",
      q3Label: "3. Clarity & accessibility: Was it easy to read, understand, and navigate on mobile?",
      q4Label: "4. Awareness: Do the messages help reduce guilt and normalize parenting overload?",
      q5Label: "5. Practical usefulness: Can you apply the suggested tips in daily life (10-second pause, listening before correcting, calm boundaries)?",
      q6Label: "6. Resource awareness: Did you discover a free or local support resource in València you didn't know before?",
      q6Opt1: "Yes",
      q6Opt2: "No",
      q6Opt3: "I already knew all of them",
      q7Label: "7. What would you improve, add, or remove to make this website more useful for families?",
      q7Placeholder: "Write your suggestion here (optional)...",
      evalSubmit: "Submit anonymous feedback",
      evalErrorMissing: "Please answer questions 1 to 6 before submitting.",
      evalThanksTitle: "Thank you very much for your feedback!",
      evalThanksText: "Your anonymous response has been recorded. It helps evaluate the clarity and usefulness of this positive parenting campaign.",
      evalDownload: "Download response (.csv)",
      evalReset: "Submit another response",
      evalChipClarity: "Clarity",
      evalChipAwareness: "Awareness",
      evalChipUseful: "Usefulness",
      evalChipResources: "New resources"
    }
  };

  // Textos simplificados cuando se activa el modo Lectura fácil (ES / EN)
  const EASY_READ_OVERRIDES = {
    es: {
      heroLead: "Guía corta y fácil para madres, padres y personas que cuidan a niños de 3 a 12 años.",
      s1P1: "A veces falta tiempo, dinero o ayuda. Eso cansa mucho.",
      s1P2: "Estar cansado no te hace mal padre ni mala madre. Es sobrecarga.",
      s1P3: "No hace falta ser perfecto. Ya haces mucho.",
      s2Intro: "3 ideas cortas para momentos difíciles:",
      s2P1Text: "Para un momento y respira hondo antes de contestar.",
      s2P2Text: "Pregunta «¿qué te ha pasado?» y escucha hasta el final.",
      s2P3Text: "Explica la norma con calma. Nunca uses gritos ni golpes.",
      s3Intro: "Para cuidar bien, primero tienes que cuidarte tú.",
      s4Intro: "Sitios de ayuda en València. Todos tienen correo o WhatsApp para escribir sin llamar:",
      r1Desc: "Cursos gratis del Ayuntamiento de València para familias con hijos en colegio o instituto. 6 a 8 sesiones presenciales.",
      r2Desc: "Servicios Sociales de tu barrio en València. Te orientan sobre ayudas económicas y apoyo familiar.",
      r3Desc: "Talleres y acompañamiento familiar en València sobre crianza positiva y resolución de conflictos.",
      r4Desc: "Contacto directo de la campaña por WhatsApp, SMS o teléfono para resolver dudas.",
      r5Desc: "Tu centro de salud puede ayudarte con pediatría, descanso y apoyo familiar.",
      r6Desc: "El colegio y la asociación de familias (AFA) también pueden orientarte."
    },
    en: {
      heroLead: "Short, simple guide for parents and caregivers of children aged 3 to 12.",
      s1P1: "Sometimes there is not enough time, money, or help. That is exhausting.",
      s1P2: "Feeling overwhelmed does not make you a bad parent. It is overload.",
      s1P3: "You do not need to be perfect. You already do a lot.",
      s2Intro: "3 short ideas for hard moments:",
      s2P1Text: "Stop for a moment and take a slow breath before answering.",
      s2P2Text: "Ask \"What happened?\" and listen until they finish.",
      s2P3Text: "Explain the rule calmly. Never shout or hit.",
      s3Intro: "To care for your children, you also need to care for yourself.",
      s4Intro: "Support services in València. All offer email or WhatsApp so you do not need to call:",
      r1Desc: "Free courses from València City Council for parents. 6 to 8 in-person sessions.",
      r2Desc: "Your local Social Services center in València. Help with benefits and family support.",
      r3Desc: "Family workshops and support in València on positive parenting.",
      r4Desc: "Direct campaign contact by WhatsApp, SMS, or phone.",
      r5Desc: "Your public health center can help with child care and family support.",
      r6Desc: "Your school counselor and family association (AFA) can also help."
    }
  };

  const FONT_SCALES = ["sm", "md", "lg", "xl"];
  const FONT_LABELS = ["90%", "100%", "114%", "128%"];
  const root = document.documentElement;
  let currentLang = localStorage.getItem("cqc_lang") || "es";
  let currentScaleIdx = Math.max(0, FONT_SCALES.indexOf(localStorage.getItem("cqc_scale") || "md"));
  let easyReadOn = localStorage.getItem("cqc_easy") === "true";
  let toastTimer = null;

  function t(key) {
    if (easyReadOn && EASY_READ_OVERRIDES[currentLang] && EASY_READ_OVERRIDES[currentLang][key]) {
      return EASY_READ_OVERRIDES[currentLang][key];
    }
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.es[key] || "";
  }

  function applyLanguage(lang) {
    currentLang = TRANSLATIONS[lang] ? lang : "es";
    localStorage.setItem("cqc_lang", currentLang);
    root.lang = currentLang;
    document.title = t("pageTitle");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const val = t(key);
      if (val) el.innerHTML = val;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      const val = t(key);
      if (val) el.setAttribute("aria-label", val);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = t(key);
      if (val) el.setAttribute("placeholder", val);
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-btn") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  // Idioma
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang-btn")));
  });

  // Lectura fácil
  const btnEasyRead = document.getElementById("btn-easy-read");
  const btnEasyReadExit = document.getElementById("btn-easy-read-exit");
  function setEasyRead(enabled) {
    easyReadOn = Boolean(enabled);
    root.setAttribute("data-easy-read", String(easyReadOn));
    btnEasyRead?.setAttribute("aria-pressed", String(easyReadOn));
    localStorage.setItem("cqc_easy", String(easyReadOn));
    applyLanguage(currentLang);
  }
  btnEasyRead?.addEventListener("click", () => setEasyRead(!easyReadOn));
  btnEasyReadExit?.addEventListener("click", () => setEasyRead(false));

  // Alto contraste
  const btnContrast = document.getElementById("btn-contrast");
  const savedContrast = localStorage.getItem("cqc_contrast") === "high";
  root.setAttribute("data-contrast", savedContrast ? "high" : "normal");
  btnContrast?.setAttribute("aria-pressed", String(savedContrast));
  btnContrast?.addEventListener("click", () => {
    const next = root.getAttribute("data-contrast") !== "high";
    root.setAttribute("data-contrast", next ? "high" : "normal");
    btnContrast.setAttribute("aria-pressed", String(next));
    localStorage.setItem("cqc_contrast", next ? "high" : "normal");
  });

  // Tamaño de fuente (sin mover la barra de herramientas)
  const btnFontDec = document.getElementById("btn-font-dec");
  const btnFontInc = document.getElementById("btn-font-inc");
  const fontIndicator = document.getElementById("font-indicator");
  function applyScale(idx) {
    currentScaleIdx = Math.max(0, Math.min(FONT_SCALES.length - 1, idx));
    const scale = FONT_SCALES[currentScaleIdx];
    root.setAttribute("data-font-scale", scale);
    localStorage.setItem("cqc_scale", scale);
    if (fontIndicator) fontIndicator.textContent = FONT_LABELS[currentScaleIdx];
    if (btnFontDec) btnFontDec.disabled = currentScaleIdx === 0;
    if (btnFontInc) btnFontInc.disabled = currentScaleIdx === FONT_SCALES.length - 1;
  }
  applyScale(currentScaleIdx);
  btnFontDec?.addEventListener("click", () => applyScale(currentScaleIdx - 1));
  btnFontInc?.addEventListener("click", () => applyScale(currentScaleIdx + 1));

  // Menú móvil
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  menuToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Pausa visual de 10 segundos (Inhala 4s -> Mantén 2s -> Exhala 4s)
  const btnBreath = document.getElementById("btn-breath");
  const breathRing = document.getElementById("breath-ring");
  const breathCue = document.getElementById("breath-cue");
  const breathStatus = document.getElementById("breath-status");
  let breathTimers = [];
  let breathing = false;

  function stopBreath(resetText = true) {
    breathTimers.forEach(clearTimeout);
    breathTimers = [];
    breathing = false;
    breathRing.className = "breath-ring";
    btnBreath.textContent = t("breathStart");
    if (resetText) {
      breathCue.textContent = t("breathReady");
      breathStatus.textContent = t("breathHint");
    }
  }

  btnBreath?.addEventListener("click", () => {
    if (breathing) {
      stopBreath(true);
      return;
    }
    breathing = true;
    btnBreath.textContent = t("breathStop");

    // Fase 1: Inhala (4s)
    breathRing.className = "breath-ring phase-inhale";
    breathCue.textContent = t("breathInhale");
    breathStatus.textContent = t("breathStatusInhale");

    // Fase 2: Mantén (2s)
    breathTimers.push(setTimeout(() => {
      breathRing.className = "breath-ring phase-hold";
      breathCue.textContent = t("breathHold");
      breathStatus.textContent = t("breathStatusHold");
    }, 4000));

    // Fase 3: Exhala (4s)
    breathTimers.push(setTimeout(() => {
      breathRing.className = "breath-ring phase-exhale";
      breathCue.textContent = t("breathExhale");
      breathStatus.textContent = t("breathStatusExhale");
    }, 6000));

    // Fin (10s)
    breathTimers.push(setTimeout(() => {
      stopBreath(false);
      breathCue.textContent = t("breathDone");
      breathStatus.textContent = t("breathStatusDone");
    }, 10000));
  });

  // Filtros de recursos
  const filterBtns = document.querySelectorAll(".filtro-btn");
  const resourceCards = document.querySelectorAll(".recurso-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      resourceCards.forEach((card) => {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !match;
      });
    });
  });

  // Copiar al portapapeles
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${t("toastCopied")}: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  // Copiar enlace actual de la página (funciona con cualquier dominio: Vercel, etc.)
  document.getElementById("btn-copy-page")?.addEventListener("click", async () => {
    const url = window.location.origin + window.location.pathname;
    try {
      await navigator.clipboard.writeText(url);
      showToast(`${t("toastCopied")}: ${url}`);
    } catch {
      showToast(url);
    }
  });

  // Imprimir
  document.getElementById("btn-print")?.addEventListener("click", () => window.print());

  // Cuestionario de evaluación anónimo (Bloques A, B y C)
  const evalForm = document.getElementById("eval-form");
  const evalError = document.getElementById("eval-error");
  const evalThanks = document.getElementById("eval-thanks");
  const evalSummary = document.getElementById("eval-summary");
  let lastSubmission = null;

  evalForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(evalForm);
    const requiredKeys = ["q1_perfil", "q2_acceso", "q3_claridad", "q4_sensibilizacion", "q5_utilidad", "q6_recursos"];
    const missing = requiredKeys.some((k) => !data.get(k));

    if (missing) {
      evalError.textContent = t("evalErrorMissing");
      evalError.hidden = false;
      evalError.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    evalError.hidden = true;
    lastSubmission = {
      fecha: new Date().toISOString(),
      idioma: currentLang,
      perfil: data.get("q1_perfil"),
      acceso: data.get("q2_acceso"),
      claridad_1a5: data.get("q3_claridad"),
      sensibilizacion_1a5: data.get("q4_sensibilizacion"),
      utilidad_1a5: data.get("q5_utilidad"),
      recursos_nuevos: data.get("q6_recursos"),
      mejora: (data.get("q7_mejora") || "").toString().trim()
    };

    try {
      const prev = JSON.parse(localStorage.getItem("cqc_eval_responses") || "[]");
      prev.push(lastSubmission);
      localStorage.setItem("cqc_eval_responses", JSON.stringify(prev));
    } catch {
      // ignore storage errors
    }

    if (evalSummary) {
      evalSummary.innerHTML = [
        `${t("evalChipClarity")}: ${lastSubmission.claridad_1a5}/5`,
        `${t("evalChipAwareness")}: ${lastSubmission.sensibilizacion_1a5}/5`,
        `${t("evalChipUseful")}: ${lastSubmission.utilidad_1a5}/5`,
        `${t("evalChipResources")}: ${lastSubmission.recursos_nuevos}`
      ]
        .map((txt) => `<span class="eval-chip">${txt}</span>`)
        .join("");
    }

    evalForm.hidden = true;
    evalThanks.hidden = false;
    evalThanks.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.getElementById("btn-download-csv")?.addEventListener("click", () => {
    if (!lastSubmission) return;
    const headers = Object.keys(lastSubmission);
    const row = headers.map((k) => `"${String(lastSubmission[k]).replace(/"/g, '""')}"`);
    const csv = `${headers.join(",")}\n${row.join(",")}\n`;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "valoracion-cuidar-a-quien-cuida.csv";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("btn-eval-reset")?.addEventListener("click", () => {
    evalForm?.reset();
    if (evalThanks) evalThanks.hidden = true;
    if (evalForm) evalForm.hidden = false;
  });

  // Inicializar idioma y lectura fácil
  setEasyRead(easyReadOn);
})();
