/* =====================================================
   RINO PORTFOLIO JAVASCRIPT
===================================================== */


/* =========================
   PRELOADER
========================= */

window.addEventListener("load", () => {

    const preloader =
        document.getElementById("preloader");

    setTimeout(() => {

        preloader.classList.add("hide");

    }, 800);

});


/* =========================
   TYPING EFFECT
========================= */

const typingText =
    document.getElementById("typingText");

const words = [

    "Informaticien",
    "Développeur",
    "Technicien Réseaux",
    "Étudiant en Télécommunications",
    "Passionné d'Électronique",
    "Data Analyst",
    "Passionné par le Big Data",
    "Explorateur des nouvelles technologies"

];

let wordIndex = 0;

let characterIndex = 0;

let deleting = false;


function typeWriter() {

    const currentWord =
        words[wordIndex];


    if (!deleting) {

        typingText.textContent =
            currentWord.substring(
                0,
                characterIndex + 1
            );

        characterIndex++;


        if (
            characterIndex >=
            currentWord.length
        ) {

            deleting = true;

            setTimeout(
                typeWriter,
                1700
            );

            return;
        }

    } else {

        typingText.textContent =
            currentWord.substring(
                0,
                characterIndex - 1
            );

        characterIndex--;


        if (characterIndex <= 0) {

            deleting = false;

            wordIndex++;

            if (
                wordIndex >=
                words.length
            ) {

                wordIndex = 0;

            }

        }

    }


    const speed =
        deleting
            ? 45
            : 85;


    setTimeout(
        typeWriter,
        speed
    );
}


typeWriter();


/* =========================
   MOBILE MENU
========================= */

const menuButton =
    document.getElementById(
        "menuButton"
    );

const nav =
    document.getElementById(
        "nav"
    );


menuButton.addEventListener(
    "click",
    () => {

        nav.classList.toggle(
            "open"
        );

        menuButton.classList.toggle(
            "open"
        );

    }
);


document
    .querySelectorAll("#nav a")
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                nav.classList.remove(
                    "open"
                );

                menuButton.classList.remove(
                    "open"
                );

            }
        );

    });


/* =========================
   NAVBAR SCROLL
========================= */

const navbar =
    document.querySelector(
        ".navbar"
    );


window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 40
        ) {

            navbar.classList.add(
                "scrolled"
            );

        } else {

            navbar.classList.remove(
                "scrolled"
            );

        }

    }
);


/* =========================
   SCROLL PROGRESS
========================= */

const progress =
    document.getElementById(
        "scrollProgress"
    );


window.addEventListener(
    "scroll",
    () => {

        const scrollTop =
            window.scrollY;

        const pageHeight =
            document.documentElement
                .scrollHeight -
            window.innerHeight;


        const percentage =
            pageHeight > 0
                ? (scrollTop / pageHeight) * 100
                : 0;


        progress.style.width =
            percentage + "%";

    }
);


/* =========================
   REVEAL ON SCROLL
========================= */

const revealElements =
    document.querySelectorAll(
        ".reveal"
    );


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target
                            .classList
                            .add("active");

                        revealObserver
                            .unobserve(
                                entry.target
                            );

                    }

                }
            );

        },
        {
            threshold: .12
        }
    );


revealElements.forEach(
    element => {

        revealObserver.observe(
            element
        );

    }
);


/* =========================
   COUNTERS
========================= */

const counters =
    document.querySelectorAll(
        ".stat-number"
    );


function animateCounter(
    counter
) {

    const target =
        Number(
            counter.dataset.target
        );

    let current = 0;

    const duration = 1300;

    const start =
        performance.now();


    function update(time) {

        const progress =
            Math.min(
                (time - start) /
                duration,
                1
            );


        const eased =
            1 -
            Math.pow(
                1 - progress,
                3
            );


        current =
            Math.floor(
                eased * target
            );


        counter.textContent =
            current;


        if (
            progress < 1
        ) {

            requestAnimationFrame(
                update
            );

        } else {

            counter.textContent =
                target;

        }

    }


    requestAnimationFrame(
        update
    );

}


const counterObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        counters.forEach(
                            counter => {

                                animateCounter(
                                    counter
                                );

                            }
                        );


                        counterObserver
                            .disconnect();

                    }

                }
            );

        },
        {
            threshold: .5
        }
    );


const statsGrid =
    document.querySelector(
        ".stats-grid"
    );


if (statsGrid) {

    counterObserver.observe(
        statsGrid
    );

}


