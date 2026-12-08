/* =========================================================
   Portefólio — Gilanes Guterres Soares
   JavaScript puro — versão completa com multi-idioma e PDF
   ========================================================= */

/* ============================================================
   1. TRADUÇÕES
   ============================================================ */
const translations = {
  pt: {
   
"nav.home": "Início",
"nav.about": "Sobre Mim",
"nav.skills": "Competências",
"nav.experience": "Experiência Profissional",
"nav.projects": "Projetos",
"nav.education": "Formação Académica",
"nav.certifications": "Certificações",
"nav.contact": "Contacto",

    "hero.eyebrow": "Portefólio Profissional",
    "hero.name": "Gilanes Guterres Soares",
    "hero.role": "Web Developer | Computer Science Graduate",
    "hero.intro": "Profissional de Tecnologia da Informação com formação em Ciência da Computação e experiência em desenvolvimento de aplicações web, gestão de bases de dados, suporte técnico e formação em desenvolvimento de websites. Interesse em desenvolvimento de software, web, administração de sistemas e tecnologias da informação.",
    "hero.downloadCv": "Download CV",
    "hero.viewProjects": "View My Projects",
    "hero.email": "Email",
    "hero.github": "GitHub",
    "hero.linkedin": "LinkedIn",
    "hero.photoAlt": "Fotografia profissional de Gilanes Guterres Soares",

    "about.kicker": "Perfil",
    "about.title": "About Me",
    "about.subtitle": "Resumo profissional, formação e experiência na área de Tecnologia da Informação.",
    "about.p1": "Sou Gilanes Guterres Soares, licenciado em Ciência da Computação pelo Dili Institute of Technology (DIT). Tenho experiência prática em desenvolvimento de aplicações web, gestão de bases de dados, suporte técnico e formação em desenvolvimento de websites.",
    "about.p2": "O meu percurso inclui desenvolvimento web com HTML5, CSS3, JavaScript, PHP, CodeIgniter 4 e Laravel, programação em Python com Flask e Django, gestão de bases de dados MySQL/SQL, administração Linux, controlo de versões com Git e GitHub, fundamentos de cibersegurança e redes, além de suporte técnico e manutenção de equipamentos informáticos.",
    "about.p3": "Procuro oportunidades nas áreas de Desenvolvimento de Software, Desenvolvimento Web, Administração de Sistemas e Tecnologias da Informação.",
    "about.quick": "Informação rápida",
    "about.location": "Localização",
    "about.emailLabel": "Email",
    "about.phone": "Telefone",
    "about.educationLabel": "Formação",
    "about.degree": "Licenciatura em Ciência da Computação",

    "skills.kicker": "Competências",
    "skills.title": "Technical Skills",
    "skills.subtitle": "Competências técnicas organizadas por categoria.",
    "skills.web": "Web Development",
    "skills.python": "Python Development",
    "skills.db": "Database Management",
    "skills.linux": "Linux Administration",
    "skills.cyber": "Cybersecurity & Networking",
    "skills.version": "Version Control",
    "skills.support": "IT Support",
    "skills.office": "Office Tools",

    "experience.kicker": "Percurso",
    "experience.title": "Professional Experience",
    "experience.subtitle": "Experiência profissional e atividades formativas/técnicas.",
    "experience.job1Title": "Junior Web Developer",
    "experience.job1Desc": "Atuação em desenvolvimento web no período indicado.",
    "experience.job2Title": "Técnico de Som e Palco — J5 Pro Sound",
    "experience.job2Desc": "Atuação como técnico de som e palco.",
    "experience.job3Period": "Formação · 1 Semana",
    "experience.job3Title": "Formação em desenvolvimento de websites",
    "experience.job3Desc": "Formação em desenvolvimento de websites para técnicos de informática do Gabinete do Presidente do Conselho de Ministros (PCM).",
    "experience.job4Period": "Suporte técnico",
    "experience.job4Title": "Apoio técnico e manutenção",
    "experience.job4Desc": "Apoio técnico e manutenção de equipamentos informáticos.",
    "experience.job5Period": "1 Semana",
    "experience.job5Title": "Co-Facilitador, Programa de Literacia Digital e Competências",
"experience.job5Desc": "Apoio na facilitação de formação em competências digitais.",
    

    "projects.kicker": "Trabalho",
    "projects.title": "Featured Projects",
    "projects.subtitle": "Projetos reais desenvolvidos. Os botões Live Demo abrem os websites oficiais numa nova aba.",
    "projects.viewDetails": "View Details",
    "projects.liveDemo": "Live Demo",
    "projects.techNotInformed": "Tecnologias não indicadas no CV",
    "projects.p1Desc": "Website desenvolvido para facilitar a gestão e o acompanhamento dos antigos estudantes do Dili Institute of Technology (DIT).",
    "projects.p2Desc": "Plataforma desenvolvida para facilitar a gestão e a validação online de certificados do Incanto International Institute.",
    "projects.p3Desc": "Sistema web desenvolvido para facilitar a gestão de dados das atividades extracurriculares e dos certificados de orientação dos estudantes do Dili Institute of Technology (DIT).",
    "projects.modalFeatures": "Principais funcionalidades",
    "projects.modalTech": "Tecnologias",

    "education.kicker": "Formação",
    "education.title": "Education",
    "education.subtitle": "Formação académica.",
    "education.degree": "Licenciatura em Ciência da Computação",
    "education.secondary": "Ensino Secundário",
    "education.basic": "Ensino Básico",
    "education.primary": "Ensino Primário",
    "education.viewDiploma": "Ver Diploma",

    "certifications.kicker": "Formação complementar",
    "certifications.title": "Certifications & Professional Training",
    "certifications.subtitle": "Cursos e certificados. Quando não existe ficheiro/link público, o botão de certificado não é apresentado.",
    "certifications.notInformed": "Instituição não indicada no CV.",
    "certifications.noDate": "Data não indicada · Certificado indisponível",
    "certifications.viewCert": "Ver Certificado",
    "certifications.modalTitle": "Certificado",

    "languages.kicker": "Idiomas",
    "languages.title": "Languages",
    "personal.kicker": "Soft skills",
    "personal.title": "Personal Skills",
    "personal.responsibility": "Responsabilidade e organização",
    "personal.team": "Trabalho em equipa",
    "personal.problem": "Capacidade de resolução de problemas",
    "personal.communication": "Comunicação e formação técnica",
    "personal.pressure": "Capacidade de trabalhar sob pressão",
    "personal.confidentiality": "Confidencialidade e proteção de dados",

    "contact.kicker": "Contacto",
    "contact.title": "Contact Me",
    "contact.subtitle": "Para oportunidades profissionais, projetos ou informações adicionais.",
    "contact.location": "Localização",
    "contact.address": "Manleuana, Díli, Timor-Leste",
    "contact.emailLabel": "Email",
    "contact.phone": "Telefone",
    "contact.social": "Redes",
    "contact.socialNote": "Os URLs de GitHub e LinkedIn não foram fornecidos no CV.",
    "form.name": "Nome",
    "form.email": "Email",
    "form.subject": "Assunto",
    "form.message": "Mensagem",
    "form.submit": "Enviar mensagem",
    "form.note": "Este formulário é apenas front-end. Para enviar mensagens é necessário integrar um backend ou um serviço de formulários.",
    "form.validSuccess": "Formulário validado com sucesso. Este site é estático: para enviar mensagens é necessário integrar um backend ou um serviço de formulários.",
    "form.fixErrors": "Corrige os campos assinalados antes de continuar.",
    "form.nameError": "Indica o teu nome completo.",
    "form.emailError": "Indica um email válido.",
    "form.subjectError": "Indica o assunto da mensagem.",
    "form.messageError": "A mensagem deve ter pelo menos 10 caracteres.",
    "form.validSuccess": "Formulário validado! Você foi redirecionado para o WhatsApp para enviar a mensagem.",

    "footer.rights": "Todos os direitos reservados.",
    "footer.top": "↑ Topo"
  },

  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.education": "Education",
    "nav.certifications": "Certifications",
    "nav.contact": "Contact",

    "hero.eyebrow": "Professional Portfolio",
    "hero.name": "Gilanes Guterres Soares",
    "hero.role": "Web Developer | Computer Science Graduate",
    "hero.intro": "Information Technology professional with a degree in Computer Science and experience in web application development, database management, technical support, and website development training. Interested in software development, web development, systems administration, and information technology.",
    "hero.downloadCv": "Download CV",
    "hero.viewProjects": "View My Projects",
    "hero.email": "Email",
    "hero.github": "GitHub",
    "hero.linkedin": "LinkedIn",
    "hero.photoAlt": "Professional photograph of Gilanes Guterres Soares",

    "about.kicker": "Profile",
    "about.title": "About Me",
    "about.subtitle": "Professional summary, education, and experience in Information Technology.",
    "about.p1": "I am Gilanes Guterres Soares, a Computer Science graduate from Dili Institute of Technology (DIT). I have hands-on experience in web application development, database management, technical support, and website development training.",
    "about.p2": "My background includes web development with HTML5, CSS3, JavaScript, PHP, CodeIgniter 4, and Laravel; programming in Python with Flask and Django; MySQL/SQL database management; Linux administration; version control with Git and GitHub; cybersecurity and networking fundamentals; and technical support and maintenance of computer equipment.",
    "about.p3": "I am seeking opportunities in Software Development, Web Development, Systems Administration, and Information Technology.",
    "about.quick": "Quick info",
    "about.location": "Location",
    "about.emailLabel": "Email",
    "about.phone": "Phone",
    "about.educationLabel": "Education",
    "about.degree": "Bachelor's Degree in Computer Science",

    "skills.kicker": "Skills",
    "skills.title": "Technical Skills",
    "skills.subtitle": "Technical skills organized by category.",
    "skills.web": "Web Development",
    "skills.python": "Python Development",
    "skills.db": "Database Management",
    "skills.linux": "Linux Administration",
    "skills.cyber": "Cybersecurity & Networking",
    "skills.version": "Version Control",
    "skills.support": "IT Support",
    "skills.office": "Office Tools",

    "experience.kicker": "Career",
    "experience.title": "Professional Experience",
    "experience.subtitle": "Professional experience and technical/training activities.",
    "experience.job1Title": "Junior Web Developer",
    "experience.job1Desc": "Web development work during the indicated period.",
    "experience.job2Title": "Sound and Stage Technician — J5 Pro Sound",
    "experience.job2Desc": "Worked as a sound and stage technician.",
    "experience.job3Period": "Training · 1 Week",
    "experience.job3Title": "Website Development Training",
    "experience.job3Desc": "Website development training for IT technicians at the Office of the Prime Minister (PCM).",
    "experience.job4Period": "Technical support",
    "experience.job4Title": "Technical support and maintenance",
    "experience.job4Desc": "Technical support and maintenance of computer equipment.",
    "experience.job5Period": "1 Week",
    "experience.job5Title": "Co-Facilitator, Digital Literacy and Skills Programme",
"experience.job5Desc": "Supported the facilitation of digital skills training.",

    "projects.kicker": "Work",
    "projects.title": "Featured Projects",
    "projects.subtitle": "Real projects developed. The Live Demo buttons open the official websites in a new tab.",
    "projects.viewDetails": "View Details",
    "projects.liveDemo": "Live Demo",
    "projects.techNotInformed": "Technologies not stated in the CV",
    "projects.p1Desc": "Website developed to support the management and tracking of Dili Institute of Technology (DIT) alumni.",
    "projects.p2Desc": "Platform developed to support the management and online validation of certificates from Incanto International Institute.",
    "projects.p3Desc": "Web system developed to support the management of extracurricular activity data and orientation certificates of Dili Institute of Technology (DIT) students.",
    "projects.modalFeatures": "Key features",
    "projects.modalTech": "Technologies",

    "education.kicker": "Education",
    "education.title": "Education",
    "education.subtitle": "Academic background.",
    "education.degree": "Bachelor's Degree in Computer Science",
    "education.secondary": "Secondary Education",
    "education.basic": "Basic Education",
    "education.primary": "Primary Education",
    "education.viewDiploma": "View Diploma",

    "certifications.kicker": "Further training",
    "certifications.title": "Certifications & Professional Training",
    "certifications.subtitle": "Courses and certificates. When no public file/link exists, the certificate button is not shown.",
    "certifications.notInformed": "Institution not stated in the CV.",
    "certifications.noDate": "Date not stated · Certificate unavailable",
    "certifications.viewCert": "View Certificate",
    "certifications.modalTitle": "Certificate",

    "languages.kicker": "Languages",
    "languages.title": "Languages",
    "personal.kicker": "Soft skills",
    "personal.title": "Personal Skills",
    "personal.responsibility": "Responsibility and organization",
    "personal.team": "Teamwork",
    "personal.problem": "Problem-solving ability",
    "personal.communication": "Communication and technical training",
    "personal.pressure": "Ability to work under pressure",
    "personal.confidentiality": "Confidentiality and data protection",

    "contact.kicker": "Contact",
    "contact.title": "Contact Me",
    "contact.subtitle": "For professional opportunities, projects, or further information.",
    "contact.location": "Location",
    "contact.address": "Manleuana, Dili, Timor-Leste",
    "contact.emailLabel": "Email",
    "contact.phone": "Phone",
    "contact.social": "Social",
    "contact.socialNote": "GitHub and LinkedIn URLs were not provided in the CV.",
    "form.name": "Name",
    "form.email": "Email",
    "form.subject": "Subject",
    "form.message": "Message",
    "form.submit": "Send message",
    "form.note": "This form is front-end only. To send messages, a backend or a form service must be integrated.",
    "form.validSuccess": "Form validated successfully. This is a static site: to send messages, a backend or a form service must be integrated.",
    "form.fixErrors": "Please fix the highlighted fields before continuing.",
    "form.nameError": "Please enter your full name.",
    "form.emailError": "Please enter a valid email.",
    "form.subjectError": "Please enter a subject.",
    "form.messageError": "The message must be at least 10 characters long.",
    "form.validSuccess": "Form validated! You have been redirected to WhatsApp to send the message.",

    "footer.rights": "All rights reserved.",
    "footer.top": "↑ Top"
  },

  tet: {
    "nav.home": "Uma",
    "nav.about": "Kona-ba Ha'u",
    "nav.skills": "Kompeténsia",
    "nav.experience": "Esperiénsia",
    "nav.projects": "Projetu",
    "nav.education": "Edukasaun",
    "nav.certifications": "Sertifikasaun",
    "nav.contact": "Kontaktu",

    "hero.eyebrow": "Portefóliu Profisionál",
    "hero.name": "Gilanes Guterres Soares",
    "hero.role": "Dezenvolvedór Web | Graduadu Siénsia Komputasaun",
    "hero.intro": "Profisionál Teknolojia Informasaun ho formasaun iha Siénsia Komputasaun no esperiénsia iha dezenvolvimentu aplikasaun web, jestaun baze de dadus, apoiu téknika no formasaun iha dezenvolvimentu website. Interese iha dezenvolvimentu software, web, administrasaun sistema no teknolojia informasaun.",
    "hero.downloadCv": "Download CV",
    "hero.viewProjects": "Haree Ha'u nia Projetu",
    "hero.email": "Email",
    "hero.github": "GitHub",
    "hero.linkedin": "LinkedIn",
    "hero.photoAlt": "Fotografia profisionál Gilanes Guterres Soares",

    "about.kicker": "Perfil",
    "about.title": "Kona-ba Ha'u",
    "about.subtitle": "Sumáriu profisionál, formasaun no esperiénsia iha área Teknolojia Informasaun.",
    "about.p1": "Ha'u Gilanes Guterres Soares, graduadu Siénsia Komputasaun husi Dili Institute of Technology (DIT). Ha'u iha esperiénsia prátika iha dezenvolvimentu aplikasaun web, jestaun baze de dadus, apoiu téknika no formasaun iha dezenvolvimentu website.",
    "about.p2": "Ha'u nia perkursu inklui dezenvolvimentu web ho HTML5, CSS3, JavaScript, PHP, CodeIgniter 4 no Laravel, programasaun Python ho Flask no Django, jestaun baze de dadus MySQL/SQL, administrasaun Linux, kontrolu versão ho Git no GitHub, fundamentus kiberseguransa no rede, no mós apoiu téknika no manutensaun ekipamentu informátiku.",
    "about.p3": "Ha'u buka oportunidade iha área Dezenvolvimentu Software, Dezenvolvimentu Web, Administrasaun Sistema no Teknolojia Informasaun.",
    "about.quick": "Informasaun lalais",
    "about.location": "Lokalizasaun",
    "about.emailLabel": "Email",
    "about.phone": "Telefone",
    "about.educationLabel": "Formasaun",
    "about.degree": "Licenciatura iha Siénsia Komputasaun",

    "skills.kicker": "Kompeténsia",
    "skills.title": "Kompeténsia Téknika",
    "skills.subtitle": "Kompeténsia téknika organizadu tuir kategoria.",
    "skills.web": "Dezenvolvimentu Web",
    "skills.python": "Dezenvolvimentu Python",
    "skills.db": "Jestaun Baze de Dadus",
    "skills.linux": "Administrasaun Linux",
    "skills.cyber": "Kiberseguransa & Rede",
    "skills.version": "Kontrolu Versão",
    "skills.support": "Apoiu IT",
    "skills.office": "Ferramenta Office",

    "experience.kicker": "Percursu",
    "experience.title": "Esperiénsia Profisionál",
    "experience.subtitle": "Esperiénsia profisionál no atividade formasaun/téknika.",
    "experience.job1Title": "Dezenvolvedór Web Júnior",
    "experience.job1Desc": "Servisu iha dezenvolvimentu web durante períodu ne'ebé indika.",
    "experience.job2Title": "Tékniku Som no Palcu — J5 Pro Sound",
    "experience.job2Desc": "Servisu hanesan tékniku som no palcu.",
   "experience.job3Period": "Formasaun · Semana 1",
    "experience.job3Title": "Formasaun Dezenvolvimentu Website",
    "experience.job3Desc": "Formasaun dezenvolvimentu website ba tékniku informátika Gabinete Primeiru-Ministru (PCM).",
    "experience.job4Period": "Apoiu téknika",
    "experience.job4Title": "Apoiu téknika no manutensaun",
    "experience.job4Desc": "Apoiu téknika no manutensaun ekipamentu informátiku.",
    "experience.job5Period": "1 Semana",
    "experience.job5Title": "Ko-Fasilitadór, Programa Literasia Dijitál no Kompeténsia",
    "experience.job5Desc": "Apoiu iha fasilitasaun formasaun kompeténsia dijitál.",

    "projects.kicker": "Servisu",
    "projects.title": "Projetu Destakadu",
    "projects.subtitle": "Projetu reál ne'ebé dezenvolve ona. Botão Live Demo loke website ofisiál iha janela foun.",
    "projects.viewDetails": "Haree Detallu",
    "projects.liveDemo": "Live Demo",
    "projects.techNotInformed": "Teknolojia la indika iha CV",
    "projects.p1Desc": "Website ne'ebé dezenvolve atu fasilita jestaun no akompañamentu alumni Dili Institute of Technology (DIT).",
    "projects.p2Desc": "Plataforma ne'ebé dezenvolve atu fasilita jestaun no validasaun online sertifikadu Incanto International Institute.",
    "projects.p3Desc": "Sistema web ne'ebé dezenvolve atu fasilita jestaun dadus atividade ekstrakurikular no sertifikadu orientasaun estudante Dili Institute of Technology (DIT).",
    "projects.modalFeatures": "Funsaun prinsipál",
    "projects.modalTech": "Teknolojia",

    "education.kicker": "Formasaun",
    "education.title": "Edukasaun",
    "education.subtitle": "Formasaun akadémika.",
    "education.degree": "Licenciatura iha Siénsia Komputasaun",
    "education.secondary": "Ensinu Sekundáriu",
    "education.basic": "Ensinu Báziku",
    "education.primary": "Ensinu Primáriu",
    "education.viewDiploma": "Haree Diploma",

    "certifications.kicker": "Formasaun komplementár",
    "certifications.title": "Sertifikasaun & Formasaun Profisionál",
    "certifications.subtitle": "Kursu no sertifikadu. Bainhira la iha ficheiru/link públiku, botão sertifikadu la hatudu.",
    "certifications.notInformed": "Instituisaun la indika iha CV.",
    "certifications.noDate": "Data la indika · Sertifikadu la disponível",
    "certifications.viewCert": "Haree Sertifikadu",
    "certifications.modalTitle": "Sertifikadu",

    "languages.kicker": "Lian",
    "languages.title": "Lian",
    "personal.kicker": "Soft skills",
    "personal.title": "Kompeténsia Pesoál",
    "personal.responsibility": "Responsabilidade no organizasaun",
    "personal.team": "Servisu ekipa",
    "personal.problem": "Kapasidade rezolve problema",
    "personal.communication": "Komunikasaun no formasaun téknika",
    "personal.pressure": "Kapasidade servisu sob pressaun",
    "personal.confidentiality": "Konfidensialidade no protesaun dadus",

    "contact.kicker": "Kontaktu",
    "contact.title": "Kontaktu Ha'u",
    "contact.subtitle": "Ba oportunidade profisionál, projetu ka informasaun adisionál.",
    "contact.location": "Lokalizasaun",
    "contact.address": "Manleuana, Díli, Timor-Leste",
    "contact.emailLabel": "Email",
    "contact.phone": "Telefone",
    "contact.social": "Rede",
    "contact.socialNote": "URL GitHub no LinkedIn la fornese iha CV.",
    "form.name": "Naran",
    "form.email": "Email",
    "form.subject": "Asuntu",
    "form.message": "Mensajen",
    "form.submit": "Haruka mensajen",
    "form.note": "Formuláriu ne'e front-end de'it. Atu haruka mensajen presiza integra backend ka servisu formuláriu.",
    "form.validSuccess": "Formuláriu valida ho susesu. Site ne'e estáticu: atu haruka mensajen presiza integra backend ka servisu formuláriu.",
    "form.fixErrors": "Korrije kampu ne'ebé marka antes kontinua.",
    "form.nameError": "Indika ita nia naran kompletu.",
    "form.emailError": "Indika email válidu.",
    "form.subjectError": "Indika asuntu mensajen.",
    "form.messageError": "Mensajen tenke iha pelumenus 10 karaktere.",
    "form.validSuccess": "Formuláriu valida! Ita-boot sei redireciona ba WhatsApp atu haruka mensajen.",

    "footer.rights": "Direitu hotu reservadu.",
    "footer.top": "↑ Lelet"
  }
};

