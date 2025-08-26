const openBtn = document.querySelector("#open-btn");
const menuMobile = document.querySelector(".menu-mobile");
const closeBtn = document.querySelector("#close-btn");

openBtn.addEventListener("click",()=>{
    menuMobile.classList.add("ativa");
});

closeBtn.addEventListener("click",()=>{
    menuMobile.classList.remove("ativa");
});