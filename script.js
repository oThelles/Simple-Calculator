let display = document.getElementById('display');
let modoResultado = false;

function calcular(){
    let ultimoCaractere = display.textContent[display.textContent.length - 1]
    if (ultimoCaractere === '/' || ultimoCaractere === '*' || ultimoCaractere === '-' || ultimoCaractere === '+'){
        alert('O ultimo caractere não pode ser um operador!');
    };
    if (display.textContent === ''){
        alert('Não tem nenhuma conta no display!');
        return;
    }
    let conta = display.textContent;
    let resultado = eval(conta);
    display.textContent = resultado;
    modoResultado = true;
}

function limparDisplay(){
    display.textContent = '';
    modoResultado = false;
}

function addCaractere(valor){
    if (modoResultado === true){
        display.textContent = '';
        modoResultado = false;
    }
    display.textContent += valor;
}

function apagarUm(){
    if (modoResultado === true){
        display.textContent = '';
    }
    let caracteres = display.textContent
    caracteres = display.textContent.slice(0, caracteres.length - 1);
    display.textContent = caracteres;
}