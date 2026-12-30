import { examples } from "./examples";
import { practical } from "./practical";
import { slugs } from "./data";
import { cookieId, legalId } from "./data";
export function content(i: number, l: number) {
  return (pages[i] ?? []).map((row) => row[l]);
}
const pages: Record<number, [string, string][][]> = {};

// home
pages[0] = [
  [
    [
      "Start with the constraint",
      "Does the form reject your picture? Check whether it specifies a file type, a width in pixels or a maximum size in bytes. Use the converter for a type, the resizer for a width and the compressor for a file limit. Keep the original until the upload succeeds.",
    ],
    [
      "Commencez par la contrainte",
      "Un formulaire refuse votre photo ? Repérez le format accepté, la largeur en pixels et le poids maximal. Utilisez le convertisseur pour le format, le redimensionneur pour la largeur et le compresseur pour le poids. Gardez l’original jusqu’à la validation.",
    ],
    [
      "Empieza por el requisito",
      "¿Un formulario rechaza tu foto? Comprueba el formato, el ancho en píxeles y el peso máximo. Usa el conversor para el formato, la herramienta de tamaño para el ancho y el compresor para el peso. Guarda el original hasta que se acepte el envío.",
    ],
  ],
  [
    [
      "From a draft to a talk",
      "Paste a script into the word counter. Time one paragraph aloud and adjust your speaking rate. For a handout, check headings with the case converter and turn a public resource link into a printable QR code.",
    ],
    [
      "Du brouillon à la présentation",
      "Collez votre discours dans le compteur. Chronométrez un paragraphe à voix haute et réglez votre débit. Pour un support papier, vérifiez les titres avec le convertisseur de casse et transformez un lien public en QR code à imprimer.",
    ],
    [
      "Del borrador a la presentación",
      "Pega tu discurso en el contador. Cronometra un párrafo en voz alta y ajusta el ritmo. Para un folleto, revisa los títulos con el conversor de mayúsculas y convierte un enlace público en un código QR imprimible.",
    ],
  ],
  [
    [
      "Your device does the work",
      "Use a recent browser with JavaScript enabled. The tools work without an account. Download the result before leaving the page and check it in the application where you plan to use it.",
    ],
    [
      "Votre appareil fait le travail",
      "Utilisez un navigateur récent avec JavaScript activé. Aucun compte n’est nécessaire. Téléchargez le résultat avant de quitter la page et ouvrez-le dans l’application de destination pour le vérifier.",
    ],
    [
      "Tu dispositivo hace el trabajo",
      "Usa un navegador actualizado con JavaScript activado. No necesitas una cuenta. Descarga el resultado antes de salir y compruébalo en la aplicación donde vayas a utilizarlo.",
    ],
  ],
];

// image-compressor
pages[1] = [
  [
    [
      "Fit a photo into a form",
      "Drop the original image, then enter the limit in decimal kilobytes. For a 1 MB form choose 1000. Start at 75% quality. With a target, the tool uses the slider as a ceiling and tries lower settings until the encoded file fits. Leave the field empty to use exactly the selected setting.",
    ],
    [
      "Préparer une pièce jointe",
      "Déposez l’original et saisissez le plafond en kilo-octets décimaux. Pour un formulaire limité à 1 Mo, choisissez 1000. Commencez à 75 % de qualité. Avec une cible, le curseur fixe un plafond et l’outil essaie des valeurs plus basses pour respecter la limite. Laissez le champ vide pour appliquer votre réglage directement.",
    ],
    [
      "Preparar un archivo adjunto",
      "Arrastra el original e indica el límite en kilobytes decimales. Para un formulario de 1 MB, elige 1000. Empieza con un 75 % de calidad. Con un objetivo, el control fija un máximo y la herramienta prueba valores inferiores hasta cumplir el límite. Deja el campo vacío para aplicar el ajuste directamente.",
    ],
  ],
  [
    [
      "Read the numbers",
      "Imagine a 2.4 MB image turned into 480 kB. In decimal units the original is 2400 kB, so the new copy represents one fifth of the original. The size change reads −80%. The quality value beside the format is the encoder setting that produced the file. It can be lower than the slider if a size ceiling was active. Different browsers may choose different encodings for the same setting.",
    ],
    [
      "Lire les chiffres",
      "Imaginez une photo de 2,4 Mo passée à 480 Ko. En unités décimales, l’original représente 2400 Ko. La copie pèse donc un cinquième du fichier initial. La variation affichée est de −80 %. La qualité indiquée près du format correspond au réglage qui a produit le fichier. Elle peut être plus basse que le curseur en présence d’un plafond. Deux navigateurs peuvent encoder différemment avec le même réglage.",
    ],
    [
      "Interpreta las cifras",
      "Imagina una foto de 2,4 MB reducida a 480 kB. En unidades decimales el original ocupa 2400 kB. La copia pesa una quinta parte y el cambio mostrado es −80 %. La calidad junto al formato es el ajuste que produjo el archivo. Puede ser menor que el valor del control si había un límite. Dos navegadores pueden codificar de manera distinta con el mismo ajuste.",
    ],
  ],
  [
    [
      "Check the result",
      "Compare the original and the export side by side. Look at hair, fine lines and letters at normal viewing size. For an identity document open the downloaded copy and zoom in before submitting. If small print looks fuzzy, try a higher quality or reduce empty margins in an editor first.",
    ],
    [
      "Vérifier le résultat",
      "Comparez côte à côte la source et le résultat. Examinez cheveux, traits fins et lettres à la taille de consultation habituelle. Pour une pièce d’identité, ouvrez le téléchargement et zoomez avant l’envoi. Si les petites lignes sont floues, augmentez la qualité ou recadrez les marges inutiles dans un éditeur.",
    ],
    [
      "Comprueba el resultado",
      "Compara el original y la copia en paralelo. Fíjate en el pelo, las líneas finas y las letras al tamaño habitual. Para un documento, abre la descarga y amplía antes de enviarlo. Si la letra pequeña se ve borrosa, aumenta la calidad o recorta los márgenes innecesarios en un editor.",
    ],
  ],
  [
    [
      "Why is the result larger?",
      "A highly optimized source may already be smaller than a new encoding. Keep the smaller usable version.",
    ],
    [
      "Pourquoi le résultat est-il plus lourd ?",
      "Une source déjà optimisée peut peser moins que le nouvel encodage. Conservez la plus légère des versions lisibles.",
    ],
    [
      "¿Por qué pesa más?",
      "Una imagen ya optimizada puede ocupar menos que la nueva codificación. Conserva la versión legible más ligera.",
    ],
  ],
  [
    [
      "Does PNG stay PNG?",
      "PNG becomes WebP to retain transparent areas. For a required PNG, use the converter instead.",
    ],
    [
      "Le PNG reste-t-il en PNG ?",
      "Le PNG devient un WebP pour préserver les zones transparentes. Pour un PNG obligatoire, utilisez le convertisseur.",
    ],
    [
      "¿Se conserva el PNG?",
      "Se convierte en WebP para conservar las zonas transparentes. Si necesitas PNG, usa el conversor.",
    ],
  ],
  [
    [
      "What if 100 kB fails?",
      "Reduce the pixel width first. Dropping from 2400 to 1200 pixels quarters the pixel count at the same aspect ratio.",
    ],
    [
      "Que faire si 100 Ko est inaccessible ?",
      "Diminuez d’abord la largeur. Passer de 2400 à 1200 pixels divise le nombre de pixels par quatre à proportions constantes.",
    ],
    [
      "¿Y si no llego a 100 kB?",
      "Reduce el ancho. Pasar de 2400 a 1200 píxeles divide por cuatro la cantidad de píxeles con las mismas proporciones.",
    ],
  ],
  [
    [
      "Can I process an animation?",
      "Only one frame is exported. Keep the original for motion.",
    ],
    [
      "Puis-je traiter une animation ?",
      "Une seule image est exportée. Gardez la source pour conserver le mouvement.",
    ],
    [
      "¿Admite animación?",
      "Solo se exporta un fotograma. Conserva el original para mantener el movimiento.",
    ],
  ],
  [
    [
      "Where is the photo processed?",
      "In your tab. Large pictures can exhaust device memory even below the indicated limits. Close unused tabs and retry with a smaller original.",
    ],
    [
      "Où la photo est-elle traitée ?",
      "Dans l’onglet. Une grande photo peut saturer la mémoire même sous les limites indiquées. Fermez les onglets inutiles ou essayez une source plus petite.",
    ],
    [
      "¿Dónde se procesa la foto?",
      "En la pestaña. Una foto grande puede agotar la memoria aunque cumpla los límites. Cierra pestañas o prueba con un original más pequeño.",
    ],
  ],
];

// image-converter
pages[2] = [
  [
    ["Why does my logo have a white box around it?", "JPG replaces transparent pixels with white. Open the original transparent file again, export a PNG and place it on a dark background to check the edges. Converting the white JPG back to PNG cannot restore transparency."],
    ["Pourquoi mon logo a-t-il un fond blanc ?", "Le JPG remplace les pixels transparents par du blanc. Reprenez le fichier transparent d’origine, exportez-le en PNG et vérifiez les contours sur un fond sombre. Reconvertir le JPG en PNG ne rétablit pas la transparence."],
    ["¿Por qué aparece un fondo blanco en mi logotipo?", "El JPG sustituye los píxeles transparentes por blanco. Abre de nuevo el original transparente, expórtalo en PNG y revisa los bordes sobre un fondo oscuro. Volver a convertir el JPG a PNG no recupera la transparencia."],
  ],
  [
    [
      "Choose the destination first",
      "For an application that accepts photos only, select JPG. For a transparent signature choose PNG. For an illustrated website try WebP and compare it with the original on the page background. Drop the file, choose the output, then wait for the format shown beside the measured size to change before downloading.",
    ],
    [
      "Choisir selon la destination",
      "Pour une application qui accepte seulement des photos JPEG, choisissez JPG. Pour une signature transparente, préférez PNG. Sur un site illustré, essayez WebP et comparez sur le fond réel de la page. Déposez le fichier, choisissez la sortie et attendez que le format affiché avec le poids soit mis à jour avant de télécharger.",
    ],
    [
      "Elige según el destino",
      "Para una aplicación que solo acepta fotos JPEG elige JPG. Para una firma transparente elige PNG. Para una web ilustrada prueba WebP sobre el fondo real de la página. Arrastra la imagen, selecciona el formato y espera a que se actualice junto al tamaño antes de descargar.",
    ],
  ],
  [
    [
      "Choose a quality setting",
      "For a photo sent by email, try a JPEG at 85% and compare it with the initial 94% copy. Use the same dimensions and view a patterned area, such as a shirt or foliage. For a screenshot containing a price, inspect the decimal point and the edges of small letters. If reducing quality makes them unclear, compare a PNG. A larger file may be preferable when a customer must read every number.",
    ],
    [
      "Régler la qualité",
      "Pour une photo envoyée par courriel, essayez un JPEG à 85 % puis comparez avec la première copie à 94 %. Gardez les dimensions et examinez une zone riche en motifs comme une chemise ou du feuillage. Pour une capture de prix, vérifiez la virgule et les contours des petites lettres. Si elles deviennent floues, comparez avec un PNG. Un fichier plus lourd peut être préférable lorsque chaque chiffre doit rester lisible.",
    ],
    [
      "Ajusta la calidad",
      "Para enviar una foto por correo prueba un JPEG al 85 % y compáralo con la copia inicial al 94 %. Mantén las dimensiones y revisa zonas con texturas como una camisa o las hojas de un árbol. En una captura con un precio revisa la coma y los bordes de letras pequeñas. Si pierden nitidez, compara con PNG. Un archivo mayor puede convenir si el cliente debe leer cada cifra.",
    ],
  ],
  [
    [
      "Will JPG keep transparent corners?",
      "The tool paints the canvas white before drawing a JPEG. For another background, flatten your artwork on that color before conversion.",
    ],
    [
      "Le JPG garde-t-il les coins transparents ?",
      "Le canevas est rempli de blanc avant la création du JPEG. Pour un autre fond, aplatissez d’abord votre illustration sur la couleur souhaitée.",
    ],
    [
      "¿El JPG mantiene esquinas transparentes?",
      "El lienzo se rellena de blanco antes de generar el JPEG. Para otro fondo, combina la imagen con ese color antes de convertirla.",
    ],
  ],
  [
    [
      "Why is quality hidden for PNG?",
      "PNG encodes the resulting pixels losslessly. A JPEG saved as PNG still shows the original compression marks.",
    ],
    [
      "Pourquoi la qualité disparaît-elle pour le PNG ?",
      "Le PNG encode les pixels obtenus sans perte. Un JPEG converti en PNG conserve les défauts de sa compression initiale.",
    ],
    [
      "¿Por qué no hay calidad para PNG?",
      "PNG guarda los píxeles resultantes sin pérdidas. Pasar de JPEG a PNG no elimina los defectos anteriores.",
    ],
  ],
  [
    [
      "Can I rename a file instead?",
      "An extension alone does not change the bytes. This tool decodes the image and creates a new file.",
    ],
    [
      "Suffit-il de renommer le fichier ?",
      "Changer l’extension ne change pas les données. Ici, l’image est décodée puis enregistrée dans un nouveau fichier.",
    ],
    [
      "¿Basta con cambiar el nombre?",
      "Cambiar la extensión no cambia los datos. Aquí se decodifica la imagen y se crea un archivo nuevo.",
    ],
  ],
  [
    [
      "Which details can change?",
      "Animation becomes a still frame. Metadata and color profiles may change. Keep the source if accurate print color or camera records matter.",
    ],
    [
      "Quels détails peuvent changer ?",
      "Une animation devient une image fixe. Métadonnées et profils colorimétriques peuvent changer. Gardez l’original pour l’impression ou les données de prise de vue.",
    ],
    [
      "¿Qué detalles pueden cambiar?",
      "La animación pasa a un fotograma. Los metadatos y perfiles de color pueden cambiar. Guarda el original para imprimir o conservar datos de cámara.",
    ],
  ],
  [
    [
      "Why did export fail?",
      "Your browser may decode a format without supporting export. Try PNG, a recent browser or a smaller image. Processing stays on this device.",
    ],
    [
      "Pourquoi l’export échoue-t-il ?",
      "Un navigateur peut lire un format sans savoir l’exporter. Essayez le PNG, un navigateur récent ou une image plus petite. Le traitement reste local.",
    ],
    [
      "¿Por qué falla la exportación?",
      "El navegador puede leer un formato sin poder exportarlo. Prueba PNG, un navegador actualizado o una imagen menor. El proceso es local.",
    ],
  ],
];

