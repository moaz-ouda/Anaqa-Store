const btn_chev = document.querySelector(".chevron");

btn_chev.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
});

window.onscroll = () => {
    if (window.scrollY >= 5) {
        btn_chev.classList.add("active");
    } else {
        btn_chev.classList.remove("active");
    }
};

const items = document.querySelectorAll(".faq-item");

items.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");

        
        items.forEach((other) => {
            other.classList.remove("open");
            other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
            other.querySelector(".faq-answer").style.maxHeight = null;
        });

        
        if (!isOpen) {
            item.classList.add("open");
            question.setAttribute("aria-expanded", "true");
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});


const waBtn = document.createElement("a");
waBtn.className = "whatsapp-float";
waBtn.href = "https://wa.me/972594412011?text=مرحباً، بدي أستفسر عن منتج";
waBtn.target = "_blank";
waBtn.setAttribute("aria-label", "تواصل معنا عبر واتساب");
waBtn.innerHTML = '<i class="fa-brands fa-whatsapp"></i>';
document.body.appendChild(waBtn);