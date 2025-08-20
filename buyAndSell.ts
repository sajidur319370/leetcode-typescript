function maxProfit(prices: number[]): number {
  let max_profit: number = 0;
  let buy_at_low: number = Number.POSITIVE_INFINITY;
  for (let i = 0; i < prices.length; i++) {
    if (prices[i] < buy_at_low) {
      buy_at_low = prices[i];
    } else if (max_profit < prices[i] - buy_at_low) {
      max_profit = prices[i] - buy_at_low;
    }
  }
  return max_profit;
}
console.log(maxProfit([5, 6, 7, 1, 2, 3, 9, 4, 3]));
console.log(maxProfit([7, 1, 5, 3, 6, 4]));
console.log(maxProfit([7, 6, 4, 3, 1]));
console.log(maxProfit([3, 2, 6, 5, 0, 3]));
console.log(maxProfit([0, 0, 0]));
console.log(maxProfit([3, 2, 6, 5, 0, 3, 1, 8]));
