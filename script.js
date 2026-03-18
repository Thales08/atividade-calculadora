function adicionar(valor){
    document.getElementById("display").value += valor;
}

function limpar(){
    document.getElementById("display").value = "";
}

function apagar(){
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}

function calcular(callback){
    let display = document.getElementById("display");
    try{
        display.value = callback(display.value);
    }catch{
        display.value = "Erro";
    }
}

function calcularExpressao(expressao){
    return eval(expressao);
}
