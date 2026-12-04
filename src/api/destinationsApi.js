export async function fetchDestinations() {
  const res = await fetch("/data/destinations.json");
  if (!res.ok) throw new Error("Could not load destinations");
  return res.json();
}
