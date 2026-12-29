//fizzbuzz
for(let i=1;i<=50;i++)
{
    if(i%3===0 && i%5===0)
    {
        console.log(`fizzbuzz`)
    }
       else if(i%3===0)
      {
        console.log("fizz")
      }
      else if(i%5===0)
      {
        console.log("buzz")
      } 
     
      else
        {
          console.log(i)
        }
}
//gcd
//let num1=25,num2=45;
//let gcd=0;
//for(let i=1;i<Math.min(num1,num2);i++)
 //{
   //  if(i%num1===0 && i%num===0)
     //{
       // console.log(i)
     //}
 //
 console.log("*****")
 //pattern
let star=''
 for(n=1;n<=5;n++)
{
    star +="*"
}
console.log(star)

for(let i=1;i<=4;i++)
{
    let star=''
    for(j=1;j<=5;j++)
    {
        star+="*"
    }
    console.log(star)
}
//triangular pattern
for(let p=1;p<=4;p++)
{
    let star=''
    for(q=1;q<=p;q++)
    {
        star+="*"
    }
    console.log(star)
}
for(let x=1;x<=5;x++)
{
    let star=''
    for(y=4-x;y>=1;y--)
    {
        star+="*"
    }
    console.log(star)
}