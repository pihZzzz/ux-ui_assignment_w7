function rectangle (width, height) 
{
    let rectangleString = '';

    if(width > 0 && height > 0) 
    {
        for(let i = 0; i < width; i++) 
        {
            for(let j = 0; j < height; j++) 
            {
                rectangleString += '*';
            }
            rectangleString += '\n';
        }
    }else
    
    rectangleString += "Nothing";
    
    return rectangleString;
}

const result1 = rectangle(3,4);

const result2 = rectangle(5,2);

const result3 = rectangle(5,-2);

console.log(result1);
console.log(result2);
console.log(result3);