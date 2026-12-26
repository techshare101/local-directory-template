export const province = '/puerto-plata'
export const villa = province + '/villa-isabela'
// Only publish directory links when a location has its own listing inventory.
export const destinations = [
  { name: 'Villa Isabela', href: villa },
  { name: 'Luperón' }, { name: 'Puerto Plata' }, { name: 'Maimón', district: true },
  { name: 'Sosúa' }, { name: 'Cabarete', district: true }, { name: 'Imbert' },
  { name: 'Altamira' }, { name: 'Guananico' }, { name: 'Los Hidalgos' },
  { name: 'Villa Montellano' },
] as { name: string; href?: string; district?: boolean }[]
