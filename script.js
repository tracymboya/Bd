
const photos = {
    j1: "images/j1.jpeg",
    j2: "images/j2.jpeg",
    j3: "images/j3.jpeg",
    j4: "images/j4.jpeg",
    j5: "images/j5.jpeg",
    j6: "images/j6.jpeg",
    j7: "images/j7.jpeg",
    j8: "images/j8.jpeg",
    j9: "images/j9.jpeg",
    j10: "images/j10.jpeg",
    j11: "images/j11.jpeg",
    j12: "images/j12.jpeg",
    j13: "images/j13.jpeg",
    j14: "images/j14.jpeg"
};

const pages = [

    `
    <div class="center-page" style="position:relative">
        <p class="cover-tag">THE SPECIAL BIRTHDAY EDITION · 2026</p>
        <h1 class="cover-title">
            THE JUNE
            <span>diaries ♡</span>
        </h1>
        <img src="${photos.j3}" class="photo photo-cover" alt="June on the balcony">
        <p class="cover-tag">A GIRL, A THOUSAND LITTLE STORIES</p>
        <p class="photo-caption">Made especially for you, June ♡</p>
        <span class="sticker one">୨୧</span>
        <span class="sticker two">♡</span>
        <span class="sticker three">✧</span>
    </div>
    `,


    `
    <p class="page-kicker">THE GIRL OF THE DAY</p>
    <h2>Meet the girl behind the <em>magic.</em></h2>
    <img src="${photos.j1}" class="photo photo-rounded" alt="June at sunset">
    <p class="photo-caption">A little sunshine, a little sparkle, a whole lot of June.</p>
    `,

   
    `
    <p class="page-kicker">THE BEAUTY EDIT</p>
    <h2>Pretty has a <em>name.</em></h2>
    <img src="${photos.j2}" class="photo photo-circle" alt="June looking beautiful">
    <p class="quote">Face card.</p>
    <p> The birthday girl understood the assignment</p>
    `,

  
    `
    <p class="page-kicker">CAMPUS CHRONICLES</p>
    <h2>Fanta Days, <em>good days.</em></h2>
    <img src="${photos.j4}" class="photo photo-polaroid" alt="June at Fanta Days" style="margin:auto;transform:rotate(-4deg)">
    <p class="photo-caption">Skizia Utamu wa Fanta! 🍊</p>
    <p>One of those fun days,this deserved a spot at archives.</p>
    `,

   
`
<p class="page-kicker">THE STYLE FILES</p>
<h2>Girls.</h2>

<img src="images/j5.jpeg" class="photo photo-fit-j5" alt="Our OOTD together">

<p class="quote">We didn't come to play.</p>

<p>♡</p>
`,

`
<p class="page-kicker"> OUR CAMPUS ERA</p>
<h2>The rooftop <em>chronicles.</em></h2>

<img src="${photos.j6}" class="photo photo-fit-j6">

<p class="photo-caption">Our unofficial favourite location ♡</p>

<p>Random and beautiful conversations .</p>
`,
   
    `
    <p class="page-kicker">LITTLE ADVENTURES</p>
    <h2>Chasing waterfalls.</h2>
    <div class="memory-layout">
        <img src="${photos.j7}" class="photo photo-polaroid" >
        <img src="${photos.j8}" class="photo photo-polaroid">
    </div>
    <p class="photo-caption">The adventure & the outfit check 🎀</p>
    <p>From getting our outfits ready to actually making the trip. Another little adventure added to our collection.</p>
    `,

  
    `
    <p class="page-kicker">THE NIGHT DIARIES</p>
    <h2>Friday nights & <em>freedom.</em></h2>
    <img src="${photos.j9}" class="photo photo-landscape" >
    <p class="photo-caption">Our little night time adventures.</p>
    <p>Friday nights, bicycle rides and the birthday girl behind the camera.</p>
    `,

    
    `
    <p class="page-kicker">0NO SERIOUS BUSINESS</p>
    <h2>Losing <em>composure.</em></h2>
    <img src="${photos.j10}" class="photo photo-rounded" >
    <p class="quote">Pretty girls.</p>
    <p>Unserious togethery.</p>
    `,

    
    `
    <p class="page-kicker">THE GIRLS' DIARIES</p>
    <h2>Showing up for <em>our people.</em></h2>
    <div class="memory-layout">
        <img src="${photos.j11}" class="photo photo-polaroid" alt="Claudia's performance">
        <img src="${photos.j14}" class="photo photo-polaroid" alt="June preparing Claudia">
    </div>
    <p class="photo-caption">Mustard Seed Game Night ♡</p>
    <p>Watching Claudia perform, capturing the moment and June helping her get ready behind the scenes. The memories behind the memories.</p>
    `,

    
    `
    <p class="page-kicker">MORE STORIES TO TELL</p>
    <h2>Hair days & <em>new faces.</em></h2>
    <div class="memory-layout">
        <img src="${photos.j12}" class="photo photo-polaroid" alt="Our hairstyles">
        <img src="${photos.j13}" class="photo photo-polaroid" alt="Night bicycle ride with friends">
    </div>
    <p class="photo-caption">7 PM bicycle diaries 🚲</p>
    <p>Showing off our hairstyles on the way to Fanta Days, then another night ride with June, Claudia and the introduction to Liz. Life was happening!</p>
    `,

    
    `
    <div class="center-page">
        <p class="page-kicker">A LITTLE NOTE </p>
        <h2>To my lovely <em>June...</em></h2>
        <div class="letter">
            <p>
                Happy Birthday, June! ♡
                <br><br>
                I'm genuinely grateful that school brought us together.
                From going to class, studying, cooking and all our
                random stories to clubbing, bicycle rides and rooftop
                moments, we've made some pretty beautiful memories.
                <br><br>
                You're such a nice friend ,nakupenda❤️
                <br><br>
                
                Here's to more adventures, more memories and
                many more stories together.
                <br><br>
                Happy Birthday once again! 🎀
            </p>
        </div>
        <p class="photo-caption">♡</p>
    </div>
    `
];

