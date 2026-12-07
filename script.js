const sidebar = document.getElementById("aside")
const menu = document.getElementById("menuBtn")
const close = document.getElementById("closeBtn")
let theme  = document.getElementById("themeBtn")

menu.addEventListener("click", ()=>{
    sidebar.style.left = "0"

})

close.addEventListener("click", ()=>{
    sidebar.style.left = "-260px"

})

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeBtn.innerHTML = isDark
        ? '<span class="material-symbols-outlined">dark_mode</span>'
        : '<span class="material-symbols-outlined">light_mode</span>';

});