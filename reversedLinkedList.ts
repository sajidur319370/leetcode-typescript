class ListNode {
    val: number;
    next: ListNode | null;
    constructor(val?: number, next?: ListNode | null) {
      this.val = val === undefined ? 0 : val;
      this.next = next === undefined ? null : next;
    }
  }
  
  function reverseList(head: ListNode | null):ListNode | null{
   let prev = null;
   let current = head;
   while(current !== null ){
    let p = current.next
    current.next = prev;
    prev = current;
    current = p
   }

   return prev;

  }
  const head = new ListNode(1);
  head.next = new ListNode(2);
  head.next.next = new ListNode(3);
  head.next.next.next = new ListNode(4);
  head.next.next.next.next = new ListNode(5);
 
  
  console.log(reverseList(head));
  
  