import React from "react";
import { getSpeciesColor } from "../utils/SpecialColour"

type Props = {
  person: any;
  onOpen: (p: any) => void;
};

export default function CharacterCard({ person, onOpen }: Props) {
  const idMatch = person.url.match(/\/people\/(\d+)\/$/);
  const id = idMatch ? idMatch[1] : Math.random().toString(36).substring(2, 7);
  const img = `https://picsum.photos/seed/${id}/400/250`;

  const speciesName = person.speciesNames?.[0] ?? "Unknown";
  const colorClass = getSpeciesColor(speciesName);

  return (
    <div
      className={`rounded-lg shadow p-4 ${colorClass} cursor-pointer hover:shadow-lg transition`}
      onClick={() => onOpen(person)}
    >
      <img
        src={img}
        alt={person.name}
        className="w-full h-40 object-cover rounded"
      />
      <h3 className=" text-sm text-gray-600">{person.name}</h3>
      <p className="text-sm text-gray-600">{speciesName}</p>
    </div>
  );
}
