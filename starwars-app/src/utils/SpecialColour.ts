export const getSpeciesColor = (speciesName?: string) => {
  const map: Record<string, string> = {
    Human: "bg-blue-100",
    Droid: "bg-pink-100",
    Wookiee: "bg-yellow-100",
    "Twi'lek": "bg-yellow-100",
    Hutt: "bg-green-100",
    Gungan: "bg-gray-100",
  };
  return map[speciesName || ""] ?? "bg-white";
};
