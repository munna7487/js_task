//Count how many times a string has the letter a
let munna="apple angry a ";
console.log(munna);
let count=0;
for(let i=0;i<munna.length;i++)
{
    if(munna[i]=='a')
        count++;
}
console.log(  "number of a=" , count);