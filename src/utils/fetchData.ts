export async function fetchData(query: string) {
  const res = await fetch(`/api/items?${query}`);

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  return res.json();
}