function nums(s,n){const a=s.trim().split(/[,\n]/);if((n&&a.length!==n)||a.some(x=>!x.trim()||!Number.isFinite(+x)||+x<0))throw Error('Check the number of values and use nonnegative numbers');return a.map(Number)}

function round(x){if(!Number.isFinite(x))throw Error('Numbers outside supported range');return +x.toFixed(8)}

function run(s){
 const [n,f,...p]=nums(s);if(!Number.isInteger(n)||n<2||p.length<n+2||p.includes(0)||f>=100)throw Error('Use a whole window of 2 or more and at least window + 2 prices')
 let cash=100,units=0,trades=0;const k=1-f/100
 for(let i=n;i<p.length-1;i++){const avg=p.slice(i-n,i).reduce((a,b)=>a+b)/n
 if(p[i-1]>avg&&cash){units=cash*k/p[i];cash=0;trades++}
 else if(p[i-1]<=avg&&units){cash=units*p[i]*k;units=0}}
 return [['Strategy USD',round(cash+units*p.at(-1)*k)],['Hold USD',round(100*k*k*p.at(-1)/p[n])],['Entries',trades]]
}
if(typeof module!=="undefined")module.exports=run;
