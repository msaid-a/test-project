import { useEffect } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const getPokemonList = async (offset: number, limit: number) => {
    try {
      const response = await axios.get(
        `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`
      );
      return {
        data: {
          count: response.data.count,
          results: response.data,
        },
        error: null,
      };
    } catch (error) {
      return { data: null, error };
    }
  };

  const fetchPokemon = async (offset: number, limit: number) => {
    try {
      const response = await getPokemonList(offset, limit);
      if (!response.data) throw new Error("No data");
    } catch (error) {}
  };

  useEffect(() => {
    fetchPokemon(0, 20);
  }, []);

  return (
    <main className="min-h-screen p-8 bg-gray-100">
      <div className="flex flex-col items-center mb-8">
        <h2 className="text-3xl font-bold mb-4">Pokemon WEB</h2>
        <div className="w-full max-w-2xl bg-gray-800 p-6 rounded-lg mb-8">
          <input
            type="text"
            placeholder="Search Pokemon"
            className="w-full px-4 py-2 rounded bg-white text-gray-800"
          />
          <p className="text-gray-400 text-sm mt-2">
            Use this input to search for any pokemon. In an instant.
          </p>
        </div>
      </div>
    </main>
  );
}

export default App;