// qr-code-generator
pages[3] = [
  [
    [
      "Start with the intended action",
      "For a menu paste the full HTTPS address into the text field. For a business card select vCard and enter a name and telephone number. For a guest network select Wi-Fi, enter the exact network name and WPA password. Everyone with the printed code can read the credentials. Use a separate guest network.",
    ],
    [
      "Partir de l’action attendue",
      "Pour un menu, collez l’adresse HTTPS complète dans le champ texte. Pour une carte de visite, sélectionnez vCard et indiquez un nom et un téléphone. Pour un réseau invité, choisissez Wi-Fi et saisissez le nom exact du réseau et le mot de passe WPA. Toute personne ayant le code peut lire les identifiants. Utilisez un réseau invité distinct.",
    ],
    [
      "Empieza por la acción deseada",
      "Para un menú pega la dirección HTTPS completa en el campo de texto. Para una tarjeta selecciona vCard e introduce nombre y teléfono. Para una red de invitados elige Wi-Fi e introduce el nombre exacto de la red y la contraseña WPA. Cualquiera que tenga el código podrá leer los datos. Usa una red separada.",
    ],
  ],
  [
    [
      "Match the template to the reader",
      "Choose Email to open a draft or Phone to suggest a call. Include the international dialing prefix for a printed card used abroad. For a URL, open it in a private tab first to check that visitors can reach it without your session. Download the PNG at 512 pixels for a small screen test, or use 1024 or 2048 pixels if another app will resize it. Scan the actual exported file after inserting it into a document.",
    ],
    [
      "Adapter le modèle au lecteur",
      "Choisissez Courriel pour ouvrir un brouillon ou Téléphone pour proposer un appel. Ajoutez l’indicatif international sur une carte destinée à l’étranger. Pour une URL, ouvrez d’abord un onglet privé afin de vérifier que la page reste accessible sans votre session. Essayez le PNG à 512 pixels sur petit écran ou 1024 et 2048 pixels si une autre application doit le redimensionner. Testez le fichier exporté une fois intégré au document.",
    ],
    [
      "Adapta la plantilla al lector",
      "Elige Correo electrónico para abrir un borrador o Teléfono para proponer una llamada. Incluye el prefijo internacional si la tarjeta se usará en el extranjero. Para una URL comprueba en una pestaña privada que se abre sin tu sesión. Descarga el PNG a 512 píxeles para una prueba en pantalla pequeña o usa 1024 o 2048 si otra aplicación cambiará el tamaño. Escanea el archivo exportado después de insertarlo en el documento.",
    ],
  ],
  [
    [
      "Does the code expire?",
      "The pattern contains the data itself. A web link still depends on its domain and page remaining available.",
    ],
    [
      "Le code expire-t-il ?",
      "Le motif contient les données elles-mêmes. Un lien dépend toujours de la disponibilité de son domaine et de sa page.",
    ],
    [
      "¿Caduca el código?",
      "El dibujo contiene los datos. Un enlace sigue dependiendo de que estén disponibles el dominio y la página.",
    ],
  ],
  [
    [
      "PNG or SVG?",
      "Use PNG for a screen or message. SVG scales cleanly for a poster. Preserve the white border on all sides.",
    ],
    [
      "PNG ou SVG ?",
      "Utilisez PNG pour un écran ou un message. Le SVG convient aux affiches agrandies. Gardez la marge blanche sur les quatre côtés.",
    ],
    [
      "¿PNG o SVG?",
      "Usa PNG en pantalla o mensajes. SVG se amplía bien para carteles. Conserva el margen blanco en los cuatro lados.",
    ],
  ],
  [
    [
      "What does correction change?",
      "Start at M. Q or H can tolerate more damage but may produce a denser grid. Recheck the printed size.",
    ],
    [
      "Quel niveau de correction choisir ?",
      "Commencez par M. Q ou H tolèrent davantage de dommages mais peuvent densifier la grille. Vérifiez le rendu imprimé.",
    ],
    [
      "¿Qué corrección elijo?",
      "Empieza con M. Q o H toleran más daños pero pueden generar una cuadrícula más densa. Verifica el tamaño impreso.",
    ],
  ],
  [
    [
      "Why does a short message fail?",
      "Some characters need several bytes. The counter measures input length, not encoded capacity. Shorten long links or lower correction.",
    ],
    [
      "Pourquoi un texte court échoue-t-il ?",
      "Certains caractères occupent plusieurs octets. Le compteur mesure la longueur saisie, pas la capacité encodée. Raccourcissez le lien ou réduisez la correction.",
    ],
    [
      "¿Por qué falla un mensaje corto?",
      "Algunos caracteres requieren varios bytes. El contador mide la longitud introducida, no la capacidad codificada. Acorta el enlace o reduce la corrección.",
    ],
  ],
  [
    [
      "How can I verify it?",
      "Scan a sample on two phones. Read the proposed action before accepting. Your browser creates the code locally, so the destination has not been checked.",
    ],
    [
      "Comment contrôler le résultat ?",
      "Scannez un essai sur deux téléphones. Lisez l’action proposée avant de valider. Votre navigateur crée le code localement sans vérifier la destination.",
    ],
    [
      "¿Cómo lo compruebo?",
      "Escanea una muestra con dos teléfonos. Lee la acción propuesta antes de aceptarla. El navegador genera el código localmente sin verificar el destino.",
    ],
  ],
];

// password-generator
pages[4] = [
  [
    [
      "Create a credential you can save",
      "Open your password manager and select the correct account first. Check the maximum length and allowed punctuation on the destination site. Keep the default 20 characters if accepted. Changing the slider or a category immediately replaces the current result. Copy only after the final adjustment.",
    ],
    [
      "Créer et conserver un identifiant",
      "Ouvrez votre gestionnaire de mots de passe et sélectionnez le bon compte. Vérifiez la longueur maximale et les signes autorisés sur le site de destination. Gardez les 20 caractères proposés si possible. Modifier la longueur ou une catégorie remplace immédiatement le résultat. Copiez seulement après le dernier réglage.",
    ],
    [
      "Genera una clave que puedas guardar",
      "Abre tu gestor de contraseñas y selecciona la cuenta correcta. Comprueba la longitud máxima y los signos permitidos por el sitio. Conserva los 20 caracteres iniciales si se admiten. Cambiar la longitud o una categoría sustituye el resultado de inmediato. Copia después del último ajuste.",
    ],
  ],
  [
    [
      "Choose a mode",
      "Use character mode if a website asks for letters, digits or punctuation. Select the groups it accepts and leave the rest unchecked. For a service that accepts long credentials, try the 18-word option. Words are drawn independently from 64 entries in the current language, so a word may appear twice. Keep all words and hyphens. The character slider and exclusions apply only in character mode. Always check that the destination accepts the complete length before saving.",
    ],
    [
      "Choisir un mode",
      "Utilisez le mode caractères pour un site qui impose lettres, chiffres ou ponctuation. Cochez les groupes admis et décochez les autres. Pour un service acceptant les identifiants longs, essayez la phrase de 18 mots. Les tirages sont indépendants parmi 64 mots dans la langue active. Un mot peut donc apparaître deux fois. Gardez tous les mots et traits d’union. Le curseur et les exclusions concernent uniquement le mode caractères. Vérifiez que le service accepte la longueur entière avant d’enregistrer.",
    ],
    [
      "Elige un modo",
      "Usa el modo de caracteres si el sitio exige letras, cifras o signos. Marca los grupos admitidos y desmarca los demás. Cuando se acepten claves largas, prueba la frase de 18 palabras. Las extracciones son independientes entre 64 palabras del idioma activo. Una palabra puede repetirse. Conserva todas las palabras y guiones. Los ajustes de longitud y exclusiones solo se aplican al modo de caracteres. Comprueba que se admite la longitud completa antes de guardar.",
    ],
  ],
  [
    [
      "How is it generated?",
      "The browser supplies random bytes through Web Crypto. The tool discards unsuitable draws and repeats until each selected group appears. At least one group stays active.",
    ],
    [
      "Comment le résultat est-il généré ?",
      "Le navigateur fournit des octets aléatoires via Web Crypto. L’outil écarte les tirages inadaptés et recommence jusqu’à inclure chaque groupe choisi. Un groupe au moins reste actif.",
    ],
    [
      "¿Cómo se genera?",
      "El navegador aporta bytes aleatorios con Web Crypto. La herramienta descarta extracciones inadecuadas y repite hasta incluir cada grupo elegido. Siempre queda al menos uno activo.",
    ],
  ],
  [
    [
      "When should I exclude similar characters?",
      "When typing from paper, excluding lookalikes reduces confusion. Keep a long length because the alphabet gets smaller.",
    ],
    [
      "Quand exclure les caractères ambigus ?",
      "Pour une saisie depuis un papier, éliminer les lettres et chiffres proches limite les confusions. Gardez une longueur élevée car l’alphabet se réduit.",
    ],
    [
      "¿Cuándo excluyo caracteres similares?",
      "Al transcribir desde papel reduces confusiones. Mantén una longitud elevada porque se reduce el alfabeto.",
    ],
  ],
  [
    [
      "Can I recover a previous result?",
      "The tool keeps no password history. Save the new entry in a trusted manager before leaving the page.",
    ],
    [
      "Puis-je retrouver le résultat précédent ?",
      "L’outil ne tient aucun historique. Enregistrez la nouvelle entrée dans un gestionnaire fiable avant de quitter la page.",
    ],
    [
      "¿Puedo recuperar un resultado anterior?",
      "La herramienta no guarda historial. Guarda la entrada en un gestor fiable antes de salir.",
    ],
  ],
  [
    [
      "Is copying private?",
      "Clipboard history and device synchronization may retain copies. Avoid shared devices and clear history after use.",
    ],
    [
      "La copie est-elle confidentielle ?",
      "L’historique du presse-papiers et la synchronisation peuvent conserver des copies. Évitez les appareils partagés et videz l’historique après usage.",
    ],
    [
      "¿La copia es privada?",
      "El historial del portapapeles y la sincronización pueden guardar copias. Evita equipos compartidos y borra el historial después.",
    ],
  ],
  [
    [
      "Can I reuse it?",
      "Generate a fresh value for every account. If a service exposes one password, a unique credential limits the risk to your other accounts.",
    ],
    [
      "Puis-je le réutiliser ?",
      "Générez une valeur différente pour chaque compte. Si un service expose un mot de passe, son caractère unique limite les risques pour les autres comptes.",
    ],
    [
      "¿Puedo reutilizarla?",
      "Genera una distinta para cada cuenta. Si un servicio expone una contraseña, usar una clave única limita el riesgo para las demás cuentas.",
    ],
  ],
];

