const task1 = document.querySelector("#task1");
const task2 = document.querySelector("#task2");
const task3 = document.querySelector("#task3");
const task4 = document.querySelector("#task4");
const task5 = document.querySelector("#task5");

console.log(wizards);


task1.innerHTML = wizards.filter(x => x.age < 100 ).length;

task2.innerHTML = ( wizards.map(x => x.age).reduce((acc, curr) => acc + curr, 0)    / wizards.length )

const temp = wizards.map(x=> x.age);
const maxAge = Math.max(...temp);
const oldestWizzard = wizards.find(x => x.age === maxAge)

task3.innerHTML = oldestWizzard.name

const temp2 = wizards.map(x=> x.xp)
const maxXP = Math.max(...temp2);
const xpWizard = wizards.find(x=>x.xp === maxXP)

task4.innerHTML = oldestWizzard === xpWizard

let fireSpells = []
const spells = wizards.map(x=> x.spells)

for(let i=0 ; i < spells.length ; i++){
    for(let j=0 ; j < spells[i].length ; j ++){

        if(spells[i][j].includes("Fire")){
            fireSpells.push(spells[i][j])
        }

    }

}


task5.innerHTML = fireSpells