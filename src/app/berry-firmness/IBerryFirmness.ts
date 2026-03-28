export interface IBerryFirmness {
  id: number;
  name: string;
  berries: Array<{ name: string; url: string }>;
  names: Array<{ name: string; language: { name: string; url: string } }>;
}
