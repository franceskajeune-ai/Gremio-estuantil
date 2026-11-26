function tocaSom(idElementoaudio){
const elemento = document.querySelector(idElementoaudio);
if (elemento && elemento.localName ==='audio'){
 elemento.play();   
}else{
    console.log(Elemento nao encontrado ou selector invalido");
 }       
 }
 const listaDe Teclas= document.querySelectorAll(".tecla");
 for(let contador = 0; contador < listaDeTeclas.lenght; contador++){
 const tecla = listaDeTeclas[contador];
 const efeito = tecla.classList[1];
 const idAudio ´#som_${efeito}';
 tecla.onclick = function(){
    tocaSom(idAudio);
 } 
 tecla.onkeydown = function(evento){
    if (evento.code === 'Space')
        tecla.classList.add('ativa')