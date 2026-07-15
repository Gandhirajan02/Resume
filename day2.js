function balcheck(money)
{
    let bal=money;
    if(bal>=1800)
    {
        //console.log("Payment success")
        return "successfully"
    }
    else if(bal>1)
    {
       // console.log("Insufficient bank bal")
       return "No balance"
    }
    return "need some amount"
}
//balcheck(500)
//balcheck(2500)
let returnjs=balcheck(500)
console.log(returnjs)
let bal2=function(){
    return "this is variable function and function expression"
}
bal2()

let apple=10;
for(let i=0;i<5;i++)
{
    apple-=2;
    console.log("Apple left: "+apple);
}  
let array=[1,2,3,4,5]
console.log(array)
console.log(array[3])
console.log(array.length)
console.log(array[array.length-1])
array.push(6)
console.log(array)
array.shift()
console.log(array)

let student={
    name:"Gandhi",
    roll:"059",
    dep: "ECE"
}