
function processConfirm (answer){
    let result = '';
    if (answer === true){
         result += "Excellent. We'll play a nice game of chess.";
        console.log(result);
    } else if (answer === false){
        result += "Maybe Later then";
        console.log(result);
    }
    return result;
}
let answer= confirm('Bạn có muốn thoát game không')
let result = processConfirm (answer);
alert(result);