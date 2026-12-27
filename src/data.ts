import { practical } from "./practical";
export const languages = ["en", "fr", "es"];
export const slugs = [
  "",
  "image-compressor",
  "image-converter",
  "qr-code-generator",
  "password-generator",
  "word-counter",
  "about",
  "privacy",
  "contact",
];
export const path = (l: number, i: number) =>
  (l ? "/" + languages[l] : "") + "/" + (i ? slugs[i] + "/" : "");
export const names = [
  [
    "Free online tools",
    "Image compressor",
    "Image converter",
    "QR code generator",
    "Password generator",
    "Word counter",
    "About",
    "Privacy",
    "Contact",
  ],
  [
    "Outils gratuits en ligne",
    "Compresseur d’images",
    "Convertisseur d’images",
    "Générateur de QR codes",
    "Générateur de mots de passe",
    "Compteur de mots",
    "À propos",
    "Confidentialité",
    "Contact",
  ],
  [
    "Herramientas gratis en línea",
    "Compresor de imágenes",
    "Conversor de imágenes",
    "Generador de códigos QR",
    "Generador de contraseñas",
    "Contador de palabras",
    "Acerca de",
    "Privacidad",
    "Contacto",
  ],
];
export const descriptions = [
  [
    "Free browser tools for images, QR codes, secure passwords and word counts. No uploads or sign-up.",
    "Compress JPG, PNG and WebP locally with adjustable quality and a target file size.",
    "Switch between JPG, PNG and WebP in seconds.",
    "Turn links or text into downloadable QR codes.",
    "Create strong, random passwords with custom rules.",
    "Count words, characters and reading time as you type.",
    "Discover how Momentum Tools works.",
    "Learn how your files and text are processed.",
    "Report a problem or suggest a new tool.",
  ],
  [
    "Des outils gratuits pour vos images, QR codes, mots de passe et textes, sans inscription ni envoi de fichiers.",
    "Compressez vos JPG, PNG et WebP sans envoi avec une taille cible et une qualité réglable.",
    "Passez du JPG au PNG ou au WebP en quelques secondes.",
    "Transformez vos liens ou textes en QR codes à télécharger.",
    "Créez des mots de passe aléatoires selon vos critères.",
    "Comptez les mots, les caractères et le temps de lecture en direct.",
    "Découvrez le fonctionnement de Momentum Tools.",
    "Découvrez comment vos fichiers et textes sont traités.",
    "Signalez un problème ou proposez un outil.",
  ],
  [
    "Herramientas gratuitas para imágenes, códigos QR, contraseñas y textos. Sin subir archivos ni registrarte.",
    "Comprime JPG, PNG y WebP sin subirlos y ajusta la calidad y el tamaño deseado.",
    "Convierte entre JPG, PNG y WebP en segundos.",
    "Convierte enlaces o texto en códigos QR descargables.",
    "Crea contraseñas aleatorias seguras con tus propias reglas.",
    "Cuenta palabras, caracteres y tiempo de lectura al escribir.",
    "Descubre cómo funciona Momentum Tools.",
    "Descubre cómo se procesan tus archivos y textos.",
    "Informa de un problema o sugiere una herramienta.",
  ],
];

export const toolIds = [1, 2, 3, 4, 5, 9, 10, 18, 19, 20, 21];
export const guides = [11, 12, 13, 14, 15];
export const locales = (l: number) => (en: string, fr: string, es: string) =>
  [en, fr, es][l];
