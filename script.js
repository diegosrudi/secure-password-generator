const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];


let butGenerate = document.getElementById("generate-btn");
let passwordOne = document.getElementById("pass-el-1");
let passwordTwo = document.getElementById("pass-el-2");

function generatePassword() {
    let password1 = "";
    let password2 = "";
    for (let i = 0; i < 15; i++) {
        let random = Math.floor(Math.random() * (characters.length));
        password1 += characters[random]
        passwordOne.textContent = password1;
    }
    for (let i = 0; i < 15; i++) {
        let random = Math.floor(Math.random() * (characters.length));
        password2 += characters[random]
        passwordTwo.textContent = password2;
    }

}

function copyPassword(text) {
    navigator.clipboard.writeText(text)
    alert("texto copiado")
}