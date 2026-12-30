// Search and sharing metadata only. Keep page headings and introductions independent.
type Metadata = readonly [title: string, description: string];
export const toolMetadata: Record<string, Record<string, Metadata>> = {
  "image-compressor": {
    en: ["Compress JPG, PNG and WebP to a target size","Set a target in KB, adjust quality and compare image sizes before you download. Your photo stays in your browser."],
    fr: ["Compresser une image JPG, PNG ou WebP en ligne","Visez un poids précis en Ko pour une photo de formulaire. Réglez la qualité et vérifiez le résultat sans envoyer votre image à un serveur."],
    es: ["Comprimir imágenes JPG, PNG y WebP en KB","Elige el peso deseado en KB para tu foto, ajusta la calidad y comprueba el tamaño final sin subir el archivo a un servidor."],
  },
  "image-converter": {
    en: ["Convert WebP, JPG and PNG images online","Change a WebP image to JPG for a form or convert a PNG to WebP for the web. Choose the output format and download the result locally."],
    fr: ["Convertir une image entre WebP, JPG et PNG","Passez du WebP au JPG pour un formulaire ou du PNG au WebP pour votre site. Choisissez le format de sortie et téléchargez l’image sans inscription."],
    es: ["Convertir imágenes entre WebP, JPG y PNG","Convierte una foto WebP a JPG para un formulario o una imagen PNG a WebP para tu web. El archivo se procesa en tu navegador."],
  },
  "qr-code-generator": {
    en: ["Free QR code generator for Wi-Fi, links and vCards","Create a static QR code for a contact, guest Wi-Fi, a URL or text. Download a PNG for your screen or an SVG for print without signing up."],
    fr: ["Générateur gratuit de QR codes Wi-Fi, liens et vCards","Créez un QR code statique pour une fiche contact, le Wi-Fi, un lien ou du texte. Téléchargez le PNG pour un écran ou le SVG pour l’impression."],
    es: ["Generador de códigos QR gratis para WiFi, URL y vCard","Crea un código QR estático para un contacto, tu WiFi, un enlace o un texto. Descárgalo en PNG o SVG para imprimirlo sin registrarte."],
  },
  "password-generator": {
    en: ["Random password generator with custom rules","Choose a length and character types to match a site's password rules. Generate and copy a random password directly in your browser."],
    fr: ["Générateur de mots de passe aléatoires","Choisissez la longueur et les types de caractères exigés par le site. Générez et copiez un mot de passe aléatoire dans votre navigateur."],
    es: ["Generador de contraseñas aleatorias","Ajusta la longitud y los tipos de caracteres según los requisitos de cada cuenta. Genera y copia una contraseña en tu navegador."],
  },
  "word-counter": {
    en: ["Word counter with reading and speaking time","Count words and characters with or without spaces. Set your speaking speed to estimate how long a speech will take."],
    fr: ["Compteur de mots, caractères et temps de parole","Comptez les mots et les caractères avec ou sans espaces. Ajustez votre débit pour estimer la durée d’un discours ou le temps de lecture."],
    es: ["Contador de palabras y caracteres online gratis","Pega tu texto para contar palabras y caracteres con y sin espacios. Comprueba el límite de tu trabajo y calcula el tiempo de lectura o de exposición."],
  },
  "resize-image": {
    en: ["Resize an image in pixels online","Set the width of a JPG, PNG or WebP photo in pixels. The height adjusts automatically. See how to prepare a square photo for a form."],
    fr: ["Redimensionner une image en pixels","Choisissez la largeur en pixels de votre image JPG, PNG ou WebP. La hauteur s’ajuste automatiquement. Découvrez comment préparer une photo carrée."],
    es: ["Cambiar el tamaño de una imagen en píxeles","Elige el ancho en píxeles de una imagen JPG, PNG o WebP. La altura se ajusta automáticamente. Aprende a preparar una foto cuadrada."],
  },
  "text-case": {
    en: ["Convert uppercase to lowercase and title case","Fix text typed with Caps Lock on. Switch between lowercase, uppercase and title case, then copy the result without retyping."],
    fr: ["Convertir les majuscules en minuscules","Corrigez un texte saisi avec la touche Verr. Maj. activée. Passez en minuscules ou en majuscules et copiez le résultat sans tout retaper."],
    es: ["Pasar de mayúsculas a minúsculas y viceversa","Pega un texto escrito con el bloqueo de mayúsculas activado, cambia las letras a minúsculas y copia el resultado sin volver a escribirlo."],
  },
  "merge-pdf": {
    en: ["Merge PDF files locally in your browser","Combine 2 to 20 PDF files into one document. Reorder your résumé and certificates before downloading the merged PDF without uploading them."],
    fr: ["Fusionner des PDF sans envoyer ses fichiers","Réunissez de 2 à 20 fichiers PDF en un seul document. Classez votre CV et vos justificatifs dans l’ordre voulu avant de télécharger le PDF."],
    es: ["Unir PDF gratis sin subir archivos al servidor","Combina de 2 a 20 archivos PDF en tu navegador. Ordena el currículum y los certificados antes de descargar un único documento."],
  },
  "images-to-pdf": {
    en: ["Convert JPG and PNG images to one A4 PDF","Arrange up to 20 photos or receipts in order and create one PDF with an image on each A4 page. Keep the original proportions."],
    fr: ["Convertir des photos JPG et PNG en PDF A4","Classez jusqu’à 20 photos ou reçus et créez un seul PDF. Chaque image occupe une page A4 et conserve ses proportions."],
    es: ["Convertir imágenes JPG y PNG a PDF A4","Ordena hasta 20 fotos o recibos y crea un solo PDF con una imagen por página A4. Las fotos conservan sus proporciones."],
  },
  "compress-pdf": {
    en: ["Compress a PDF without lowering image quality","Optimize the PDF structure and compare file sizes before downloading. Scanned PDFs may stay the same size because images are left intact."],
    fr: ["Compresser un PDF sans dégrader les images","Optimisez la structure du PDF et comparez son poids avant et après compression. Un document scanné peut garder la même taille."],
    es: ["Comprimir PDF sin reducir la calidad de imagen","Optimiza la estructura del PDF y compara el peso antes y después. Los documentos escaneados pueden conservar el mismo tamaño."],
  },
  "pdf-a-word": {
    en: ["Convert PDF text to editable Word (DOCX)","Extract selectable text from a PDF résumé into an editable Word document in your browser. Scanned pages need OCR first."],
    fr: ["Convertir un PDF en Word modifiable (DOCX)","Récupérez le texte sélectionnable d’un CV en PDF pour le modifier dans Word. Les scans nécessitent une reconnaissance de texte préalable."],
    es: ["Convertir PDF a Word editable gratis (DOCX)","Pasa el texto seleccionable de tu CV en PDF a Word sin subirlo a un servidor. Si el PDF es una imagen, primero necesitarás OCR."],
  },
};
