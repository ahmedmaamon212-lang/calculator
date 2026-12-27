
function doMath() {
    let user_input_as_array = document.querySelector(".screen").innerHTML.trim().split("");  
    let operator;
    let operatorIndex;
    let firstNumber = "";
    let secondNumber = "";
    let result = 0;

   for (let index = 0; index < user_input_as_array.length; index++) {
        if (isNaN(user_input_as_array[index]) ) {
             operator = user_input_as_array[index];          
             operatorIndex = index;
        }
        
   }

   for (let index = 0; index < operatorIndex; index++) {
        firstNumber += user_input_as_array[index];
   }

   for (let index = operatorIndex+1; index < user_input_as_array.length; index++) {
        secondNumber += user_input_as_array[index];
   }


   let firstNumberAsNumber = Number(firstNumber);
   let secondNumberAsNumber = Number(secondNumber);



   if (operator === "+") {
        result = firstNumberAsNumber + secondNumberAsNumber;
   }else if (operator === "-") {
        result = firstNumberAsNumber - secondNumberAsNumber;
   }else if (operator === "*") {
        result = firstNumberAsNumber * secondNumberAsNumber;
   }else if (operator === "/") {
        result = firstNumberAsNumber / secondNumberAsNumber;
   }


   document.querySelector(".screen").innerHTML = result;




   /*console.log(user_input_as_array);
   console.log(operator);
   console.log(operatorIndex);
   console.log(firstNumber);
   console.log(secondNumber);
   console.log(firstNumberAsNumber);
   console.log(result); */
}






function doMathOrAppendDivide() {
    let user_input_as_array = document.querySelector(".screen").innerHTML.trim().split("");
    
    if (user_input_as_array.indexOf("+") !== -1 || user_input_as_array.indexOf("-") !== -1 ||
     user_input_as_array.indexOf("*") !== -1 || user_input_as_array.indexOf("/") !== -1) {
        doMath();
    } else {
        document.querySelector(".screen").append("/");
    }
}


function doMathOrAppendTimes() {
    let user_input_as_array = document.querySelector(".screen").innerHTML.trim().split("");
    
    if (user_input_as_array.indexOf("+") !== -1 || user_input_as_array.indexOf("-") !== -1 ||
     user_input_as_array.indexOf("*") !== -1 || user_input_as_array.indexOf("/") !== -1) {
        doMath();
    } else {
        document.querySelector(".screen").append("*");
    }
}




function doMathOrAppendPlus() {
    let user_input_as_array = document.querySelector(".screen").innerHTML.trim().split("");
    
    if (user_input_as_array.indexOf("+") !== -1 || user_input_as_array.indexOf("-") !== -1 ||
     user_input_as_array.indexOf("*") !== -1 || user_input_as_array.indexOf("/") !== -1) {
        doMath();
    } else {
        document.querySelector(".screen").append("+");
    }
}

function doMathOrAppendMinus() {
    let user_input_as_array = document.querySelector(".screen").innerHTML.trim().split("");
    
    if (user_input_as_array.indexOf("+") !== -1 || user_input_as_array.indexOf("-") !== -1 ||
     user_input_as_array.indexOf("*") !== -1 || user_input_as_array.indexOf("/") !== -1) {
        doMath();
    } else {
        document.querySelector(".screen").append("-");
    }
}