// word-counter
pages[5] = [
  [
    [
      "Time a presentation",
      "Paste only what you will say. Remove stage directions, citations you will skip and slide numbers. Read a representative passage for one minute and put that word count into the speaking field. At 130 words per minute a 650-word script takes about five minutes before questions or pauses.",
    ],
    [
      "Chronométrer une présentation",
      "Collez uniquement les phrases que vous prononcerez. Retirez les indications scéniques, les références non lues et les numéros de diapositives. Lisez un passage représentatif pendant une minute et reportez son nombre de mots dans le champ Parole. À 130 mots par minute, un discours de 650 mots dure environ cinq minutes avant pauses et questions.",
    ],
    [
      "Calcula una presentación",
      "Pega solo lo que dirás. Quita indicaciones, referencias que omitirás y números de diapositiva. Lee un fragmento representativo durante un minuto e introduce el recuento en Discurso. A 130 palabras por minuto, un texto de 650 palabras dura unos cinco minutos sin contar pausas ni preguntas.",
    ],
  ],
  [
    [
      "Check an assignment limit",
      "If an editor asks for 1500 characters without spaces, compare that specific count with the limit. The regular character total includes spaces and line breaks. An emoji and its modifiers may form a single visible unit. For a report excluding references, count the body separately by pasting only the relevant selection. Keep the original in your editor. The reset button clears the text here and the copy button transfers the figures rather than your draft.",
    ],
    [
      "Vérifier une limite de rédaction",
      "Si la consigne indique 1500 caractères hors espaces, comparez le plafond au compteur correspondant. Le total ordinaire comprend les espaces et les retours à la ligne. Un emoji et ses modificateurs peuvent former une seule unité visible. Pour un rapport hors bibliographie, collez uniquement le corps du document. Conservez l’original dans votre éditeur. Le bouton de réinitialisation efface le texte de cette page et la copie transfère les chiffres sans le brouillon.",
    ],
    [
      "¿Cómo contar caracteres con y sin espacios?",
      "Prueba con «Hola, Ana» sin las comillas. Son 2 palabras, 9 caracteres con espacios y 8 sin espacios. La coma cuenta en ambos casos. Si el formulario admite 1500 caracteres sin espacios y tienes 1512, elimina al menos 12 letras o signos. Quitar espacios no reduce esa cifra. El total normal incluye espacios y saltos de línea. Un emoji con modificadores puede formar una sola unidad visible. Para un informe sin bibliografía, pega solo el cuerpo del documento. Conserva el original en el editor. Restablecer borra el texto de esta página y copiar transfiere las cifras sin el borrador.",
    ],
  ],
  [
    [
      "What counts as a word?",
      "Intl.Segmenter uses the page language. Apostrophes, numbers and hyphens can differ from a simple split at spaces.",
    ],
    [
      "Qu’est-ce qu’un mot ?",
      "Intl.Segmenter utilise la langue de la page. Apostrophes, nombres et traits d’union peuvent donner un autre résultat qu’un découpage aux espaces.",
    ],
    [
      "¿Qué cuenta como palabra?",
      "Intl.Segmenter usa el idioma de la página. Apóstrofos, números y guiones pueden dar un resultado distinto a dividir por espacios.",
    ],
  ],
  [
    [
      "Do emojis count?",
      "A combined emoji can be one visible character. Some submission forms measure bytes or code units instead.",
    ],
    [
      "Les emojis comptent-ils ?",
      "Un emoji composé peut compter comme un seul caractère visible. Certains formulaires comptent plutôt les octets ou les unités de code.",
    ],
    [
      "¿Cuentan los emojis?",
      "Un emoji compuesto puede contar como un carácter visible. Algunos formularios cuentan bytes o unidades de código.",
    ],
  ],
  [
    [
      "How are paragraphs separated?",
      "A blank line starts another paragraph. A single line break adds a line. Visual wrapping leaves both counts unchanged.",
    ],
    [
      "Comment séparer les paragraphes ?",
      "Une ligne vide sépare deux paragraphes. Un retour simple ajoute une ligne. Le renvoi automatique à l’écran ne change aucun des deux comptes.",
    ],
    [
      "¿Cómo se separan los párrafos?",
      "Una línea vacía separa párrafos. Un salto simple suma una línea. El ajuste visual no altera las cifras.",
    ],
  ],
  [
    [
      "Why one minute for two words?",
      "Durations round up to whole minutes for planning. Adjust reading and speaking independently. Rehearse to account for slides and audience interaction.",
    ],
    [
      "Pourquoi une minute pour deux mots ?",
      "Les durées sont arrondies à la minute supérieure. Réglez séparément lecture et parole. Une répétition permet de tenir compte des diapositives et du public.",
    ],
    [
      "¿Por qué un minuto para dos palabras?",
      "Las duraciones se redondean al minuto superior. Ajusta por separado lectura y discurso. Ensaya para incluir diapositivas e interacción.",
    ],
  ],
  [
    [
      "What gets copied?",
      "Only the statistics. The text is analyzed in your browser. Clear the field when you finish on a shared computer.",
    ],
    [
      "Que contient la copie ?",
      "Seulement les statistiques. Le navigateur analyse le texte localement. Effacez le champ après utilisation sur un ordinateur partagé.",
    ],
    [
      "¿Qué se copia?",
      "Solo las estadísticas. El texto se analiza en tu navegador. Borra el campo al terminar en un ordenador compartido.",
    ],
  ],
];

// about
pages[6] = [
  [
    [
      "Why Momentum Tools exists",
      "Preparing an attachment or timing a talk should take less time than creating an account. These free tools put the controls beside the result so you can test one change at a time. Choose English, French or Spanish from the header to keep the same task in view.",
    ],
    [
      "Pourquoi Momentum Tools existe",
      "Préparer une pièce jointe ou chronométrer un discours devrait prendre moins de temps que créer un compte. Ces outils gratuits rapprochent réglages et résultats pour tester un changement à la fois. Le menu de langue garde la même page en français, anglais ou espagnol.",
    ],
    [
      "Por qué existe Momentum Tools",
      "Preparar un archivo o medir un discurso debería llevar menos tiempo que crear una cuenta. Estas herramientas gratuitas reúnen controles y resultados para probar un cambio cada vez. El menú de idioma mantiene la misma página en español, francés o inglés.",
    ],
  ],
  [
    [
      "How to check our work",
      "The pages are built with Astro. Browser tests check examples such as reading a generated code back and opening image downloads. Local processing depends on your browser. If a format fails, tell us the browser version and the steps using a sample without private data.",
    ],
    [
      "Comment vérifier le résultat",
      "Astro génère les pages. Des tests dans le navigateur vérifient notamment le décodage d’un QR et le format des téléchargements. Le traitement dépend de votre navigateur. En cas d’échec, indiquez sa version et les étapes avec un exemple sans données privées.",
    ],
    [
      "Cómo verificar los resultados",
      "Astro genera las páginas. Las pruebas en navegador comprueban la lectura de un código generado y el formato de las descargas. El proceso depende del navegador. Si falla, indica su versión y los pasos con un ejemplo sin datos privados.",
    ],
  ],
];

// privacy
pages[7] = [
  [
    [
      "What stays in the tab",
      "The tools process files, text and generated passwords on this device. The application does not send those inputs to a server or save them in local storage. Generating a QR does not open its destination. Scanning it can connect you to another service.",
    ],
    [
      "Ce qui reste dans l’onglet",
      "Les outils traitent fichiers, textes et mots de passe sur cet appareil. L’application ne transmet pas les saisies à un serveur et ne les inscrit pas dans le stockage local. Créer un QR ne visite pas sa destination. Le scanner peut ouvrir un service tiers.",
    ],
    [
      "Qué queda en la pestaña",
      "Las herramientas procesan archivos, textos y contraseñas en tu dispositivo. La aplicación no envía esos datos a un servidor ni los guarda en el almacenamiento local. Crear un QR no abre el destino. Escanearlo puede conectarte a otro servicio.",
    ],
  ],
  [
    [
      "What can persist",
      "Your browser may restore fields, sync the clipboard or use enhanced spelling services. Downloads remain on disk until you remove them. On shared equipment clear the clipboard, remove exported files and close the tab. Do not paste secrets into text tools.",
    ],
    [
      "Ce qui peut persister",
      "Votre navigateur peut restaurer les champs, synchroniser le presse-papiers ou recourir à une correction orthographique en ligne. Les fichiers téléchargés restent sur le disque. Sur un appareil partagé, videz le presse-papiers, supprimez les exports et fermez l’onglet. Évitez les secrets dans les outils de texte.",
    ],
    [
      "Qué puede permanecer",
      "El navegador puede restaurar campos, sincronizar el portapapeles o usar corrección ortográfica en línea. Las descargas quedan en el disco. En equipos compartidos, vacía el portapapeles, elimina los archivos y cierra la pestaña. Evita pegar secretos en las herramientas de texto.",
    ],
  ],
  [
    [
      "Network and contact",
      "Hosting can process your IP address, requested path and browser information to deliver pages and protect the service. GitHub applies its own policy when you follow the contact link. Issues are public. Use the email below for personal requests.",
    ],
    [
      "Réseau et contact",
      "L’hébergement peut traiter votre adresse IP, le chemin demandé et des informations sur le navigateur pour servir et sécuriser les pages. GitHub applique sa propre politique si vous suivez le lien de contact. Les tickets sont publics. Pour une demande personnelle, utilisez le courriel ci-dessous.",
    ],
    [
      "Red y contacto",
      "El alojamiento puede tratar tu dirección IP, la ruta y datos del navegador para servir y proteger las páginas. GitHub aplica su propia política al seguir el enlace de contacto. Los informes son públicos. Para consultas personales utiliza el correo indicado abajo.",
    ],
  ],
];

// contact
pages[8] = [
  [
    [
      "Report a problem",
      "Open a public issue with a GitHub account. Include the tool, language, browser version and steps. For example, describe the input dimensions, chosen format and actual result. Remove personal details from screenshots. Never attach a password, private image or Wi-Fi code.",
    ],
    [
      "Signaler un problème",
      "Ouvrez un ticket public avec un compte GitHub. Indiquez l’outil, la langue, la version du navigateur et les étapes. Pour une image, précisez les dimensions, le format choisi et le résultat obtenu. Masquez les données personnelles des captures. Ne joignez jamais de mot de passe, de photo privée ou de QR Wi-Fi.",
    ],
    [
      "Informar de un problema",
      "Abre una incidencia pública con una cuenta de GitHub. Incluye la herramienta, el idioma, la versión del navegador y los pasos. Indica las dimensiones, el formato elegido y el resultado. Oculta los datos personales de las capturas. Nunca adjuntes contraseñas, fotos privadas ni códigos Wi-Fi.",
    ],
  ],
  [
    [
      "Suggest an improvement",
      "Describe the task and what would make it easier. For a translation, quote the current wording and suggest a replacement in context.",
    ],
    [
      "Proposer une amélioration",
      "Décrivez la tâche et ce qui la simplifierait. Pour une traduction, citez le texte actuel et proposez une formulation dans son contexte.",
    ],
    [
      "Sugerir una mejora",
      "Describe la tarea y qué la facilitaría. Para una traducción, cita el texto actual y propón una alternativa en contexto.",
    ],
  ],
];

// resize-image
pages[9] = [
  [
    ["Need a 600 × 600 photo?", "A 1200 × 900 photo becomes 600 × 450 at a width of 600 pixels. For a square result, crop a copy to 900 × 900 in your photo editor first. Then set the width here to 600 and check both dimensions before downloading."],
    ["Comment obtenir une photo de 600 × 600 pixels ?", "Une photo de 1200 × 900 pixels passe à 600 × 450 si vous réglez la largeur sur 600. Pour obtenir un carré, recadrez d’abord une copie en 900 × 900 dans votre éditeur photo. Réglez ensuite la largeur ici sur 600 et vérifiez les deux dimensions avant le téléchargement."],
    ["¿Necesitas una foto de 600 × 600 píxeles?", "Una foto de 1200 × 900 queda en 600 × 450 al elegir un ancho de 600. Para obtener un cuadrado, recorta primero una copia a 900 × 900 en tu editor de fotos. Después, fija aquí el ancho en 600 y comprueba ambas dimensiones antes de descargarla."],
  ],
  [
    [
      "Plan the width",
      "For a picture displayed at 600 CSS pixels, try 1200 pixels for a high density display if the source is large enough. Enter the width, choose an export format and read the output dimensions. A 1600 × 900 original set to 800 becomes 800 × 450.",
    ],
    [
      "Prévoir la largeur",
      "Pour une image affichée sur 600 pixels CSS, essayez 1200 pixels sur écran haute densité si la source le permet. Saisissez la largeur, choisissez un format et lisez les dimensions de sortie. Une source de 1600 × 900 réglée à 800 devient une image de 800 × 450.",
    ],
    [
      "Calcula el ancho",
      "Para una imagen que ocupa 600 píxeles CSS prueba 1200 en pantallas de alta densidad si el original lo permite. Introduce el ancho, elige el formato y lee las dimensiones. Una foto de 1600 × 900 ajustada a 800 pasa a 800 × 450.",
    ],
  ],
  [
    [
      "A portrait for a profile",
      "A portrait measuring 2400 × 3600 pixels must fit a box 600 pixels wide and 800 high. Setting the width to 600 would give a height of 900. Start with the limiting side instead. Multiply 800 by 2400 and divide by 3600. A width of 533 pixels fits both limits after rounding. Check the displayed dimensions before downloading. If the service demands exactly 600 × 800, crop to a 3:4 ratio first and leave room around the face.",
    ],
    [
      "Un portrait pour un profil",
      "Un portrait de 2400 × 3600 pixels doit tenir dans un cadre de 600 pixels de large et 800 de haut. Une largeur de 600 donnerait 900 pixels de haut. Partez du côté qui limite la taille. Multipliez 800 par 2400 et divisez par 3600. Une largeur de 533 pixels respecte les deux limites après arrondi. Vérifiez les dimensions affichées avant le téléchargement. Si le service exige exactement 600 × 800, recadrez d’abord en 3:4 en gardant de l’espace autour du visage.",
    ],
    [
      "Un retrato para un perfil",
      "Un retrato de 2400 × 3600 píxeles debe caber en un marco de 600 de ancho y 800 de alto. Con ancho 600 la altura sería de 900. Empieza por el lado que limita el tamaño. Multiplica 800 por 2400 y divide por 3600. Un ancho de 533 píxeles cumple ambos límites tras redondear. Comprueba las dimensiones antes de descargar. Si el servicio exige exactamente 600 × 800, recorta primero a una proporción de 3:4 con margen alrededor de la cara.",
    ],
  ],
  [
    [
      "Can I set a height?",
      "Multiply the desired height by the original width and divide by the original height. Round to a whole pixel.",
    ],
    [
      "Puis-je imposer une hauteur ?",
      "Multipliez la hauteur souhaitée par la largeur initiale et divisez par la hauteur initiale. Arrondissez au pixel entier.",
    ],
    [
      "¿Puedo elegir la altura?",
      "Multiplica la altura deseada por el ancho original y divide por la altura original. Redondea al píxel entero.",
    ],
  ],
  [
    [
      "Can I make a square?",
      "Only from a square original. Crop a rectangle first to avoid stretching faces.",
    ],
    [
      "Puis-je obtenir un carré ?",
      "Seulement depuis un carré. Recadrez d’abord un rectangle pour éviter de déformer les visages.",
    ],
    [
      "¿Puedo crear un cuadrado?",
      "Solo a partir de un cuadrado. Recorta primero el rectángulo para evitar deformar las caras.",
    ],
  ],
  [
    [
      "Does enlarging sharpen a photo?",
      "Extra pixels are interpolated. Start with the highest resolution original.",
    ],
    [
      "Agrandir améliore-t-il la netteté ?",
      "Les pixels ajoutés sont interpolés. Partez de l’original de meilleure résolution.",
    ],
    [
      "¿Ampliar mejora la nitidez?",
      "Los píxeles adicionales se interpolan. Usa el original de mayor resolución.",
    ],
  ],
  [
    [
      "Why a white background?",
      "JPEG has no transparency. Choose PNG or WebP for a cutout.",
    ],
    [
      "Pourquoi un fond blanc ?",
      "Le JPEG ne gère pas la transparence. Préférez PNG ou WebP pour un détourage.",
    ],
    [
      "¿Por qué aparece un fondo blanco?",
      "JPEG no admite transparencia. Usa PNG o WebP para un recorte transparente.",
    ],
  ],
  [
    [
      "Will the file fit a byte limit?",
      "Dimensions alone cannot guarantee that. Save locally and use the compressor with the actual limit.",
    ],
    [
      "Le fichier respectera-t-il une limite de poids ?",
      "Les dimensions seules ne le garantissent pas. Enregistrez localement et précisez la limite dans le compresseur.",
    ],
    [
      "¿Se cumplirá un límite de peso?",
      "Las dimensiones no lo garantizan. Guarda el resultado local y usa el compresor con el límite real.",
    ],
  ],
];

