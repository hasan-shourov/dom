



function eventHandler(id){
    document.getElementById(id).addEventListener('click',function(){
        
        if(id === 'fst-crd-btn'){
            cardHandler('donate-input-1', 'crd-1-blnce')
        }
        else if(id === 'scnd-crd-btn'){
            cardHandler('donate-card-2', 'crd-2-blnce')
        }
        else if(id === 'thrd-crd-btn'){
            cardHandler('donate-card-3','crd-3-blnce')
        }       

})
}



  document.getElementById('donate').addEventListener('click', 
    function(){
        document.getElementById('cards').style.display ='block'
        document.getElementById('transaction').style.display ='none'
    }
)
document.getElementById('history').addEventListener('click', 
    function(){
        document.getElementById('transaction').style.display ='block'
        document.getElementById('cards').style.display ='none'
    }
)
    // document.getElementById('history').addEventListener('click', function(){
    //      document.getElementById('cards').classList.add ='hidden'
    //         document.getElementById('transaction').classList.remove ='hidden'
    // })

    