// Build the magazine pages
const book = document.getElementById("book");
const totalPages = pages.length;

pages.forEach((content, index) => {
    const page = document.createElement("article");
    page.className = "page";
    page.innerHTML = `
        ${content}
        <span class="page-number">${String(index + 1).padStart(2, "0")}</span>
    `;
    book.appendChild(page);
});

const allPages = document.querySelectorAll(".page");

let currentPage = 0;
let isAnimating = false;

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNumber = document.getElementById("pageNumber");
const progress = document.getElementById("progress");

function updateControls() {
    pageNumber.textContent =
        `${String(currentPage + 1).padStart(2, "0")} / ${totalPages}`;

    progress.style.width =
        `${((currentPage + 1) / totalPages) * 100}%`;

    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === totalPages - 1;
}

function goToPage(nextPage) {
    if (isAnimating) return;

    if (nextPage < 0 || nextPage >= totalPages) return;

    if (nextPage === currentPage) return;

    isAnimating = true;

    const oldPage = allPages[currentPage];
    const newPage = allPages[nextPage];

    oldPage.classList.remove("active");
    oldPage.classList.add("turning-out");

    newPage.classList.add("active", "turning-in");

    currentPage = nextPage;
    updateControls();

    setTimeout(() => {
        oldPage.classList.remove("turning-out");
        newPage.classList.remove("turning-in");
        isAnimating = false;
    }, 760);
}

nextBtn.addEventListener("click", () => {
    goToPage(currentPage + 1);
});

prevBtn.addEventListener("click", () => {
    goToPage(currentPage - 1);
});

// Keyboard navigation
document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
        goToPage(currentPage + 1);
    }

    if (event.key === "ArrowLeft") {
        goToPage(currentPage - 1);
    }
});

// Swipe navigation on phones
let touchStartX = 0;

book.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

book.addEventListener("touchend", (event) => {
    const touchEndX = event.changedTouches[0].screenX;
    const distance = touchEndX - touchStartX;

    if (Math.abs(distance) > 60) {
        if (distance < 0) {
            goToPage(currentPage + 1);
        } else {
            goToPage(currentPage - 1);
        }
    }
}, { passive: true });

// Start on the cover
allPages[0].classList.add("active");
updateControls();

// Floating hearts
function createHeart() {
    const heart = document.createElement("span");
    heart.textContent = Math.random() > 0.5 ? "♡" : "✧";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = (12 + Math.random() * 15) + "px";
    heart.style.color = "#d77e9e";
    heart.style.opacity = "0.65";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "5";
    heart.style.transition = "transform 6s linear, opacity 6s linear";

    document.body.appendChild(heart);

    requestAnimationFrame(() => {
        heart.style.transform =
            `translateY(-${window.innerHeight + 80}px) rotate(30deg)`;
        heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 6100);
}

setInterval(createHeart, 1100);
