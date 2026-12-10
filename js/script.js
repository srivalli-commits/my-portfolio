// =====================================
// 0. WELCOME ALERT
// =====================================

window.addEventListener("load", function () {
    alert("Welcome to my portfolio!");
});







// =====================================
// 1. DYNAMIC GREETING
// =====================================

const greeting = document.getElementById("greeting");
const currentHour = new Date().getHours();

if (greeting) {
    if (currentHour < 12) {
        greeting.textContent = "Good Morning!";
    } else if (currentHour < 17) {
        greeting.textContent = "Good Afternoon!";
    } else {
        greeting.textContent = "Good Evening!";
    }
}

// =====================================
// 2. AUTOMATIC COPYRIGHT YEAR
// =====================================

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// =====================================
// =====================================
// 3. DARK AND LIGHT MODE
// =====================================

const themeButton = document.createElement("button");

themeButton.id = "themeToggle";

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeButton() {
    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️ Light Mode";
    } else {
        themeButton.textContent = "🌙 Dark Mode";
    }
}

updateThemeButton();

const nav = document.querySelector("nav");

if (nav) {
    nav.appendChild(themeButton);
}

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const currentTheme =
        document.body.classList.contains("dark-mode")
            ? "dark"
            : "light";

    localStorage.setItem("theme", currentTheme);

    updateThemeButton();
});
// =====================================
// 4. DISPLAY SKILLS USING JAVASCRIPT
// =====================================

const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Python",
    "SQL",
    "DBMS",
    "DS"
];

const skillsContainer = document.querySelector(".skills");

if (skillsContainer) {
    skillsContainer.innerHTML = "";

    skills.forEach(function (skill) {
        const skillElement = document.createElement("div");

        skillElement.className = "skill";
        skillElement.textContent = skill;

        skillsContainer.appendChild(skillElement);
    });
}

// =====================================
// 5. CONTACT FORM VALIDATION
// =====================================

const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("msg").value.trim();

        if (name === "" || email === "" || message === "") {
            formMsg.textContent = "Please fill in all fields.";
            formMsg.style.color = "red";
            return;
        }

        if (!document.getElementById("email").checkValidity()) {
            formMsg.textContent = "Please enter a valid email address.";
            formMsg.style.color = "red";
            return;
        }

        formMsg.textContent =
            "Thank you, " + name + "! Your form is validated successfully.";

        formMsg.style.color = "green";

        contactForm.reset();
    });
}

// =====================================
// 6. BACK TO TOP BUTTON
// =====================================

const topButton = document.createElement("button");

topButton.textContent = "⬆ Back to Top";
topButton.id = "backToTop";

topButton.style.display = "none";
topButton.style.position = "fixed";
topButton.style.bottom = "20px";
topButton.style.right = "20px";
topButton.style.padding = "10px";
topButton.style.cursor = "pointer";

document.body.appendChild(topButton);

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// =====================================
// 7. PROJECT LINK CONFIRMATION
// =====================================

// =====================================
// 7. PROJECT LINK CONFIRMATION
// =====================================

const projectLinks = document.querySelectorAll(".project a");

projectLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {

        const href = link.getAttribute("href");

        // Check whether the link is external
        if (href && !href.startsWith("#")) {

            const confirmation = confirm(
                "Are you sure you want to visit this project?"
            );

            if (!confirmation) {
                event.preventDefault();
            }
        }
    });
});