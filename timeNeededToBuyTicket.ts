function timeRequiredToBuy(tickets: number[], k: number): number {
  let ans: number = 0;

  const n:number = tickets.length;

  for (let i = 0; i < n; i++) {
    if (i <= k) {
      ans += Math.min(tickets[i], tickets[k]);
    } else {
      ans += Math.min(tickets[i], tickets[k] - 1);
    }
  }

  return ans;
}

console.log(timeRequiredToBuy([2, 3, 2], 2));
