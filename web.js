/*
========================================
FASHION.
Website JavaScript
Created by George Nduul
========================================

Features:
1. Consistent header styling
2. Navigation hover effects
3. Active navigation highlighting
4. Profile image interaction
5. Back to Top functionality
6. Mobile-friendly interactions
7. Accessibility improvements
========================================
*/

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /*
    ========================================
    1. HEADER STYLING
    ========================================
    */

    const header = document.querySelector("header");

    if (header) {
        header.style.backgroundColor = "#f2f2f2";
    }


    /*
    ========================================
    2. NAVIGATION LINKS
    ========================================
    */

    const navLinks = document.querySelectorAll("header nav a");

    navLinks.forEach((link) => {

        // Set default link colour
        link.style.color = "#000000";

        // Mouse hover effect
        link.addEventListener("mouseenter", () => {
            link.style.color = "#b30000";
        });

        link.addEventListener("mouseleave", () => {
            link.style.color = "#000000";
        });

        // Keyboard accessibility
        link.addEventListener("focus", () => {
            link.style.color = "#b30000";
        });

        link.addEventListener("blur", () => {
            link.style.color = "#000000";
        });

    });


    /*
    ========================================
    3. ACTIVE PAGE HIGHLIGHTING
    ========================================
    */

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    navLinks.forEach((link) => {

        const linkPage =
            link.getAttribute("href");

        if (linkPage === currentPage) {

            link.classList.add("current");

            link.setAttribute(
                "aria-current",
                "page"
            );

            link.style.fontWeight = "700";

        }

    });


    /*
    ========================================
    4. PROFILE IMAGE INTERACTION
    ========================================
    */

    const profileImg =
        document.querySelector(".profileImage img");

    if (profileImg) {

        // Show information when clicked
        profileImg.addEventListener("click", () => {

            alert(
                "Meet George Terkurah-Alkali Nduul, " +
                "the creator of FASHION. and a passionate " +
                "enthusiast of high fashion and streetwear."
            );

        });

        // Make image interactive
        profileImg.style.cursor = "pointer";

        // Keyboard accessibility
        profileImg.setAttribute("tabindex", "0");

        profileImg.setAttribute("role", "button");

        profileImg.setAttribute(
            "aria-label",
            "Learn more about George"
        );

        profileImg.addEventListener("keydown", (event) => {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                profileImg.click();

            }

        });

    }


    /*
    ========================================
    5. BACK TO TOP BUTTON
    ========================================
    */

    const scrollBtn =
        document.getElementById("scrollTopBtn");

    if (scrollBtn) {

        // Ensure the button does not submit forms
        scrollBtn.setAttribute("type", "button");

        // Add an accessible label
        scrollBtn.setAttribute(
            "aria-label",
            "Scroll back to the top of the page"
        );

        // Respect reduced motion preferences
        const prefersReducedMotion =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            );

        // Scroll to top when clicked
        scrollBtn.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: prefersReducedMotion.matches
                    ? "auto"
                    : "smooth"

            });

        });

    }


    /*
    ========================================
    6. VIDEO PLAYBACK IMPROVEMENTS
    ========================================
    */

    const videos =
        document.querySelectorAll("video");

    videos.forEach((video) => {

        // Support inline playback on mobile devices
        video.setAttribute("playsinline", "");

        // Allow users to control playback
        video.controls = true;

        // Avoid unnecessary video downloading
        if (!video.hasAttribute("preload")) {
            video.preload = "metadata";
        }

    });


    /*
    ========================================
    7. RESPONSIVE IMAGE IMPROVEMENTS
    ========================================
    */

    const images =
        document.querySelectorAll("main img");

    images.forEach((image) => {

        // Prevent images from exceeding container width
        image.style.maxWidth = "100%";

        image.style.height = "auto";

    });


    /*
    ========================================
    8. WEBSITE INITIALISATION
    ========================================
    */

    console.log(
        "FASHION. website loaded successfully."
    );

});