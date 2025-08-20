function calculate(s: string): number {
  let stack: number[] = [];
  let ans: number = 0;
  let sign: number = 1;
  let n: number = s.length;

  for (let i = 0; i < n; ++i) {
    if (s[i] === " ") {
      continue;
    }
    if (s[i] === "+") {
      sign = 1;
    } else if (s[i] === "-") {
      sign = -1;
    } else if (s[i] === "(") {
      stack.push(ans);
      stack.push(sign);
      ans = 0;
      sign = 1;
    } else if (s[i] === ")") {
      ans *= stack.pop() as number;
      ans += stack.pop() as number;
    } else {
      let x = 0;
      let j = i;
      for (; j < n && !isNaN(Number(s[j])) && s[j] !== " "; ++j) {
        x = x * 10 + (s[j].charCodeAt(0) - "0".charCodeAt(0));
      }

      ans += x * sign;
      i = j - 1;
    }
  }

  return ans;
}

console.log(calculate("(1+(4+5+2)-3)+(6+8)"));
