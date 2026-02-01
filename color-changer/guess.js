
const max=100;
const min=1;
const random=Math.floor(Math.random()*(max-min+1)+min);
console.log(random);

let remaining=10;
let previous_gress=[];


const form=document.querySelector("form");
const result=document.querySelector("#result");
const pre = document.querySelector('.pre-guesses');
const rem=document.querySelector(".guesses-remaining");

form.addEventListener('submit',function(e){
    const guessed_no=parseInt(document.querySelector("#guess-no").value);
    e.preventDefault();
if(isNaN(guessed_no)|| guessed_no < 1 || guessed_no >100 ){
 result.innerHTML=`Please enter a valid number `;
 return;
}
if(remaining<=0){
    result.innerHTML=`Game over the number was ${random}`;
    return;
}

previous_gress.push(guessed_no);
 pre.innerHTML = previous_gress.join(", ");

 remaining--;
 rem.innerHTML=remaining;


    if(guessed_no<random){
        result.innerHTML=`NUMBER is too low`;
    }else if(guessed_no>random){
        result.innerHTML=`NUMBER GUESSED IS too high `;
    }
    else{
        result.innerHTML=` 🎉congratulations you won the game`;
        form.removeEventListener("submit", arguments.callee);
    }

  input.value=" ";
})

