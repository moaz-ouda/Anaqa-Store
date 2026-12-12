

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

const btn_chev = document.querySelector(".chevron");    

btn_chev.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

window.onscroll = ()=>{
    if (window.scrollY >= 5) {
        btn_chev.classList.add("active");
    } else {
        btn_chev.classList.remove("active");
    }
}

const waBtn = document.createElement("a");
waBtn.className = "whatsapp-float";
waBtn.href = "https://wa.me/972594412011?text=مرحباً، بدي أستفسر عن منتج";
waBtn.target = "_blank";
waBtn.setAttribute("aria-label", "تواصل معنا عبر واتساب");
waBtn.innerHTML = '<i class="fa-brands fa-whatsapp"></i>';
document.body.appendChild(waBtn);