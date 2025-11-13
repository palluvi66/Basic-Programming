function checkPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

checkPrime(11); 
checkPrime(4);

function checkEvenOdd(num) {
    if( num%2===0) {
        return "Even";
    }else{
        return "Odd";
    }
}
checkEvenOdd(10);
checkEvenOdd(7);