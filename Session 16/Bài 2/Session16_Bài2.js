const arr1 = [3, 5, 1, 8, -3, 7, 8];
const arr2 = [7, 12, 6, 9, 20, 56, 89];
const arr3 = [];
const arr4 = [0, 0, 0, 0, 0, 0];


let min1 = minValue (arr1);
console.log(`Min của mảng 1 là: ${min1}`)

let min2 = minValue (arr2);
console.log(`Min của mảng 2 là: ${min2}`)

let min3 = minValue (arr3);
console.log(`Min của mảng 3 là: ${min3}`)

let min4 = minValue (arr4);
console.log(`Min của mảng 4 là: ${min4}`)


function minValue (array){
    if(!Array.isArray(array)){
        console.log('Dữ liệu không hợp lệ')
        return;
    }  if (array.length === 0 ){
        console.log('Đây là mảng rỗng')
        return;
    }
    let min = Infinity;
    for (let i =0; i <= array.length-1 ; i++){
        if (min >array[i]){
            min = array[i];
        }  
    }
    return min;
}           