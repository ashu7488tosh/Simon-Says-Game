let div=document.querySelector("div");
let ul=document.querySelector("ul");
let lis=document.querySelectorAll("li");

div.addEventListener("click",function(){
    alert("div wasv clicked.");
});

ul.addEventListener("click",function(){
    alert("ul was clicked.");
});

for(li of lis){
    li.addEventListener("click",function(){
        alert("li was clicked.");
    });
}