import {pokemon} from 'data.js';

const game = {
  party: [],
  gyms: [
    { location: "Pewter City", completed: false, difficulty: 1 },
    { location: "Cerulean City", completed: false, difficulty: 2 },
    { location: "Vermilion City", completed: false, difficulty: 3 },
    { location: "Celadon City", completed: false, difficulty: 4 },
    { location: "Fuchsia City", completed: false, difficulty: 5 },
    { location: "Saffron City", completed: false, difficulty: 6 },
    { location: "Cinnabar Island", completed: false, difficulty: 7 },
    { location: "Viridian City", completed: false, difficulty: 8 },
  ],
  items: [
    { name: "potion", quantity: 4 },
    { name: "pokeball", quantity: 8 },
    { name: "rare candy", quantity: 99 },
  ],
}

console.dir(pokemon, { maxArrayLength: null })
console.log(game)

game.difficulty = "Med";
console.log(game)

let starterPokemon = pokemon.find(p => p.starter === true);
game.party.push(starterPokemon);
console.log(game)

let charmander = pokemon.find(p => p.name === "Charmander");
let squirtle = pokemon.find(p => p.name === "Squirtle");
let golduck = pokemon.find(p => p.name === "Golduck");
game.party.push(charmander, squirtle, golduck);
console.log(game)

gyms.forEach(gym => {
  if (gym.difficulty < 3) {
    gym.completed = true;
  }
});
console.log(game)

const newParty = game.party.map(pokemon => {
  if (pokemon.name === "Bulbasaur") {
    return { name: "Ivysaur", type: "Grass/Poison", starter: false, level: 16, hp: 60 };
  } else if (pokemon.name === "Charmander") {
    return { name: "Charmeleon", type: "Fire", starter: false, level: 16, hp: 58 };
  } else if (pokemon.name === "Squirtle") {
    return { name: "Wartortle", type: "Water", starter: false, level: 16, hp: 59 };
  }
  return pokemon;
});
game.party = newParty;
console.log(game)

const starterPokemonList = pokemon.filter(p => p.starter === true);
starterPokemonList.forEach(p => {
  console.log(p.name);
});

game.catchPokemon = function(pokemonObj) {
  this.party.push(pokemonObj);
};
game.catchPokemon(pikachu);
console.log(game)