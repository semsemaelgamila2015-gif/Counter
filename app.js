const btndecrease = document.querySelector(".decrease") ;
const btnreset = document.querySelector(".reset") ;
const btnincrease = document.querySelector(".increase") ;
const value = document.querySelector("#value") ;


let content = 0;

btnincrease.addEventListener("click" , function(){
    content++;
    value.textContent=content;

    if(content > 0){
        value.style.color = "green"
    }
})
btnreset.addEventListener("click" , function(){
    content=0;
    value.textContent=content;
     if(content == 0){
        value.style.color = "black"
    }
})
btndecrease.addEventListener("click" , function(){
    content--;
    value.textContent=content;
    if(content < 0){
        value.style.color = "red"
    }
})