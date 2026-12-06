

const btn = document.querySelector(".btn-sign");
const submit = document.querySelector(".submit");
const signact = document.querySelector(".sign-in-activity"); 
const form = document.querySelector(".login-form");
// stopPropagation
btn.onclick = function (){
    signact .classList.toggle("sign-active") ;
}

form.onclick=function(e){e.stopPropagation() ; }

signact . onclick = function(){
    signact .classList . remove("sign-active") ;
    
} 
submit. onclick = function(){
    signact .classList . remove("sign-active") ;
    
} 