/* =========================
   ACTIVE NAVIGATION
========================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );

const navLinks =
    document.querySelectorAll(
        "#nav a"
    );


const sectionObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        const id =
                            entry.target.id;


                        navLinks.forEach(
                            link => {

                                link.classList
                                    .remove(
                                        "active"
                                    );


                                if (
                                    link.getAttribute(
                                        "href"
                                    ) ===
                                    "#" + id
                                ) {

                                    link.classList
                                        .add(
                                            "active"
                                        );

                                }

                            }
                        );

                    }

                }
            );

        },
        {
            rootMargin:
                "-40% 0px -50% 0px"
        }
    );


sections.forEach(
    section => {

        sectionObserver.observe(
            section
        );

    }
);


/* =========================
   BACK TO TOP
========================= */

const topButton =
    document.getElementById(
        "topButton"
    );


window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 600
        ) {

            topButton.classList.add(
                "show"
            );

        } else {

            topButton.classList.remove(
                "show"
            );

        }

    }
);


topButton.addEventListener(
    "click",
    () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);


/* =========================
   PROJECT CARD 3D
========================= */

const cards =
    document.querySelectorAll(
        ".skill-card, .project-card"
    );


cards.forEach(card => {


    card.addEventListener(
        "mousemove",
        event => {

            /*
             Désactive légèrement
             l'effet sur mobile.
            */

            if (
                window.innerWidth < 800
            ) return;


            const rect =
                card.getBoundingClientRect();


            const x =
                event.clientX -
                rect.left;


            const y =
                event.clientY -
                rect.top;


            const centerX =
                rect.width / 2;


            const centerY =
                rect.height / 2;


            const rotateX =
                (y - centerY) /
                18;


            const rotateY =
                (centerX - x) /
                18;


            card.style.transform =
                `
                perspective(800px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-8px)
                `;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "";

        }
    );

});


/* =========================
   PROFILE PARALLAX
========================= */

const heroVisual =
    document.querySelector(
        ".hero-visual"
    );


if (heroVisual) {

    heroVisual.addEventListener(
        "mousemove",
        event => {

            if (
                window.innerWidth < 900
            ) return;


            const rect =
                heroVisual.getBoundingClientRect();


            const x =
                event.clientX -
                rect.left;


            const y =
                event.clientY -
                rect.top;


            const moveX =
                (x - rect.width / 2) /
                40;


            const moveY =
                (y - rect.height / 2) /
                40;


            heroVisual.style.transform =
                `
                translate(
                    ${moveX}px,
                    ${moveY}px
                )
                `;

        }
    );


    heroVisual.addEventListener(
        "mouseleave",
        () => {

            heroVisual.style.transform =
                "";

        }
    );

}


/* =========================
   CONTACT FORM
========================= */

const contactForm =
    document.getElementById(
        "contactForm"
    );


const formStatus =
    document.getElementById(
        "formStatus"
    );


const nameInput =
    document.getElementById(
        "name"
    );


const emailInput =
    document.getElementById(
        "email"
    );


const subjectInput =
    document.getElementById(
        "subject"
    );


const messageInput =
    document.getElementById(
        "message"
    );


function showError(
    input,
    errorId,
    message
) {

    const error =
        document.getElementById(
            errorId
        );


    input
        .closest(".form-group")
        .classList.add(
            "invalid"
        );


    error.textContent =
        message;
}


function clearError(
    input,
    errorId
) {

    const error =
        document.getElementById(
            errorId
        );


    input
        .closest(".form-group")
        .classList.remove(
            "invalid"
        );


    error.textContent =
        "";
}


function validateForm() {

    let valid = true;


    const name =
        nameInput.value.trim();


    const email =
        emailInput.value.trim();


    const subject =
        subjectInput.value.trim();


    const message =
        messageInput.value.trim();


    clearError(
        nameInput,
        "nameError"
    );

    clearError(
        emailInput,
        "emailError"
    );

    clearError(
        subjectInput,
        "subjectError"
    );

    clearError(
        messageInput,
        "messageError"
    );


    if (
        name.length < 2
    ) {

        showError(
            nameInput,
            "nameError",
            "Entrez votre nom."
        );

        valid = false;
    }


    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (
        !emailRegex.test(email)
    ) {

        showError(
            emailInput,
            "emailError",
            "Adresse email invalide."
        );

        valid = false;
    }


    if (
        subject.length < 3
    ) {

        showError(
            subjectInput,
            "subjectError",
            "Ajoutez un sujet."
        );

        valid = false;
    }


    if (
        message.length < 10
    ) {

        showError(
            messageInput,
            "messageError",
            "Le message doit contenir au moins 10 caractères."
        );

        valid = false;
    }


    return valid;
}


contactForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        formStatus.className =
            "form-status";


        if (
            !validateForm()
        ) {

            formStatus.textContent =
                "Veuillez corriger les champs indiqués.";

            formStatus.classList.add(
                "error-status"
            );

            return;
        }


        formStatus.textContent =
            "✓ Message validé. Le formulaire est prêt à être connecté à un service d'envoi.";

        formStatus.classList.add(
            "success"
        );


        contactForm.reset();

    }
);


/* =========================
   LIVE FORM VALIDATION
========================= */

[
    nameInput,
    emailInput,
    subjectInput,
    messageInput

].forEach(
    input => {

        input.addEventListener(
            "input",
            () => {

                if (
                    input.value.trim()
                ) {

                    input
                        .closest(".form-group")
                        .classList.remove(
                            "invalid"
                        );

                }

            }
        );

    }
);


/* =========================
   CURRENT YEAR
========================= */

document.getElementById(
    "year"
).textContent =
    new Date().getFullYear();


/* =========================
   PARTICLES
========================= */

const canvas =
    document.getElementById(
        "particlesCanvas"
    );

const ctx =
    canvas.getContext("2d");


let particles = [];

let mouse = {

    x: null,

    y: null,

    radius: 130

};


function resizeCanvas() {

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;

}


resizeCanvas();


window.addEventListener(
    "resize",
    () => {

        resizeCanvas();

        createParticles();

    }
);


class Particle {

    constructor() {

        this.x =
            Math.random() *
            canvas.width;


        this.y =
            Math.random() *
            canvas.height;


        this.size =
            Math.random() *
            1.7 +
            .4;


        this.speedX =
            (Math.random() - .5) *
            .25;


        this.speedY =
            (Math.random() - .5) *
            .25;


        this.opacity =
            Math.random() *
            .5 +
            .15;

    }


    update() {

        this.x +=
            this.speedX;


        this.y +=
            this.speedY;


        if (
            this.x < 0 ||
            this.x > canvas.width
        ) {

            this.speedX *= -1;

        }


        if (
            this.y < 0 ||
            this.y > canvas.height
        ) {

            this.speedY *= -1;

        }


        if (
            mouse.x !== null
        ) {

            const dx =
                this.x -
                mouse.x;


            const dy =
                this.y -
                mouse.y;


            const distance =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );


            if (
                distance <
                mouse.radius
            ) {

                const angle =
                    Math.atan2(
                        dy,
                        dx
                    );


                const force =
                    (mouse.radius -
                        distance) /
                    mouse.radius;


                this.x +=
                    Math.cos(angle) *
                    force *
                    1.2;


                this.y +=
                    Math.sin(angle) *
                    force *
                    1.2;

            }

        }

    }


    draw() {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(
                0,
                245,
                255,
                ${this.opacity}
            )`;

        ctx.fill();

    }

}


function createParticles() {

    particles = [];

    const amount =
        window.innerWidth < 700
            ? 45
            : 100;


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        particles.push(
            new Particle()
        );

    }

}


createParticles();


function connectParticles() {

    for (
        let a = 0;
        a < particles.length;
        a++
    ) {

        for (
            let b = a + 1;
            b < particles.length;
            b++
        ) {

            const dx =
                particles[a].x -
                particles[b].x;


            const dy =
                particles[a].y -
                particles[b].y;


            const distance =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );


            if (
                distance < 120
            ) {

                const opacity =
                    (1 - distance / 120)
                    * .12;


                ctx.beginPath();

                ctx.strokeStyle =
                    `rgba(
                        0,
                        245,
                        255,
                        ${opacity}
                    )`;

                ctx.lineWidth = .5;

                ctx.moveTo(
                    particles[a].x,
                    particles[a].y
                );

                ctx.lineTo(
                    particles[b].x,
                    particles[b].y
                );

                ctx.stroke();

            }

        }

    }

}


function animateParticles() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    particles.forEach(
        particle => {

            particle.update();

            particle.draw();

        }
    );


    connectParticles();


    requestAnimationFrame(
        animateParticles
    );

}


animateParticles();


window.addEventListener(
    "mousemove",
    event => {

        mouse.x =
            event.clientX;

        mouse.y =
            event.clientY;

    }
);


window.addEventListener(
    "mouseleave",
    () => {

        mouse.x = null;

        mouse.y = null;

    }
);


/* =========================
   KEYBOARD ESC MENU
========================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key ===
            "Escape"
        ) {

            nav.classList.remove(
                "open"
            );

        }

    }
);