// text-case
pages[10] = [
  [
    [
      "Clean up a heading",
      "Paste the source into the first field. Select ABC for capitals, abc for lowercase or Abc Def for word initials. Compare both fields, correct any product names after pasting into your editor and keep the original until the document is final.",
    ],
    [
      "Harmoniser un titre",
      "Collez la source dans le premier champ. Choisissez ABC pour les majuscules, abc pour les minuscules ou Abc Def pour les initiales. Comparez les champs, corrigez les noms de produits dans votre éditeur après collage et gardez la source jusqu’à validation.",
    ],
    [
      "Unifica un título",
      "Pega el original en el primer campo. Elige ABC para mayúsculas, abc para minúsculas o Abc Def para las iniciales. Compara los campos, corrige nombres de productos en tu editor después de pegar y guarda el original hasta terminar.",
    ],
  ],
  [
    [
      "Review a list before sending it",
      "Suppose a spreadsheet contains one city per row with inconsistent capitalization. Copy just that column, apply initial capitals, then paste into a new column for comparison. Check names with small joining words and apostrophes. The converter does not know which words a local style guide keeps lowercase. A name such as Rio de Janeiro becomes Rio De Janeiro. Restore the lowercase de before export. Keep the original column until you have checked every exceptional name.",
    ],
    [
      "Relire une liste avant envoi",
      "Votre tableur contient une ville par ligne avec des majuscules irrégulières. Copiez uniquement cette colonne, appliquez les initiales puis collez le résultat dans une nouvelle colonne pour comparaison. Vérifiez les particules et les apostrophes. Le convertisseur ne connaît pas les usages typographiques de chaque nom. Rio de Janeiro devient ainsi Rio De Janeiro. Rétablissez la minuscule de la particule avant export. Gardez la colonne d’origine jusqu’à la vérification des exceptions.",
    ],
    [
      "Revisa una lista antes de enviarla",
      "Imagina una hoja de cálculo con una ciudad por fila y mayúsculas irregulares. Copia solo esa columna, aplica iniciales y pega el resultado en una columna nueva para comparar. Revisa las preposiciones y los apóstrofos. El conversor no conoce las convenciones de cada nombre. Río de Janeiro pasa a Río De Janeiro. Recupera la minúscula de la preposición antes de exportar. Conserva la columna original hasta revisar todas las excepciones.",
    ],
  ],
  [
    [
      "Are accents preserved?",
      "Try café or mañana. The locale-aware mapping gives CAFÉ or MAÑANA.",
    ],
    [
      "Les accents restent-ils ?",
      "Essayez été ou mañana. La conversion adaptée à la langue donne ÉTÉ ou MAÑANA.",
    ],
    [
      "¿Se conservan las tildes?",
      "Prueba café o mañana. La conversión según el idioma da CAFÉ o MAÑANA.",
    ],
  ],
  [
    [
      "Are acronyms detected?",
      "No. An initial-capital conversion turns NASA into Nasa. Review acronyms manually.",
    ],
    [
      "Les sigles sont-ils reconnus ?",
      "Non. Le mode initiales transforme NASA en Nasa. Relisez les sigles.",
    ],
    [
      "¿Reconoce siglas?",
      "No. El modo de iniciales transforma NASA en Nasa. Revisa las siglas.",
    ],
  ],
  [
    [
      "What starts a word here?",
      "Initials change after whitespace and at the start. A hyphen does not start another capital.",
    ],
    [
      "Où commence un mot ici ?",
      "Les initiales changent au début et après un espace ou un saut de ligne. Un trait d’union ne déclenche pas de majuscule.",
    ],
    [
      "¿Dónde empieza una palabra aquí?",
      "Las iniciales cambian al principio y tras espacios o saltos de línea. Un guion no inicia otra mayúscula.",
    ],
  ],
  [
    [
      "Can I use it for links?",
      "Avoid changing URLs, code or identifiers. A capital can change their meaning.",
    ],
    [
      "Puis-je convertir des liens ?",
      "Évitez les URL, le code et les identifiants. Une majuscule peut changer leur sens.",
    ],
    [
      "¿Puedo convertir enlaces?",
      "Evita URL, código e identificadores. Una mayúscula puede cambiar su significado.",
    ],
  ],
  [
    [
      "Is formatting kept?",
      "The tool works locally on plain text and preserves line breaks. Fonts and bold styling are lost.",
    ],
    [
      "La mise en forme est-elle conservée ?",
      "L’outil traite localement le texte brut et garde les retours à la ligne. Les polices et le gras disparaissent.",
    ],
    [
      "¿Se conserva el formato?",
      "La herramienta trabaja localmente con texto plano y conserva los saltos de línea. Se pierden fuentes y negritas.",
    ],
  ],
];

// guides/image-formats
pages[11] = [
  [
    ["One product, three files", "For a shop listing, try JPG for the product photo, PNG for the size chart with small lettering and WebP for the website preview if the shop accepts it. Check the smallest size label on a phone before publishing."],
    ["Un produit, trois fichiers", "Pour une boutique, essayez le JPG pour la photo du produit, le PNG pour le tableau des tailles en petits caractères et le WebP pour la vignette si la plateforme l’accepte. Vérifiez sur téléphone que la plus petite taille reste lisible."],
    ["Un producto, tres archivos", "Prueba JPG para la foto del producto, PNG para la tabla de tallas con letra pequeña y WebP para la miniatura si la tienda lo admite. Antes de publicar, comprueba en el móvil que se lea la talla más pequeña."],
  ],
  [
    [
      "Begin with the hardest detail",
      "Take a screenshot containing a thin gray line, a small price and a product photo. Save a copy in each format from the same original. View all three at the width customers will see. Zoom in once to identify defects, then return to normal size to decide whether they matter. The smallest version is useful only if a customer can still distinguish a decimal point from compression noise.",
    ],
    [
      "Partir du détail le plus fragile",
      "Prenez une capture contenant un filet gris, un prix en petits caractères et une photo produit. Créez chaque format depuis le même original. Affichez les trois copies à la largeur prévue pour les clients. Zoomez pour identifier les défauts puis revenez à la taille normale pour juger leur importance. La copie la plus légère n’est utile que si la virgule du prix se distingue encore des artefacts.",
    ],
    [
      "Empieza por el detalle más delicado",
      "Usa una captura con una línea gris fina, un precio pequeño y una foto de producto. Genera cada formato desde el mismo original. Mira las tres copias al ancho que verán los clientes. Amplía para identificar defectos y vuelve al tamaño normal para juzgar su importancia. La versión más ligera solo sirve si aún se distingue la coma decimal del ruido de compresión.",
    ],
  ],
  [
    [
      "JPG for photographs",
      "A landscape contains gradual color changes and irregular edges. A JPEG encoder can discard some detail without making the change obvious. Look around branches against the sky and transitions on skin. If you see halos, raise quality. JPEG cannot store transparent corners. On a white page that may go unnoticed until the same asset appears in dark mode.",
    ],
    [
      "JPG pour les photos",
      "Un paysage présente des dégradés et des contours irréguliers. Un encodeur JPEG peut éliminer certains détails sans que la différence saute aux yeux. Regardez les branches devant le ciel et les transitions sur la peau. En présence de halos, augmentez la qualité. Les angles transparents disparaissent en JPEG. Un défaut invisible sur une page blanche peut surgir dès le passage en mode sombre.",
    ],
    [
      "JPG para fotografías",
      "Un paisaje tiene degradados y contornos irregulares. El codificador JPEG puede descartar detalles sin que el cambio resulte evidente. Revisa las ramas contra el cielo y los tonos de piel. Si aparecen halos, sube la calidad. JPEG no guarda esquinas transparentes. En una página blanca quizá pase inadvertido hasta activar el modo oscuro.",
    ],
  ],
  [
    [
      "PNG for text and hard edges",
      "A diagram with flat colors, fine labels and transparent space is a good PNG candidate. Lossless encoding preserves the pixels supplied to it. It cannot restore information already discarded by a previous export. If the logo comes from a drawing application, return to that source and export at the intended dimensions rather than enlarging a tiny thumbnail.",
    ],
    [
      "PNG pour le texte et les contours nets",
      "Un schéma avec des aplats, des légendes fines et des zones transparentes se prête au PNG. L’encodage sans perte préserve les pixels reçus. Il ne reconstitue pas les informations abandonnées par un export antérieur. Si le logo vient d’un logiciel de dessin, repartez de cette source aux dimensions voulues au lieu d’agrandir une miniature.",
    ],
    [
      "PNG para texto y bordes definidos",
      "Un esquema con colores planos, etiquetas pequeñas y zonas transparentes es buen candidato para PNG. La codificación sin pérdidas conserva los píxeles recibidos. No recupera lo perdido en otra exportación. Si el logotipo procede de una aplicación de dibujo, vuelve a esa fuente y exporta con las dimensiones finales en lugar de ampliar una miniatura.",
    ],
  ],
  [
    [
      "WebP for a mixed layout",
      "Try a WebP copy of a cutout product photo. This export supports transparency with adjustable quality. Place it over white and near-black backgrounds to catch unwanted fringes. Check your publishing system too. A browser may display WebP perfectly while an older catalog importer refuses it. Keep a PNG master if other teams need to edit the artwork.",
    ],
    [
      "WebP pour une composition mixte",
      "Essayez une copie WebP d’une photo produit détourée. Cet export gère la transparence avec une qualité réglable. Placez la copie sur un fond blanc puis presque noir pour repérer les franges. Testez aussi le logiciel de publication. Un navigateur peut afficher le WebP alors qu’un ancien catalogue le refuse. Gardez un original PNG si une équipe doit reprendre le visuel.",
    ],
    [
      "WebP para composiciones mixtas",
      "Prueba WebP con un producto recortado. Permite conservar la transparencia con calidad ajustable. Coloca la copia sobre fondos blanco y casi negro para detectar bordes extraños. Comprueba el sistema de publicación. Un navegador puede mostrar WebP aunque un catálogo antiguo lo rechace. Conserva un original PNG si otro equipo tiene que editarlo.",
    ],
  ],
  [
    [
      "A worked comparison for a store",
      "Suppose you need three assets for the same product. The main photo fills the width of the product page, a small badge sits on several background colors and a comparison table shows dimensions. Export the large photo in JPG and WebP at the same width. For the badge, compare transparent PNG and WebP. For the table, prefer selectable HTML text when you control the page. A customer can then enlarge it, copy a measurement and hear it through a screen reader. If an external marketplace only accepts an image, start with PNG and check the smallest digit on mobile.",
    ],
    [
      "Un exemple pour une boutique",
      "Imaginez trois visuels pour le même produit. La photo principale occupe la largeur de la fiche, un macaron apparaît sur plusieurs fonds et un tableau compare les dimensions. Exportez la grande photo en JPG et WebP à largeur identique. Pour le macaron, comparez PNG transparent et WebP. Pour le tableau, préférez du texte HTML sélectionnable si vous gérez la page. Un client pourra l’agrandir, copier une mesure ou l’écouter avec un lecteur d’écran. Si une place de marché exige une image, partez du PNG et contrôlez le plus petit chiffre sur mobile.",
    ],
    [
      "Un ejemplo para una tienda",
      "Imagina tres elementos para el mismo producto. La foto ocupa todo el ancho de la ficha, una insignia aparece en distintos fondos y una tabla compara medidas. Exporta la foto en JPG y WebP al mismo ancho. Para la insignia compara PNG transparente y WebP. Para la tabla elige texto HTML seleccionable si controlas la página. El cliente podrá ampliarlo, copiar una medida o escucharlo con un lector de pantalla. Si una tienda externa exige una imagen, empieza con PNG y revisa el dígito más pequeño en el móvil.",
    ],
  ],
  [
    [
      "Estimate the total page weight",
      "For illustration, if a catalog displays 24 thumbnails and a test reduces each one from 90 to 55 kB, the difference is 24 × 35 kB, or 840 kB for a first load of all thumbnails. A single hero image saving 150 kB could still matter more for the first screen if the thumbnails load later. Measure the actual page in a fresh browser session. Make sure the publishing platform serves your chosen export rather than a newly generated copy. If it resizes images automatically, compare the files it delivers to the visitor.",
    ],
    [
      "Estimer le poids de la page entière",
      "Supposons un catalogue de 24 miniatures. Si un essai fait passer chacune de 90 à 55 Ko, la différence vaut 24 × 35 Ko, soit 840 Ko pour un premier chargement complet. Un gain de 150 Ko sur la seule photo principale peut pourtant compter davantage pour le premier écran si les miniatures arrivent plus tard. Mesurez la page réelle dans une nouvelle session. Vérifiez que la plateforme de publication sert bien votre export. Si elle redimensionne automatiquement les images, comparez les fichiers livrés au visiteur.",
    ],
    [
      "Calcula el peso total de la página",
      "Supongamos que un catálogo muestra 24 miniaturas y que una prueba reduce cada una de 90 a 55 kB. La diferencia es de 24 × 35 kB, es decir, 840 kB al cargar todas por primera vez. Ahorrar 150 kB en la foto principal puede importar más en la primera pantalla si las miniaturas se cargan después. Mide la página real en una sesión nueva. Comprueba si la plataforma publica tu archivo o genera otra copia. Si cambia las dimensiones automáticamente, compara los archivos que recibe el visitante.",
    ],
  ],
  [
    [
      "How should I compare sizes?",
      "Keep dimensions fixed for the first test. Record width, height, file size and any visible defect for each copy. Discard formats your destination rejects. If every remaining file exceeds the limit, reduce dimensions and repeat. Comparing different widths and formats in one pass makes it difficult to tell which change helped.",
    ],
    [
      "Comment comparer les poids ?",
      "Pour le premier essai, gardez les mêmes dimensions. Notez largeur, hauteur, poids et défauts visibles pour chaque copie. Écartez les formats refusés par la destination. Si tous les autres dépassent le plafond, réduisez les dimensions et recommencez. Modifier largeur et format en même temps empêche de savoir quel changement a fait la différence.",
    ],
    [
      "¿Cómo comparo los tamaños?",
      "Mantén las dimensiones en la primera prueba. Anota ancho, alto, peso y defectos de cada copia. Descarta los formatos incompatibles. Si todos los demás superan el límite, reduce las dimensiones y repite. Cambiar ancho y formato a la vez dificulta saber qué cambio ayudó.",
    ],
  ],
];

