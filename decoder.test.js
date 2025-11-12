const { doesWordExistInSentence } = require("./decoder");

const testCases = [
  {
    sentence: "Dwknfkpi vguvu hqt eqfg ku cyguqog!",
    word: "tests",
    results: "Building tests for code is awesome!",
  },
  {
    sentence: "Fqp'v tkfg c bgdtc.",
    word: "zebra",
    results: "Don't ride a zebra.",
  },
];

const testInvalidCases = [
  {
    sentence: "Dwknfkpi vguvu hqt eqfg ku cyguqog!",
    word: "notaword",
    results: "Invalid",
  },
  {
    sentence: "Fqp'v tkfg c bgdtc.",
    word: "Zebra",
    results: "Invalid",
  },
];

describe("decodeString", () => {
  testCases.forEach(({ sentence, word, results }) => {
    test(`should find the ${word} in the decoded sentence correctly`, () => {
      expect(doesWordExistInSentence(sentence, word)).toBe(results);
    });
  });

  testInvalidCases.forEach(({ sentence, word, results }) => {
    test(`should NOT find the ${word} and be invalid`, () => {
      expect(doesWordExistInSentence(sentence, word)).toBe(results);
    });
  });
});
