const temps = [2,5,-2,-3,1,10];

//for (let i = 0; i < temps.length ; i++);


function negTemp(c,cond) {
// f2 to rename an attrebute

const result = [];
for (const t of c) {
  if (cond(t)) {
    result.push(t);
   }

}
  return result;
}


console.log(negTemp(temps, function(t) {
 return t <=0
}));

// this is for higher temp
console.log(negTemp(temps, function(t) {
  return t >=0
 }));


console.log(negTemp(temps, (t) => t <= 0));


console.log(
  temps.filter( t => t<=0)
);
console.log(
temps.map(t => `${t}C`)

)

console.log(
  Math.max(...temps)
)
// ...  means throw list into
// maximum selection

console.log(
  temps.reduce((s,t) => s + t ,0)
)
// summation

console.log(temps.length)

console.log(
  temps.reduce((max,t) => t> max ? t : max  ,-Infinity)
)
// another maximum selection

// reduce 1 2 3 4
// (((((0) +1 ) +2 ) +3 )