// guides/smaller-images
pages[12] = [
  [
    [
      "Read the upload rules literally",
      "A portal may require JPEG under 200 kB and a minimum width of 800 pixels. These are three separate constraints. Write them down before editing. A smaller file can still fail if it has the wrong extension or too few pixels. Save an untouched original in a separate folder so each attempt starts from the same detail.",
    ],
    [
      "Lire précisément les conditions",
      "Un portail peut exiger un JPEG de moins de 200 Ko et une largeur minimale de 800 pixels. Ce sont trois contraintes différentes. Notez-les avant toute modification. Un fichier léger peut encore être refusé pour un mauvais format ou trop peu de pixels. Gardez l’original intact dans un dossier séparé pour que chaque essai parte du même niveau de détail.",
    ],
    [
      "Lee bien los requisitos",
      "Un portal puede exigir JPEG de menos de 200 kB y un ancho mínimo de 800 píxeles. Son tres condiciones diferentes. Anótalas antes de editar. Un archivo ligero puede fallar por el formato o por tener pocos píxeles. Guarda el original intacto en otra carpeta para empezar cada intento con el mismo detalle.",
    ],
  ],
  [
    [
      "Reduce pixels deliberately",
      "Consider a 4000 × 3000 photo intended for a 1000-pixel listing. At 2000 × 1500 it has three million pixels instead of twelve million. That leaves room for a high-density screen. File size does not necessarily fall by the same factor. For a document prioritize the smallest readable type and any official dimension rules over the display estimate.",
    ],
    [
      "Réduire les pixels avec méthode",
      "Prenons une photo de 4000 × 3000 pour une annonce de 1000 pixels de large. À 2000 × 1500, elle contient trois millions de pixels au lieu de douze. Cela laisse une marge pour un écran haute densité. Le poids ne baisse pas forcément dans les mêmes proportions. Pour un document, privilégiez la lisibilité des petits caractères et les dimensions officielles.",
    ],
    [
      "Reduce los píxeles con criterio",
      "Imagina una foto de 4000 × 3000 para un anuncio de 1000 píxeles de ancho. A 2000 × 1500 tiene tres millones de píxeles en lugar de doce. Queda margen para pantallas de alta densidad. El peso no tiene por qué bajar en la misma proporción. En documentos prioriza la letra pequeña y las dimensiones oficiales.",
    ],
  ],
  [
    [
      "Run one controlled export",
      "If you need to resize before compression, use PNG as an intermediate when practical to avoid another lossy step. The compressor turns PNG into WebP, so for a mandatory JPEG first try setting JPEG quality directly in the resizer. For an existing JPEG at the correct width, use the compressor with 195 kB for a strict limit below 200. This small margin avoids equality at the boundary.",
    ],
    [
      "Faire un export contrôlé",
      "Si vous devez redimensionner avant compression, un intermédiaire PNG évite une étape avec perte quand le poids le permet. Le compresseur transforme le PNG en WebP. Si le JPEG est obligatoire, commencez donc par régler sa qualité dans le redimensionneur. Pour un JPEG déjà aux bonnes dimensions, essayez une cible de 195 Ko pour un plafond strict de 200. Cette marge évite une égalité à la limite.",
    ],
    [
      "Haz una exportación controlada",
      "Si necesitas cambiar dimensiones antes de comprimir, usa PNG intermedio cuando sea posible para evitar otra pérdida. El compresor convierte PNG en WebP. Si se exige JPEG, ajusta primero su calidad en la herramienta de tamaño. Para un JPEG con el ancho correcto, prueba un objetivo de 195 kB cuando se exijan menos de 200. Ese margen evita quedar justo en el límite.",
    ],
  ],
  [
    [
      "Inspect before sending",
      "Open the downloaded file outside the preview. Check a face, a dark gradient and a high-contrast edge. For a scanned form verify digits, dates and signatures. If an edge looks smeared, compare a slightly smaller image exported at higher quality. Keep the candidate that remains legible at its destination. Never overwrite your only original.",
    ],
    [
      "Contrôler avant l’envoi",
      "Ouvrez le téléchargement hors de l’aperçu. Vérifiez un visage, un dégradé sombre et un bord contrasté. Pour un formulaire numérisé, contrôlez chiffres, dates et signatures. Si un contour bave, comparez une version légèrement plus petite exportée avec une qualité supérieure. Gardez la copie lisible à destination. Ne remplacez jamais votre seul original.",
    ],
    [
      "Comprueba antes de enviar",
      "Abre la descarga fuera de la vista previa. Revisa una cara, un degradado oscuro y un borde contrastado. Para un formulario escaneado, comprueba cifras, fechas y firmas. Si un borde se difumina, compara una imagen algo menor con mayor calidad. Elige la copia legible en destino. Nunca sobrescribas tu único original.",
    ],
  ],
  [
    [
      "Build a small test ladder",
      "Export three copies from the same resized source at 85%, 75% and 65%. Name them with both width and setting so you can compare them without guessing. Suppose the first is too heavy, the second is just below the limit and the third shows a blocky sky. Send the second if the destination accepts it. If even the first shows damage, inspect the source before trying higher settings. A messaging app may already have compressed the photo. Obtain the camera original when possible.",
    ],
    [
      "Construire une série d’essais",
      "À partir de la même source redimensionnée, exportez trois copies à 85 %, 75 % et 65 %. Indiquez la largeur et le réglage dans les noms pour les comparer sans hésitation. Supposons que la première soit trop lourde, la deuxième juste sous le plafond et la troisième marquée de blocs dans le ciel. Envoyez la deuxième si le formulaire l’accepte. Si la première présente déjà des défauts, inspectez la source avant de monter la qualité. Une messagerie a pu comprimer la photo. Récupérez si possible l’original de l’appareil.",
    ],
    [
      "Prepara una serie de pruebas",
      "Desde la misma fuente redimensionada exporta tres copias al 85 %, 75 % y 65 %. Incluye ancho y ajuste en los nombres para compararlas sin dudas. Imagina que la primera pesa demasiado, la segunda queda bajo el límite y la tercera muestra bloques en el cielo. Envía la segunda si el destino la admite. Si incluso la primera tiene defectos, revisa la fuente antes de aumentar la calidad. Es posible que una aplicación de mensajes haya comprimido la foto. Recupera el original de la cámara si puedes.",
    ],
  ],
  [
    [
      "Understand the percentage",
      "A quality setting of 75% does not mean a 25% reduction. The browser maps the setting to its encoder. Smooth backgrounds often take little space while leaves, hair and sensor noise require more data. To verify savings, subtract the final byte count from the original, divide by the original and multiply by 100. A change from 800 to 200 kB saves 600 kB, or 75%. The tool reports the signed change, so this example appears as −75%. A positive value means the new file is larger.",
    ],
    [
      "Comprendre le pourcentage",
      "Une qualité réglée à 75 % ne promet pas une réduction de 25 %. Le navigateur traduit la valeur pour son encodeur. Un fond uni coûte souvent peu de données. Le feuillage, les cheveux et le bruit du capteur en demandent davantage. Pour calculer le gain, soustrayez le poids final du poids initial, divisez par le poids initial et multipliez par 100. Passer de 800 à 200 Ko économise 600 Ko, soit 75 %. L’outil indique la variation signée, donc −75 % dans cet exemple. Une valeur positive signifie que le fichier a grossi.",
    ],
    [
      "Entiende el porcentaje",
      "Elegir un 75 % de calidad no implica reducir el peso un 25 %. El navegador adapta el ajuste a su codificador. Un fondo uniforme suele ocupar poco, mientras que las hojas, el pelo y el ruido del sensor requieren más datos. Para calcular el ahorro, resta el peso final del original, divide por el original y multiplica por 100. Pasar de 800 a 200 kB ahorra 600 kB, un 75 %. La herramienta indica la variación con signo, por lo que muestra −75 %. Un valor positivo indica un archivo mayor.",
    ],
  ],
  [
    [
      "Why is the target impossible?",
      "Some images need more data even at minimum quality. A stricter limit might conflict with minimum dimensions. Ask the destination which rule can change instead of sending unreadable material.",
    ],
    [
      "Pourquoi la cible est-elle impossible ?",
      "Certaines images exigent plus de données même à la qualité minimale. Le plafond peut contredire les dimensions requises. Demandez au destinataire quelle règle peut changer avant d’envoyer un document illisible.",
    ],
    [
      "¿Por qué no se alcanza el objetivo?",
      "Algunas imágenes necesitan más datos incluso con calidad mínima. El límite puede ser incompatible con las dimensiones exigidas. Pregunta qué regla admite cambios antes de enviar un documento ilegible.",
    ],
  ],
];

