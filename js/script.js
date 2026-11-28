
/* ==========================================
   1. LANGUAGE SWITCHER
========================================== */

const languageBtn = document.getElementById("languageBtn");

const navItems = document.querySelectorAll(".nav-link");

let currentLanguage = "en";

const translations = {

    en: {
        nav: ["Home", "About", "Skills", "Projects", "Contact"],
        talk: "Let's Talk",
        badge: "Information Systems Student",
        hello: "HELLO, I'M",
        name: "Siddig",
        subtitle: "Information Systems Student",
        heroBtn: "Explore My Projects",
        contactBtn: "Contact Me",

        aboutLabel: "WHO I AM",
        aboutTitle: "About Me",
        aboutHeading: "Learning technology, building my future.",
        aboutText: [
            "I am a second-level Information Systems student at Karrari University.",
            "I have basic experience in C++ programming and database concepts. I am currently improving my knowledge and exploring web development and software design.",
            "My goal is to develop my skills step by step and create projects that solve real problems."
        ],

        info: [
            ["Education", "Information Systems"],
            ["University", "Karrari University"],
            ["Current Focus", "Programming & Databases"],
            ["Interests", "Technology & Problem Solving"]
        ],

        skillsLabel: "WHAT I LEARN",
        skillsTitle: "My Skills",
        skillsDesc: "Technologies and tools I am learning throughout my academic journey.",
        skillNames: [
            "Programming",
            "Database",
            "Web Development",
            "Systems Analysis"
        ],
        skillDescriptions: [
            "Learning programming fundamentals and problem solving using C++.",
            "Understanding relational databases, SQL queries and database design.",
            "Learning how to create websites and build responsive interfaces.",
            "Studying system analysis, modeling and software design concepts."
        ],
        progressTitle: "My Learning Progress",

        projectsLabel: "MY WORK",
        projectsTitle: "Featured Projects",
        projectsDesc: "Academic projects and practical ideas that help me improve my skills.",
        projectCategory: [
            "DATABASE PROJECT",
            "WEB PROJECT",
            "DATABASE PRACTICE"
        ],
        projectTitle: [
            "Cinema Booking System",
            "Personal Portfolio",
            "Hospital Database"
        ],
        projectDescription: [
            "A cinema system concept for managing movies, seats, bookings and ticket information.",
            "A personal website designed to introduce me, show my learning journey and display my projects.",
            "A database practice project involving patients, departments and medical records."
        ],
        viewProject: "View Project",

        contactLabel: "GET IN TOUCH",
        contactTitle: "Let's connect and build something.",
        contactDesc: "Have an idea, project or question? Feel free to reach out to me.",
        email: "Email Me",
        whatsapp: "WhatsApp",

        footer: "Designed & Built by Siddig",
        copyright: "All Rights Reserved",
        scroll: "SCROLL TO EXPLORE"
    },


    ar: {
        nav: ["الرئيسية", "من أنا", "مهارات", "مشاريعي", "تواصل"],
        talk: "تواصل معي",
        badge: "طالب نظم معلومات",
        hello: "مرحباً، أنا",
        name: "صديق",
        subtitle: "طالب نظم معلومات",
        heroBtn: "استعرض مشاريعي",
        contactBtn: "تواصل معي",

        aboutLabel: "من أنا",
        aboutTitle: "نبذة عني",
        aboutHeading: "أتعلم التقنية، وأبني مستقبلي.",
        aboutText: [
            "أنا طالب نظم معلومات في المستوى الثاني بجامعة كرري.",
            "لدي معرفة أساسية في البرمجة بلغة C++ وقواعد البيانات، وأسعى حالياً لتطوير معرفتي والتعلم في مجال تطوير الويب وتصميم الأنظمة.",
            "هدفي هو تطوير مهاراتي خطوة بخطوة وإنشاء مشاريع تساعد في حل المشكلات."
        ],

        info: [
            ["التعليم", "نظم معلومات"],
            ["الجامعة", "جامعة كرري"],
            ["مجال التعلم", "البرمجة وقواعد البيانات"],
            ["اهتماماتي", "التقنية وحل المشكلات"]
        ],

        skillsLabel: "ما أتعلمه",
        skillsTitle: "مهاراتي",
        skillsDesc: "التقنيات والأدوات التي أتعلمها خلال رحلتي الجامعية.",
        skillNames: [
            "البرمجة",
            "قواعد البيانات",
            "تطوير الويب",
            "تحليل النظم"
        ],
        skillDescriptions: [
            "تعلم أساسيات البرمجة وحل المشكلات باستخدام C++.",
            "فهم قواعد البيانات العلائقية واستعلامات SQL وتصميم قواعد البيانات.",
            "تعلم إنشاء المواقع وتصميم واجهات متجاوبة.",
            "دراسة تحليل النظم والنمذجة ومفاهيم تصميم البرمجيات."
        ],
        progressTitle: "تقدم التعلم",

        projectsLabel: "أعمالي",
        projectsTitle: "مشاريع مميزة",
        projectsDesc: "مشاريع جامعية وأفكار عملية تساعدني على تطوير مهاراتي.",
        projectCategory: [
            "مشروع قواعد بيانات",
            "مشروع ويب",
            "تطبيق قواعد بيانات"
        ],
        projectTitle: [
            "نظام حجز السينما",
            "موقعي الشخصي",
            "قاعدة بيانات مستشفى"
        ],
        projectDescription: [
            "فكرة نظام سينما لإدارة الأفلام والمقاعد والحجوزات والتذاكر.",
            "موقع شخصي للتعريف بي وعرض رحلتي التعليمية ومشاريعي.",
            "مشروع تدريبي لقواعد بيانات المرضى والأقسام والسجلات."
        ],
        viewProject: "عرض المشروع",

        contactLabel: "تواصل معي",
        contactTitle: "لنتواصل ونبني شيئاً مميزاً.",
        contactDesc: "لديك فكرة أو مشروع أو سؤال؟ يسعدني التواصل معك.",
        email: "راسلني",
        whatsapp: "واتساب",

        footer: "تصميم وتطوير صديق",
        copyright: "جميع الحقوق محفوظة",
        scroll: "انزل لاستكشاف الموقع"
    }

};


