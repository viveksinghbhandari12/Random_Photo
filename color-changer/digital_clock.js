const div=document.querySelector(".div");


setInterval( function(){
    const date=new Date();
    div.innerHTML=date.toLocaleTimeString();
},2000);