const additions = [
  [
    "resize-image",
    "Resize an image",
    "Redimensionner une image",
    "Cambiar el tamaño de una imagen",
    "Set the width in pixels and keep the original proportions.",
    "Choisissez la largeur en pixels en conservant les proportions.",
    "Ajusta el ancho en píxeles sin deformar la imagen.",
  ],
  [
    "text-case",
    "Text case converter",
    "Convertisseur de casse",
    "Mayúsculas y minúsculas",
    "Change case with accents intact and compare the result before copying.",
    "Passez des minuscules aux majuscules en conservant les accents et comparez le résultat.",
    "Cambia las mayúsculas sin perder las tildes y compara el resultado antes de copiarlo.",
  ],
  [
    "guides/image-formats",
    "JPG, PNG or WebP?",
    "JPG, PNG ou WebP ?",
    "¿JPG, PNG o WebP?",
    "Choose a format for a photo, logo or screenshot using a simple visual test.",
    "Choisissez le format d’une photo, d’un logo ou d’une capture avec un test visuel.",
    "Elige el formato de una foto, un logo o una captura con una prueba visual.",
  ],
  [
    "guides/smaller-images",
    "Smaller photos with clear detail",
    "Alléger une photo en préservant les détails",
    "Fotos más ligeras sin perder detalle visible",
    "Meet a file limit by tuning dimensions before quality.",
    "Respectez une limite de poids en ajustant les dimensions avant la qualité.",
    "Ajusta primero las dimensiones y luego la calidad para cumplir un límite de tamaño.",
  ],
  [
    "guides/webp-to-jpg",
    "From WebP to JPG",
    "Passer de WebP à JPG",
    "De WebP a JPG",
    "Prepare a JPEG for a form that rejects WebP and check transparent edges.",
    "Préparez un JPEG pour un formulaire qui refuse le WebP et vérifiez les contours transparents.",
    "Prepara un JPEG para un formulario que rechaza WebP y revisa los bordes transparentes.",
  ],
  [
    "guides/static-qr",
    "Make a lasting QR code",
    "Créer un QR code durable",
    "Crear un código QR duradero",
    "Print a free static code and keep the destination under your control.",
    "Imprimez un code statique gratuit et gardez la maîtrise de sa destination.",
    "Imprime un código estático gratis y mantén el control de su destino.",
  ],
  [
    "guides/unique-password",
    "A unique password for every account",
    "Un mot de passe unique par compte",
    "Una contraseña única por cuenta",
    "Replace reused logins safely and plan for account recovery.",
    "Remplacez les mots de passe réutilisés et préparez la récupération de vos comptes.",
    "Sustituye las contraseñas repetidas y prepara la recuperación de tus cuentas.",
  ],
  [
    "guides",
    "Practical guides",
    "Guides pratiques",
    "Guías prácticas",
    "Step-by-step examples for photos, QR codes and account security.",
    "Des exemples pas à pas pour vos photos, QR codes et comptes en ligne.",
    "Ejemplos paso a paso para tus fotos, códigos QR y cuentas.",
  ],
  [
    "legal",
    "Legal notice",
    "Mentions légales",
    "Aviso legal",
    "Who operates Momentum Tools, how to contact the project and what to check before using an export.",
    "Gestion de Momentum Tools, coordonnées du projet et précautions avant d’utiliser un fichier exporté.",
    "Gestión de Momentum Tools, contacto del proyecto y precauciones antes de usar un archivo exportado.",
  ],
  [
    "merge-pdf",
    "Merge PDF files",
    "Fusionner des PDF",
    "Unir PDF online",
    "Combine two or more PDFs into one document. Set the order before downloading your merged PDF directly from your browser.",
    "Réunissez plusieurs PDF en un document. Choisissez l’ordre des fichiers avant de télécharger le PDF final depuis votre navigateur.",
    "Une varios archivos PDF gratis y sin registro. Ordena el currículum y los certificados y descarga un solo PDF sin subir tus documentos a un servidor.",
  ],
  [
    "images-to-pdf",
    "Images to PDF",
    "Images en PDF",
    "Imágenes a PDF",
    "Turn JPG and PNG photos into a single PDF with one image per A4 page. Reorder photos and keep their proportions.",
    "Transformez des photos JPG et PNG en un seul PDF. Organisez les images et conservez leurs proportions sur des pages A4.",
    "Convierte fotos JPG y PNG en un solo PDF. Ordena las imágenes y conserva sus proporciones en páginas A4.",
  ],
  [
    "compress-pdf",
    "Compress a PDF",
    "Compresser un PDF",
    "Comprimir PDF online",
    "Reduce PDF overhead without lowering image quality. Compare file sizes before downloading a smaller copy.",
    "Allégez la structure d’un PDF sans réduire la qualité des images. Comparez les tailles avant de télécharger la copie optimisée.",
    "Intenta reducir el tamaño de un PDF gratis sin alterar las imágenes. Compara el peso antes y después. Los escaneos pueden quedar igual.",
  ],
  [
    "pdf-a-word", "PDF to Word", "Convertir un PDF en Word", "Convertir PDF a Word gratis",
    "Turn selectable PDF text into an editable Word document in your browser. No uploads or account needed.",
    "Récupérez le texte sélectionnable d’un PDF dans un document Word modifiable, sans inscription ni envoi de fichier.",
    "Pasa de PDF a Word sin registro. Convierte el texto seleccionable en un documento DOCX editable sin subir tu archivo a Internet.",
  ],
];

for (const [slug, ...fields] of additions) {
  slugs.push(slug);
  languages.forEach((_, l) => {
    names[l].push(fields[l]);
    descriptions[l].push(fields[l + 3]);
  });
}
export const benefits = [
  "Free in your browser",
  "Gratuit dans votre navigateur",
  "Gratis en tu navegador",
];
export const related: Record<number, number[]> = {
  1: [12, 9],
  2: [13, 11],
  3: [14],
  4: [15],
  5: [10],
  9: [12, 1],
  10: [5],
  11: [2, 1],
  12: [9, 1],
  13: [2, 9],
  14: [3],
  15: [4],
  18: [19, 20, 21],
  19: [1, 18],
  20: [18, 1],
  21: [18, 20, 5],
};

