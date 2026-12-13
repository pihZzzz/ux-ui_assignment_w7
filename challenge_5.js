const text = "hello world";
const text2 = "this is the best day";
const text3 = "a bb ccc ddddddd e";

function countWords(text) {
    let count = 0;
    for (const c of text) {
        if (c === ' ') {
            count++;
        }
    }
    return count + 1;
}

const res = countWords(text);
const res2 = countWords(text2);
const res3 = countWords(text3);
console.log(res + ' words in ' + text);
console.log(res2 + ' words in ' + text2);
console.log(res3 + ' words in ' + text3);