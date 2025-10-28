const BASE_URL = "https://pokeapi.co/api/v2";

export const apiFetch = async (url) => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status} for URL: ${url}`);
    }
    return await response.json();
  } catch (error) {
    console.error("API Fetch Error:", error.message);
    throw error;
  }
};

export const fetchRegions = async () => {
  return await apiFetch(`${BASE_URL}/region`);
};

export const fetchPokemonTypes = async () => {
  const data = await apiFetch(`${BASE_URL}/type?limit=30`);
  return data.results.filter(type => 
    type.name !== 'unknown' && type.name !== 'shadow'
  );
};

export const fetchPokemonListByRegion = async (regionName) => {
  const pokedexData = await apiFetch(`${BASE_URL}/pokedex/${regionName}`);
  
  return pokedexData.pokemon_entries.map(entry => ({
    name: entry.pokemon_species.name,
    id: entry.entry_number
  }));
};

export const fetchPokemonListByType = async (typeName) => {
    const typeData = await apiFetch(`${BASE_URL}/type/${typeName}`);
    
    return typeData.pokemon.map(entry => ({
        name: entry.pokemon.name,
        id: entry.pokemon.url.split('/').slice(-2, -1)[0] 
    }));
};

export const fetchPokemonDetails = async (identifier) => {
  const pokemonData = await apiFetch(`${BASE_URL}/pokemon/${identifier.toLowerCase()}`);
  const speciesData = await apiFetch(pokemonData.species.url);
  const descriptionEntry = speciesData.flavor_text_entries.find(
    (entry) => entry.language.name === 'es' && entry.version.name === 'alpha-sapphire'
  );
  
  const regionName = speciesData.generation.name.replace('generation-', '');

  return {
    id: pokemonData.id,
    name: pokemonData.name,
    types: pokemonData.types.map(t => t.type.name),
    abilities: pokemonData.abilities.map(a => a.ability.name),
    height: pokemonData.height,
    weight: pokemonData.weight,
    region: regionName,
    description: descriptionEntry ? descriptionEntry.flavor_text.replace(/[\n\f]/g, ' ') : 'No hay descripción disponible.', 
    image: pokemonData.sprites.other['official-artwork'].front_default, 
    favoriteData: {
      id: pokemonData.id,
      name: pokemonData.name,
      types: pokemonData.types.map(t => t.type.name),
      image: pokemonData.sprites.other['official-artwork'].front_default,
    },
    evolutionChainUrl: speciesData.evolution_chain.url,
  };
};