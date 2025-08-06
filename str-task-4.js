//If a given string has either x, replace x by y. if the given string has X, replace it by Y.
let munna="x is y of ";
console.log(munna)
let i,banna='';
for(i=0;i<munna.length;i++)
{
    if(munna[i]=='x')
    {
        banna +='y';
    }
   else if(munna[i]=='X')
    {
        banna +='Y';
    }
    else
    {
        banna+=munna[i];
    }
}
console.log(banna);