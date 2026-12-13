const text = "hello world";
const char = 'o';

const text2 = "aaa bbb a";
const char2 = 'a';

const text3 = "abc";
const char3 = 'd';

function countChar (text, char) {
    let count = 0;
    for (const c of text) 
    {
        if(c === char) count++;
    }
    return count;
}

const res = countChar(text, char);
const res2 = countChar(text2, char2);
const res3 = countChar(text3, char3);

console.log(res + ' of ' + char + ' in ' + text);
console.log(res2 + ' of ' + char2 + ' in ' + text2);
console.log(res3 + ' of ' + char3 + ' in ' + text3);

