export function obv(close,volume){

let total=0;

for(let i=1;i<close.length;i++){

if(close[i]>close[i-1])

total+=volume[i];

else

total-=volume[i];

}

return total;

}