// guides/webp-to-jpg
pages[13] = [
  [
    [
      "Identify what the receiving app needs",
      "A photo downloaded from a shop can open in your browser yet fail in an older editor. Read the editor’s import list and check whether it specifically asks for JPEG. If it also accepts PNG and the subject has a transparent outline, PNG may save you a separate background edit. Rename your source copy clearly to avoid uploading the wrong version later.",
    ],
    [
      "Identifier le besoin du logiciel",
      "Une photo de boutique peut s’ouvrir dans le navigateur et échouer dans un ancien éditeur. Lisez la liste des formats acceptés et vérifiez si le JPEG est imposé. Si le PNG est autorisé et que le sujet est détouré, il peut éviter une retouche du fond. Nommez clairement votre copie source pour éviter de transmettre ensuite la mauvaise version.",
    ],
    [
      "Identifica lo que pide el programa",
      "Una foto de una tienda puede abrirse en el navegador y fallar en un editor antiguo. Consulta los formatos admitidos y verifica si se exige JPEG. Si también admite PNG y hay bordes transparentes, PNG puede ahorrarte editar el fondo. Identifica claramente el archivo original para no subir la versión equivocada.",
    ],
  ],
  [
    [
      "Check the edges first",
      "Imagine a white wordmark on transparent WebP. This converter places the image on white before exporting JPEG. The letters would disappear. Place the logo on a contrasting background in a graphics editor before conversion or keep a transparent format. For a product photo check the faint shadow around the base and any soft edges against white.",
    ],
    [
      "Inspecter les contours",
      "Imaginez un logo blanc sur un WebP transparent. Le convertisseur pose l’image sur du blanc avant l’export JPEG. Les lettres disparaîtraient. Placez le logo sur un fond contrasté dans un éditeur avant conversion ou gardez un format transparent. Sur une photo produit, vérifiez l’ombre au pied de l’objet et les contours flous sur le blanc.",
    ],
    [
      "Revisa primero los bordes",
      "Imagina un logotipo blanco sobre WebP transparente. El conversor coloca la imagen sobre blanco antes de exportar a JPEG. Las letras desaparecerían. Usa un editor para colocar un fondo de contraste o conserva un formato transparente. En una foto de producto revisa la sombra de la base y los contornos suaves sobre blanco.",
    ],
  ],
  [
    [
      "Export once",
      "Open the converter, select the WebP file and choose JPG. The initial setting is 94%. Wait for a preview and the JPEG size. Download the copy and open it in the target application. A lower setting may help an attachment fit, but each fresh attempt should use the original WebP. Repeated JPEG saves can make text and fine patterns harder to read.",
    ],
    [
      "Exporter en une fois",
      "Ouvrez le convertisseur, choisissez le WebP puis JPG. Le réglage initial est de 94 %. Attendez l’aperçu et le poids du JPEG. Téléchargez la copie et ouvrez-la dans l’application cible. Baisser la qualité peut aider pour une pièce jointe. Recommencez chaque essai depuis le WebP initial. Les exports JPEG successifs peuvent rendre textes et motifs fins moins lisibles.",
    ],
    [
      "Exporta una vez",
      "Abre el conversor, selecciona el WebP y elige JPG. El ajuste inicial es del 94 %. Espera la vista previa y el tamaño JPEG. Descarga la copia y ábrela en la aplicación de destino. Bajar la calidad puede ayudar con un adjunto. Usa el WebP original en cada intento. Guardar repetidamente en JPEG puede volver borrosos los textos y patrones finos.",
    ],
  ],
  [
    [
      "If the file still fails",
      "Check that the filename really ends in .jpg and the application accepts the dimensions. A portal may also reject filenames with punctuation. Try a short name and open the downloaded file locally. If the preview was animated, remember that the output is a still. Choose the desired frame separately before export if the captured frame is unsuitable.",
    ],
    [
      "Si le refus persiste",
      "Vérifiez la terminaison .jpg et les dimensions exigées. Un portail peut aussi refuser certains signes de ponctuation. Essayez un nom court puis ouvrez le téléchargement localement. Un aperçu animé devient une image fixe. Si l’image obtenue ne convient pas, sélectionnez séparément le photogramme souhaité avant conversion.",
    ],
    [
      "Si el rechazo continúa",
      "Comprueba la extensión .jpg y las dimensiones exigidas. Un portal también puede rechazar signos en el nombre. Prueba uno corto y abre la descarga localmente. Una animación se convierte en una imagen fija. Si no sirve el fotograma obtenido, selecciona el deseado por separado antes de convertir.",
    ],
  ],
  [
    [
      "A repeatable check for catalog images",
      "Consider a 1500 × 1500 WebP cutout for a catalog that requests a square JPG up to 1000 pixels. Convert and resize together in the resizer by setting width to 1000 and choosing JPG. Because the original is square, height follows automatically. If the source is 1500 × 1000, the same step produces about 1000 × 667 instead. Decide whether to crop the sides or add white space before export. Cropping a product photo can hide accessories or change how a buyer perceives its proportions.",
    ],
    [
      "Un contrôle reproductible pour un catalogue",
      "Prenons un détourage WebP de 1500 × 1500 pour un catalogue demandant un JPG carré de 1000 pixels maximum. Faites la conversion et la réduction en une seule fois dans le redimensionneur. Indiquez 1000 en largeur et JPG en sortie. Comme la source est carrée, la hauteur suivra. Pour une source de 1500 × 1000, la même opération donne environ 1000 × 667. Décidez avant l’export s’il faut recadrer les côtés ou ajouter du blanc. Un recadrage peut masquer des accessoires ou fausser la perception des proportions.",
    ],
    [
      "Una comprobación para fotos de catálogo",
      "Imagina un recorte WebP de 1500 × 1500 para un catálogo que pide JPG cuadrado de hasta 1000 píxeles. Convierte y reduce a la vez en la herramienta de tamaño con ancho 1000 y salida JPG. Como el original es cuadrado, la altura se adapta. Con una fuente de 1500 × 1000 el resultado sería de unos 1000 × 667. Decide antes de exportar si conviene recortar los lados o añadir espacio blanco. Recortar una foto de producto puede ocultar accesorios o alterar la percepción de sus proporciones.",
    ],
  ],
  [
    [
      "Separate a browser issue from a file issue",
      "Try a second small WebP you can open normally. If it converts, inspect the first file. A download may contain an error page saved under an image name, or the transfer may have stopped early. Download again from the original source if you have permission. If both files fail, update the browser and retry in a fresh tab. On mobile, make sure there is enough storage for the download. When reporting the issue, share the input dimensions and browser version. Reproduce the problem with a public sample before attaching anything.",
    ],
    [
      "Distinguer problème de navigateur et problème de fichier",
      "Essayez un autre petit WebP qui s’ouvre normalement. Si la conversion fonctionne, examinez le premier fichier. Une page d’erreur peut avoir été enregistrée sous un nom d’image ou le transfert peut s’être arrêté. Reprenez le téléchargement à la source si vous en avez le droit. Si les deux échouent, mettez le navigateur à jour et réessayez dans un nouvel onglet. Sur mobile, vérifiez l’espace libre pour le téléchargement. Pour un signalement, donnez les dimensions et la version du navigateur. Reproduisez le défaut avec un exemple public avant de joindre quoi que ce soit.",
    ],
    [
      "Distingue un problema del navegador de un fallo del archivo",
      "Prueba con otro WebP pequeño que se abra normalmente. Si funciona, examina el primero. Puede ser una página de error guardada con nombre de imagen o una descarga incompleta. Vuelve a descargar desde la fuente original si tienes permiso. Si fallan ambos, actualiza el navegador y prueba en otra pestaña. En móvil comprueba el espacio disponible. Al informar del problema indica dimensiones y versión del navegador. Reproduce el fallo con una muestra pública antes de adjuntar archivos.",
    ],
  ],
  [
    [
      "Does conversion remove private information?",
      "Do not rely on format conversion for redaction. Location information might appear in the visible image itself. Check for reflections, labels and addresses and inspect the output metadata before sharing.",
    ],
    [
      "La conversion efface-t-elle les informations privées ?",
      "Ne comptez pas sur le changement de format pour anonymiser une photo. Un lieu peut être identifiable dans l’image elle-même. Contrôlez reflets, étiquettes, adresses et métadonnées avant diffusion.",
    ],
    [
      "¿La conversión elimina datos privados?",
      "No confíes en la conversión para anonimizar una foto. El lugar puede reconocerse en la propia imagen. Revisa reflejos, etiquetas, direcciones y metadatos antes de compartir.",
    ],
  ],
];

// guides/static-qr
pages[14] = [
  [
    [
      "Plan for the life of the print",
      "A restaurant may replace its menu every week but keep the same table signs for years. Encode an HTTPS page you control and update its contents instead of linking a dated PDF, a temporary sharing invitation or an expiring download. Open that page in a signed-out browser on mobile data. If a login appears, customers will see it too.",
    ],
    [
      "Prévoir la durée du support",
      "Un restaurant peut changer sa carte chaque semaine et conserver les mêmes chevalets pendant des années. Encodez une page HTTPS que vous maîtrisez et modifiez son contenu plutôt que de viser un PDF daté, une invitation temporaire ou un téléchargement qui expire. Ouvrez cette page sans connexion à un compte sur le réseau mobile. Si une identification est demandée, les clients la verront aussi.",
    ],
    [
      "Piensa en la vida del soporte",
      "Un restaurante puede cambiar la carta cada semana y conservar los carteles durante años. Codifica una página HTTPS que controles y actualiza su contenido en vez de enlazar un PDF con fecha o una invitación temporal. Abre esa página sin iniciar sesión y con datos móviles. Si pide identificación, también se la pedirá a los clientes.",
    ],
  ],
  [
    [
      "Keep the pattern simple",
      "Paste the full link and start with correction M. Remove optional tracking parameters after confirming that the shorter link opens the same resource. Shorter content can leave more space for each module at a fixed print size. Use dark ink on white. Keep the four-module white border intact. Avoid putting a logo over the center or placing the code over a textured picture.",
    ],
    [
      "Garder un motif simple",
      "Collez le lien complet et commencez par la correction M. Retirez les paramètres de suivi facultatifs après avoir vérifié que le lien court ouvre la même ressource. Un contenu plus court peut laisser davantage de place à chaque module pour une taille imprimée donnée. Utilisez une encre foncée sur blanc. Conservez la bordure de quatre modules. Évitez les logos au centre et les fonds texturés.",
    ],
    [
      "Mantén el patrón sencillo",
      "Pega el enlace completo y empieza con corrección M. Retira parámetros opcionales de seguimiento tras comprobar que el enlace corto abre el mismo recurso. Menos contenido puede dejar más espacio a cada módulo al imprimir. Usa tinta oscura sobre blanco. Conserva el borde blanco de cuatro módulos. Evita logotipos en el centro y fondos con textura.",
    ],
  ],
  [
    [
      "Print a single proof",
      "Export SVG for layout software or a high resolution PNG if required. Print at the actual size on the intended paper. Test at arm’s length, at an angle and under the dimmest likely light. A glossy sleeve can introduce glare. If scanning fails, enlarge the entire square including its margin. Try another phone before ordering the full run.",
    ],
    [
      "Imprimer un exemplaire",
      "Exportez un SVG pour la mise en page ou un PNG haute résolution si nécessaire. Imprimez à taille réelle sur le papier prévu. Testez à bout de bras, de biais et sous l’éclairage le plus faible envisagé. Une pochette brillante peut ajouter des reflets. En cas d’échec, agrandissez tout le carré avec sa marge. Essayez un autre téléphone avant de lancer le tirage.",
    ],
    [
      "Imprime una prueba",
      "Exporta SVG para maquetación o PNG de alta resolución si hace falta. Imprime al tamaño real en el papel previsto. Prueba a distancia de un brazo, en ángulo y con poca luz. Una funda brillante puede producir reflejos. Si falla, amplía el cuadrado completo con su margen. Prueba otro teléfono antes de encargar la tirada.",
    ],
  ],
  [
    [
      "Offer another way in",
      "Write a short readable address and explain the destination beside the code. Someone unable to scan should still be able to reach the menu. Check signs periodically for damage or a sticker covering the code. Recheck the link after changing hosting, renewing the domain or reorganizing the site.",
    ],
    [
      "Prévoir un autre accès",
      "Inscrivez une adresse courte lisible et la destination à côté du motif. Une personne qui ne peut pas scanner doit pouvoir consulter la carte. Vérifiez régulièrement que le support reste intact et qu’aucun autocollant ne recouvre le code. Retestez le lien après un changement d’hébergement, un renouvellement de domaine ou une réorganisation du site.",
    ],
    [
      "Ofrece una alternativa",
      "Escribe una dirección corta y legible junto al destino. Quien no pueda escanear debe poder consultar la carta. Revisa periódicamente daños o pegatinas sobre el código. Vuelve a probar el enlace tras cambiar de alojamiento, renovar el dominio o reorganizar el sitio.",
    ],
  ],
  [
    [
      "Test what happens after the scan",
      "Draw a small table with one row per phone. Record the distance, lighting, whether the camera recognized the pattern and whether the destination opened correctly. A camera that reads the address immediately but shows an error after tapping has identified the code successfully. Investigate the web page, certificate or permissions. A camera that never shows a link needs a different test. Hold the phone steady, move back slightly and try the original file on another screen. This separates print quality from website availability.",
    ],
    [
      "Tester ce qui suit le scan",
      "Notez pour chaque téléphone la distance, la lumière, la reconnaissance du motif et l’ouverture de la destination. Si l’appareil reconnaît aussitôt l’adresse mais affiche une erreur après validation, le code a bien été lu. Vérifiez la page, le certificat ou les autorisations. Si l’appareil ne propose aucun lien, essayez autre chose. Stabilisez le téléphone, reculez légèrement et affichez le fichier original sur un autre écran. Vous pourrez distinguer la qualité de l’impression de la disponibilité du site.",
    ],
    [
      "Prueba lo que ocurre después del escaneo",
      "Anota por teléfono la distancia, la iluminación, si la cámara reconoció el dibujo y si se abrió el destino. Si aparece la dirección enseguida pero al tocarla da error, el código se ha leído. Revisa la página, el certificado o los permisos. Si nunca aparece el enlace, prueba otra cosa. Sujeta el móvil sin moverlo, aléjate un poco y muestra el archivo original en otra pantalla. Así separas la calidad de impresión de la disponibilidad del sitio.",
    ],
  ],
  [
    [
      "Decide who can see the data",
      "A public poster can safely carry a public menu address. A code for an event invitation may contain a private token granting access to the guest list. Look at the address carefully before printing. For Wi-Fi, generate a code only for a guest network and plan how to replace signs after rotating the password. A vCard can be copied by anyone who photographs it. Use a public business number and verify that the phone imports the intended name. Error correction helps a reader handle damage. It does not conceal the content.",
    ],
    [
      "Définir qui peut lire les données",
      "Un menu public peut figurer sur une affiche. Une invitation à un événement peut inclure un jeton privé donnant accès à la liste des invités. Relisez l’adresse avant impression. Pour le Wi-Fi, réservez le code au réseau invité et prévoyez le remplacement des supports après un changement de mot de passe. Toute personne photographiant une vCard peut la copier. Utilisez un numéro professionnel public et vérifiez le nom importé. La correction d’erreur aide à lire un motif endommagé. Elle ne masque pas les données.",
    ],
    [
      "Decide quién puede ver los datos",
      "Una carta pública puede enlazarse en un cartel. Una invitación puede contener un identificador privado que permite ver la lista de invitados. Lee la dirección antes de imprimir. Para Wi-Fi crea un código solo de la red de invitados y planifica el cambio de carteles al renovar la contraseña. Cualquiera que fotografíe una vCard puede copiarla. Usa un teléfono profesional público y comprueba el nombre importado. La corrección de errores ayuda a leer un patrón dañado. No oculta los datos.",
    ],
  ],
  [
    [
      "Can a printed code be edited?",
      "The encoded data stays fixed. You can update a page you control at the same address. A new Wi-Fi password or phone number embedded directly requires a new print.",
    ],
    [
      "Peut-on modifier le code imprimé ?",
      "Les données encodées restent fixes. Vous pouvez actualiser une page à la même adresse. Un nouveau mot de passe Wi-Fi ou téléphone inscrit directement demande une nouvelle impression.",
    ],
    [
      "¿Se puede editar el código impreso?",
      "Los datos codificados quedan fijos. Puedes actualizar una página en la misma dirección. Cambiar una contraseña Wi-Fi o un teléfono incluido directamente requiere imprimir de nuevo.",
    ],
  ],
];

