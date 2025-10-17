




/* function inputValue(id){
  const inputValue = parseFloat(document.getElementById(id).value);
  return inputValue
}
function displayValue(id){
    let dispValue =parseFloat( document.getElementById(id).innerText);
    return dispValue
} */

function cardHandler(inputID, dispID){
    const inputValue = parseFloat(document.getElementById(inputID).value);
    let dispValue =parseFloat( document.getElementById(dispID).innerText);
    
    if(inputValue > 0 && inputValue !== 0){
    dispValue = dispValue + inputValue;  
    
    return document.getElementById(dispID).innerText = dispValue;

    }
    else{
        return alert("give actual amount")
    }
}