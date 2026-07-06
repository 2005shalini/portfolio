const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);
            targetSection.scrollIntoView({
                behavior: "smooth"     
               });
            });
        });
        const reveals = document.querySelectorAll(".reveal");
        window.addEventListener("scroll", function () {
            reveals.forEach(reveal => {
                const windowHeight = window.innerHeight;
                const revealTop = reveal.getBoundingClientRect().top;
                if (revealTop < windowHeight - 100) {
                    reveal.classList.add("active");
                    } else {
                            }
  });
});