/* ==========================================
   2. TYPING EFFECT
========================================== */

const typingText = document.getElementById("typingText");

let typingTimer;

const bioTexts = {
    en: "I am a university student interested in programming, databases and technology. I enjoy learning new skills and building useful digital solutions.",
    ar: "أنا طالب جامعي مهتم بالبرمجة وقواعد البيانات والتقنية. أحب تعلم مهارات جديدة والعمل على بناء حلول رقمية مفيدة."
};

function startTyping(text) {

    clearTimeout(typingTimer);

    typingText.textContent = "";

    let index = 0;

    function typeCharacter() {

        if (index < text.length) {

            typingText.textContent += text.charAt(index);

            index++;

            typingTimer = setTimeout(typeCharacter, 45);

        }

    }

    typeCharacter();

}


/* ==========================================
   3. CHANGE LANGUAGE
========================================== */

function changeLanguage(language) {

    currentLanguage = language;

    const t = translations[language];

    // Language and direction
    document.documentElement.lang = language;

    document.documentElement.dir =
        language === "ar" ? "rtl" : "ltr";

    document.body.classList.toggle(
        "arabic",
        language === "ar"
    );

    // Language button
    languageBtn.textContent =
        language === "en" ? "AR" : "EN";


    // Navbar
    navItems.forEach(function (link, index) {
        link.textContent = t.nav[index];
    });


    // Hero
    document.querySelector(".availability").innerHTML =
        '<span class="status-dot"></span>' + t.badge;

    document.querySelector(".hello").textContent = t.hello;

    document.querySelector(".hero h1").innerHTML =
        t.name + '<span class="gradient-text">.</span>';

    document.getElementById("heroSubtitle").textContent =
        t.subtitle;

    document.querySelector(".hero-buttons .btn-primary").innerHTML =
        t.heroBtn + ' <i class="fa-solid fa-arrow-right"></i>';

    document.querySelector(".hero-buttons .btn-outline").textContent =
        t.contactBtn;


    // Typing Bio
    startTyping(bioTexts[language]);


    // About
    document.querySelector("#about .section-label").textContent =
        t.aboutLabel;

    document.querySelector("#about .section-heading h2").innerHTML =
        language === "en"
        ? 'About <span class="gradient-text">Me</span>'
        : 'نبذة <span class="gradient-text">عني</span>';

    document.querySelector(".about-text h3").innerHTML =
        language === "en"
        ? 'Learning technology, <span class="purple">building my future.</span>'
        : 'أتعلم التقنية، <span class="purple">وأبني مستقبلي.</span>';

    const aboutParagraphs = document.querySelectorAll(".about-text p");

    aboutParagraphs.forEach(function (paragraph, index) {
        paragraph.textContent = t.aboutText[index];
    });


    // About information cards
    document.querySelectorAll(".info-card").forEach(function (card, index) {

        card.querySelector("span").textContent = t.info[index][0];

        card.querySelector("h4").textContent = t.info[index][1];

    });


    // Skills
    document.querySelector("#skills .section-label").textContent =
        t.skillsLabel;

    document.querySelector("#skills .section-heading h2").innerHTML =
        language === "en"
        ? 'My <span class="gradient-text">Skills</span>'
        : ' <span class="gradient-text">مهاراتي</span>';

    document.querySelector("#skills .section-heading p").textContent =
        t.skillsDesc;

    document.querySelectorAll(".skill-card").forEach(function (card, index) {

        card.querySelector("h3").textContent =
            t.skillNames[index];

        card.querySelector("p").textContent =
            t.skillDescriptions[index];

    });

    document.querySelector(".skill-levels h3").textContent =
        t.progressTitle;


    // Projects
    document.querySelector("#projects .section-label").textContent =
        t.projectsLabel;

    document.querySelector("#projects .section-heading h2").innerHTML =
        language === "en"
        ? 'Featured <span class="gradient-text">Projects</span>'
        : ' <span class="gradient-text">مشاريعي</span>';

    document.querySelector("#projects .section-heading p").textContent =
        t.projectsDesc;

    document.querySelectorAll(".project-card").forEach(function (card, index) {

        card.querySelector(".project-category").textContent =
            t.projectCategory[index];

        card.querySelector("h3").textContent =
            t.projectTitle[index];

        card.querySelector("p").textContent =
            t.projectDescription[index];

        card.querySelector(".project-link").innerHTML =
            t.viewProject + ' <i class="fa-solid fa-arrow-right"></i>';

    });


    // Contact
    document.querySelector("#contact .section-label").textContent =
        t.contactLabel;

    document.querySelector("#contact h2").innerHTML =
        language === "en"
        ? 'Let\'s connect and <span class="gradient-text">build something.</span>'
        : 'لنتواصل و <span class="gradient-text">نبني شيئاً مميزاً.</span>';

    document.querySelector("#contact .contact-box p").textContent =
        t.contactDesc;

    document.querySelector(".contact-buttons .btn-primary").innerHTML =
        '<i class="fa-solid fa-envelope"></i> ' + t.email;

    document.querySelector(".whatsapp-btn").innerHTML =
        '<i class="fa-brands fa-whatsapp"></i> ' + t.whatsapp;


    // Footer
    document.querySelector(".footer-content > p").textContent =
        t.footer;

    document.querySelector(".copyright").textContent =
        "© " + new Date().getFullYear() + " " + t.copyright;


    // Scroll indicator
    document.querySelector(".hero-bottom span").textContent =
        t.scroll;


    // Page title
    document.title =
        language === "en"
        ? "Siddig | Portfolio"
        : "صديق | الموقع الشخصي";

}


