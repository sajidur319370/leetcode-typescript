function isValid(s: string): boolean {
  let stack: string[] = [];
  const n = s.length;

  for (let i = 0; i < n; i++) {
    if (s[i] === "[" || s[i] === "{" || s[i] === "(") {
      stack.push(s[i]);
    } else {
      let l = stack.length;

      if (
        l > 0 &&
        ((stack[l - 1] === "[" && s[i] === "]") ||
          (stack[l - 1] === "{" && s[i] === "}") ||
          (stack[l - 1] === "(" && s[i] === ")"))
      ) {
        stack.pop();
      } else {
        return false;
      }
    }
  }

  return stack.length === 0;
}

console.log(isValid("((()){})[{]"));
console.log(isValid("((()){})[{}]"));
