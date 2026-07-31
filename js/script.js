document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       EFEITO DE ESCRITA
    ========================================= */

    const typingElement = document.getElementById("typing-text");

    const phrases = [
        "Desenvolvedor Web",
        "Criador de Projetos",
        "Apaixonado por Tecnologia"
    ];

    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentPhrase = phrases[phraseIndex];

        if (!deleting) {

            typingElement.textContent =
                currentPhrase.substring(0, characterIndex + 1);

            characterIndex++;

            if (characterIndex === currentPhrase.length) {

                deleting = true;

                setTimeout(typeEffect, 1800);
                return;

            }

        } else {

            typingElement.textContent =
                currentPhrase.substring(0, characterIndex - 1);

            characterIndex--;

            if (characterIndex === 0) {

                deleting = false;

                phraseIndex++;

                if (phraseIndex >= phrases.length) {
                    phraseIndex = 0;
                }

            }

        }

        const speed = deleting ? 50 : 100;

        setTimeout(typeEffect, speed);
    }

    typeEffect();


    /* =========================================
       ANIMAÇÃO AO FAZER SCROLL
    ========================================= */

    const revealElements =
        document.querySelectorAll(".reveal");

    const observerOptions = {
        threshold: 0.15
    };

    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                    }

                });

            },
            observerOptions
        );


    revealElements.forEach(function (element) {

        observer.observe(element);

    });


    /* =========================================
       FECHAR MENU MOBILE APÓS CLICAR
    ========================================= */

    const navLinks =
        document.querySelectorAll(".navbar-nav .nav-link");

    const navbarCollapse =
        document.querySelector(".navbar-collapse");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (
                navbarCollapse.classList.contains("show")
            ) {

                const bootstrapCollapse =
                    bootstrap.Collapse.getInstance(
                        navbarCollapse
                    );

                if (bootstrapCollapse) {
                    bootstrapCollapse.hide();
                }

            }

        });

    });


    /* =========================================
       ALTERAR NAVBAR AO FAZER SCROLL
    ========================================= */

    const navbar =
        document.querySelector(".navbar");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {

            navbar.style.padding = "10px 0";
            navbar.style.background =
                "rgba(7, 11, 22, 0.95)";

        } else {

            navbar.style.padding = "20px 0";
            navbar.style.background =
                "rgba(11, 16, 32, 0.85)";

        }

    });

});