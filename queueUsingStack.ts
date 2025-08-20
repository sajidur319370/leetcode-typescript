class MyQueue {
  s1: number[];
  s2: number[];
  constructor() {
    this.s1 = [];
    this.s2 = [];
  }

  push(x: number): void {
    while (this.s1.length !== 0) {
      this.s2.push(this.s1[this.s1.length - 1]);
      this.s1.pop();
    }
    this.s2.push(x);

    while (this.s2.length !== 0) {
      this.s1.push(this.s2[this.s2.length - 1]);
      this.s2.pop();
    }
  }

  pop(): number {
    if (this.s1.length !== 0) {
      let pk = this.s1[this.s1.length - 1];
      this.s1.pop();
      return pk;
    }
    return -1;
  }

  peek(): number {
    if (this.s1.length !== 0) {
      let pk = this.s1[this.s1.length - 1];
      return pk;
    }
    return -1;
  }

  empty(): boolean {
    return this.s1.length === 0;
  }
}
