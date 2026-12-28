/**
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
var uniquePaths = function (m, n) {
  let row = new Array(n).fill(1); // bottom row

  for (let i = 1; i < m; i++) {
    let newRow = new Array(n).fill(1);
    for (let j = n - 2; j >= 0; j--) {
      newRow[j] = newRow[j + 1] + row[j];
    }
    row = newRow;
  }
  return row[0];
};
const testCases = [
  {
    input: [3, 7],
    expect: 28,
  },
  {
    input: [3, 2],
    expect: 3,
  },
];

testCases.forEach(({ input, expect }) => {
  const result = uniquePaths(...input);
  const isCorrect = result === expect;
  const colorTag = !isCorrect ? '\x1b[31m' : '\x1b[0m';
  const icon = !isCorrect ? '🥶' : '✅';
  console.log(`${colorTag}
        Input: [${input}]
        Expect: ${expect} || Output: ${result} ${icon}
        \x1b[0m`);
});
