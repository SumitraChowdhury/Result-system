let num=prompt("Enter your number: ")

if(num>100)
{
   console.log("Invalid number");
}
else if(num>80)
{
   console.log("You got A+");
}
else if(num>70)
{
   console.log("You got A");
}
else if(num>60)
{
   console.log("You got A-");
}
else if(num>50)
{
   console.log("You got B");
}
else if(num>40)
{
   console.log("You got C");
}
else if(num>=33)
{
   console.log("You got D");
}
else
{
    console.log("You failed the exam");   
}
