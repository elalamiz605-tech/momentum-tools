type Copy = [
  title: string,
  summary: string,
  heading: string,
  steps: string,
  check: string,
  tip: string,
];
type Guide = [slug: string, tools: number[], en: Copy, fr: Copy, es: Copy];
export const practical: Guide[] = [
  [
    "photo-under-200kb",
    [1, 9],
    [
      "How to get a photo under 200 KB",
      "Prepare a JPEG for a form that rejects files at 200,000 bytes or more.",
      "Read the exact limit",
      "Choose the 190 KB target in the compressor. Check the downloaded file’s properties in bytes. A file labelled 200 KB may be rounded up from 199,800 bytes or down from 200,010.",
      "Leave a margin",
      "If the form still rejects it, check the required format and minimum width. For a 1600 px photo with an 800 px minimum, try 1200 px and repeat the export from the original.",
    ],
    [
      "Passer sous 200 Ko pour un formulaire",
      "Préparez un JPEG pour un portail qui refuse les fichiers de 200 000 octets ou plus.",
      "Lire le poids exact",
      "Choisissez la cible de 190 Ko dans le compresseur. Ouvrez les propriétés du fichier téléchargé et lisez la taille en octets. Un affichage arrondi à 200 Ko peut cacher 199 800 ou 200 010 octets.",
      "Garder une marge",
      "En cas de refus, vérifiez le format et la largeur minimale. Pour une photo de 1 600 pixels avec un minimum de 800, essayez une largeur de 1 200 pixels puis refaites la compression à partir de cette copie.",
    ],
    [
      "Cómo bajar una foto de 200 KB",
      "Prepara un JPEG para un formulario que rechaza archivos de 200 000 bytes o más.",
      "Consulta el tamaño exacto",
      "Elige el objetivo de 190 KB en el compresor. Abre las propiedades del archivo descargado y comprueba los bytes. Por redondeo, tanto 199 800 como 200 010 bytes pueden aparecer como 200 KB.",
      "Deja margen",
      "Si el formulario lo rechaza, revisa el formato y el ancho mínimo. Para una foto de 1600 píxeles con un mínimo de 800, prueba con 1200 y vuelve a comprimir esa copia.",
    ],
  ],
  [
    "guest-wifi-qr",
    [3],
    [
      "Make a guest Wi-Fi QR code",
      "Let guests join a WPA personal network without typing the password.",
      "Use a separate network",
      "Enable the guest network on your router. Choose Wi-Fi in the generator and enter the exact guest network name and password. Preserve capitals and spaces. Anyone who sees the code can recover these details.",
      "Test before printing",
      "Forget the network on a phone and scan the code. Check that the guest network appears and opens a web page. Replace printed copies whenever you change the password.",
    ],
    [
      "Créer un QR code Wi-Fi pour les invités",
      "Permettez aux visiteurs de rejoindre un réseau WPA personnel sans saisir le mot de passe.",
      "Isoler les invités",
      "Activez le réseau invité sur la box. Dans le générateur, choisissez Wi-Fi et saisissez le nom exact de ce réseau et son mot de passe. Respectez les majuscules et les espaces. Toute personne qui voit le code peut retrouver ces informations.",
      "Tester avant d’imprimer",
      "Sur un téléphone, oubliez le réseau puis scannez le code. Vérifiez le nom du réseau proposé et ouvrez une page web. Remplacez les exemplaires imprimés après chaque changement de mot de passe.",
    ],
    [
      "Crear un código QR para el wifi de invitados",
      "Permite que tus visitas se conecten a una red WPA personal sin teclear la contraseña.",
      "Separa la red de invitados",
      "Activa la red de invitados en el router. Elige Wi-Fi en el generador y escribe el nombre exacto de esa red y su clave. Respeta las mayúsculas y los espacios. Quien vea el código podrá recuperar esos datos.",
      "Prueba antes de imprimir",
      "Olvida la red en un móvil y escanea el código. Comprueba el nombre de la red y abre una página web. Sustituye las copias impresas cuando cambies la clave.",
    ],
  ],
  [
    "three-minute-speech",
    [5],
    [
      "How many words are in a 3-minute speech?",
      "At 130 words per minute, a 3-minute speech takes 390 words, or 325 if you reserve 30 seconds for a demo.",
      "Measure your own pace",
      "Read a 260-word sample aloud. If it takes two minutes, enter 130 for speaking speed. A three-minute slot with 30 seconds for a demonstration leaves 2.5 minutes, or 325 words.",
      "Rehearse the transition",
      "Count only spoken lines. Time a full rehearsal including slides. If you run 15 seconds over at this pace, cut about 33 words and try again.",
    ],
    [
      "Combien de mots pour un discours de 3 minutes ?",
      "À 130 mots par minute, prévoyez 390 mots pour 3 minutes, ou 325 si vous réservez 30 secondes à une démonstration.",
      "Mesurer son débit",
      "Lisez 260 mots à voix haute. Si la lecture dure deux minutes, réglez le débit oral sur 130. Une démonstration de 30 secondes laisse deux minutes et demie de parole, soit 325 mots.",
      "Chronométrer les transitions",
      "Comptez uniquement les phrases prononcées. Répétez avec les diapositives. Si vous dépassez de 15 secondes à ce rythme, retirez environ 33 mots et recommencez.",
    ],
    [
      "¿Cuántas palabras caben en un discurso de 3 minutos?",
      "A 130 palabras por minuto caben 390 palabras en 3 minutos, o 325 si reservas 30 segundos para una demostración.",
      "Mide tu ritmo",
      "Lee 260 palabras en voz alta. Si tardas dos minutos, ajusta la velocidad oral a 130. Una demostración de 30 segundos deja dos minutos y medio para hablar, unas 325 palabras.",
      "Ensaya las transiciones",
      "Cuenta solo lo que dirás. Cronometra un ensayo con las diapositivas. Si te sobran 15 segundos de discurso a ese ritmo, quita unas 33 palabras y repite.",
    ],
  ],
  [
    "job-portal-photo",
    [9, 1],
    [
      "Resize a photo for a job portal in Spain",
      "Match a Spanish form’s ancho, alto and tamaño máximo fields when a photo is requested.",
      "Start with the frame",
      "Ancho means width and alto means height. For an example 600 × 800 pixel requirement, crop to 3:4 in your phone editor first. Then resize to 600 pixels wide with proportions locked.",
      "Check the upload preview",
      "Tamaño máximo usually refers to the file size when shown in KB. Compress only if needed. Check for clipped hair or shoulders in the portal’s own preview. Each portal sets its own limits.",
    ],
    [
      "Adapter une photo à un portail d’emploi espagnol",
      "Décryptez les champs ancho, alto et tamaño máximo si une photo est demandée.",
      "Choisir le cadrage",
      "Ancho désigne la largeur et alto la hauteur. Pour une consigne de 600 × 800 pixels, par exemple, recadrez d’abord en 3:4 sur le téléphone. Réglez ensuite la largeur sur 600 pixels en conservant les proportions.",
      "Contrôler l’aperçu",
      "Tamaño máximo indique le poids du fichier quand la valeur est en Ko. Compressez si nécessaire. Vérifiez que le portail ne coupe ni les cheveux ni les épaules. Chaque portail fixe ses propres limites.",
    ],
    [
      "Ajustar una foto para un portal de empleo",
      "Adapta la foto a los requisitos de ancho, alto y tamaño máximo de una candidatura.",
      "Prepara el encuadre",
      "Si el portal pide, por ejemplo, 600 × 800 píxeles, recorta primero la foto en proporción 3:4 con el editor del móvil. Después fija el ancho en 600 píxeles y mantén las proporciones.",
      "Revisa la vista previa",
      "Si el tamaño máximo figura en KB, comprueba el peso del archivo y comprímelo solo si hace falta. Revisa que el portal no corte el pelo ni los hombros. Cada portal establece sus propios límites.",
    ],
  ],
  [
    "receipts-to-pdf",
    [19, 1],
    [
      "How to convert receipt photos to one PDF",
      "Select your JPG or PNG receipt photos in Images to PDF, arrange them in expense order and download one PDF with each photo on its own A4 page.",
      "Photograph faded ink",
      "Flatten each receipt under indirect light. Tap the total to focus and keep all four corners visible. Crop excess background. For a long receipt, take overlapping photos with one repeated line for reference.",
      "Check the totals",
      "Select the JPG or PNG files and use the arrows to match the expense list. Open the PDF and zoom in on the tax amount and date. If a lunch receipt spans two photos, check that the last item on page 1 matches the first on page 2. A $24 lunch and an $8 taxi ride add up to $32 across three pages. Enter the lunch total just once.",
    ],
    [
      "Réunir des photos de reçus en un PDF",
      "Préparez une note de frais avec un reçu lisible par page A4.",
      "Photographier un ticket pâli",
      "Aplatissez le ticket sous une lumière indirecte. Touchez le total pour faire la mise au point et gardez les quatre coins visibles. Recadrez le fond. Pour un ticket très long, reprenez une ligne sur la photo suivante comme repère.",
      "Vérifier les montants",
      "Sélectionnez les JPG ou PNG et utilisez les flèches pour suivre l’ordre de la note de frais. Ouvrez le PDF et zoomez sur la TVA et la date. Comptez une seule fois la ligne répétée.",
    ],
    [
      "Cómo convertir fotos de tickets y recibos en un PDF",
      "Selecciona las fotos JPG o PNG en Imágenes a PDF, ordénalas según la hoja de gastos y descarga un solo PDF con una foto por página A4.",
      "Fotografía un tique desgastado",
      "Alisa el papel con luz indirecta. Toca el total para enfocar y deja visibles las cuatro esquinas. Recorta el fondo. Si el tique es muy largo, repite una línea en la siguiente foto como referencia.",
      "Comprueba los importes",
      "Selecciona los JPG o PNG y usa las flechas para seguir el orden de los gastos. Abre el PDF y amplía el IVA y la fecha. Si un ticket de comida ocupa dos fotos, comprueba que la última línea de la primera foto coincida con la primera de la segunda. Una comida de 24 € y un taxi de 8 € suman 32 € en tres páginas. Anota la comida una sola vez.",
    ],
  ],
  [
    "merge-application-pdf",
    [18],
    [
      "How to merge a résumé and certificates into one PDF",
      "If the job portal accepts one PDF, put your résumé first, then add the requested certificates in the order listed in the job ad.",
      "Which documents go first?",
      "Suppose the job ad asks for a forklift training certificate and a first aid certificate. With a two-page résumé and one page per credential, the forklift certificate should appear on page 3 and first aid on page 4. Select the three PDFs together and use the arrows to move whole files.",
      "Check the upload before submitting",
      "Open the merged PDF and check pages 3 and 4 against the job ad. If the portal has a 2 MB limit and your file is 3 MB, export a smaller copy of the largest scan, merge again and check that names and dates are legible. Keep digitally signed originals separate because merging can invalidate their signatures.",
    ],
    [
      "Fusionner un CV et ses certificats en un PDF",
      "Préparez un dossier de candidature quand le recruteur accepte une seule pièce jointe.",
      "Prévoir l’ordre des pages",
      "Avec un CV de deux pages et trois attestations d’une page, vous devez obtenir cinq pages. Sélectionnez les PDF ensemble et placez le certificat le plus pertinent juste après le CV. Les flèches déplacent des documents entiers.",
      "Vérifier la troisième page",
      "Ouvrez le fichier et vérifiez que le premier certificat apparaît dans le bon sens à la page trois. Conservez les originaux signés séparément car la fusion peut invalider les signatures numériques.",
    ],
    [
      "Unir el currículum y los certificados en un PDF",
      "Prepara una candidatura cuando solo se admite un archivo adjunto.",
      "Planifica el orden",
      "Un currículum de dos páginas y tres certificados de una página suman cinco páginas. Selecciona los PDF juntos y coloca el certificado más relevante justo después del currículum. Las flechas mueven documentos enteros.",
      "Revisa la tercera página",
      "Abre el archivo y comprueba la orientación del primer certificado en la página tres. Guarda los originales firmados por separado porque la unión puede invalidar las firmas digitales.",
    ],
  ],
  [
    "scanned-pdf-size",
    [20, 19, 1],
    [
      "Why is my scanned PDF still too large?",
      "Find out whether the page structure or the photos account for most of a PDF’s size.",
      "Compare the source files",
      "Six 2 MB photos already add up to 12 MB before conversion. Try structural compression first. If the size barely changes, use the original images to make a lighter copy.",
      "Budget per page",
      "For a 3 MB limit across six pages, aim below 500 KB per photo to leave space for the document. Rebuilding can change image sizes. Check the final bytes and the smallest text. Keep the original searchable scan.",
    ],
    [
      "Pourquoi mon PDF scanné reste-t-il trop lourd ?",
      "Repérez ce qui pèse le plus dans un scan et choisissez entre compression du PDF et réduction des photos.",
      "Comparer les fichiers sources",
      "Six photos de 2 Mo représentent déjà 12 Mo avant conversion. Essayez la compression de la structure. Si le poids varie peu, repartez des images originales pour créer une copie plus légère.",
      "Répartir le poids par page",
      "Pour six pages limitées à 3 Mo au total, visez moins de 500 Ko par photo pour garder une marge. La conversion peut changer le poids. Vérifiez la taille finale et les petits caractères. Conservez le scan original avec sa couche de texte.",
    ],
    [
      "¿Por qué sigue pesando tanto mi PDF escaneado?",
      "Averigua si conviene comprimir la estructura del PDF o reducir las fotos originales.",
      "Compara los originales",
      "Seis fotos de 2 MB suman 12 MB antes de la conversión. Prueba primero la compresión estructural. Si apenas cambia el tamaño, vuelve a las fotos para crear una copia más ligera.",
      "Calcula el límite por página",
      "Para seis páginas con un máximo total de 3 MB, apunta a menos de 500 KB por foto. La conversión puede cambiar el peso. Comprueba el tamaño final y la letra pequeña. Guarda el escaneo original con su capa de texto.",
    ],
  ],
  [
    "qr-business-card",
    [3],
    [
      "How to create a vCard QR code for a business card",
      "Use a vCard so a customer can save your name and work number from a printed card.",
      "Choose what to share",
      "Choose vCard to save a contact or Phone to open the dialer. For a test vCard, enter Alex Martin under Name and +1 202 555 0142 under Phone. Replace both with your public details before exporting. A printed QR code exposes its contents to anyone who photographs it. Leave private details out.",
      "Try a paper proof",
      "Download the SVG and keep its white border intact. Print one card at actual size. Scan it on two phones and open the contact preview. Check accents and the country prefix before ordering a batch. Keep a readable number beside the code.",
    ],
    [
      "Créer un QR code gratuit pour carte de visite (vCard)",
      "Pour que vos clients puissent enregistrer vos coordonnées sans les recopier, choisissez vCard dans le générateur gratuit, puis téléchargez le QR code au format SVG.",
      "Quel format choisir pour votre carte de visite ?",
      "Pour un artisan qui reçoit des demandes de devis par téléphone, le mode Téléphone ouvre le clavier d’appel. Pour laisser vos coordonnées après un salon, choisissez vCard et imprimez « Ajouter à mes contacts » sous le code. Pour un essai, saisissez Alex Martin dans Nom et +1 202 555 0142 dans Téléphone. Remplacez ces deux exemples par vos coordonnées professionnelles avant l’export. Une simple photo du code donne accès à son contenu. Écartez les coordonnées privées.",
      "Imprimer un exemplaire",
      "Téléchargez le SVG et conservez sa bordure blanche. Imprimez la carte à taille réelle. Scannez-la avec deux téléphones puis ouvrez l’aperçu du contact. Vérifiez les accents et l’indicatif avant de commander le lot. Gardez le numéro lisible à côté du code.",
    ],
    [
      "Cómo crear un código QR vCard para una tarjeta de visita",
      "Usa una vCard para que tus clientes guarden tu nombre y teléfono profesional.",
      "Elige los datos públicos",
      "Elige vCard para guardar un contacto o Teléfono para abrir el marcador. Para probarlo, escribe Alex Martin en Nombre y +1 202 555 0142 en Teléfono. Sustituye ambos datos por los de tu negocio antes de exportar. Cualquiera que fotografíe el código podrá leer los datos. Omite la información privada.",
      "Imprime una prueba",
      "Descarga el SVG y conserva el margen blanco. Imprime una tarjeta a tamaño real. Escanéala con dos móviles y abre la vista previa del contacto. Revisa las tildes y el prefijo antes de encargar la tirada. Deja el número legible junto al código.",
    ],
  ],
  [
    "character-limit",
    [5],
    [
      "Fit a short bio into 150 characters",
      "Check whether spaces and line breaks explain a rejected profile description.",
      "Calibrate the counter",
      "Paste just the bio. The phrase Red fox has seven characters including the space and six without it. Try that example in the destination field to see which total it uses.",
      "Allow for emoji",
      "Some sites count a single visible emoji as several units. Remove trailing spaces and extra lines, then paste the final text into the profile. Use the site’s remaining count to make the last cut.",
    ],
    [
      "Limiter une bio à 150 caractères",
      "Vérifiez si les espaces et les retours à la ligne expliquent le refus de votre présentation.",
      "Comparer les compteurs",
      "Collez uniquement la bio. Le texte Chat gris contient neuf caractères avec l’espace et huit sans. Essayez cet exemple dans le formulaire pour savoir quel total il retient.",
      "Prévoir les émojis",
      "Certains sites comptent plusieurs unités pour un seul émoji visible. Supprimez les espaces en fin de ligne et les lignes vides. Collez la version finale dans votre profil et ajustez-la selon le compteur du site.",
    ],
    [
      "Ajustar una biografía a 150 caracteres",
      "Comprueba si los espacios y saltos de línea explican por qué se rechaza tu presentación.",
      "Compara los contadores",
      "Pega solo la biografía. El texto Gato gris tiene nueve caracteres con el espacio y ocho sin él. Prueba ese ejemplo en el formulario para saber qué cifra utiliza.",
      "Reserva espacio para los emojis",
      "Algunos sitios cuentan un emoji visible como varias unidades. Elimina los espacios finales y las líneas vacías. Pega la versión final en el perfil y ajústala según el contador del sitio.",
    ],
  ],
  [
    "fix-caps-lock",
    [10],
    [
      "Fix text typed with Caps Lock on",
      "Recover a paragraph in capitals while keeping names and abbreviations accurate.",
      "Work on a copy",
      "Paste the paragraph and choose abc. Copy the result into your editor and capitalize each sentence. For a line like ANA USES HTML, restore Ana and HTML manually. A case converter cannot distinguish every name or technical term.",
      "Protect exact strings",
      "Keep passwords, code and case-sensitive links outside the selection. Compare the first word after each abbreviation with the original before replacing your draft.",
    ],
    [
      "Corriger un texte saisi en majuscules",
      "Récupérez un paragraphe écrit avec Verr. Maj activé en préservant les noms propres et les sigles.",
      "Travailler sur une copie",
      "Collez le paragraphe et choisissez abc. Copiez le résultat dans votre éditeur et rétablissez les majuscules en début de phrase. Dans LÉA UTILISE HTML, rétablissez à la main Léa et HTML. Le convertisseur ne reconnaît pas tous les noms propres ni tous les termes techniques.",
      "Protéger les passages sensibles",
      "Laissez les mots de passe, le code et les liens sensibles à la casse hors de la sélection. Vérifiez le mot qui suit chaque abréviation avant de remplacer le brouillon.",
    ],
    [
      "Corregir un texto escrito en mayúsculas",
      "Recupera un párrafo escrito con Bloq Mayús activado y conserva los nombres y las siglas.",
      "Trabaja con una copia",
      "Pega el párrafo y elige abc. Copia el resultado en tu editor y pon en mayúscula el inicio de cada frase. En ANA USA HTML, revisa a mano Ana y HTML. El conversor no reconoce todos los nombres propios ni los términos técnicos.",
      "Protege las cadenas exactas",
      "Deja fuera las contraseñas, el código y los enlaces que distinguen mayúsculas. Revisa la primera palabra después de cada abreviatura antes de sustituir el borrador.",
    ],
  ],
  [
    "pasar-cv-pdf-a-word",
    [21, 18],
    [
      "How to convert a PDF résumé to Word and edit it",
      "Recover the text of your résumé as a DOCX, update a job and check the reading order before submitting a new application.",
      "Check whether the text can be copied",
      "If you still have the original Word file, edit that copy to keep its layout. Otherwise, copy a job title and its dates from the PDF into a plain text editor. If you can only select a picture, run optical character recognition (OCR) first. For selectable text, open PDF to Word below, choose the file and download the DOCX. The converter works in your browser and leaves out photos and graphics.",
      "Check each job against its dates",
      "Open the DOCX next to the PDF. In a two-column résumé, a date can end up next to the wrong employer. Put each role, employer and date range on one line, then add the duties below. If the PDF uses icons for contact details, replace them with labels such as “Email” and “Phone”. Check every digit of your number. Save a new copy and reopen it in the format requested by the employer.",
    ],
    [
      "Comment convertir un CV PDF en Word pour le modifier ?",
      "Récupérez le texte d’un CV en DOCX, ajoutez une expérience et vérifiez les dates avant d’envoyer votre candidature.",
      "Vérifier que le texte se copie",
      "Si vous avez encore le fichier Word d’origine, modifiez-le pour conserver sa mise en page. Sinon, copiez un intitulé de poste et ses dates dans un éditeur de texte. Si vous ne pouvez sélectionner qu’une image, utilisez d’abord la reconnaissance optique de caractères (OCR). Si le texte se copie, ouvrez le convertisseur ci-dessous, choisissez le PDF et téléchargez le DOCX. Le traitement se fait dans le navigateur. Les photos et les éléments graphiques sont omis.",
      "Rattacher les dates au bon poste",
      "Comparez le DOCX et le PDF côte à côte. Sur un CV à deux colonnes, une date peut se retrouver face au mauvais employeur. Regroupez le poste, l’entreprise et la période sur une ligne, puis placez les missions en dessous. Si les pictogrammes ont disparu, ajoutez les libellés « E-mail » et « Téléphone » devant vos coordonnées. Vérifiez chaque chiffre du numéro. Enregistrez une copie au format demandé et rouvrez-la avant l’envoi.",
    ],
    [
      "Cómo pasar un CV de PDF a Word y editarlo gratis",
      "Convierte tu currículum en un DOCX editable, añade tu último empleo y revisa las fechas antes de enviar el CV a un portal de empleo.",
      "¿Puedes copiar el texto del currículum?",
      "Si conservas el Word original, edítalo para mantener el diseño. Si solo tienes el PDF, copia el nombre de un puesto y sus fechas en el Bloc de notas. Si la página es una imagen sin texto seleccionable, primero necesitarás reconocimiento óptico de caracteres (OCR). Si puedes copiar el texto, abre «Convertir PDF a Word gratis» al final de esta guía, selecciona el CV y descarga el DOCX. El archivo se procesa en tu navegador. Las fotos y los gráficos quedan fuera.",
      "Cómo corregir un CV de dos columnas",
      "Abre el DOCX junto al PDF. Si las fechas han quedado agrupadas al final, coloca cada periodo junto al puesto correspondiente. Por ejemplo, escribe «Auxiliar de tienda · Madrid · marzo de 2023 a junio de 2025» en una línea y añade las tareas debajo. Si faltan los iconos, añade las etiquetas «Teléfono» y «Correo» delante de los datos. Comprueba el número y las tildes de tus apellidos. Guarda una copia en el formato que pide la oferta y ábrela antes de adjuntarla.",
    ],
  ],
  [
    "transparent-logo",
    [
      2
    ],
    [
      "Keep a logo transparent when converting to PNG",
      "Check the edges of a WebP logo before placing it on a dark background.",
      "Inspect the source",
      "Open the original against two background colours. A white rectangle that stays white may already be part of the image.",
      "Choose PNG",
      "Convert the original directly to PNG. An intermediate JPG discards transparency and converting it back cannot restore missing pixels."
    ],
    [
      "Convertir un logo WebP en PNG transparent",
      "Vérifiez les contours du logo avant de le poser sur un fond sombre.",
      "Examiner la source",
      "Affichez le logo sur deux fonds de couleurs différentes. Un rectangle qui reste blanc fait peut-être déjà partie de l’image.",
      "Choisir le PNG",
      "Convertissez directement le fichier source en PNG. Un passage par le JPG supprime la transparence et le retour au PNG ne la rétablit pas."
    ],
    [
      "Convertir un logo WebP a PNG transparente",
      "Revisa los bordes antes de colocar el logotipo sobre un fondo oscuro.",
      "Examinar el original",
      "Coloca el logo sobre dos fondos de distinto color. Si el rectángulo blanco no cambia, puede formar parte de la imagen.",
      "Elegir PNG",
      "Convierte el original directamente a PNG. Pasar por JPG elimina la transparencia y volver a PNG no recupera los píxeles perdidos."
    ]
  ],
  [
    "retina-banner",
    [
      9
    ],
    [
      "Resize a banner for a high-density screen",
      "Calculate the image width for a banner displayed at twice the pixel density.",
      "Measure the layout",
      "Find the widest space the banner actually occupies in the page layout. Use its width in CSS pixels, not the full width of the screen.",
      "Prepare two sizes",
      "Export each size from the original. Doubling a small file creates extra pixels without adding detail. Use a larger source if possible."
    ],
    [
      "Redimensionner une bannière pour un écran haute densité",
      "Calculez la largeur utile pour une bannière affichée en double densité.",
      "Mesurer la zone",
      "Relevez la largeur maximale occupée par la bannière dans la mise en page, en pixels CSS. La largeur de l’écran entier peut être très différente.",
      "Préparer deux tailles",
      "Exportez chaque taille depuis la source. Agrandir un petit fichier ne recrée pas les détails absents. Préférez un original plus grand."
    ],
    [
      "Redimensionar un banner para pantallas de alta densidad",
      "Calcula el ancho de una imagen para mostrarla con doble densidad.",
      "Medir el espacio",
      "Averigua el ancho máximo que ocupa el banner en el diseño, en píxeles CSS. Puede ser mucho menor que el ancho de la pantalla.",
      "Preparar dos tamaños",
      "Exporta cada tamaño desde el original. Ampliar una imagen pequeña añade píxeles sin recuperar detalles. Busca una fuente de mayor tamaño."
    ]
  ],
  [
    "email-photo-budget",
    [
      1
    ],
    [
      "Compress several photos for one email",
      "Divide an attachment limit across photos while leaving room for email encoding.",
      "Read the limit",
      "Check whether the provider limits the entire message or just the attachments. Base64 encoding alone adds roughly a third to the original size.",
      "Set individual targets",
      "Work on copies one at a time. Give more space to images containing small labels and less to simple backgrounds."
    ],
    [
      "Compresser plusieurs photos pour un seul e-mail",
      "Répartissez la limite du message entre les photos en gardant une marge pour l’encodage.",
      "Lire la limite",
      "Vérifiez si la limite porte sur le message entier ou sur les pièces jointes. Le seul encodage Base64 augmente le poids d’environ un tiers.",
      "Fixer les cibles",
      "Traitez les copies une par une. Réservez davantage de place aux photos avec de petites inscriptions et réduisez celles aux fonds simples."
    ],
    [
      "Comprimir varias fotos para enviarlas por correo",
      "Reparte el límite de tamaño entre las fotos y reserva espacio para la codificación.",
      "Consultar el límite",
      "Comprueba si se aplica al mensaje entero o solo a los adjuntos. La codificación Base64 por sí sola aumenta el tamaño en torno a un tercio.",
      "Fijar objetivos por foto",
      "Trabaja con copias de una en una. Dedica más espacio a fotos con etiquetas pequeñas y menos a las de fondo sencillo."
    ]
  ],
  [
    "qr-print-test",
    [
      3
    ],
    [
      "Test a menu QR code before printing",
      "Find a size that works at the table under real lighting.",
      "Leave a clear border",
      "Keep a blank strip at least four small QR squares wide on every side. Place captions outside it.",
      "Print at actual size",
      "Disable fit-to-page scaling. Scan the proof from a seated position under a lamp and beside a window."
    ],
    [
      "Tester un QR code de menu avant impression",
      "Choisissez une taille lisible à table dans les conditions réelles.",
      "Préserver la marge",
      "Gardez une zone vierge large d’au moins quatre petits carrés du code sur chaque côté. Placez la légende au-delà.",
      "Imprimer à taille réelle",
      "Désactivez l’ajustement à la page. Scannez l’épreuve depuis une chaise sous une lampe puis près d’une fenêtre."
    ],
    [
      "Probar un QR de menú antes de imprimirlo",
      "Elige un tamaño que se lea desde la mesa con la iluminación real.",
      "Respetar el margen",
      "Deja una franja vacía de al menos cuatro cuadrados pequeños del código por cada lado. Coloca el texto fuera.",
      "Imprimir a tamaño real",
      "Desactiva el ajuste a la página. Escanea la prueba desde la silla bajo una lámpara y junto a una ventana."
    ]
  ],
  [
    "readable-password",
    [
      4
    ],
    [
      "Generate a password for typing with a TV remote",
      "Avoid confusing letters and digits when pasting is unavailable.",
      "Check the keyboard",
      "Open the TV keyboard and locate the symbol menu. Note the service’s length and character requirements.",
      "Reduce typing errors",
      "Exclude ambiguous characters in the generator. Keep at least 16 random characters where allowed and save the result in a password manager."
    ],
    [
      "Créer un mot de passe à saisir sur une télévision",
      "Évitez les confusions entre lettres et chiffres avec une télécommande.",
      "Examiner le clavier",
      "Repérez les symboles sur le clavier du téléviseur et consultez les exigences de longueur et de caractères du service.",
      "Limiter les erreurs",
      "Excluez les caractères ambigus du générateur. Gardez au moins 16 caractères aléatoires si possible et enregistrez le résultat dans un gestionnaire de mots de passe."
    ],
    [
      "Crear una contraseña para escribir con el mando de la TV",
      "Evita confundir letras y cifras cuando no puedes pegar la clave.",
      "Revisar el teclado",
      "Localiza los símbolos en el teclado del televisor y consulta los requisitos de longitud y caracteres del servicio.",
      "Reducir los errores",
      "Excluye los caracteres ambiguos en el generador. Conserva al menos 16 caracteres aleatorios si es posible y guarda el resultado en un gestor de contraseñas."
    ]
  ],
  [
    "reading-time",
    [
      5
    ],
    [
      "Estimate reading time for a tutorial",
      "Allow extra time for exercises and code samples.",
      "Count the prose",
      "Copy the instructions without menus or code blocks into the word counter. Divide the count by your measured words per minute.",
      "Time the practical steps",
      "Run each exercise from scratch. Add setup, downloads and troubleshooting separately."
    ],
    [
      "Estimer le temps de lecture d’un tutoriel",
      "Prévoyez du temps pour les exercices et les exemples de code.",
      "Compter le texte",
      "Collez les consignes sans menus ni blocs de code dans le compteur. Divisez le total par le nombre de mots que vous lisez par minute.",
      "Chronométrer les manipulations",
      "Refaites chaque exercice depuis le début. Ajoutez séparément le temps d’installation, de téléchargement et de dépannage."
    ],
    [
      "Calcular el tiempo de lectura de un tutorial",
      "Reserva tiempo para los ejercicios y los ejemplos de código.",
      "Contar el texto",
      "Pega las instrucciones sin menús ni bloques de código en el contador. Divide el total entre las palabras que lees por minuto.",
      "Cronometrar la práctica",
      "Repite cada ejercicio desde cero. Suma por separado la instalación, las descargas y la resolución de problemas."
    ]
  ],
  [
    "bilingual-abstract",
    [
      5
    ],
    [
      "Check a bilingual abstract against a word limit",
      "Count each language separately before submitting a conference proposal.",
      "Identify the fields",
      "Check whether headings and keywords count. Copy only the text that belongs in the abstract field.",
      "Compare both versions",
      "Count each translation afresh. Shorten repeated background information first and preserve the main result."
    ],
    [
      "Vérifier la longueur d’un résumé bilingue",
      "Comptez chaque langue séparément avant de soumettre une proposition de conférence.",
      "Repérer les champs",
      "Vérifiez si les titres et les mots-clés comptent. Copiez uniquement le texte destiné au champ du résumé.",
      "Comparer les versions",
      "Comptez chaque traduction. Réduisez d’abord les rappels de contexte et préservez le résultat principal."
    ],
    [
      "Comprobar el límite de palabras de un resumen bilingüe",
      "Cuenta cada idioma por separado antes de enviar una propuesta a un congreso.",
      "Identificar los campos",
      "Comprueba si cuentan los títulos y las palabras clave. Copia solo el texto destinado al campo del resumen.",
      "Comparar las versiones",
      "Cuenta cada traducción. Recorta primero el contexto repetido y conserva el resultado principal."
    ]
  ],
  [
    "study-cards-pdf",
    [
      19
    ],
    [
      "Turn photos of study cards into a quiz PDF",
      "Show each question before its answer on a separate page.",
      "Photograph both sides",
      "Keep the phone upright and shoot each question followed by the answer. Crop out neighbouring cards.",
      "Arrange the images",
      "Add JPG or PNG files in pairs. Each image gets its own A4 page. Use single-page viewing to hide the next answer."
    ],
    [
      "Transformer des fiches de révision en quiz PDF",
      "Affichez chaque question avant sa réponse sur une page séparée.",
      "Photographier les deux faces",
      "Gardez le téléphone vertical et photographiez chaque question puis sa réponse. Recadrez pour masquer les fiches voisines.",
      "Classer les images",
      "Ajoutez les JPG ou PNG par paires. Chaque image occupe une page A4. Utilisez l’affichage page par page pour cacher la réponse suivante."
    ],
    [
      "Crear un cuestionario PDF con fotos de fichas",
      "Muestra cada pregunta antes de su respuesta en una página aparte.",
      "Fotografiar ambas caras",
      "Mantén el móvil vertical y fotografía cada pregunta seguida de su respuesta. Recorta las fichas vecinas.",
      "Ordenar las imágenes",
      "Añade los JPG o PNG por parejas. Cada imagen ocupa una página A4. Usa la vista de página única para ocultar la respuesta siguiente."
    ]
  ],
  [
    "chapter-order",
    [
      18
    ],
    [
      "Calculate chapter starts before merging PDFs",
      "Build an accurate table of contents for a collection of chapters.",
      "Make a page count sheet",
      "Count covers, blank pages and the contents page itself. Use the viewer’s page positions even if printed numbering restarts.",
      "Find each starting page",
      "Add one to the total number of preceding pages. Arrange the PDFs in that order and merge a test copy."
    ],
    [
      "Calculer le début des chapitres avant de fusionner des PDF",
      "Préparez un sommaire précis pour un recueil de chapitres.",
      "Relever les longueurs",
      "Comptez les couvertures, les pages blanches et le sommaire lui-même. Utilisez la position dans le lecteur même si la numérotation imprimée redémarre.",
      "Repérer chaque début",
      "Ajoutez un au total des pages précédentes. Classez les PDF dans cet ordre et fusionnez une copie de test."
    ],
    [
      "Calcular el inicio de cada capítulo al unir PDF",
      "Prepara un índice preciso para una colección de capítulos.",
      "Anotar las extensiones",
      "Cuenta portadas, páginas en blanco y el propio índice. Usa la posición del visor aunque se reinicie la numeración impresa.",
      "Localizar cada inicio",
      "Suma uno al total de páginas anteriores. Ordena así los PDF y combina una copia de prueba."
    ]
  ],
  [
    "print-width",
    [
      9
    ],
    [
      "Choose a pixel width for a printed photo",
      "Translate a print shop’s resolution requirement into pixels.",
      "Measure the final crop",
      "Ask for the width including bleed and the required pixels per inch. Crop the original to the right proportions first.",
      "Calculate the target",
      "Divide centimetres by 2.54 and multiply by the requested resolution. Round up. Reduce a larger copy only if needed."
    ],
    [
      "Choisir la largeur en pixels d’une photo à imprimer",
      "Convertissez la résolution demandée par l’imprimeur en dimensions utiles.",
      "Mesurer le format final",
      "Demandez la largeur avec fond perdu et la résolution en pixels par pouce. Recadrez d’abord l’original aux bonnes proportions.",
      "Calculer la largeur",
      "Divisez les centimètres par 2,54 puis multipliez par la résolution demandée. Arrondissez au supérieur. Réduisez une copie seulement si nécessaire."
    ],
    [
      "Elegir el ancho en píxeles de una foto para imprimir",
      "Convierte la resolución que pide la imprenta en dimensiones útiles.",
      "Medir el formato final",
      "Pregunta por el ancho con sangrado y la resolución en píxeles por pulgada. Recorta primero el original con las proporciones correctas.",
      "Calcular el ancho",
      "Divide los centímetros entre 2,54 y multiplica por la resolución solicitada. Redondea hacia arriba. Reduce una copia solo si hace falta."
    ]
  ],
];