/* ============================================================
   2. ESTADO DO IDIOMA
   ============================================================ */
let currentLangCode = "pt";

function getSavedLang() {
  try {
    const saved = localStorage.getItem("portfolio-lang");
    if (saved && translations[saved]) return saved;
  } catch (e) { /* ignore */ }
  return "pt";
}

function t(key) {
  const dict = translations[currentLangCode] || translations.pt;
  return dict[key] || translations.pt[key] || key;
}

/* ============================================================
   3. LÓGICA DA PÁGINA
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const body = document.body;
  const htmlEl = document.documentElement;

  /* Referências */
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const revealElements = document.querySelectorAll(".reveal");
  const backToTop = document.getElementById("back-to-top");
  const currentYearEl = document.getElementById("current-year");
  const langButtons = document.querySelectorAll(".lang-btn");

  /* Ano automático */
  if (currentYearEl) currentYearEl.textContent = String(new Date().getFullYear());

  /* Menu mobile */
  const closeMenu = () => {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("is-open");
    navToggle.classList.remove("is-active");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.classList.toggle("is-active", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
    document.addEventListener("click", (event) => {
      if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) closeMenu();
    });
  }

  /* Destaque da secção ativa */
  if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("active", isActive);
          if (isActive) link.setAttribute("aria-current", "page");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* Animação reveal */
  if ("IntersectionObserver" in window && revealElements.length) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* Botão topo */
  const toggleBackToTop = () => {
    if (!backToTop) return;
    backToTop.classList.toggle("is-visible", window.scrollY > 520);
  };
  if (backToTop) {
    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    toggleBackToTop();
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ============================================================
     DADOS DOS PROJETOS
     ============================================================ */
  const projectData = {
    "dit-alumni": {
      title: "DIT Alumni Website",
      description: {
        pt: "Website desenvolvido para facilitar a gestão e o acompanhamento dos antigos estudantes do Dili Institute of Technology (DIT).",
        en: "Website developed to support the management and tracking of Dili Institute of Technology (DIT) alumni.",
        tet: "Website ne'ebé dezenvolve atu fasilita jestaun no akompañamentu alumni Dili Institute of Technology (DIT)."
      },
      features: {
        pt: ["Registo e gestão de perfis de alumni.", "Atualização de informações pessoais e académicas.", "Publicação de notícias e comunicados institucionais.", "Divulgação de eventos e atividades.", "Sistema de feedback.", "Solicitação e emissão de cartas online."],
        en: ["Alumni profile registration and management.", "Update of personal and academic information.", "Publication of institutional news and announcements.", "Event and activity promotion.", "Feedback system.", "Online letter request and issuance."],
        tet: ["Rejistu no jestaun perfil alumni.", "Atualizasaun informasaun pesoál no akadémika.", "Publikasaun notísia no komunikadu institusionál.", "Divulgasaun eventu no atividade.", "Sistema feedback.", "Pedidu no emisaun karta online."]
      },
      tech: "HTML5, CSS3, JavaScript, PHP, CodeIgniter 4 e MySQL.",
      url: "https://alumni.dit.edu.tl/"
    },
    "incanto": {
      title: "Incanto International Institute e-Certificate Validation System",
      description: {
        pt: "Plataforma desenvolvida para facilitar a gestão e a validação online de certificados do Incanto International Institute.",
        en: "Platform developed to support the management and online validation of certificates from Incanto International Institute.",
        tet: "Plataforma ne'ebé dezenvolve atu fasilita jestaun no validasaun online sertifikadu Incanto International Institute."
      },
      features: {
        pt: ["Gestão e registo de certificados.", "Integração de QR Codes únicos nos certificados.", "Validação online da autenticidade dos documentos.", "Consulta de informações através da leitura do QR Code.", "Área administrativa para gestão de certificados."],
        en: ["Certificate management and registration.", "Integration of unique QR Codes in certificates.", "Online validation of document authenticity.", "Information lookup by scanning the QR Code.", "Admin area for certificate management."],
        tet: ["Jestaun no rejistu sertifikadu.", "Integrasaun QR Code úniku iha sertifikadu.", "Validasaun online autentisidade dokumentu.", "Konsulta informasaun liu leitura QR Code.", "Área administrativa ba jestaun sertifikadu."]
      },
      tech: "PHP, MySQL, HTML5, CSS3 e JavaScript.",
      url: "https://my.incantotl.com/"
    },
    "dimas": {
      title: "DIT Student Extracurricular Activities & Orientation Certificate Management System (DIMAS)",
      description: {
        pt: "Sistema web desenvolvido para facilitar a gestão de dados das atividades extracurriculares e dos certificados de orientação dos estudantes do Dili Institute of Technology (DIT).",
        en: "Web system developed to support the management of extracurricular activity data and orientation certificates of Dili Institute of Technology (DIT) students.",
        tet: "Sistema web ne'ebé dezenvolve atu fasilita jestaun dadus atividade ekstrakurikular no sertifikadu orientasaun estudante Dili Institute of Technology (DIT)."
      },
      features: {
        pt: ["Digitalizar a gestão das atividades extracurriculares.", "Organizar os registos de participação dos estudantes.", "Facilitar a gestão e consulta dos certificados de orientação.", "Centralizar informações dos estudantes numa plataforma digital.", "Melhorar a organização e o acesso aos dados institucionais."],
        en: ["Digitize extracurricular activity management.", "Organize student participation records.", "Facilitate management and lookup of orientation certificates.", "Centralize student information in a digital platform.", "Improve organization and access to institutional data."],
        tet: ["Digitaliza jestaun atividade ekstrakurikular.", "Organiza rejistu partisipasaun estudante.", "Fasilita jestaun no konsulta sertifikadu orientasaun.", "Centraliza informasaun estudante iha plataforma dijitál.", "Hadia organizasaun no asesu ba dadus institusionál."]
      },
      tech: {
        pt: "Tecnologias não indicadas no CV.",
        en: "Technologies not stated in the CV.",
        tet: "Teknolojia la indika iha CV."
      },
      url: "https://dimas.dit.edu.tl/"
    }
  };

  /* ============================================================
     MODAIS
     ============================================================ */
  // 1. Project Modal
  const modal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalContent = document.getElementById("modal-content");
  const projectButtons = document.querySelectorAll(".project-details-btn");
  let lastFocusedElement = null;
  let currentOpenProject = null;

  const renderModalContent = (projectId) => {
    const project = projectData[projectId];
    if (!project || !modalTitle || !modalContent) return;
    const lang = currentLangCode;
    const dict = translations[lang] || translations.pt;
    modalTitle.textContent = project.title;
    const techText = typeof project.tech === "string" ? project.tech : project.tech[lang] || project.tech.pt;
    const description = project.description[lang] || project.description.pt;
    const features = project.features[lang] || project.features.pt;

    modalContent.innerHTML = `
      <p>${description}</p>
      <h3>${dict["projects.modalFeatures"]}</h3>
      <ul>${features.map((f) => `<li>${f}</li>`).join("")}</ul>
      <div class="project-meta"><strong>${dict["projects.modalTech"]}:</strong> ${techText}</div>
      <a class="btn btn-primary btn-sm" href="${project.url}" target="_blank" rel="noopener noreferrer">${dict["projects.liveDemo"]}</a>
    `;
  };

  const openModal = (projectId) => {
    if (!projectData[projectId] || !modal) return;
    currentOpenProject = projectId;
    lastFocusedElement = document.activeElement;
    renderModalContent(projectId);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    body.classList.add("modal-open");
    const closeButton = modal.querySelector(".modal-close");
    if (closeButton) closeButton.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    body.classList.remove("modal-open");
    currentOpenProject = null;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
  };

  projectButtons.forEach((button) => {
    button.addEventListener("click", () => openModal(button.dataset.project));
  });
  if (modal) {
    modal.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeModal));
  }

  // 2. Certificate Modal (NEW)
  const certModal = document.getElementById("cert-modal");
  const certIframe = document.getElementById("cert-iframe");
  const certButtons = document.querySelectorAll(".view-cert-btn");
  let lastFocusedCertBtn = null;

  const openCertModal = (pdfUrl) => {
    if (!certModal || !certIframe || !pdfUrl) return;
    lastFocusedCertBtn = document.activeElement;
    certIframe.src = pdfUrl;
    certModal.classList.add("is-open");
    certModal.setAttribute("aria-hidden", "false");
    body.classList.add("modal-open");
    const closeButton = certModal.querySelector(".modal-close");
    if (closeButton) closeButton.focus();
  };

  const closeCertModal = () => {
    if (!certModal || !certIframe) return;
    certModal.classList.remove("is-open");
    certModal.setAttribute("aria-hidden", "true");
    certIframe.src = ""; // Kosongkan src agar PDF berhenti loading
    body.classList.remove("modal-open");
    if (lastFocusedCertBtn && typeof lastFocusedCertBtn.focus === "function") lastFocusedCertBtn.focus();
  };

  certButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const pdfUrl = button.getAttribute("data-pdf");
      openCertModal(pdfUrl);
    });
  });
  if (certModal) {
    certModal.querySelectorAll("[data-close-cert-modal]").forEach((el) => el.addEventListener("click", closeCertModal));
  }

  // Event listener global untuk ESC
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      closeModal();
      closeCertModal();
    }
  });

  /* ============================================================
     FORMULÁRIO DE CONTACTO
     ============================================================ */
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  let lastStatusKey = null;
  let lastStatusClass = null;

  const setStatus = (key, className) => {
    if (!formStatus) return;
    lastStatusKey = key;
    lastStatusClass = className;
    formStatus.textContent = key ? t(key) : "";
    formStatus.className = "form-status" + (className ? " " + className : "");
  };

  const setError = (field, message) => {
    if (!field) return;
    const errorElement = document.getElementById(`${field.id}-error`);
    const hasError = Boolean(message);
    field.classList.toggle("invalid", hasError);
    field.setAttribute("aria-invalid", String(hasError));
    if (errorElement) errorElement.textContent = message || "";
  };

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(value);

  if (form) {
    const nameField = document.getElementById("name");
    const emailField = document.getElementById("email");
    const subjectField = document.getElementById("subject");
    const messageField = document.getElementById("message");
    const fields = [nameField, emailField, subjectField, messageField];

    fields.forEach((field) => {
      if (!field) return;
      field.addEventListener("input", () => setError(field, ""));
    });

       form.addEventListener("submit", (event) => {
      event.preventDefault();

      let isValid = true;
      setStatus(null, null);

      // Validasi
      if (!nameField || nameField.value.trim().length < 2) {
        setError(nameField, t("form.nameError"));
        isValid = false;
      }
      if (!emailField || !isValidEmail(emailField.value.trim())) {
        setError(emailField, t("form.emailError"));
        isValid = false;
      }
      if (!subjectField || subjectField.value.trim().length < 3) {
        setError(subjectField, t("form.subjectError"));
        isValid = false;
      }
      if (!messageField || messageField.value.trim().length < 10) {
        setError(messageField, t("form.messageError"));
        isValid = false;
      }

      if (!isValid) {
        setStatus("form.fixErrors", "error");
        return;
      }

      // === TAMBAHAN: KIRIM KE WHATSAPP ===
      // Ambil nilai dari form
      const name = nameField.value.trim();
      const email = emailField.value.trim();
      const subject = subjectField.value.trim();
      const message = messageField.value.trim();

      // Nomor WhatsApp Anda (Gunakan kode negara, tanpa tanda +, spasi, atau strip)
      const phoneNumber = "67074569511"; 

      // Format pesan
      const waText = `*Naran/Nome:* ${name}%0A*Email:* ${email}%0A*Asuntu/Assunto:* ${subject}%0A%0A*Mensajen/Mensagem:*%0A${message}`;
      
      // Buka WhatsApp di tab baru
      const waUrl = `https://wa.me/${phoneNumber}?text=${waText}`;
      window.open(waUrl, '_blank');

      // Tampilkan pesan sukses di website
      setStatus("form.validSuccess", "success");
      form.reset();
      fields.forEach((field) => { if (field) setError(field, ""); });
    });
  }

  /* ============================================================
     APLICAR IDIOMA
     ============================================================ */
  function applyLanguage(lang) {
    const dict = translations[lang];
    if (!dict) return;
    currentLangCode = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria-label");
      if (dict[key]) el.setAttribute("aria-label", dict[key]);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (dict[key]) el.setAttribute("alt", dict[key]);
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      if (dict[key]) el.setAttribute("title", dict[key]);
    });

    const htmlLang = { pt: "pt-PT", en: "en", tet: "tet" }[lang] || "pt-PT";
    htmlEl.setAttribute("lang", htmlLang);

    langButtons.forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (currentOpenProject) renderModalContent(currentOpenProject);
    if (lastStatusKey) setStatus(lastStatusKey, lastStatusClass);

    try { localStorage.setItem("portfolio-lang", lang); } catch (e) { }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  applyLanguage(getSavedLang());
});