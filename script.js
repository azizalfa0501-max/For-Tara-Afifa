// Typing effect
const text = "I Love You Tara Afifa ❤️";
let i = 0;

function typing() {
    if (i < text.length) {
        document.getElementById("text").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 80);
    }
}
typing();

// Musik
document.getElementById("btn").onclick = () => {
    document.getElementById("music").play();
    alert("mamas sayang adek selamanya ❤️");
};

// Canvas love animation
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];

function Heart(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 5 + 2;
    this.speed = Math.random() * 2 + 1;
}

Heart.prototype.draw = function () {
    ctx.fillStyle = "pink";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
};

Heart.prototype.update = function () {
    this.y -= this.speed;
    this.draw();
};

// Buat love random
function createHearts() {
    for (let i = 0; i < 5; i++) {
        hearts.push(new Heart(Math.random() * canvas.width, canvas.height));
    }
}

// Animasi
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    createHearts();

    hearts.forEach((h, index) => {
        h.update();
        if (h.y < 0) hearts.splice(index, 1);
    });

    requestAnimationFrame(animate);
}

animate();

// Klik muncul love
document.addEventListener("click", (e) => {
    for (let i = 0; i < 10; i++) {
        hearts.push(new Heart(e.clientX, e.clientY));
    }
});