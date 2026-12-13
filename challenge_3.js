const array = [85,90,78,92];
const array2 = [10,20,30];
const array3 = [];


function average(arr) {
    let result = 0;
    for(var i in arr) result += arr[i];
    if(result == 0) return result; 
    return result / arr.length;
}

const res = average(array);
const res2 = average(array2);
const res3 = average(array3);
console.log('Case 1 : ' + res);
console.log('Case 2 : ' + res2);
console.log('Case 3 : ' + res3);
// console.log(typeof(array));