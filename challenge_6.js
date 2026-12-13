const votes = ['A', 'B', 'A', 'C', 'A'];
const votes2 = ['A', 'B', 'B', 'C', 'A'];
const votes3 = [];

function countVotes(votes) {
    let countVotes = {
        voteA: 0,
        voteB: 0,
        voteC: 0
    };
    for(const vote of votes) {
        if(vote === 'A') {
            countVotes.voteA++;
        }else if(vote === 'B') {
            countVotes.voteB++;
        }else if(vote === 'C') {
            countVotes.voteC++;
        }
    }
    return countVotes;
}

const voteResult = countVotes(votes3);
const resultA = voteResult.voteA;
const resultB = voteResult.voteB;
const resultC = voteResult.voteC;

if (!resultA && !resultB && !resultC) {
    console.log('There is no vote yet');
}

if(resultA > resultB && resultA > resultC) {
    console.log('A is the winner');
}else if(resultB > resultA && resultB > resultC) {
    console.log('B is the winner');
}else if(resultC > resultA && resultC > resultB) {
    console.log('C is the winner');
}else if(resultA === resultB && resultA > resultC) {
    console.log('A and B are both winners');
}