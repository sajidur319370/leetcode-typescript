// bake your code here
function letterCasePermutation(s: string): string[] {
    let p:string[] = [""];
    for(let i of s){
        let temp:string[] = []
        if ((i.charCodeAt(0) >= 65 && i.charCodeAt(0) <= 90) || (i.charCodeAt(0) >= 97 && i.charCodeAt(0) <= 122)){
            for (let j of p){
                
                  temp.push(j+i.toLowerCase());
                  temp.push(j+i.toUpperCase());
            }
            
        }else{
            for (let j of p){
                temp.push(j+i)
            }
        }
        console.log(temp);
        p = temp;
    }
    
    return p;
};
const str:string = "a1b2";
console.log(letterCasePermutation(str));

