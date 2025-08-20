// bake your code here
function evalRPN(tokens: string[]): number {

    let stack:number[] = [];

    for(let t of tokens){

        if( !["+","-","*","/"].includes(t)){
            stack.push(Number(t))
            
        }else{
             const r = Number(stack.pop());
             const l = Number(stack.pop());
            switch(t){
                case "+":
                stack.push(Number(l) + Number(r))
                break;
                case "-":
                stack.push(Number(l) - Number(r));
                break;
                case "*":
                stack.push(Number(l) * Number(r));
                break;
                case "/":
                stack.push(Math.trunc((Number(l)/Number(r))));
                break;
                default:
                break;
            }
        }
    }
    return  Number(stack.pop()) ;
    
};


console.log(evalRPN(["10","6","9","3","+","-11","*","/","*","17","+","5","+"]))
console.log(evalRPN(["2","1","+"]))