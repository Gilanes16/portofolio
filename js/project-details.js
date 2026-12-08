document.addEventListener("DOMContentLoaded", () => {
  
  // --- 1. KAMUS BAHASA (UI) ---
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
      "project.back": "&larr; Voltar aos Projetos",
      "project.liveDemo": "Live Demo",
      "project.descTitle": "Descrição do Projeto",
      "footer.rights": "Todos os direitos reservados.",
      "footer.top": "↑ Topo"
    },
    en: {
      "nav.home": "Home", "nav.about": "About", "nav.skills": "Skills", 
      "nav.experience": "Experience", "nav.projects": "Projects", "nav.contact": "Contact",
      "project.back": "&larr; Back to Projects",
      "project.liveDemo": "Live Demo",
      "project.descTitle": "Project Description",
      "footer.rights": "All rights reserved.",
      "footer.top": "↑ Top"
    },
    tet: {
      "nav.home": "Uma", "nav.about": "Kona-ba Ha'u", "nav.skills": "Kompeténsia", 
      "nav.experience": "Esperiénsia", "nav.projects": "Projetu", "nav.contact": "Kontaktu",
      "project.back": "&larr; Fila ba Projetu",
      "project.liveDemo": "Live Demo",
      "project.descTitle": "Deskrisaun Projetu",
      "footer.rights": "Direitu hotu reservadu.",
      "footer.top": "↑ Lelet"
    }
  };

  let currentLang = "pt";

  // --- 2. DATA PROYEK & TERJEMAHAN DESKRIPSI ---
  const projectsData = {
    "alumni": {
      title: "DIT Alumni Website",
      tech: ["HTML5", "CSS3", "JavaScript", "PHP", "CodeIgniter 4", "MySQL"],
      url: "https://alumni.dit.edu.tl/",
      description: {
        pt: "Website desenvolvido para facilitar a gestão e o acompanhamento dos antigos estudantes do Dili Institute of Technology (DIT). O sistema permite que os alumni atualizem seus dados, solicitem documentos e recebam notícias da instituição de forma centralizada.",
        en: "Website developed to facilitate the management and tracking of alumni from Dili Institute of Technology (DIT). The system allows alumni to update their data, request documents, and receive institutional news in a centralized manner.",
        tet: "Website ne'ebé dezenvolve atu fasilita jestaun no akompañamentu alumni husi Dili Institute of Technology (DIT). Sistema ne'e permite alumni atualiza sira nia dadus, husu dokumentu no simu notísia institusionál iha maneira sentralizadu."
      },
      images: [
        "assets/images/projects/alumni/1.png",
        "assets/images/projects/alumni/2.png",
        "assets/images/projects/alumni/3.png",
        "assets/images/projects/alumni/4.png"
      ]
    },
    "incanto": {
      title: "Incanto International Institute e-Certificate Validation System",
      tech: ["HTML5", "CSS3", "JavaScript", "PHP", "CodeIgniter 4", "MySQL"],
      url: "https://my.incantotl.com/",
      description: {
        pt: "Plataforma desenvolvida para facilitar a gestão e a validação online de certificados do Incanto International Institute. Utilizando a leitura de QR Codes, empregadores e instituições podem verificar a autenticidade dos certificados emitidos em tempo real.",
        en: "Platform developed to facilitate the management and online validation of certificates from Incanto International Institute. Using QR Code scanning, employers and institutions can verify the authenticity of issued certificates in real-time.",
        tet: "Plataforma ne'ebé dezenvolve atu fasilita jestaun no validasaun online sertifikadu husi Incanto International Institute. Uza leitura QR Code, empregadór no instituisaun bele verifika autentisidade sertifikadu ne'ebé emite iha tempu reál."
      },
      images: [
        "assets/images/projects/incanto/1.png",
        "assets/images/projects/incanto/2.png",
        "assets/images/projects/incanto/3.png",
        "assets/images/projects/incanto/4.png"
      ]
    },
    "dimas": {
      title: "DIT Student Extracurricular Activities & Orientation Certificate Management System (DIMAS)",
     tech: ["HTML5", "CSS3", "JavaScript", "PHP", "CodeIgniter 4", "MySQL"],
      url: "https://dimas.dit.edu.tl/",
      description: {
        pt: "Sistema web desenvolvido para facilitar a gestão de dados das atividades extracurriculares e dos certificados de orientação dos estudantes do Dili Institute of Technology (DIT). O sistema digitaliza todo o processo, tornando-o mais rápido, organizado e acessível.",
        en: "Web system developed to facilitate data management for extracurricular activities and orientation certificates of Dili Institute of Technology (DIT) students. The system digitizes the entire process, making it faster, organized, and accessible.",
        tet: "Sistema web ne'ebé dezenvolve atu fasilita jestaun dadus atividade ekstrakurikular no sertifikadu orientasaun estudante Dili Institute of Technology (DIT). Sistema ne'e digitaliza prosesu tomak, halo nia lalais liu, organizadu no asesível."
      },
      images: [
        "assets/images/projects/dimas/1.png",
        "assets/images/projects/dimas/2.png",
        "assets/images/projects/dimas/3.png",
        "assets/images/projects/dimas/4.png"
      ]
    }
  };

  // --- 3. FUNGSI UNTUK MENAMPILKAN KONTEN ---
  const contentContainer = document.getElementById("project-content");
  const urlParams = new URLSearchParams(window.location.search);
  const projectId = urlParams.get('id');
  const project = projectsData[projectId];

  const renderProject = () => {
    if (!project) {
      contentContainer.innerHTML = `<h2 style="text-align:center; color: var(--danger);">Projeto não encontrado.</h2>`;
      return;
    }

    const dict = translations[currentLang];
    let techHTML = project.tech.map(t => `<li>${t}</li>`).join("");
    
    // Render 4 Gambar
    let imagesHTML = project.images.map(img => 
      `<img src="${img}" alt="Screenshot ${project.title}" onerror="this.src='https://via.placeholder.com/600x400?text=Image+Not+Found'">`
    ).join("");

    // HTML UTAMA HALAMAN DETAIL
    contentContainer.innerHTML = `
      <!-- Action Buttons (Back & Live Demo) -->
      <div class="project-actions-top">
        <a href="index.html#projects" class="btn btn-outline btn-sm">${dict["project.back"]}</a>
        <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          ${dict["project.liveDemo"]} &nearr;
        </a>
      </div>

      <h1 class="project-title">${project.title}</h1>
      <ul class="project-tech">${techHTML}</ul>
      
      <div class="project-desc-box">
        <h2>${dict["project.descTitle"]}</h2>
        <p class="project-desc">${project.description[currentLang]}</p>
      </div>

      <div class="gallery-grid">
        ${imagesHTML}
      </div>
    `;
  };

  // --- 4. FUNGSI GANTI BAHASA ---
  const applyLanguage = (lang) => {
    currentLang = lang;
    const dict = translations[lang];

    // Translate text elements with data-i18n
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.innerHTML = dict[key];
    });

    // Update active class on buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    // Re-render project content
    renderProject();

    try { localStorage.setItem("portfolio-lang", lang); } catch (e) {}
  };

  // --- 5. INISIALISASI ---
  // Set Tahun
  document.getElementById("current-year").textContent = new Date().getFullYear();

  // Navbar Mobile Toggle
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("is-open");
      navToggle.classList.toggle("is-active");
    });
  }

  // Event Listener Tombol Bahasa
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Baca bahasa yang tersimpan (dari halaman index)
  let savedLang = "pt";
  try {
    const stored = localStorage.getItem("portfolio-lang");
    if (stored && translations[stored]) savedLang = stored;
  } catch (e) {}
  
  // Jalankan pertama kali
  applyLanguage(savedLang);
});