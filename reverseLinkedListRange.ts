// bake your code here
// your code goes here
class ListNode {
    val: number
    next: ListNode | null
    constructor(val ? : number, next ? : ListNode | null) {
        this.val = (val === undefined ? 0 : val)
        this.next = (next === undefined ? null : next)
    }
}

function reverseBetween(head: ListNode | null, left: number, right: number): ListNode | null {
    let position = 0;
    if (left === 1) {

        let prev:ListNode|null = null;
        let current = head;
        let next;

        while (position < right) {
            if (current) {
                next = current.next;
                current.next = prev;
                prev = current;
                current = next;
                position++;
            }

        }
        if (head) head.next = current;
        return prev;

    } else {
        let me = head;
        while (position < left - 2) {
            if (me) me = me.next;
            position++;

        }
        let you = me?.next;
        if (me) me.next = null;
        let prev:ListNode |null = null;
        let current = you;
        let next;

        while (position < right - 1) {
            if (current) {
                next = current.next;
                current.next = prev;
                prev = current;
                current = next;
                position++;
            }

        }
        if (current && you) you.next = current;
        if (me) me.next = prev;

    }

    return head;

};


let head = new ListNode(1);
head.next = new ListNode(2);
head.next.next = new ListNode(3);
head.next.next.next = new ListNode(4);
head.next.next.next.next = new ListNode(5);
head.next.next.next.next.next = new ListNode(6);

console.log(head);
console.log(reverseBetween(head, 1, 6));