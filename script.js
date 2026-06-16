const pokemonName = document.getElementById("pokemonName");
const searchPokemon = document.getElementById("searchPokemon");
const result = document.getElementById("result");

searchPokemon.addEventListener("click", function () {
  const name = pokemonName.value.toLowerCase();
  pokemon(name);
});

const pokemon = async function (name) {
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    if (!res.ok) {
      throw new Error("Could not Fetch Pokemon Name");
    }
    const data = await res.json();
    result.innerHTML = `
        <img src="${data.sprites.front_default}" alt="Pokemon img" />
        <h2>${data.name}</h2>
        <p>Type: ${data.types[0].type.name}</p>
        <p>Height: ${data.height}</p>
        <p>Weight: ${data.weight}</p>
    `;
  } catch (err) {
    console.log(err);
  }
};
