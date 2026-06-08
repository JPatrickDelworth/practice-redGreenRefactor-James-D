// We are tasked with implementing a countVowels function that takes a 
// string and returns the number of vowels in the string.

const {countVowels} = require('../countVowels.js');

describe ("countVowels", function() {
    test("Returns an error message if no vowels are present",
        function () {
            expect(countVowels("lbj")).toBe("No vowels present.");
        }
    )
});