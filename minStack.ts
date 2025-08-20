class MinStack {
    constructor() {
        
        
        
    };
    stack:number[][] = [];
    push(val: number): void {
        if(this.stack.length === 0 ){
            this.stack.push([val,val]);
        }else{
           this.stack.push([val, Math.min(val,this.stack[this.stack.length-1][1])]);
        }
    }

    pop(): void {
         if(this.stack.length === 0 ){
             return;
         }
         
         this.stack.pop();
         
    }

    top(): number {
         if(this.stack.length === 0){
             return -1;
         }
        return this.stack[this.stack.length-1][0];
    }

    getMin(): number {
        if(this.stack.length === 0 ){
             return -1;
         }
        return this.stack[this.stack.length-1][1];
    }
}


const a = new MinStack();
a.push(5);
a.push(6);
a.push(-3);
a.push(4);
a.pop();
a.pop();
console.log(a.top());
console.log(a.getMin());
console.log(a);
