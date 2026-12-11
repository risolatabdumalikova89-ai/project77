
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkNumber() {
    let guess = Number(document.getElementById("guess").value);
    let message = document.getElementById("message");

    if (!guess || guess < 1 || guess > 100) {
        message.innerText = "1 dan 100 gacha son kiriting!";
        return;
    }

    attempts++;

    document.getElementById("count").innerText = attempts;

    if (guess > randomNumber) {
        message.innerText = "📉 Kichikroq son kiriting!";
    } 
    else if (guess < randomNumber) {
        message.innerText = "📈 Kattaroq son kiriting!";
    } 
    else {
        message.innerText = "🎉 Tabriklayman! Sonni topdingiz!";
    }

    document.getElementById("guess").value = "";
}

function restartGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("count").innerText = 0;
    document.getElementById("message").innerText = "Omad! 😊";
    document.getElementById("guess").value = "";
}
