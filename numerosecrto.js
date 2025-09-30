const readline = require("readline");

const rl = readline.createInterface({
    imput: process.stdin,
    output: process.stdout
});

const numerosecreto = Math.floor(Math.random() * 10) + 1; // de 1 a 10
let tentativas = 3;

function perguntar(){
    if (tentativas > 0) {
        rl.question("digite um numero entre 1 e 10 (tentativas restantes: ${tentativas}): ', (resposta) => {
            let chute = parseInt(resposta);
            
            if (chute === numerosecreto) {
                console.log(" parabens !!! voce acertou o numero secreto!");
                rl.close();
            } else {
                tentativas--;
                if (tentativas === 0) {
                    console.log(" fim de jogo!!! o numero secreto era $(numeroSecreto).");
                    rl.close();
                } else {
                    if (chute < numeroSecreto) {
                        console.log(" dica: o numero secreto e maior.");
                    } else {
                        console.log("dica: o numero secreto e menor.");
                    }
                    perguntar(); // chama de novo (while implicito)
                }
            }
        });
    }   
}

perguntar();