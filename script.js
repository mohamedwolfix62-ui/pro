        // ======================================
        // LOADER
        // ======================================

        window.addEventListener("load", () => {

            const loader = document.getElementById("loader");

            setTimeout(() => {

                loader.classList.add("hide-loader");

            }, 1200);

        });

        // ======================================
        // CUSTOM CURSOR
        // ======================================

        const cursor = document.querySelector(".cursor");

        document.addEventListener("mousemove", (e) => {

            cursor.style.left = e.clientX + "px";

            cursor.style.top = e.clientY + "px";

        });

        // ======================================
        // CURSOR EFFECT
        // ======================================

        const links = document.querySelectorAll("a,button");

        links.forEach(link => {

            link.addEventListener("mouseenter", () => {

                cursor.style.transform =
                    "translate(-50%,-50%) scale(1.8)";

                cursor.style.background = "rgba(255,0,0,.2)";

            });

            link.addEventListener("mouseleave", () => {

                cursor.style.transform =
                    "translate(-50%,-50%) scale(1)";

                cursor.style.background = "transparent";

            });

        });

        // ======================================
        // SCROLL TOP BUTTON
        // ======================================

        const topBtn = document.getElementById("topBtn");

        window.addEventListener("scroll", () => {

            if (window.scrollY > 500) {

                topBtn.style.display = "block";

            }

            else {

                topBtn.style.display = "none";

            }

        });

        topBtn.onclick = () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        };

        // ======================================
        // HEADER EFFECT
        // ======================================

        const header = document.querySelector("header");

        window.addEventListener("scroll", () => {

            if (window.scrollY > 80) {

                header.style.background =
                    "rgba(0,0,0,.75)";

                header.style.backdropFilter =
                    "blur(25px)";

                header.style.boxShadow =
                    "0 0 25px rgba(255,0,0,.25)";

            }

            else {

                header.style.background =
                    "rgba(255,255,255,.05)";

                header.style.boxShadow =
                    "none";

            }

        });

        // ======================================
        // SMOOTH SCROLL
        // ======================================

        document.querySelectorAll('a[href^="#"]')

            .forEach(anchor => {

                anchor.addEventListener("click", function (e) {

                    e.preventDefault();

                    const target =
                        document.querySelector(this.getAttribute("href"));

                    if (target) {

                        target.scrollIntoView({

                            behavior: "smooth"

                        });

                    }

                });

            });

        // ======================================
        // REVEAL ANIMATION
        // ======================================

        const reveals = document.querySelectorAll(".reveal");

        function revealSections() {

            const windowHeight = window.innerHeight;

            reveals.forEach(section => {

                const top = section.getBoundingClientRect().top;

                if (top < windowHeight - 120) {

                    section.classList.add("active");

                }

            });

        }

        window.addEventListener("scroll", revealSections);

        revealSections();

        // ======================================
        // ACTIVE NAVBAR
        // ======================================

        const sections = document.querySelectorAll("section");

        const navLinks = document.querySelectorAll("nav a");

        window.addEventListener("scroll", () => {

            let current = "";

            sections.forEach(section => {

                const sectionTop = section.offsetTop - 150;

                const sectionHeight = section.offsetHeight;

                if (window.scrollY >= sectionTop &&
                    window.scrollY < sectionTop + sectionHeight) {

                    current = section.getAttribute("id");

                }

            });

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + current) {

                    link.classList.add("active");

                }

            });

        });

        // ======================================
        // COUNTER
        // ======================================

        const counters = document.querySelectorAll(".counter");

        let counterStarted = false;

        function startCounters() {

            if (counterStarted) return;

            const stats = document.querySelector(".stats");

            if (!stats) return;

            const trigger = stats.getBoundingClientRect().top;

            if (trigger < window.innerHeight - 120) {

                counterStarted = true;

                counters.forEach(counter => {

                    const target = +counter.dataset.target;

                    let count = 0;

                    const speed = target / 80;

                    const update = () => {

                        count += speed;

                        if (count < target) {

                            counter.textContent = Math.floor(count);

                            requestAnimationFrame(update);

                        } else {

                            counter.textContent = target;

                        }

                    };

                    update();

                });

            }

        }

        window.addEventListener("scroll", startCounters);

        startCounters();

        // ======================================
        // SKILLS ANIMATION
        // ======================================

        const fills = document.querySelectorAll(".fill");

        let skillsAnimated = false;

        function animateSkills() {

            if (skillsAnimated) return;

            const skills = document.querySelector(".skills");

            if (!skills) return;

            if (skills.getBoundingClientRect().top < window.innerHeight - 120) {

                skillsAnimated = true;

                fills.forEach(fill => {

                    const width = fill.style.width || getComputedStyle(fill).width;

                    fill.style.width = "0";

                    setTimeout(() => {

                        if (fill.classList.contains("html")) {

                            fill.style.width = "98%";

                        }

                        if (fill.classList.contains("css")) {

                            fill.style.width = "95%";

                        }

                        if (fill.classList.contains("js")) {

                            fill.style.width = "90%";

                        }

                    }, 200);

                });

            }

        }

        window.addEventListener("scroll", animateSkills);

        animateSkills();

        // ======================================
        // PARALLAX HERO
        // ======================================

        const hero = document.querySelector(".hero");

        window.addEventListener("mousemove", (e) => {

            if (!hero) return;

            const x = (window.innerWidth / 2 - e.clientX) / 35;
            const y = (window.innerHeight / 2 - e.clientY) / 35;

            hero.style.backgroundPosition = `${x}px ${y}px`;

        });

        // ======================================
        // PROFILE PARALLAX
        // ======================================

        const profile = document.querySelector(".profile");

        document.addEventListener("mousemove", (e) => {

            if (!profile) return;

            const x = (window.innerWidth / 2 - e.clientX) / 60;
            const y = (window.innerHeight / 2 - e.clientY) / 60;

            profile.style.transform =
                `translate(${x}px,${y}px)`;

        });

        // ======================================
        // 3D PROJECT CARDS
        // ======================================

        const cards = document.querySelectorAll(".card");

        cards.forEach(card => {

            card.addEventListener("mousemove", (e) => {

                const rect = card.getBoundingClientRect();

                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const rotateY =
                    ((x / rect.width) - .5) * 18;

                const rotateX =
                    ((y / rect.height) - .5) * -18;

                card.style.transform =
                    `
        perspective(900px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.05)
        `;

            });

            card.addEventListener("mouseleave", () => {

                card.style.transform =
                    `
        perspective(900px)
        rotateX(0)
        rotateY(0)
        scale(1)
        `;

            });

        });

        // ======================================
        // BUTTON RIPPLE EFFECT
        // ======================================

        const buttons = document.querySelectorAll("button");

        buttons.forEach(button => {

            button.addEventListener("click", function (e) {

                const circle =
                    document.createElement("span");

                const size =
                    Math.max(this.clientWidth, this.clientHeight);

                circle.style.width =
                    circle.style.height =
                    size + "px";

                circle.style.left =
                    e.offsetX - size / 2 + "px";

                circle.style.top =
                    e.offsetY - size / 2 + "px";

                circle.classList.add("ripple");

                this.appendChild(circle);

                setTimeout(() => {

                    circle.remove();

                }, 600);

            });

        });

        // ======================================
        // HERO TITLE GLOW
        // ======================================

        const title = document.querySelector(".typing");

        setInterval(() => {

            if (!title) return;

            title.style.textShadow =
                `
    0 0 15px red,
    0 0 35px crimson,
    0 0 60px red
    `;

            setTimeout(() => {

                title.style.textShadow =
                    `
        0 0 8px red,
        0 0 18px crimson
        `;

            }, 500);

        }, 1000);

        // ======================================
        // FLOATING ICONS
        // ======================================

        const icons =
            document.querySelectorAll(".icon");

        icons.forEach(icon => {

            let up = true;

            setInterval(() => {

                if (up) {

                    icon.style.transform =
                        "translateY(-8px)";

                } else {

                    icon.style.transform =
                        "translateY(0px)";

                }

                up = !up;

            }, 900);

        });

        // ======================================
        // RANDOM GLOW
        // ======================================

        setInterval(() => {

            document.body.style.boxShadow =
                `
    inset 0 0 ${Math.random() * 120}px
    rgba(255,0,0,.08)
    `;

        }, 1500);

        // ======================================
        // RED PARTICLES
        // ======================================

        const particles = document.querySelector(".particles");

        if (particles) {

            for (let i = 0; i < 30; i++) {

                const dot = document.createElement("span");

                dot.style.left = Math.random() * 100 + "%";
                dot.style.animationDuration = (4 + Math.random() * 6) + "s";
                dot.style.animationDelay = Math.random() * 5 + "s";
                dot.style.opacity = Math.random();

                particles.appendChild(dot);

            }

        }

        // ======================================
        // HEADER HIDE / SHOW
        // ======================================

        let lastScroll = 0;

        window.addEventListener("scroll", () => {

            const current = window.pageYOffset;

            if (current > lastScroll && current > 150) {

                header.style.transform =
                    "translateX(-50%) translateY(-120%)";

            } else {

                header.style.transform =
                    "translateX(-50%) translateY(0)";

            }

            lastScroll = current;

        });

        // ======================================
        // PROJECT IMAGE ZOOM
        // ======================================

        document.querySelectorAll(".card img").forEach(img => {

            img.addEventListener("mouseenter", () => {

                img.style.filter =
                    "brightness(1.15) saturate(1.3)";

            });

            img.addEventListener("mouseleave", () => {

                img.style.filter = "none";

            });

        });

        // ======================================
        // RANDOM RED GLOW
        // ======================================

        setInterval(() => {

            document.documentElement.style.setProperty(

                "--glow",

                Math.floor(Math.random() * 80) + 20 + "px"

            );

        }, 1200);

        // ======================================
        // PROFILE ROTATE
        // ======================================

        if (profile) {

            profile.addEventListener("mouseenter", () => {

                profile.style.transition = ".6s";

                profile.style.transform += " rotate(360deg)";

            });

            profile.addEventListener("mouseleave", () => {

                profile.style.transform = "";

            });

        }

        // ======================================
        // CARD FADE-IN
        // ======================================

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        }, {

            threshold: 0.2

        });

        document.querySelectorAll(".card").forEach(card => {

            card.style.opacity = "0";
            card.style.transform = "translateY(60px)";
            card.style.transition = ".8s";

            observer.observe(card);

        });

        // ======================================
        // FOOTER YEAR
        // ======================================

        const copy = document.querySelector(".copyright");

        if (copy) {

            copy.innerHTML =
                `© ${new Date().getFullYear()} Mohamed Sahry. All Rights Reserved.`;

        }

        // ======================================
        // PREVENT IMAGE DRAG
        // ======================================

        document.querySelectorAll("img").forEach(img => {

            img.draggable = false;

        });

        // ======================================
        // CONSOLE MESSAGE
        // ======================================

        console.clear();

        console.log("%cMOHAMED SAHRY",

            "color:red;font-size:30px;font-weight:bold;");

        console.log("%cFront-End Developer",

            "color:white;font-size:18px;");

        console.log("%cPortfolio Website",

            "color:crimson;font-size:16px;");

        // ======================================
        // END
        // ======================================

        console.log("Website Loaded Successfully ✅");

        AOS.init({
            duration: 1000,
            once: true
        });
