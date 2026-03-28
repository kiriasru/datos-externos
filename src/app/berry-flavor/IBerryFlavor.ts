export interface IBerryFlavor {
  id: number;
  name: string;
  berries: Array<{ potency: number; berry: { name: string; url: string } }>;
  contest_type: { name: string; url: string };
  names: Array<{ name: string; language: { name: string; url: string } }>;
}
