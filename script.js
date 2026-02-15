let content = document.getElementById("text")
let pinkcolor = document.getElementById("pink")
let darkcolor = document.getElementById("dark")
let whitecolor = document.getElementById("white")
let greencolor = document.getElementById("green")

pinkcolor.addEventListener("click",function(){
    document.body.style.backgroundColor ="pink" 
    content.style.color="black" 
    
})
darkcolor.addEventListener("click",function(){
    document.body.style.backgroundColor ="black"
    content.style.color="white" 
    
})
whitecolor.addEventListener("click",function(){
    document.body.style.backgroundColor ="white" 
    content.style.color="black" 
    
})
greencolor.addEventListener("click",function(){
    document.body.style.backgroundColor ="green" 
    content.style.color="red" 
    
})
