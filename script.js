/* ==================================================
   THE DEBATE & EDUCATE FOUNDATION
   Interactive JavaScript
================================================== */


// ==================================================
// NAVIGATION
// ==================================================

const header =
    document.querySelector(".site-header");


window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


// ==================================================
// SCROLL REVEALS
// ==================================================

const revealElements =
    document.querySelectorAll(
        ".section-label, " +
        ".intro-content, " +
        ".impact-heading, " +
        ".impact-stat, " +
        ".leadership-heading, " +
        ".person, " +
        ".literacy-content, " +
        ".testimonial-heading, " +
        ".testimonial-placeholder"
    );


const revealObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.classList.add(
                        "scroll-reveal"
                    );


                    // Give the browser a moment
                    // before activating the transition.

                    requestAnimationFrame(() => {

                        entry.target.classList.add(
                            "visible"
                        );

                    });


                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach((element) => {

    revealObserver.observe(element);

});


// ==================================================
// IMPACT NUMBER ANIMATION
// ==================================================

const impactNumbers =
    document.querySelectorAll(
        ".impact-stat strong"
    );


function animateNumber(element) {

    const text =
        element.textContent.trim();


    // Ignore the "—" placeholder.

    if (!/^\d/.test(text)) {

        return;

    }


    const number =
        parseInt(
            text.replace(/,/g, ""),
            10
        );


    const suffix =
        text.replace(
            /[0-9,]/g,
            ""
        );


    const duration =
        1300;


    const startTime =
        performance.now();


    function updateNumber(currentTime) {

        const elapsed =
            currentTime - startTime;


        const progress =
            Math.min(
                elapsed / duration,
                1
            );


        // Smooth cubic easing.

        const eased =
            1 -
            Math.pow(
                1 - progress,
                3
            );


        const current =
            Math.floor(
                number * eased
            );


        element.textContent =
            current.toLocaleString()
            + suffix;


        if (progress < 1) {

            requestAnimationFrame(
                updateNumber
            );

        } else {

            element.textContent =
                number.toLocaleString()
                + suffix;

        }

    }


    requestAnimationFrame(
        updateNumber
    );

}


const numberObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (
                    entry.isIntersecting
                ) {

                    animateNumber(
                        entry.target
                    );


                    numberObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.65
        }

    );


impactNumbers.forEach((number) => {

    numberObserver.observe(number);

});


// ==================================================
// PROGRAM EXPANSION
// ==================================================

const programItems =
    document.querySelectorAll(
        ".program-item"
    );


programItems.forEach((item) => {


    function toggleProgram() {

        const isOpen =
            item.classList.contains("open");


        // Close every other program.

        programItems.forEach((otherItem) => {

            otherItem.classList.remove(
                "open"
            );

            otherItem.setAttribute(
                "aria-expanded",
                "false"
            );

        });


        // Open the selected one
        // unless it was already open.

        if (!isOpen) {

            item.classList.add(
                "open"
            );

            item.setAttribute(
                "aria-expanded",
                "true"
            );

        }

    }


    item.addEventListener(
        "click",
        toggleProgram
    );


    // Keyboard support.

    item.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                toggleProgram();

            }

        }
    );

});


// ==================================================
// LEADERSHIP PHOTO INTERACTION
// ==================================================

const people =
    document.querySelectorAll(
        ".person"
    );


people.forEach((person) => {

    const image =
        person.querySelector(
            ".person-image"
        );


    person.addEventListener(
        "mousemove",
        (event) => {

            if (
                window.innerWidth <= 700
            ) {

                return;

            }


            const rect =
                image.getBoundingClientRect();


            const x =
                (
                    event.clientX -
                    rect.left
                ) /
                rect.width;


            const y =
                (
                    event.clientY -
                    rect.top
                ) /
                rect.height;


            const rotateX =
                (y - 0.5) * -3;


            const rotateY =
                (x - 0.5) * 3;


            image.style.transform =
                `
                perspective(900px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                `;

        }
    );


    person.addEventListener(
        "mouseleave",
        () => {

            image.style.transform =
                `
                perspective(900px)
                rotateX(0deg)
                rotateY(0deg)
                `;

        }
    );

});


// ==================================================
// SMOOTH ANCHOR LINKS
// ==================================================

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach((link) => {

        link.addEventListener(
            "click",
            (event) => {

                const targetId =
                    link.getAttribute(
                        "href"
                    );


                if (
                    targetId === "#"
                ) {

                    return;

                }


                const target =
                    document.querySelector(
                        targetId
                    );


                if (!target) {

                    return;

                }


                event.preventDefault();


                target.scrollIntoView({

                    behavior:
                        "smooth",

                    block:
                        "start"

                });

            }
        );

    });