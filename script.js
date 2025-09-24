let display = document.querySelector(".display");

function appendValue(text){
    if (display.textContent === "0" || display.textContent === "Error" || display.textContent === "Infinity"){
        display.textContent = text;
        return;
    }
    display.textContent = `${display.textContent} ${text}`;
}


function clearDisplay(){
    display.textContent = "0";
}

function calculate(){
    try {
        display.textContent = eval(display.textContent)
    } catch (error) {
        display.textContent = "Error";
    }

}