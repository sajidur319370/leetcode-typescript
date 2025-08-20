class ListNode {
    val: number;
    next: ListNode | null;
    constructor(val?: number, next?: ListNode | null) {
      this.val = val === undefined ? 0 : val;
      this.next = next === undefined ? null : next;
    }
  }

  function removeElements(head: ListNode | null, val: number): ListNode | null {

    let current = head;
    let prev = head;
    while (current !== null && prev !== null) {
        if (current.val !== val) {
            prev = current
            console.log(current.val)
        } else {
            prev.next = current.next
        }

        current = current.next;

    }
    if(head?.val == val){
      head = head.next;
    }

    return head;
}
  
  const head = new ListNode(3);
  head.next = new ListNode(3);
  head.next.next = new ListNode(3);
  head.next.next.next = new ListNode(3);
  head.next.next.next.next = new ListNode(3);
  head.next.next.next.next.next = new ListNode(3);
  head.next.next.next.next.next.next = new ListNode(3);
 
  
  console.log(removeElements(head,3));
  
  