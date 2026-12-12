const btn = document.querySelector(".btn-sign");
const submit = document.querySelector(".submit");
const signact = document.querySelector(".sign-in-activity"); 
const form = document.querySelector(".login-form");
// stopPropagation
btn.onclick = ()=>{
    signact .classList.toggle("sign-active") ;
}

form.onclick=(e)=>{e.stopPropagation() ; }

signact . onclick = ()=>{
    signact .classList . remove("sign-active") ;
    
} 
submit. onclick = ()=>{
    signact .classList . remove("sign-active") ;
    
} 