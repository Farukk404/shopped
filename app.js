const wraper = document.querySelector(".sliderwraper")
const menuitem = document.querySelectorAll(".menuitem")

menuitem.forEach((item,index)=>{
    item.addEventListener("click", () => {
        wraper.style.transform = `translatex(${-100 * index}vw)`;

    });
});