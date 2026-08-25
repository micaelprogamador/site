document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       AVISO 18+
    ========================================= */

    const ageScreen = document.getElementById("ageScreen");
    const enterBtn = document.getElementById("enterBtn");
    const exitBtn = document.getElementById("exitBtn");

    console.log("JavaScript carregado!");

    // Verifica se a pessoa já confirmou
    try {

        if (localStorage.getItem("ageVerified") === "true") {

            if (ageScreen) {
                ageScreen.classList.add("hidden");
            }

            document.body.style.overflow = "auto";

        }

    } catch (error) {

        console.log("LocalStorage indisponível.");

    }


    /* =========================================
       BOTÃO: ENTRAR
    ========================================= */

    if (enterBtn && ageScreen) {

        enterBtn.addEventListener("click", function () {

            console.log("Botão de entrada clicado!");

            ageScreen.classList.add("hidden");

            document.body.style.overflow = "auto";

            try {

                localStorage.setItem(
                    "ageVerified",
                    "true"
                );

            } catch (error) {

                console.log(
                    "Não foi possível salvar a verificação."
                );

            }

        });

    }


    /* =========================================
       BOTÃO: SAIR
    ========================================= */

    if (exitBtn) {

        exitBtn.addEventListener("click", function () {

            console.log("Botão sair clicado!");

            window.location.href =
                "https://www.google.com";

        });

    }


    /* =========================================
       SCROLL REVEAL
    ========================================= */

    const revealElements =
        document.querySelectorAll(".reveal");

    if (revealElements.length > 0) {

        const observer =
            new IntersectionObserver(

                function (entries) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("active");

                        }

                    });

                },

                {
                    threshold: 0.12
                }

            );


        revealElements.forEach(function (element) {

            observer.observe(element);

        });

    }


    /* =========================================
       PARTÍCULAS
    ========================================= */

    const canvas =
        document.getElementById("particles");

    if (canvas) {

        const ctx = canvas.getContext("2d");

        let particles = [];


        function resizeCanvas() {

            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

        }


        function createParticles() {

            particles = [];

            const amount =
                window.innerWidth < 700
                    ? 35
                    : 70;


            for (let i = 0; i < amount; i++) {

                particles.push({

                    x:
                        Math.random() *
                        canvas.width,

                    y:
                        Math.random() *
                        canvas.height,

                    size:
                        Math.random() *
                        1.8 +
                        0.4,

                    speedX:
                        (Math.random() - 0.5) *
                        0.25,

                    speedY:
                        (Math.random() - 0.5) *
                        0.25,

                    opacity:
                        Math.random() *
                        0.5 +
                        0.1

                });

            }

        }


        resizeCanvas();
        createParticles();


        window.addEventListener(
            "resize",
            function () {

                resizeCanvas();
                createParticles();

            }
        );


        function animateParticles() {

            ctx.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );


            particles.forEach(function (particle) {

                particle.x += particle.speedX;
                particle.y += particle.speedY;


                // Volta para o outro lado da tela

                if (particle.x < 0) {
                    particle.x = canvas.width;
                }

                if (particle.x > canvas.width) {
                    particle.x = 0;
                }

                if (particle.y < 0) {
                    particle.y = canvas.height;
                }

                if (particle.y > canvas.height) {
                    particle.y = 0;
                }


                // Desenha a partícula

                ctx.beginPath();

                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.size,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle =
                    `rgba(
                        255,
                        255,
                        255,
                        ${particle.opacity}
                    )`;

                ctx.fill();

            });


            requestAnimationFrame(
                animateParticles
            );

        }


        animateParticles();

    }


    /* =========================================
       MOVIMENTO DO MOUSE
    ========================================= */

    document.addEventListener(
        "mousemove",
        function (event) {

            const x =
                event.clientX /
                window.innerWidth -
                0.5;

            const y =
                event.clientY /
                window.innerHeight -
                0.5;


            document
                .querySelectorAll(".glow")
                .forEach(function (glow, index) {

                    const intensity =
                        (index + 1) * 12;


                    glow.style.transform =
                        `translate(
                            ${x * intensity}px,
                            ${y * intensity}px
                        )`;

                });

        }
    );


    /* =========================================
       PARALLAX DA FOTO PRINCIPAL
    ========================================= */

    window.addEventListener(
        "scroll",
        function () {

            const scroll =
                window.scrollY;

            const heroPhoto =
                document.querySelector(
                    ".hero-photo"
                );


            if (
                heroPhoto &&
                scroll < window.innerHeight
            ) {

                heroPhoto.style.transform =
                    `translateY(
                        ${scroll * 0.08}px
                    )`;

            }

        }
    );


    /* =========================================
       BOTÕES COM EFEITO MAGNÉTICO
    ========================================= */

    const buttons =
        document.querySelectorAll(
            ".btn-main, .btn-outline"
        );


    buttons.forEach(function (button) {

        button.addEventListener(
            "mousemove",
            function (event) {

                const rect =
                    button.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left -
                    rect.width / 2;


                const y =
                    event.clientY -
                    rect.top -
                    rect.height / 2;


                button.style.transform =
                    `translate(
                        ${x * 0.12}px,
                        ${y * 0.12}px
                    )`;

            }
        );


        button.addEventListener(
            "mouseleave",
            function () {

                button.style.transform = "";

            }
        );

    });


    /* =========================================
       FINALIZAÇÃO
    ========================================= */

    console.log(
        "Todos os efeitos foram inicializados!"
    );

});