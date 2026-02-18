function calcularpesoxaltura(){

let pesoPessoa = parseFloat(document.getElementById('Peso').value);
let alturaPessoa = parseFloat(document.getElementById('Altura').value);
let alturapessoatotal=alturaPessoa/100;

   if (isNaN(pesoPessoa) || isNaN(alturaPessoa) || alturaPessoa === 0 ||pesoPessoa===0) {
        document.getElementById("pesoCalculado").textContent = "";
        document.getElementById("classificacao").textContent = "";
        return;
    }

//Processamento
let pesoxAltura = pesoPessoa/ (alturapessoatotal*alturapessoatotal)
//calcular sobrepeso,magreza etc
let classificaçao = "";
if (pesoxAltura <18.5){
     classificaçao="Muito Magro"
}
else if (pesoxAltura <25){
    classificaçao="Normal"
}
else if (pesoxAltura <30){
    classificaçao="com SobrePeso"
}
else if (pesoxAltura <35){
    classificaçao="com Obesidade Grau 1"
}
else if (pesoxAltura <40 ){
    classificaçao="com Obesidade Grau 2"
}
else if (pesoxAltura <10000){
    classificaçao="com Obesidade Grau 3"
}

document.getElementById("pesoCalculado").textContent = "Seu IMC é " + pesoxAltura.toFixed(3) ;
document.getElementById("classificaçao").textContent = " Você está " + classificaçao;


}
