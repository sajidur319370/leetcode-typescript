function reverseString(s: string[]): string[] {
  let n = s.length;
  let left = 0;
  let right = n - 1;

  while (left < right) {
    let temp = s[left];
    s[left] = s[right];
    s[right] = temp;

    left++;
    right--;
  }

  return s;
}

console.log(reverseString(["h", "e", "l", "l", "0"]));
