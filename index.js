let opret = document.getElementById("opret")
let result = document.getElementById("result")
let button = document.querySelectorAll("button")
let output = document.getElementById("output")
let clear = document.getElementsByClassName("clear")
let buttons = document.getElementById("buttons")




buttons.addEventListener('click', e => {
    if (e.target.nodeName == "BUTTON") {

        switch (e.target.textContent) {
            case "C":
                fclear();
                break;
            case "=":
                fresult();
                break;
            case "DEL":
                fdelete();
                break;
            default:
                addValue(e.target.textContent)
                removeResult()
        

        }
        
    }
})




function fclear() {
    opret.value = "";
    result.textContent = ""
}

function fresult() {
    result.textContent = eval(opret.value)



}

function fdelete() {
    let content = opret.value;
    opret.value = content.substring(0, content.length - 1);
    result.textContent = ""
}

function addValue(value1) {
    opret.value += value1
}

function removeResult() {
    if (result.textContent != "") {
        fclear()



    }
}
 opret.addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9+\-*/.]/g, "");
    

    
  });