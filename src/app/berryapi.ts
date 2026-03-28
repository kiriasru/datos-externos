// berryapi.ts
// API simple al estilo del inge, sin servicios, usando fetch

export async function getBerryFirmness(name: string) {
  const res = await fetch(`https://pokeapi.co/api/v2/berry-firmness/${name}`);
  if (!res.ok) throw new Error('No se pudo cargar la información');
  return res.json();
}

export async function getBerryFlavor(name: string) {
  const res = await fetch(`https://pokeapi.co/api/v2/berry-flavor/${name}`);
  if (!res.ok) throw new Error('No se pudo cargar la información');
  return res.json();
}
