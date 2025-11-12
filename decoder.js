function decodeString(sentence) {
  const decodedSentence = sentence
    .split("")
    .map((letter) => {
      if (letter >= "a" && letter <= "z") {
        //Shift lower case letter by 2 positions back in the alphabet
        return String.fromCharCode(
          ((letter.charCodeAt(0) - 97 - 2 + 26) % 26) + 97
        );
      } else if (letter >= "A" && letter <= "Z") {
        //Shift upper case letter by 2 positions back in the alphabet
        return String.fromCharCode(
          ((letter.charCodeAt(0) - 65 - 2 + 26) % 26) + 65
        );
      } else {
        return letter;
      }
    })
    .join("");

  return decodedSentence;
}

function doesWordExistInSentence(sentence, word) {
  let decoded = decodeString(sentence);
  if (decoded.includes(word)) {
    return decoded;
  }

  return "Invalid";
}

module.exports = { decodeString, doesWordExistInSentence };
