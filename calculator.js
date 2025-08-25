const input = document.getElementById('inputBox');
const buttons = document.querySelectorAll('button');

let str = "";

for(let i=0; i<buttons.length; i++){
    let buttonElement = buttons?.[i];
    buttonElement.addEventListener('click', (e) => {
        let innerHTML = e.target.innerHTML;
        if(innerHTML === "AC"){
            str = "";
            input.value = str;
        } else if(innerHTML === "DEL"){
            str = str.substring(0, str.length-1);
            input.value = str;
        } else if(innerHTML === "="){
            str = eval(str);
            input.value = str;
        } else{
            str += e.target.innerHTML;
            input.value = str;
        }
    })
}

console.log(input);
console.log(buttons);