

const superHeroes = [
    {
        id: 1,
        name: 'Batman'
    },
    {
        id: 2,
        name: 'Superman'
    },
    {
        id: 3,
        name: 'Flash'
    },
    {
        id: 4,
        name: 'Aquaman'
    },
]

/* 
//* Usar operador spread solo si son primitivos los que estan dentro
const superHeroesCopy = [...superHeroes];

superHeroesCopy[0].name = 'Green Lantern'; */

const superHeroesCopy = structuredClone(superHeroes);
superHeroesCopy[0].name = 'Green Lantern';

console.table( superHeroes );
console.table( superHeroesCopy );