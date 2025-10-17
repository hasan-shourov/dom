console.log("hello from js")

/* 
Algorithm for this project (card)
-----------------------------
1) take the button for click event
2) get the input value 
3) Display the amount taken from input with proper calculation 
4) Minus the donating balance from ur main/actual balance 

*/

/* document.getElementById('fst-crd-btn').addEventListener('click',function(){
    const inputValue = parseFloat(document.getElementById('donate-input-1').value);
    let dispValue =parseFloat( document.getElementById('crd-1-blnce').innerText);
    
    
    dispValue = dispValue + inputValue;    
    document.getElementById('crd-1-blnce').innerText = dispValue;

}) */

    eventHandler('fst-crd-btn')
    eventHandler('scnd-crd-btn')
    eventHandler('thrd-crd-btn')



    // enable and disable donate and history transaction content

  