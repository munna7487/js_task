//Check whether a string contains all the vowels a, e, i, o, u
const munna="APPle umbrella";
let i,count=0;
for(i=0;i<munna.length;i++)
{
    if(munna[i]=='a'||munna[i]=='e'||munna[i]=='i'||munna[i]=='o'||munna[i]=='u')
    {
        count++;
    }
}
console.log(  " vowel  count==",count);