// Toggle language
languageBtn.addEventListener("click", function () {

    const newLanguage =
        currentLanguage === "en" ? "ar" : "en";

    changeLanguage(newLanguage);

});

// Initial language
changeLanguage("en");


/* ==========================================
   4. MOBILE MENU
========================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("open");

    const icon = menuToggle.querySelector("i");

    if (navLinks.classList.contains("open")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }

});


navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");

        const icon = menuToggle.querySelector("i");

        icon.classList.replace("fa-xmark", "fa-bars");

    });

});


/* ==========================================
   5. ACTIVE NAVIGATION
========================================== */

const sections = document.querySelectorAll("section[id]");

const sectionObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            const currentId = entry.target.id;

            navItems.forEach(function (link) {

                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + currentId) {
                    link.classList.add("active");
                }

            });

        }

    });

}, {
    threshold: 0.3
});

sections.forEach(function (section) {
    sectionObserver.observe(section);
});


/* ==========================================
   6. REVEAL ANIMATION
========================================== */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});


/* ==========================================
   7. SKILLS PROGRESS
========================================== */

const progressBars = document.querySelectorAll(".progress-fill");

const skillsSection = document.getElementById("skills");

const skillsObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            progressBars.forEach(function (bar) {

                bar.style.width = bar.getAttribute("data-width");

            });

            skillsObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.2
});

if (skillsSection) {
    skillsObserver.observe(skillsSection);
}


/* ==========================================
   8. BACK TO TOP
========================================== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 500) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* ==========================================
   9. SMOOTH NAVIGATION
========================================== */

navItems.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});
