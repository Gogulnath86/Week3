function factorial(n:number){
let result:number= 1;

if (n<0)
{
    throw new Error("Factorial is not defined for negative number");
}
for(let i=1; i<=n ; i++)
{
    result=result*i;
}
console.log("the factorial value is ", result);
}

factorial(4);