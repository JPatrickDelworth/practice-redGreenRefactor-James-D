
function countVowels(str) {
    let lowerCaseStr = str.toLowerCase().split("");
    let vowels = "aeiou";
    let count = lowerCaseStr.reduce((acc, char) => {
        if (vowels.includes(char)) return acc + 1;
        else return acc;
    }, 0);
    if (count === 0){
        return "No vowels present."
    } else return count;
}

module.exports = {countVowels};