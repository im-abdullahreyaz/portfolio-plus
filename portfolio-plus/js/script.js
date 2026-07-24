// ===========================================
// PORTFOLIO PLUS
// Main JavaScript File
// Author: Abdullah Reyaz
// ===========================================

// ===========================================
// Scroll Progress Bar
// ===========================================

const progress = document.querySelector(".scroll-progress");

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progressHeight =
        (window.pageYOffset / totalHeight) * 100;

    progress.style.width = progressHeight + "%";
});

// ===========================================
// Mobile Navigation
// ===========================================

const menuBtn = document.getElementById("menu-btn");
const navMenu = document.querySelector(".nav-links");

if (menuBtn && navMenu) {

    menuBtn.addEventListener("click", () => {

        navMenu.classList.toggle("show");

    });

}

// ===========================================
// Close Mobile Menu After Clicking a Link
// ===========================================

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(item => {

    item.addEventListener("click", () => {

        navMenu.classList.remove("show");

    });

});

// ===========================================
// Smooth Scroll for Internal Links
// ===========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ===========================================
// Console Welcome Message
// ===========================================

console.log("%cWelcome to Abdullah Reyaz's Portfolio 🚀", "color:#3B82F6;font-size:18px;font-weight:bold;");
console.log("%cDesigned & Developed with ❤️", "color:#38BDF8;font-size:14px;");
// ===========================================
// Portfolio Loader
// ===========================================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.classList.add("loader-hidden");

    }, 1200);

});

// ===========================================
// Back To Top
// ===========================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});