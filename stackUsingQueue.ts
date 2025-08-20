class MyStack {
  q1: number[];
  q2: number[];
  constructor() {
    this.q1 = [];
    this.q2 = [];
  }

  push(x: number): void {
    this.q1.push(x);
    while (this.q2.length !== 0) {
      this.q1.push(this.q2[0]);
      this.q2.shift();
    }
    let temp: number[] = this.q2;
    this.q2 = this.q1;
    this.q1 = temp;
  }

  pop(): number {
    if (this.q2.length !== 0) {
      let top: number = this.q2[0];
      this.q2.shift();
      return top;
    }
    return -1;
  }

  top(): number {
    if (this.q2.length !== 0) {
      let top: number = this.q2[0];
      return top;
    }
    return -1;
  }

  empty(): boolean {
    return this.q2.length === 0;
  }
}

/**
 * Your MyStack object will be instantiated and called as such:
 * var obj = new MyStack()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.empty()
 */
