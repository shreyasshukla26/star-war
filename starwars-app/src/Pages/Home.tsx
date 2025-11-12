import React, { useState, useEffect } from "react";
import { usePeople } from "../hooks/UsePeople";
import CharacterCard from "../components/CharacterCard";
import CharacterModal from "../components/CharacterterModel";
import SearchBar from "../components/SearchBar";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function Home() {
  const [search, setSearch] = useState("");
  const [url, setUrl] = useState("https://swapi.dev/api/people/");
  const { data, loading, error, setUrl: updateUrl } = usePeople(url);
  const [selected, setSelected] = useState<any | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search.trim().length > 0) {
        updateUrl(`https://swapi.dev/api/people/?search=${search}`);
      } else {
        updateUrl("https://swapi.dev/api/people/");
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="min-h-screen bg-black text-gray-100 p-6 font-sans">
 <h6
  className="text-6xl font-extrabold text-center text-yellow-400 mb-8 tracking-widest 
             drop-shadow-[0_0_10px_rgba(255,215,0,0.9)] 
             hover:drop-shadow-[0_0_20px_rgba(255,255,150,1)] 
             transition-all duration-500 font-[Orbitron] uppercase"
>
  Star Wars Character 
</h6>
      <div className="max-w-3xl mx-auto">
        <SearchBar value={search} onChange={setSearch} />

        {loading && <p className="mt-4 text-center text-gray-400">Loading...</p>}
        {error && <p className="text-red-500 mt-4 text-center">{error}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
          {data?.results.map((p: any) => (
            <CharacterCard key={p.url} person={p} onOpen={setSelected} />
          ))}
        </div>
<div className="flex justify-center items-center gap-8 mt-8">
  <button
    disabled={!data?.previous}
    onClick={() => data?.previous && updateUrl(data.previous)}
    className="flex items-center justify-center w-14 h-14 bg-gray-900 text-white rounded-full disabled:opacity-50 transition-all duration-300 hover:scale-110 shadow-lg"
  >
    <ArrowLeft size={28} strokeWidth={3} />
  </button>

  <button
    disabled={!data?.next}
    onClick={() => data?.next && updateUrl(data.next)}
    className="flex items-center justify-center w-14 h-14 bg-gray-900 text-white rounded-full disabled:opacity-50 transition-all duration-300 hover:scale-110 shadow-lg"
  >
    <ArrowRight size={28} strokeWidth={3} />
  </button>
</div>
      </div>

      <CharacterModal open={!!selected} person={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
