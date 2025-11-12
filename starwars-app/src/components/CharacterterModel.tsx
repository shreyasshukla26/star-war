import React, { useEffect, useState } from "react";
import { fetchPlanet } from "../api/swapi";
import { formatDate, heightCmToM } from "../utils/Format";

type Props = {
  open: boolean;
  person: any | null;
  onClose: () => void;
};

export default function CharacterModal({ open, person, onClose }: Props) {
  const [homeworld, setHomeworld] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open || !person) return;
    let ignore = false;
    setLoading(true);
    fetchPlanet(person.homeworld)
      .then((p) => {
        if (!ignore) setHomeworld(p);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [open, person]);

  if (!open || !person) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-6 sm:p-8">
  
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>

  
      <div className="relative bg-black text-gray-200 rounded-2xl w-full max-w-3xl p-12 sm:p-16 mx-6 sm:mx-10 my-12 sm:my-14 shadow-2xl z-50 border border-yellow-500/40 transition-all duration-300 overflow-y-auto max-h-[90vh]">

      
        <div className="flex justify-between items-center mb-10">
          <h6 className="text-3xl sm:text-4xl font-extrabold text-yellow-400 tracking-wide border-b border-yellow-600/40 pb-3 font-sans">
            {person.name}
          </h6>
          <button
            className="text-gray-400 hover:text-yellow-400 text-3xl transition-colors ml-6"
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-base leading-relaxed font-light tracking-wide px-2">
          {/* Character Info */}
          <div className="space-y-4">
            <p>
              <strong className="text-yellow-400 font-medium">Height:</strong>{" "}
              {heightCmToM(person.height)}
            </p>
            <p>
              <strong className="text-yellow-400 font-medium">Mass:</strong>{" "}
              {person.mass === "unknown" ? "N/A" : `${person.mass} kg`}
            </p>
            <p>
              <strong className="text-yellow-400 font-medium">Birth Year:</strong>{" "}
              {person.birth_year}
            </p>
            <p>
              <strong className="text-yellow-400 font-medium">Date Added:</strong>{" "}
              {formatDate(person.created)}
            </p>
            <p>
              <strong className="text-yellow-400 font-medium">Films:</strong>{" "}
              {person.films?.length ?? 0}
            </p>
          </div>

          {/* Homeworld Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-yellow-400 mb-3 border-b border-yellow-600/40 pb-2">
              Homeworld
            </h4>
            {loading ? (
              <p className="italic text-gray-400">Loading homeworld...</p>
            ) : (
              homeworld && (
                <>
                  <p>
                    <strong className="text-yellow-400 font-medium">Name:</strong>{" "}
                    {homeworld.name}
                  </p>
                  <p>
                    <strong className="text-yellow-400 font-medium">Terrain:</strong>{" "}
                    {homeworld.terrain}
                  </p>
                  <p>
                    <strong className="text-yellow-400 font-medium">Climate:</strong>{" "}
                    {homeworld.climate}
                  </p>
                  <p>
                    <strong className="text-yellow-400 font-medium">Population:</strong>{" "}
                    {homeworld.population}
                  </p>
                </>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
