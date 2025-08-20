class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function middleNode(head: ListNode | null): ListNode | null {
  let current = head;
  let count = 0;
  while (current !== null) {
    count++;
    current = current.next;
  }

  console.log(count);

  const middle = Math.floor(count / 2);
  let fount = 0;
  let furrent = head;
  while (furrent !== null) {
    if (fount == middle) {
      head = furrent;
    }
    furrent = furrent.next;
    fount++;
  }

  return head;
}

const head = new ListNode(1);
head.next = new ListNode(2);
head.next.next = new ListNode(3);
head.next.next.next = new ListNode(4);
head.next.next.next.next = new ListNode(5);

console.log(middleNode(head));