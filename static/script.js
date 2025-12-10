let modal = document.getElementById("modal")
let button = document.getElementById("openmodal")
let closemodal = document.getElementById("closemodal")

button.addEventListener("click", function(){
    modal.style.display = "block"
})
closemodal.addEventListener("click", function(){
    modal.style.display = "none"

})