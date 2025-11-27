let inputUser = prompt("Nhập vào một số nguyên bất kỳ");



alert(isEven(inputUser));


function isEven (inputUser){
    if (inputUser % 2 === 0){
        return true;
    } else{
        return false;
    }
}