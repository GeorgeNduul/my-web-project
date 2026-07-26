document.addEventListener("DOMContentLoaded", () => {

    // Change header background
    document.querySelector("header").style.backgroundColor = "#f2f2f2";

    // Hover effect on header links
    const navLinks = document.querySelectorAll("header ul a");
    navLinks.forEach(link => {
        link.addEventListener("mouseover", () => link.style.color = "red");
        link.addEventListener("mouseout", () => link.style.color = "black");
    });

    // Profile image click
    const profileImg = document.querySelector(".profileImage img");
    if (profileImg) {
        profileImg.addEventListener("click", () => {
            alert("This is George — the creator of this website!");
        });
    }

    // Scroll-to-top button
    const scrollBtn = document.getElementById("scrollTopBtn");
    if (scrollBtn) {
        scrollBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    console.log("Welcome to George's Fashion Website!");
});