// guides/unique-password
pages[15] = [
  [
    [
      "Start with the account that resets others",
      "Your main email can receive reset links for shopping, work or cloud storage. Before changing its password, check that the recovery phone and backup address are yours and still work. Open the site through a trusted bookmark. If you got an unexpected warning by email, go directly to the service instead of following the message link.",
    ],
    [
      "Commencer par le compte qui réinitialise les autres",
      "Votre messagerie principale reçoit parfois les liens de récupération des achats, du travail ou du stockage en ligne. Avant de modifier son mot de passe, vérifiez le téléphone de secours et l’adresse secondaire. Ouvrez le service depuis un favori fiable. Après une alerte inattendue par courriel, allez directement sur le site au lieu de suivre le lien du message.",
    ],
    [
      "Empieza por la cuenta que recupera las demás",
      "Tu correo principal puede recibir enlaces de recuperación de compras, trabajo o almacenamiento. Antes de cambiar la contraseña, verifica el teléfono y la dirección de recuperación. Abre el sitio desde un marcador fiable. Ante un aviso inesperado por correo, entra directamente en el servicio en vez de seguir el enlace del mensaje.",
    ],
  ],
  [
    [
      "Choose settings once",
      "Read the password rules beside the destination field. Start with 20 random characters when allowed. If punctuation is restricted, check the exact symbols accepted. Use a longer allowed combination when possible. Changing a setting creates another result. Never append a familiar year or a service name to a password shared across accounts. Such variations make one disclosure more damaging.",
    ],
    [
      "Choisir les réglages une fois",
      "Lisez les règles près du champ de destination. Commencez par 20 caractères aléatoires si possible. Si la ponctuation est limitée, vérifiez les symboles acceptés. Préférez une combinaison autorisée plus longue. Chaque changement de réglage produit un autre résultat. Évitez d’ajouter une année familière ou le nom du service à un mot de passe commun. Ces variantes aggravent les conséquences d’une fuite.",
    ],
    [
      "Elige los ajustes una vez",
      "Lee las reglas junto al campo de destino. Empieza con 20 caracteres aleatorios si se permite. Si hay restricciones de puntuación, verifica los símbolos admitidos. Usa una combinación permitida más larga cuando puedas. Cada cambio genera otro resultado. Evita añadir un año conocido o el nombre del servicio a una contraseña compartida. Estas variantes agravan las consecuencias de una filtración.",
    ],
  ],
  [
    [
      "Save before closing",
      "Create or update an entry in a trusted password manager with the correct website and username. Keep the existing session open while confirming the change. Test the stored entry in a separate private window on your own device. If it fails, check whether you saved a later generated value or included a space while copying. Clear any clipboard history that contains the secret.",
    ],
    [
      "Enregistrer avant de fermer",
      "Créez ou actualisez l’entrée du gestionnaire avec le bon domaine et le bon identifiant. Gardez la session existante ouverte pendant la confirmation. Testez l’entrée sauvegardée dans une fenêtre privée distincte sur votre appareil. En cas d’échec, vérifiez si vous avez enregistré une valeur générée plus tard ou ajouté un espace. Supprimez toute copie de l’historique du presse-papiers.",
    ],
    [
      "Guarda antes de cerrar",
      "Crea o actualiza la entrada del gestor con el sitio y usuario correctos. Mantén abierta la sesión actual mientras confirmas el cambio. Prueba la entrada guardada en otra ventana privada de tu dispositivo. Si falla, comprueba si guardaste un valor generado después o incluiste un espacio. Borra del historial del portapapeles cualquier copia de la clave.",
    ],
  ],
  [
    [
      "Prepare a second way back",
      "Turn on a passkey or additional verification if available. Store recovery codes separately from the phone used for sign-in. Check what happens if that phone is lost. For a shared organization use approved account delegation or a managed vault rather than posting passwords in a group chat.",
    ],
    [
      "Préparer un second accès",
      "Activez une clé d’accès ou une vérification supplémentaire si disponible. Conservez les codes de récupération séparément du téléphone qui sert à la connexion. Vérifiez la procédure en cas de perte. En équipe, privilégiez les délégations autorisées ou un coffre partagé administré et évitez les mots de passe dans la messagerie collective.",
    ],
    [
      "Prepara otra vía de acceso",
      "Activa una clave de acceso o verificación adicional si está disponible. Conserva los códigos de recuperación separados del teléfono usado para entrar. Revisa el procedimiento en caso de pérdida. En equipo usa delegación autorizada o una bóveda gestionada y evita compartir claves por chat.",
    ],
  ],
  [
    [
      "When typing matters more than copying",
      "If you often sign in on a television with a remote, a long string of similar characters is difficult to enter. Excluding ambiguous characters can help. Another option is a sequence of independently chosen words. The phrase mode uses 18 draws from a small language-specific list, with repetition allowed. Keep the order, separators and every word. Check the maximum length before relying on it. Some services require digits or a symbol outside the hyphen. For those accounts choose the character generator and verify each rule.",
    ],
    [
      "Quand la saisie manuelle compte",
      "Sur un téléviseur avec télécommande, une longue suite de signes proches est difficile à saisir. Exclure les caractères ambigus peut aider. Une autre solution est une suite de mots choisis indépendamment. Le mode phrase tire 18 mots dans une petite liste propre à la langue, avec répétitions possibles. Conservez l’ordre, les séparateurs et tous les mots. Contrôlez la longueur maximale admise. Certains services exigent des chiffres ou un autre symbole que le trait d’union. Pour ces comptes, choisissez le mode caractères et vérifiez les règles.",
    ],
    [
      "Cuando importa escribir a mano",
      "En un televisor con mando cuesta introducir muchos caracteres parecidos. Excluir los ambiguos puede ayudar. Otra opción es una serie de palabras independientes. El modo frase extrae 18 palabras de una lista pequeña del idioma elegido y admite repeticiones. Conserva el orden, los separadores y todas las palabras. Comprueba la longitud máxima permitida. Algunos servicios exigen cifras o un símbolo distinto del guion. En esas cuentas elige el generador de caracteres y verifica las reglas.",
    ],
  ],
  [
    [
      "A recovery rehearsal",
      "Picture losing your phone during a trip. Could you access your email from another trusted device? Can you unlock the password manager without receiving a code on the missing phone? Check the provider’s official instructions and identify a recovery method that does not depend on the same device. Keep a printed backup code in a secure place if the service provides one. Do not send it to yourself in the email account it protects. When replacing a phone, confirm the new verification method before removing the old one.",
    ],
    [
      "Répéter la procédure de récupération",
      "Imaginez la perte de votre téléphone en voyage. Pourriez-vous consulter votre messagerie depuis un autre appareil sûr ? Pourriez-vous ouvrir votre gestionnaire sans recevoir de code sur le téléphone perdu ? Consultez les instructions officielles et identifiez un moyen de secours indépendant du même appareil. Gardez un code imprimé dans un lieu sûr si le service en fournit. Évitez de vous l’envoyer dans la boîte qu’il protège. Lors d’un changement de téléphone, confirmez le nouveau moyen de vérification avant de supprimer l’ancien.",
    ],
    [
      "Ensaya la recuperación",
      "Imagina que pierdes el móvil durante un viaje. ¿Puedes acceder al correo desde otro dispositivo fiable? ¿Puedes abrir el gestor sin recibir un código en el móvil perdido? Consulta las instrucciones oficiales e identifica un método de recuperación independiente de ese dispositivo. Guarda un código impreso en un lugar seguro si el servicio ofrece esa opción. Evita enviarlo a la cuenta de correo que protege. Al cambiar de móvil, confirma el método nuevo antes de retirar el anterior.",
    ],
  ],
  [
    [
      "What if I reused a password before?",
      "Replace it on every affected service. Prioritize email, money and sensitive records. Review recent sign-ins and remove unfamiliar sessions. For suspected misuse contact the service through its official support channel.",
    ],
    [
      "Que faire après une réutilisation ?",
      "Remplacez le mot de passe sur chaque service concerné. Commencez par la messagerie, les finances et les dossiers sensibles. Examinez les connexions récentes et révoquez les sessions inconnues. En cas de doute, contactez l’assistance officielle.",
    ],
    [
      "¿Qué hago si ya repetí una contraseña?",
      "Cámbiala en todos los servicios afectados. Prioriza correo, dinero y datos sensibles. Revisa los accesos recientes y cierra sesiones desconocidas. Si sospechas un abuso, contacta con el soporte oficial.",
    ],
  ],
];

// guides
pages[16] = [
  [
    [
      "Choose a task",
      "Start with formats if you are unsure how to export. For a strict upload limit, go straight to the photo guide. The last two guides cover printed links and safer sign-ins.",
    ],
    [
      "Choisissez une tâche",
      "Commencez par les formats si vous hésitez avant un export. Pour respecter une limite de poids, passez au guide photo. Les deux derniers guides traitent des liens imprimés et des mots de passe.",
    ],
    [
      "Elige una tarea",
      "Empieza por los formatos si dudas al exportar. Para cumplir un límite de tamaño, pasa a la guía de fotos. Las dos últimas guías tratan de enlaces impresos y contraseñas.",
    ],
  ],
];
pages[legalId] = [
  [
    [
      "About this project",
      "Momentum Tools is an independent project managed from Spain. The project name identifies this collection of free browser tools. No account or payment is required.",
    ],
    [
      "Présentation du projet",
      "Momentum Tools est un projet indépendant géré depuis l’Espagne. Ce nom désigne la collection d’outils gratuits accessibles dans votre navigateur. Aucun compte ni paiement n’est nécessaire.",
    ],
    [
      "Sobre el proyecto",
      "Momentum Tools es un proyecto independiente gestionado desde España. Este nombre identifica la colección de herramientas gratuitas para el navegador. No se requiere cuenta ni pago.",
    ],
  ],
  [
    [
      "Using your files",
      "Use content you are entitled to process. Keep a backup before converting files, check the exported result and verify a QR destination before distributing it. Reading and speaking times are estimates.",
    ],
    [
      "Utilisation de vos fichiers",
      "Utilisez des contenus que vous avez le droit de traiter. Conservez une copie avant conversion, vérifiez le résultat et contrôlez la destination des QR codes avant diffusion. Les durées de lecture et de parole sont des estimations.",
    ],
    [
      "Uso de tus archivos",
      "Utiliza contenidos que tengas derecho a procesar. Guarda una copia antes de convertir archivos, revisa el resultado y comprueba el destino de los códigos QR antes de distribuirlos. Los tiempos de lectura y discurso son estimaciones.",
    ],
  ],
  [
    [
      "Questions and reports",
      "Email the project for questions about this site or to report a rights issue. Include the relevant page address and describe the problem. Never send passwords or recovery codes.",
    ],
    [
      "Questions et signalements",
      "Pour toute question sur le site ou pour signaler une atteinte à vos droits, écrivez au projet. Indiquez l’adresse de la page et décrivez le problème. N’envoyez jamais de mots de passe ni de codes de récupération.",
    ],
    [
      "Consultas y avisos",
      "Para consultas sobre el sitio o para informar de una posible vulneración de derechos, escribe al proyecto. Indica la dirección de la página y describe el problema. Nunca envíes contraseñas ni códigos de recuperación.",
    ],
  ],
];
pages[7].push([
  [
    "Email and privacy requests",
    "If you email us, your address and message are used to handle your request. Your email provider and ours process the exchange. Send only essential details. You can request access, correction, erasure or restriction of your personal data and, where applicable, object or request portability. You can also lodge a complaint with the Spanish Data Protection Agency (AEPD).",
  ],
  [
    "Courriels et droits",
    "Si vous nous écrivez, votre adresse et votre message servent à traiter votre demande. Les fournisseurs de messagerie traitent cet échange. Limitez les détails au nécessaire. Vous pouvez demander l’accès à vos données, leur rectification, leur effacement ou la limitation du traitement et, selon les cas, exercer votre droit d’opposition ou de portabilité. Vous pouvez aussi saisir l’autorité espagnole de protection des données (AEPD).",
  ],
  [
    "Correo y derechos",
    "Si nos escribes, utilizamos tu dirección y tu mensaje para atender la solicitud. Los proveedores de correo procesan el intercambio. Incluye solo los datos necesarios. Puedes solicitar el acceso, la rectificación, la supresión o la limitación del tratamiento de tus datos y, cuando corresponda, ejercer los derechos de oposición o portabilidad. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD).",
  ],
]);

