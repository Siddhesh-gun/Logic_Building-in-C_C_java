function FindSummationPair(Brr, targetSum)
{
    for(let i = 0; i < Brr.length; i++)
    {
        for(let j = i + 1; j < Brr.length; j++)
        {
            if(Brr[i] + Brr[j] === targetSum)
            {
                return [Brr[i], Brr[j]];
            }
        }
    }
    return null; 
}

let Arr = [1,2,3,4,5];
let target = 6;

let result = FindSummationPair(Arr, target);

if(result !== null)
{
    console.log("Summation numbers are : " + result);
    
}
else
{
    console.log("No pair found");
}