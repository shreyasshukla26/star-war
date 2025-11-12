import { format, parseISO } from "date-fns";

export const formatDate = (iso?: string) => {
  if (!iso) return "N/A";
  const d = parseISO(iso);
  return format(d, "dd-MM-yyyy");
};

export const heightCmToM = (height: string) => {
  if (!height || height === "unknown") return "N/A";
  const cm = Number(height);
  if (Number.isNaN(cm)) return "N/A";
  return `${(cm / 100).toFixed(2)} m`;
};