pages[18] = [
  [
    [
      "Check the order",
      "For an application, put the cover letter first, then your résumé and certificates. The arrows move whole files. Each page keeps its size and orientation.",
    ],
    [
      "Vérifier l’ordre",
      "Pour une candidature, placez la lettre en premier, puis le CV et les certificats. Les flèches déplacent des fichiers entiers. Chaque page garde son format et son orientation.",
    ],
    [
      "Revisar el orden",
      "Para una candidatura, coloca primero la carta, luego el currículum y los certificados. Las flechas mueven archivos completos. Cada página mantiene su tamaño y orientación.",
    ],
  ],
];
pages[19] = [
  [
    ["How do I put both sides of a document in one PDF?", "Save the front and back as separate images. Put the front first and the back second. Open the exported PDF and check that it has two pages, that both are upright and that all four corners are visible on each page."],
    ["Comment réunir le recto et le verso dans un PDF ?", "Préparez une image par face. Placez le recto en premier et le verso en second. Ouvrez le PDF obtenu et vérifiez que les deux pages sont à l’endroit et que les quatre coins du document sont visibles sur chaque page."],
    ["¿Cómo guardar el anverso y el reverso en un solo PDF?", "Prepara una imagen por cada cara. Coloca primero el anverso y después el reverso. Abre el PDF y comprueba que tenga dos páginas, que ambas estén bien orientadas y que se vean las cuatro esquinas en cada una."],
  ],
  [
    [
      "Prepare a readable scan",
      "Crop the table around a receipt before selecting it. Each photo fits a portrait or landscape A4 sheet with white margins. Transparent areas become white. Photos are encoded as JPEG at up to 2400 pixels on the longest side. Check small print at full size.",
    ],
    [
      "Préparer un scan lisible",
      "Recadrez chaque reçu avant de le sélectionner. Chaque photo occupe une feuille A4 en portrait ou paysage avec des marges blanches. Les zones transparentes deviennent blanches. Les photos sont converties en JPEG avec un maximum de 2 400 pixels sur le grand côté. Vérifiez les petits caractères à taille réelle.",
    ],
    [
      "Preparar un escaneo legible",
      "Recorta cada recibo antes de seleccionarlo. Cada foto ocupa una hoja A4 vertical u horizontal con márgenes blancos. Las zonas transparentes pasan a blanco. Las fotos se convierten a JPEG con un máximo de 2400 píxeles en el lado mayor. Comprueba la letra pequeña a tamaño real.",
    ],
  ],
];
pages[20] = [
  [
    [
      "When will it help?",
      "The tool groups PDF objects into compressed streams. A long report with many small objects can shrink. A scan made of compressed photos may stay the same size. In that case, compress the original photos and rebuild the PDF.",
    ],
    [
      "Quels fichiers en profitent ?",
      "L’outil regroupe les objets du PDF dans des flux compressés. Un rapport contenant beaucoup de petits objets peut s’alléger. Pour un scan composé de photos déjà compressées, le gain peut être nul. Essayez alors de compresser les photos originales avant de recréer le PDF.",
    ],
    [
      "¿Cuándo resulta útil?",
      "La herramienta agrupa objetos del PDF en flujos comprimidos. Un informe con muchos objetos pequeños puede ocupar menos. Un escaneo con fotos ya comprimidas puede quedar igual. En ese caso, comprime las fotos originales y vuelve a crear el PDF.",
    ],
  ],
];
for (const id of [18, 20])
  pages[id].push([
    [
      "Keep the original",
      "Use ordinary, unsigned PDFs only, up to 300 pages in total. Protected files are unsupported. Rewriting can invalidate signatures and affect forms or bookmarks. Check the copy before sharing.",
    ],
    [
      "Conserver l’original",
      "Utilisez des PDF simples, sans signature ni protection, dans la limite de 300 pages au total. La réécriture peut invalider les signatures et affecter les formulaires ou les signets. Vérifiez la copie avant tout envoi.",
    ],
    [
      "Conservar el original",
      "Usa archivos PDF sencillos, sin firma ni protección, con un máximo de 300 páginas en total. La reescritura puede invalidar firmas y afectar a formularios o marcadores. Revisa la copia antes de enviarla.",
    ],
  ]);
for (const [slug, , ...copies] of practical) {
  pages[slugs.indexOf("guides/" + slug)] = [
    copies.map(([, , heading, steps]) => [heading, steps]),
    copies.map(([, , , , check, tip]) => [check, tip]),
    examples[slug].map(([heading, body]) => [heading, body]),
    examples[slug].map(([, , body], l) => [["Final check", "Dernière vérification", "Comprobación final"][l], body]),
  ];
}

pages[21] = [
  [
    ["How to convert a PDF to Word", "Select a PDF, start conversion and download the DOCX. Open it in Word or LibreOffice Writer. Try editing one sentence before saving your copy."],
    ["Comment convertir un PDF en Word ?", "Choisissez le PDF, lancez la conversion puis téléchargez le DOCX. Ouvrez-le dans Word ou LibreOffice Writer et modifiez une phrase avant d’enregistrer votre copie."],
    ["Cómo pasar de PDF a Word", "Selecciona un PDF, pulsa «Convertir PDF a Word gratis» y descarga el DOCX. Ábrelo en Word o LibreOffice Writer. Si estás actualizando un currículum, prueba a cambiar una fecha y guarda una copia."],
  ],
  [
    ["Can I convert a scan?", "Try copying a line from the PDF first. Image-only scans need optical character recognition (OCR). This tool extracts text only. Check column order, line breaks and figures against the original."],
    ["Et pour un document scanné ?", "Essayez de copier une ligne du PDF. Un scan sans texte nécessite une reconnaissance optique de caractères (OCR). Cet outil extrait uniquement le texte. Vérifiez les colonnes, les retours à la ligne et les chiffres."],
    ["¿Se puede convertir un PDF escaneado?", "Prueba a copiar una línea del PDF. Si solo contiene imágenes, primero necesitarás reconocimiento óptico de caracteres (OCR). El conversor extrae solo el texto. Comprueba los importes, el orden de las columnas y los saltos de línea con el original."],
  ],
  [
    ["Why is a page missing from my Word file?", "A three-page PDF can contain two typed pages and a scanned certificate in the middle. If the converter flags page 2, the DOCX may still download with text from pages 1 and 3. Check page 2 in the original. If it is blank, continue. If it contains a certificate, keep the original PDF as proof and use OCR if you need to edit its text."],
    ["Pourquoi manque-t-il une page dans Word ?", "Prenons un PDF de trois pages avec une attestation scannée au milieu. Si le convertisseur signale la page 2, vous pouvez quand même obtenir un DOCX avec le texte des pages 1 et 3. Ouvrez la page 2 du PDF. Si elle est blanche, vous pouvez continuer. Si elle contient l’attestation, gardez le PDF original comme justificatif et utilisez un outil OCR pour en modifier le texte."],
    ["¿Por qué falta una página en Word?", "Un PDF de tres páginas puede incluir un certificado escaneado en la segunda. Si el conversor avisa de que ha omitido la página 2, aún puedes obtener un DOCX con el texto de las páginas 1 y 3. Revisa la segunda página del PDF. Si está en blanco, continúa. Si contiene el certificado, conserva el PDF original como justificante y usa una herramienta de OCR si necesitas editar el texto."],
  ],
];

pages[legalId].push([
  ["Funding and recommendations", "Momentum Tools is free to use. This site currently displays no ads and earns no commission on links. A partnership enquiry does not guarantee coverage. Any future paid placement or commission link will be identified before you click."],
  ["Financement et recommandations", "Momentum Tools est gratuit. Ce site ne diffuse actuellement aucune publicité et ne perçoit aucune commission sur les liens. Une demande de partenariat ne garantit aucune publication. Tout futur placement rémunéré ou lien donnant lieu à une commission sera signalé avant le clic."],
  ["Financiación y recomendaciones", "Momentum Tools es gratuito. Este sitio no muestra anuncios ni cobra comisiones por sus enlaces. Una propuesta de colaboración no garantiza su publicación. Si se incluyen contenidos pagados o enlaces con comisión, se identificarán antes del clic."],
]);

pages[7].push(
  [
    ["Who handles your data?", "The publisher listed in the legal notice manages this site. We rely on our legitimate interest in delivering and securing the service for technical logs processed by our host, Cloudflare, and in answering messages for general correspondence. We use your consent for optional audience measurement."],
    ["Qui traite vos données ?", "L’éditeur indiqué dans les mentions légales gère ce site. Notre intérêt légitime à fournir et sécuriser le service justifie le traitement des journaux techniques par notre hébergeur Cloudflare. Nous répondons aux demandes générales sur la base de notre intérêt légitime à assurer le suivi des échanges. La mesure d’audience facultative repose sur votre consentement."],
    ["¿Quién trata tus datos?", "El titular indicado en el aviso legal gestiona este sitio. Nuestro interés legítimo en prestar y proteger el servicio fundamenta el tratamiento de registros técnicos por nuestro proveedor de alojamiento Cloudflare. Respondemos a consultas generales por nuestro interés legítimo en atenderlas. La medición opcional de audiencia se basa en tu consentimiento."],
  ],
  [
    ["Retention and withdrawal", "Log retention depends on the hosting settings and security investigations. For correspondence, the relevant criteria are the time needed to resolve the request and any legal obligations or claims. Cookie lifetimes differ from retention of events already sent to Google. You may withdraw consent at any time without affecting the lawfulness of earlier processing."],
    ["Conservation et retrait", "La durée de conservation des journaux dépend des réglages de l’hébergeur et des enquêtes de sécurité. Pour les courriels, les critères sont le temps de traitement de la demande, les obligations légales et les litiges éventuels. La durée des cookies diffère de celle des événements déjà transmis à Google. Le retrait du consentement est possible à tout moment et ne remet pas en cause la licéité des traitements antérieurs."],
    ["Conservación y retirada", "La conservación de registros depende de los ajustes del alojamiento y de las investigaciones de seguridad. Para los correos se consideran el tiempo necesario para resolver la consulta, las obligaciones legales y posibles reclamaciones. La duración de las cookies difiere de la conservación de eventos ya enviados a Google. Puedes retirar tu consentimiento en cualquier momento sin afectar a la licitud del tratamiento anterior."],
  ],
);
pages[cookieId] = [
  [
    ["Your choice on this device", "We keep your choice in local storage under momentum.analytics.v1 for 180 days. It contains your decision and its expiry time. This setting lets us remember a refusal as well as an acceptance. After expiry we ask again on your next visit. Clearing site data also resets the choice."],
    ["Votre choix sur cet appareil", "Le stockage local du navigateur conserve votre décision et sa date d’expiration sous le nom momentum.analytics.v1 pendant 180 jours. Ce réglage sert à mémoriser le refus comme l’accord. Après expiration, nous reposons la question à la prochaine visite. Effacer les données du site réinitialise également ce choix."],
    ["Tu elección en este dispositivo", "El almacenamiento local del navegador guarda tu decisión y su fecha de caducidad en momentum.analytics.v1 durante 180 días. Sirve para recordar tanto el rechazo como la aceptación. Al caducar, volveremos a preguntar en la siguiente visita. Borrar los datos del sitio también restablece tu elección."],
  ],
  [
    ["Optional Google Analytics cookies", "Only after acceptance, Google Ireland Limited uses _ga to distinguish browsers and _ga_YDRHS356JV to maintain session state. Both have a configured lifetime of up to 180 days, limited by the time left on your choice. Google receives technical information including your IP during the connection and may process data in the United States. See Google’s information on international transfers below."],
    ["Cookies facultatifs de Google Analytics", "Après votre accord uniquement, Google Ireland Limited utilise _ga pour distinguer les navigateurs et _ga_YDRHS356JV pour conserver l’état de la session. Leur durée est limitée à 180 jours et au temps restant avant l’expiration de votre choix. Google reçoit des informations techniques dont votre IP lors de la connexion et peut traiter des données aux États-Unis. Consultez ci-dessous ses informations sur les transferts internationaux."],
    ["Cookies opcionales de Google Analytics", "Solo tras aceptar, Google Ireland Limited usa _ga para distinguir navegadores y _ga_YDRHS356JV para conservar el estado de la sesión. Su duración máxima es de 180 días y se limita al tiempo restante de tu elección. Google recibe datos técnicos, incluida la IP durante la conexión, y puede tratar datos en Estados Unidos. Consulta abajo su información sobre transferencias internacionales."],
  ],
  [
    ["What we count", "We count views and the first tool interaction per page, for example word-counter. Our events exclude your text, passwords, file names and contents, and URL query strings. The site does not use advertising cookies or affiliate tracking."],
    ["Ce que nous comptons", "Nous comptons les pages vues et la première utilisation d’un outil par page, par exemple word-counter. Nos événements excluent les saisies, les mots de passe, les noms et contenus de fichiers et les paramètres d’URL. Le site n’utilise ni cookies publicitaires ni suivi d’affiliation."],
    ["Qué medimos", "Contamos las páginas vistas y el primer uso de una herramienta por página, por ejemplo word-counter. Nuestros eventos excluyen los textos, contraseñas, nombres y contenido de archivos y parámetros de URL. No usamos cookies publicitarias ni seguimiento de afiliación."],
  ],
  [
    ["How to stop measurement", "Open Cookie settings and choose Reject. Measurement stops and the site deletes its Analytics cookies. All tools remain available. Repeat on each browser or device. This does not erase previously sent events."],
    ["Comment arrêter la mesure", "Ouvrez Gérer les cookies et choisissez Refuser. La mesure cesse et le site supprime ses cookies Analytics. Tous les outils restent disponibles. Répétez ce choix sur chaque navigateur ou appareil. Les événements déjà transmis ne sont pas effacés par ce retrait."],
    ["Cómo detener la medición", "Abre Configurar cookies y elige Rechazar. La medición se detiene y el sitio elimina sus cookies de Analytics. Todas las herramientas siguen disponibles. Repite la operación en cada navegador o dispositivo. La retirada no borra los eventos ya enviados."],
  ],
];
