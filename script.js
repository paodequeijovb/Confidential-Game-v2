// SENHA

const CORRECT_PASSWORD = "09012010";

// LOGIN

function createAccount() {

    const password =
        document.getElementById("password").value;

    const error =
        document.getElementById("error");

    if(password !== CORRECT_PASSWORD){

        error.textContent =
        "Senha incorreta.";

        return;
    }

    document
        .getElementById("login-screen")
        .classList.add("hidden");

    document
        .getElementById("game-screen")
        .classList.remove("hidden");
}

// BOTÃO VERMELHO

function startGame(){

    document
        .getElementById("game-screen")
        .classList.add("hidden");

    document
        .getElementById("loading-screen")
        .classList.remove("hidden");

    const messages = [
        "Carregando personagens...",
        "Carregando mundo...",
        "Carregando texturas...",
        "Preparando missões...",
        "Quase pronto..."
    ];

    let progress = 0;
    let msgIndex = 0;

    const progressBar =
        document.getElementById("progress");

    const loadingText =
        document.getElementById("loadingText");

    const interval = setInterval(() => {

        progress += 2;

        progressBar.style.width =
        progress + "%";

        if(progress % 20 === 0 &&
           msgIndex < messages.length){

            loadingText.textContent =
            messages[msgIndex];

            msgIndex++;
        }

        if(progress >= 100){

            clearInterval(interval);

            document
                .getElementById("loading-screen")
                .classList.add("hidden");

            document
                .getElementById("surprise-screen")
                .classList.remove("hidden");

            startLoveEffects();
            calculateDaysTogether();
            playMusic();
        }

    }, 80);
}

// CONTADOR

function calculateDaysTogether(){

    const startDate =
        new Date("2025-09-02");

    const today =
        new Date();

    const diff =
        today - startDate;

    const days =
        Math.floor(
            diff /
            (1000 * 60 * 60 * 24)
        );

    document
        .getElementById("daysCounter")
        .innerHTML =
        `❤️ ${days} dias juntos ❤️`;
}

// MENSAGEM SECRETA

function showSecret(){

    const message =
    document.getElementById(
        "secretMessage"
    );

    message.innerHTML =
    `
    Clara Vitória ❤️<br><br>

    
    significa que encontrou
    todas as memórias que eu
    queria guardar para você.

    Obrigado por cada sorriso,
    cada conversa e cada momento.

    Eu te amo muito mesmo de verdade.
    `;
}

// MÚSICA

function playMusic(){

    const music =
    document.getElementById(
        "bgMusic"
    );

    if(music){

        music.volume = 0.4;

        music.play()
        .catch(() => {
            console.log(
                "Aguardando interação do usuário."
            );
        });
    }
}

// CHUVA DE CORAÇÕES

function createHeart(){

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left =
    Math.random() * 100 + "vw";

    heart.style.fontSize =
    (20 + Math.random() * 25)
    + "px";

    heart.style.animationDuration =
    (4 + Math.random() * 4)
    + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);
}

function startLoveEffects(){

    setInterval(() => {

        createHeart();

    }, 600);
}

// ESTRELAS EXTRA

window.addEventListener(
"load",
() => {

    for(let i = 0; i < 100; i++){

        const star =
        document.createElement("div");

        star.style.position =
        "fixed";

        star.style.width =
        "2px";

        star.style.height =
        "2px";

        star.style.background =
        "white";

        star.style.left =
        Math.random() * 100
        + "vw";

        star.style.top =
        Math.random() * 100
        + "vh";

        star.style.opacity =
        Math.random();

        star.style.pointerEvents =
        "none";

        document.body.appendChild(
            star
        );
    }
});

const photoMessages = {

"foto1.jpg":
"Eu sou sua foto favorita? hihihi ❤️",

"foto2.jpg":
"Essa e tão especial que virou papel de parede delaa 🌹",

"foto3.jpg":
"Meu primeiro anel que eu usei com vc ✨",

"memoria1.jpg":
"Quando a gente ficava juntos mas vc tinha medo de se soltar ❤️",

"memoria2.jpg":
"Essa print, eu achei ela tão fofa, a gente se fundindo kkkkk ❤️",

"memoria3.jpg":
"Quando eu tinha comprado mine pra gente jogar juntos ❤️",

"memoria4.jpg":
"a Print mais marcante pra mim ❤️",

"memoria5.jpg":
"Sua sedusexyfofa ❤️",

"memoria6.jpg":
"Lembra desse dia que vc queria fazer tipo um porta-lapizeira, achei tão fofa essa print ❤️",

"memoria7.jpg":
"Esse rostinho não sai da minha cabeça, VC É TÃO FOFAAAAA ❤️",

"memoria8.jpg":
"Botei pelo meme, PARECE UMA TRAVESTI KKKKKKKK (e so brincadeira mb, desculpa) ❤️",

"memoria9.jpg":
"Eu tava te elogiando pra caramba e vc ficou fechadinha feliz hihihi ❤️",

"memoria10.jpg":
"Sabia que fui eu quem falou que era pra me desenhar, sou mt inteligente e fofo ❤️",

"memoria11.jpg":
"Achei esse desenho tão marcante, vc me deu de presente dos namorados mês passado, sua fofinha ❤️",

"memoria12.jpg":
"Aqui vc tava parecendo uma princesa dormindo, minha bebezinha, coisa linda do meu coração ❤️"

};

document.addEventListener("click", function(e){

if(e.target.tagName === "IMG"){

    const fileName =
    e.target.src.split("/").pop();

    if(photoMessages[fileName]){

        alert(photoMessages[fileName]);
    }
}

});

function openLetter(){

    const letter =
    document.getElementById("letterPaper");

    letter.classList.toggle("hidden");

    createConfetti();
}

function createConfetti(){

    const emojis = [
        "🎉",
        "✨",
        "🎊",
        "💖",
        "❤️",
        "🌹"
    ];

    for(let i = 0; i < 60; i++){

        const confetti =
        document.createElement("div");

        confetti.classList.add("confetti");

        confetti.innerHTML =
        emojis[Math.floor(
            Math.random() * emojis.length
        )];

        confetti.style.left =
        Math.random() * 100 + "vw";

        confetti.style.animationDuration =
        (2 + Math.random() * 2) + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {

            confetti.remove();

        }, 4000);
    }
}

function revealSecretPhotos(){

const photos =
document.getElementById(
    "secretPhotos"
);

photos.classList.remove(
    "hidden"
);

createConfetti();

}