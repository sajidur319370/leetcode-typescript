// bake your code here


  class ListNode {
      val: number
      next: ListNode | null
      constructor(val?: number, next?: ListNode | null) {
          this.val = (val===undefined ? 0 : val)
          this.next = (next===undefined ? null : next)
      }
  }
 

function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {

  if (list1 == null && list2 == null) return null;
  if (list1 == null) return list2;
  if (list2 == null) return list1;


  // Recursive merging based on smaller value
    if (list1.val <= list2.val) {
        list1.next = mergeTwoLists(list1.next, list2);
        return list1;
    }
    else {
        list2.next = mergeTwoLists(list1, list2.next);
        return list2;
    }

};

let list1 = new ListNode(1);
list1.next = new ListNode(2);
list1.next.next = new ListNode(3);
list1.next.next.next = new ListNode(4);



let list2 = new ListNode(5);
list2.next = new ListNode(6);
list2.next.next = new ListNode(7);
list2.next.next.next = new ListNode(8);

console.log(mergeTwoLists(list1,list2)) ;