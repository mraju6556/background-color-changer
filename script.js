const buttons = document.querySelectorAll(".color-btn");
const info = document.getElementById("info");
buttons.forEach(btn =>{ 
    btn.addEventListener("click", () =>{
        const color = btn.getAttribute("data-color");
        document.body.style.backgroundColor = color;
        info.innerText = "Background color set to" + " " + color.toUpperCase();
        if(color === "black"){
            info.style.color = "white";
        } else {
            info.style.color ="black";
        }
});
})