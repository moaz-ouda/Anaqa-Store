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

const toast = document.createElement("div");
toast.className = "toast";
document.body.appendChild(toast);

let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

document.addEventListener("click", (e) => {
    const favBtn = e.target.closest(".fav-btn");
    if (favBtn) {
        favBtn.classList.toggle("active");
        if (favBtn.classList.contains("active")) {
            showToast("تمت الإضافة إلى المفضلة ♥");
        }
        return;
    }

    const addBtn = e.target.closest(".grid .left a, .dresses a");
    if (!addBtn) return;

    e.preventDefault();
    showToast("تمت الإضافة للسلة ✓");
});


const productsGrid = document.querySelector(".grid .left");
const allProducts = productsGrid.querySelectorAll(".product");
const STEP = 12;
let visibleCount = STEP;

const moreBtn = document.createElement("button");
moreBtn.className = "more-btn";
moreBtn.textContent = "عرض المزيد";
productsGrid.appendChild(moreBtn);

function renderProducts() {
    allProducts.forEach((product, i) => {
        product.classList.toggle("hidden-product", i >= visibleCount);
    });
    if (visibleCount >= allProducts.length) {
        moreBtn.style.display = "none";
    }
}

moreBtn.addEventListener("click", () => {
    visibleCount += STEP;
    renderProducts();
});

renderProducts();

const waBtn = document.createElement("a");
waBtn.className = "whatsapp-float";
waBtn.href = "https://wa.me/972594412011?text=مرحباً، بدي أستفسر عن منتج";
waBtn.target = "_blank";
waBtn.setAttribute("aria-label", "تواصل معنا عبر واتساب");
waBtn.innerHTML = '<i class="fa-brands fa-whatsapp"></i>';
document.body.appendChild(waBtn);