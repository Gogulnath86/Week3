function fibonacci(n:number){
    
    let a:number = 0;
    let b:number = 1;
    let c:number = 1;
  
  for(let i=1;i<n;i++)
  {
    c = a+b;
    a=b;
    b=c;
    
  }

  console.log("The fibonacci value is" ,c);
  
}

fibonacci(4);