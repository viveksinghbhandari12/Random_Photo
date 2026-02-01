const btn = document.querySelectorAll(".button");
console.log(btn);
const body = document.querySelector("body");

btn.forEach( function(button){
    button.addEventListener('click',function(e){
        console.log(e.target);
        if(e.target.id==="red"){
            body.style.backgroundColor=e.target.id;
        }
        if(e.target.id==="pink"){
            body.style.backgroundColor=e.target.id;
        }
        if(e.target.id==="blue"){
            body.style.backgroundColor=e.target.id;
        }
        if(e.target.id==="green"){
            body.style.backgroundColor=e.target.id;
        }
    })
})

