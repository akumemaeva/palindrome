const userInput = document.getElementById("text-input");
const btn = document.getElementById("check-btn");
const output = document.getElementById("result");


function checkPalindrome() {
    if (userInput.value == "") {
        return alert("Please input a value");
    }

    const processedStr = userInput.value.replace(/[\W_]/g, "").toLowerCase();
    let isPalindrome = true;

    for (let i = 0; i < Math.floor(processedStr.length / 2); i++) {
       if (processedStr[i] !== processedStr[processedStr.length - 1 - i]) {
        isPalindrome = false;
        break;
       }
    }

    if (isPalindrome) {
        output.innerHTML= `${userInput.value} is a palindrome`;
    } else{
        output.innerHTML= `${userInput.value} is not a palindrome`;

    }
    
}

btn.addEventListener("click", checkPalindrome)