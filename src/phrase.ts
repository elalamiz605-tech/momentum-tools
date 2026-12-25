// Independent uniform selection from 64 distinct words per language.
const lists = {
  en: "apple cloud stone field moon river tree bird snow sky clock book rain wall wind fire bread glass lamp beach pearl star blue red green white black yellow north south east west leaf sun mint honey horse zebra fox tiger whale fish coral water forest sand mouse train road lake dream sail brick flute piano music spoon cup roof seed garden flower salt hill",
  fr: "pomme nuage roche champ lune fleuve arbre oiseau neige ciel heure livre pluie mur vent feu pain verre lampe plage perle astre bleu rouge vert blanc noir jaune nord sud est ouest pin soleil menthe miel cheval lynx renard tigre orque truite corail eau bois sable souris train route lac songe voile brique piano note chant bol tasse toit grain jardin fleur sel mont",
  es: "pera nube roca campo luna lago rama ave nieve cielo reloj libro lluvia muro viento fuego pan vaso luz playa perla astro azul rojo verde blanco negro oro norte sur este oeste hoja sol menta miel potro cebra zorro tigre orca pez coral agua bosque arena gato tren ruta isla viaje vela barro flauta piano canto mesa taza techo grano rosa flor sal monte",
};
export function passphrase(lang: string) {
  const list = lists[lang as keyof typeof lists].split(" ");
  if (new Set(list).size !== 64 || list.length !== 64)
    throw new Error("Invalid word list");
  return Array.from(
    crypto.getRandomValues(new Uint8Array(18)),
    (byte) => list[byte & 63],
  ).join("-");
}
