// importaçao do modulo que permite a leitura de dados no console
const readline = require("readline");

// configuraçao para entrada/saida de dados no console
const rl = readline.createinterface({
    input: process.stdin,
    output: process.stdout
})

//dados cadastrados para login
const usuariocorreto = "kaue"
const senhacorreta = "123456"

//variavel que permite o controle de tentativas
as = 3;

//funçao para entradas de dados
function tentarlogin() {
    rl.question("digite o usuario: "),(usuariodigitado) => }
    rl.question("digite a senha; ", (senhadigitada) => {

        if (usuariodigitado === usuariocorreto && senhadigitada === senhacorreta) {
            console.log(" acesso permitido !");
            rl.close();
        } else {
            tentativas--;
            if(tentativas > 0) {
                console.log(" usuario ou senha incorretos! restam ${tentativas} tentativas(s).")
                tentarlogin();
            } else {
                console.log(" acesso bloqueado! voce excedeu o numero de tentativas.");
                rl.close();
            }
        }
    });
    ;