const snippets: Record<number, string[]> = {
  0: [
    "Compress or convert photos, create static QR codes, generate passwords and time a speech. Free local tools in English, French and Spanish.",
    "Compressez vos photos, créez un QR code, générez un mot de passe ou estimez un discours. Des outils gratuits sans inscription, sur votre appareil.",
    "Une o comprime archivos PDF, convierte fotos en PDF y crea códigos QR gratis. Todo en tu navegador, sin registro y sin subir tus archivos.",
  ],
  2: [
    "Convert images between JPEG, PNG and WebP on your device. Check dimensions, quality and transparency before saving the result.",
    "Convertissez JPG, PNG et WebP sur votre appareil. Vérifiez dimensions, qualité et transparence avant de télécharger la nouvelle image.",
    "Convierte JPG, PNG y WebP en tu dispositivo. Comprueba dimensiones, calidad y transparencia antes de guardar el resultado.",
  ],
  3: [
    "Make a free static QR for a link, email, Wi-Fi network or contact. Adjust correction and download a PNG or SVG without an account.",
    "Créez un QR code statique gratuit pour un lien, un courriel, un réseau Wi-Fi ou un contact. Réglez la correction et téléchargez en PNG ou SVG.",
    "Crea un QR estático para enlaces, correo, Wi-Fi o contactos. Elige la corrección y descarga PNG o SVG gratis y sin cuenta.",
  ],
  4: [
    "Generate a password of 12 to 128 characters or an 18-word passphrase with browser randomness. Choose groups and exclude lookalikes.",
    "Générez localement un mot de passe de 12 à 128 caractères ou une phrase de 18 mots. Choisissez les groupes et excluez les caractères ambigus.",
    "Genera en tu navegador contraseñas de 12 a 128 caracteres o frases de 18 palabras. Elige grupos y excluye caracteres similares.",
  ],
  5: [
    "Count words, sentences, paragraphs and characters with or without spaces. Estimate reading and speaking times at your own pace.",
    "Comptez mots, phrases, paragraphes et caractères avec ou sans espaces. Estimez le temps de lecture et la durée de votre discours selon votre débit.",
    "Cuenta palabras, frases, párrafos y caracteres con o sin espacios. Calcula el tiempo de lectura y de discurso según tu ritmo.",
  ],
  6: [
    "How Momentum Tools uses local browser processing for everyday photo, writing and QR tasks, and how to report a problem.",
    "Découvrez le traitement local des images, textes et QR codes de Momentum Tools et les moyens de signaler un problème.",
    "Descubre cómo Momentum Tools procesa imágenes, textos y códigos QR en tu navegador y cómo informar de errores.",
  ],
  7: [
    "Learn what stays on your device, what hosting may log and how downloads, clipboard history and public GitHub issues affect your privacy.",
    "Découvrez quelles données restent sur votre appareil et les précautions à prendre pour les téléchargements, le presse-papiers et les tickets publics.",
    "Descubre qué datos quedan en el dispositivo y cómo proteger tus descargas, el portapapeles y tus informes públicos.",
  ],
  8: [
    "Report a bug, suggest a tool or improve a translation on GitHub. Learn which technical details help and what to keep private.",
    "Signalez un bug, suggérez un outil ou corrigez une traduction via GitHub. Consultez les détails utiles et les informations à garder privées.",
    "Informa de un error, sugiere una herramienta o mejora una traducción en GitHub. Consulta qué detalles incluir y cuáles mantener en privado.",
  ],
};
export const description = (i: number, l: number) =>
  snippets[i]?.[l] ?? descriptions[l][i];

export const legalId = slugs.indexOf("legal");

for (const [slug, tools, ...copies] of practical) {
  const id = slugs.push("guides/" + slug) - 1;
  guides.push(id);
  related[id] = tools;
  for (const tool of tools) related[tool].push(id);
  copies.forEach(([title, summary], language) => {
    names[language].push(title);
    descriptions[language].push(summary);
  });
}

export const cookieId = slugs.push("cookies") - 1;
[
  ["Cookie policy", "How Momentum Tools stores your choice, what Google Analytics measures and how to withdraw permission."],
  ["Politique de cookies", "Comment Momentum Tools conserve votre choix, ce que mesure Google Analytics et comment retirer votre accord."],
  ["Política de cookies", "Cómo guarda Momentum Tools tu decisión, qué mide Google Analytics y cómo retirar el consentimiento."],
].forEach(([title, summary], l) => {
  names[l].push(title);
  descriptions[l].push(summary);
});
