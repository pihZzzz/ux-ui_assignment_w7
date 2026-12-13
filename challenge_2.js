function reverse (array){
    for(let i = 0; i < array.length/2; i++)
    {
        let temp = array[i];
        array[i] = array[array.length - 1 - i];
        array[array.length - 1 - i] = temp;
    }
}

let arr = [14,15,16,20];

reverse(arr);
console.log(arr);