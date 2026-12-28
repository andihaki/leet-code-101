/**
 * @param {string} s  digits, "1".."26" each map to a letter A..Z
 * @return {number}   how many ways s can be split into 1 or 2 digit codes
 */
var numDecodings = function (s) {
  // ---- CORE: you write this. Two rolling variables, like 198-house-robber.
  let prev2 = 1;
  let prev1 = s[0] === "0" ? 0 : 1;
  
  for (let i=1; i<s.length; i++) {
    let next = 0;
    const one = Number(s[i]);
    if (one >= 1 && one <= 9) {
      next += prev1;
    }
    
    const two = Number(s[i-1] + s[i]);
    if (two >=10 && two <= 26) {
      next += prev2;
    }
    
    [prev2, prev1] = [prev1, next]
  }
  
  return prev1;
  
};

const testCases = [
  { input: "12", expect: 2 },
  { input: "226", expect: 3 },
  { input: "06", expect: 0 },
  { input: "10", expect: 1 },
  { input: "27", expect: 1 },
  { input: "0", expect: 0 },
  { input: "11106", expect: 2 },
  { input: "100", expect: 0 },
];

testCases.forEach(({ input, expect }) => {
  const result = numDecodings(input);
  const isCorrect = result === expect;
  const colorTag = !isCorrect ? "\x1b[31m" : "\x1b[0m";
  const icon = !isCorrect ? "🥶" : "✅";
  console.log(`${colorTag}
        Input: "${input}"
        Expect: ${expect} || Output: ${result} ${icon}
        \x1b[0m`);
});

// ---- oracle test: slow truth from recursive counting, your code must match ----
function bruteForce(s) {
  function go(i) {
    if (i === s.length) return 1;
    let total = 0;
    const one = Number(s[i]);
    if (one >= 1 && one <= 9) total += go(i + 1);
    if (i + 1 < s.length) {
      const two = Number(s.slice(i, i + 2));
      if (two >= 10 && two <= 26) total += go(i + 2);
    }
    return total;
  }
  return go(0);
}

let oracleFailures = 0;
for (let t = 0; t < 200; t++) {
  const n = 1 + Math.floor(Math.random() * 12);
  const s = Array.from({ length: n }, () =>
    Math.random() < 0.2 ? "0" : String(1 + Math.floor(Math.random() * 9)),
  ).join("");
  const want = bruteForce(s);
  const got = numDecodings(s);
  if (got !== want) {
    oracleFailures++;
    if (oracleFailures <= 3) {
      console.log(`\x1b[31m  oracle: "${s}" want ${want}, got ${got}\x1b[0m`);
    }
  }
}
console.log(
  oracleFailures === 0
    ? "\x1b[32moracle: 200/200 random cases match brute force ✅\x1b[0m"
    : `\x1b[31moracle: ${oracleFailures}/200 random cases wrong 🥶\x1b[0m`,
);
