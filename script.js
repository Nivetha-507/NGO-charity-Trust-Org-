/* Donation Progress Bar (Simulated) */

let width = 0;

setInterval(() => {
    if (width < 70) {   // stops at 70%
        width++;
        let bar = document.getElementById("progress");
        if (bar) {
            bar.style.width = width + "%";
        }
    }
}, 50);


/* Impact Statistics Animation */

function animate(id, target) {
    let count = 0;

    let interval = setInterval(() => {
        count++;

        let element = document.getElementById(id);
        if (element) {
            element.innerText = count;
        }

        if (count >= target) {
            clearInterval(interval);
        }
    }, 20);
}

animate("donations", 500);
animate("volunteers", 120);
animate("families", 300);


/* Testimonials Carousel */

let testimonials = [
    '"This foundation truly changes lives."',
    '"I am proud to support this NGO."',
    '"Their impact on communities is amazing."'
];

let index = 0;

setInterval(() => {
    index = (index + 1) % testimonials.length;

    let text = document.getElementById("testimonial-text");
    if (text) {
        text.innerText = testimonials[index];
    }
}, 2000);
/* PAGE TRANSITION ON CLICK */

document.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function (e) {

        let target = this.getAttribute("href");

        if (target && target.endsWith(".html")) {

            e.preventDefault();

            document.body.style.opacity = 0;

            setTimeout(() => {
                window.location.href = target;
            }, 400);
        }
    });

});