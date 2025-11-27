const arr1 = [1, 2, 3, 4, 5, 6];
const arr2 = [10, 20, 30, 40, 50];
const arr3 = [1, 3, 5, 7, 9]

// Thực thi hàm
sum(arr1);
sum(arr2);
sum(arr3);
// Hàm sum dùng để tính tích lũy 
function sum (array){
    let sum = array.reduce((acc,curr)=>acc+curr,0)
    console.log(sum);
    return;
}

