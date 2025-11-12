import axios from "axios";

const BASE_URL = "https://swapi.dev/api";

export interface PeopleResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: any[];
}

const cache = new Map<string, any>();

export async function fetchPeople(url: string = `${BASE_URL}/people/`): Promise<PeopleResponse> {
  const res = await axios.get<PeopleResponse>(url);
  return res.data;
}

export async function fetchResource(url: string) {
  if (cache.has(url)) return cache.get(url);
  const res = await axios.get(url);
  cache.set(url, res.data);
  return res.data;
}

export async function fetchSpecies(urls: string[]) {
  const promises = urls.map(fetchResource);
  return Promise.all(promises);
}

export async function fetchPlanet(url: string) {
  return fetchResource(url);
}
