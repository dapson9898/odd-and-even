function oddEvenChecker(){
        num = Number(digit.value)
        if (Number.isNaN(num)){
            answer.innerText = '"'+digit.value + '" is Not a Number'
        }
        else if (num%2 == 0){
            answer.innerText = num + " is an Even Number"
        }else{
            answer.innerText = num + " is an Odd Number"
        }
    }
    // oddEvenChecker()

    function evenPrinter(){
        num = Number(digit.value)
        answer.innerHTML = `<p> </p>`
        if (Number.isNaN(num)){
            answer.innerText = '"'+digit.value + '" is Not a Number'
        }
        for(var i = 0; i<=num; i+=2){
                answer.innerHTML +=`<p> ${i} </p>`
        }
    }
    function oddPrinter(){
        answer.innerHTML = `<p> </p>`
        num = Number(digit.value)
        if (Number.isNaN(num)){
            answer.innerText = '"'+digit.value + '" is Not a Number'
        }
        for(var i = 1; i<=num; i+=2){
                answer.innerHTML +=`<p> ${i} </p>`
        }
    }