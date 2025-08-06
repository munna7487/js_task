//Count how many times a string has the letter a or A
const munna="APPLE is n a ami";
let i,count=0;
for(i=0;i<munna.length;i++)
{
    if(munna[i]=='a'||munna[i]=='A')
    {
        count++;
    }
}
console.log(  " A or a count==",count);