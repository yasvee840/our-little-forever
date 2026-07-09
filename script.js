const stars = document.getElementById("stars");

for(let i=0;i<300;i++){

    const star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"%";

    star.style.top=Math.random()*100+"%";

    star.style.animationDelay=Math.random()*4+"s";

    stars.appendChild(star);

}

const begin=document.getElementById("begin");

const intro=document.querySelector(".intro");

const question=document.getElementById("questionPage");

const loadingScreen = document.getElementById("loadingScreen");
const loadingProgress = document.getElementById("loadingProgress");
const loadingText = document.getElementById("loadingText");

begin.onclick = () => {

    intro.style.opacity = "0";
    intro.style.pointerEvents = "none";

    loadingScreen.classList.add("show");

    let progress = 0;

    const messages = [
        "Collecting smiles ❤️",
        "Finding our favourite memories 📸",
        "Almost ready..."
    ];

    let messageIndex = 0;

    const interval = setInterval(() => {

        progress += 2;

        loadingProgress.style.width = progress + "%";

        if(progress === 35){

            loadingText.innerHTML = messages[1];

        }

        if(progress === 70){

            loadingText.innerHTML = messages[2];

        }

        if(progress >= 100){

            clearInterval(interval);

            loadingScreen.classList.remove("show");

            question.classList.add("show");

        }

    },40);

}
const noBtn = document.getElementById("noBtn");

const funnyTexts = [
    "💔 No",
    "😂 Nice Try",
    "🙈 Nope",
    "😜 Impossible",
    "❤️ Not Today",
    "🤣 Catch Me",
    "💖 Never"
];

let textIndex = 0;

noBtn.addEventListener("mouseover", moveButton);

noBtn.addEventListener("touchstart", function(e){
    e.preventDefault();
    moveButton();
});

function moveButton(){

    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";

    textIndex++;

    if(textIndex >= funnyTexts.length){
        textIndex = 0;
    }

    noBtn.innerHTML = funnyTexts[textIndex];

}
const yesBtn = document.getElementById("yesBtn");
const pinPage = document.getElementById("pinPage");
const pinMessage = document.getElementById("pinMessage");
const storyPage = document.getElementById("storyPage");

const poemText = document.getElementById("poemText");
const storyTitle = document.getElementById("storyTitle");
const storySubtitle = document.getElementById("storySubtitle");

const nextStory = document.getElementById("nextStory");
const galleryPage = document.getElementById("galleryPage");
const toLetter = document.getElementById("toLetter");

const lettersPage = document.getElementById("lettersPage");

const finalPage = document.getElementById("finalPage");
const toFinal = document.getElementById("toFinal");

yesBtn.addEventListener("click",()=>{

    question.classList.remove("show");

    setTimeout(()=>{

        pinPage.classList.add("show");

    },700);

});

/* ===========================
   PIN KEYPAD
=========================== */

let enteredPin = "";

const keys = document.querySelectorAll(".key");

const dots = document.querySelectorAll(".dot");

keys.forEach(key => {

    key.addEventListener("click", () => {

        const value = key.innerText;

        // Delete button
        if(value === "⌫"){

            enteredPin = enteredPin.slice(0,-1);

            updateDots();

            return;

        }

        // Heart button
        if(value === "❤️"){

            checkPin();

            return;

        }

        // Maximum 4 digits
        if(enteredPin.length < 4){

            enteredPin += value;

            updateDots();

        }

        // Automatically check after 4 digits
        if(enteredPin.length === 4){

            setTimeout(checkPin,300);

        }

    });

});
function updateDots(){

    dots.forEach(dot=>dot.classList.remove("active"));

    for(let i=0;i<enteredPin.length;i++){

        dots[i].classList.add("active");

    }

}
function checkPin(){

    if(enteredPin==="2825"){

        pinPage.classList.remove("show");

        enteredPin = "";

        updateDots();

        setTimeout(()=>{

            storyPage.classList.add("show");

            typePoem();

        },700);

    }else{

        pinMessage.textContent = "❌ Wrong PIN";

        enteredPin = "";

        updateDots();

    }

}
const poemTitles = [
    "You",
    "Greater Than Lucky"
];

const poemSubtitles = [
    "(Inspired)",
    "(Inspired)"
];
const poems = [

`How beautiful it was that you reminded me of no one.

No borrowed laughter.
No familiar chatter.

You arrived in my life untouched by comparison,
a language my heart had never spoken before.

You were entirely your own,
and entirely mine to discover.

How tragic it is now
that everything reminds me of you.

The wind carries your whisper.

The moon borrows your softness.

Even silence reflects the outline of your absence.

Songs I never shared with you
still sound as though they were written about us.

Rooms I walk into
feel as though they are waiting
for your presence to complete them.

And now...

everywhere I look,

there you are.

How beautiful that love works this way—

first making someone incomparable,

and then making them irreplaceable.

You...

Unlike anyone I had ever known.

Always you.`,

`In English I say,

I am lucky to have you.

But in poetry we say...

Out of all the people this world has created,

with all the roads I could have taken,

and all the lives I could have lived,

some impossible miracle of timing

allowed my story to cross paths with yours.

And if I spend the rest of my life

searching for a word greater than lucky,

I still don't think it would be enough

to explain what you are to me.`

];

let currentPoem = 0;

function typePoem(){
    nextStory.style.display = "none";

    let i = 0;
storyTitle.textContent = poemTitles[currentPoem];
storySubtitle.textContent = poemSubtitles[currentPoem];
    poemText.textContent = "";

    const typing = setInterval(() => {

     poemText.textContent += poems[currentPoem][i];  

        i++;

      if(i >= poems[currentPoem].length){

    clearInterval(typing);

    nextStory.style.display = "inline-block";

}  

    },15);


}
nextStory.onclick = () => {

    currentPoem++;

    if(currentPoem < poems.length){

        typePoem();

    }else{

    storyPage.classList.remove("show");


galleryPage.classList.add("show");


    }


};
const firstLetter = `I met you in the most random way possible and I had no idea that it would all turn to love.

We've fought, made up...

fought again...

made up again...

but I still believe it's love that keeps us together.

That's something I truly appreciate.

I'll keep working on showing you that every single day. 😙❤️

We don't have many pictures together yet...

Let's change that.

Let's fill this website with memories as we create them together. ❤️`;
const secondLetter = `You're my person.

I'll always love you.

PS:

I'm sorry for ruining the other gifts. 😔

I'll make it up to you.

More than anything,

I want to see you happy.

I want to see you successful.

Watching you become everything you've dreamed of becoming

would be enough to make every single day worth it.

I love you,

always.

❤️
— Yasmin`;
document.getElementById("letterOne").textContent = firstLetter;

document.getElementById("letterTwo").textContent = secondLetter;

toLetter.onclick = () => {

    galleryPage.classList.remove("show");

    lettersPage.classList.add("show");

};

toFinal.onclick = () => {

    lettersPage.classList.remove("show");

    finalPage.classList.add("show");


};
function updateCounter(){

    const startDate = new Date("2025-10-28T00:00:00");

    const now = new Date();

    const difference = now - startDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60))
        / 1000
    );

    document.getElementById("counter").innerHTML =

        `${days} Days ❤️<br>
         ${hours} Hours ❤️<br>
         ${minutes} Minutes ❤️<br>
         ${seconds} Seconds`;

}

setInterval(updateCounter,1000);

updateCounter();