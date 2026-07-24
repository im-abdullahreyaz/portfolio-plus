const counters = document.querySelectorAll(".stat-card h2");

let started = false;

window.addEventListener("scroll", () => {

    const stats = document.querySelector(".stats");

    if (!stats) return;

    if (!started && window.scrollY > stats.offsetTop - 500) {

        counters.forEach(counter => {

            const target = counter.innerText;

            if (target.includes("∞")) return;

            if (target.includes("%")) {

                let num = 0;

                const update = () => {

                    if (num < 100) {

                        num++;

                        counter.innerText = num + "%";

                        requestAnimationFrame(update);

                    }

                };

                update();

            }

            else if (target.includes("+")) {

                let end = parseInt(target);

                let current = 0;

                const update = () => {

                    if (current < end) {

                        current++;

                        counter.innerText = current + "+";

                        requestAnimationFrame(update);

                    }

                };

                update();

            }

        });

        started = true;

    }

});