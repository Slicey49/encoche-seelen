/** Ordre des onglets : celui choisi, et chaque onglet encore inconnu à côté de son voisin d'origine. */
export function arrange(all, order = []) {
  const out = order.filter((id, i) => all.includes(id) && order.indexOf(id) === i);
  all.forEach((id, i) => { if (!out.includes(id)) out.splice(i ? out.indexOf(all[i - 1]) + 1 : 0, 0, id); });
  return out;
}
