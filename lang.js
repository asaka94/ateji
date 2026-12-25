// スペイン語・フランス語・ドイツ語・イタリア語の文言。英語と日本語は index.html と seal-ui.js にある
(function (root) {
const UI = {
  es: { title: 'Tu nombre en kanji japonés', lead: 'Escribe tu nombre como lo escribes en tu idioma. Cada kanji se elige por su sonido, y tú puedes elegir su significado.',
    name: 'Tu nombre', lang: 'Idioma del nombre', sound: 'Cómo suena', try: 'O prueba un ejemplo', again: 'Otra versión', copy: 'Copiar', save: 'Guardar imagen', copied: 'Copiado', nocopy: 'No se pudo copiar',
    h2: 'Qué significa cada kanji', pick: 'Elige otro kanji con el mismo sonido para cambiar tu tarjeta.', mood: 'Carácter', font: 'Tipo de letra', wide: 'Dirección', wides: ['Vertical', 'Horizontal'], frame: 'Marco', frames: ['Sí', 'No'], ruby: 'Texto de abajo', rubys: ['Lectura', 'Mi nombre', 'Nada'],
    moods: ['Cualquiera', 'Naturaleza', 'Fuerza', 'Elegancia', 'Virtud'], fonts: ['Pincel clásico', 'Pincel grueso', 'Pincel fluido', 'Pincel antiguo', 'Pluma', 'Imprenta antigua', 'Imprenta clásica', 'Extragruesa'], auto: 'Detectar automáticamente', olang: 'Otro (letras latinas)',
    guess: 'Esta lectura es aproximada. Si no suena bien, escríbela por su sonido en «Cómo suena», por ejemplo «maikeru».', ok: '¿La lectura no es exacta? Corrígela en «Cómo suena», en kana o en letras latinas.',
    han: 'Tu nombre ya está en kanji, así que se queda como está. Para una versión por sonido, escribe la pronunciación en «Cómo suena».', none: 'Escribe un nombre para empezar.', bad: 'Este sistema de escritura aún no está disponible. Escribe la pronunciación en «Cómo suena».',
    a1: '¿Qué es el ateji?', a2: 'Los ateji son kanji que se usan por su sonido. Por ejemplo, «café» puede escribirse 珈琲. Los nombres extranjeros se escriben normalmente en katakana, así que la versión en kanji es un juego, y nunca hay una única respuesta correcta.',
    b1: 'Antes de hacerlo permanente', b2: 'No son nombres oficiales, y un lector japonés quizá no adivine el sonido sin el katakana al lado. Algunos kanji usan una lectura abreviada, como en los nombres de pila japoneses. Antes de hacerte un tatuaje o un sello, pide a alguien que hable japonés que lo revise.',
    foot: 'Los nombres se convierten en tu navegador y no se envían a ningún sitio. Letras de pincel: TW-Kai (Ministerio de Asuntos Digitales de Taiwán), Kouzan Gyosho (Aoyagi Kouzan), Aoyagi Reisho Simo (Aoyagi Kouzan, SIMO). Las demás se cargan desde Google Fonts.' },
  fr: { title: 'Votre nom en kanji japonais', lead: 'Écrivez votre nom comme dans votre langue. Chaque kanji est choisi pour sa sonorité, et vous pouvez en choisir le sens.',
    name: 'Votre nom', lang: 'Langue du nom', sound: 'Prononciation', try: 'Ou essayez un exemple', again: 'Autre version', copy: 'Copier', save: 'Enregistrer l’image', copied: 'Copié', nocopy: 'Échec de la copie',
    h2: 'Le sens de chaque kanji', pick: 'Choisissez un autre kanji de même sonorité pour modifier votre carte.', mood: 'Ambiance', font: 'Style d’écriture', wide: 'Sens', wides: ['Vertical', 'Horizontal'], frame: 'Cadre', frames: ['Avec', 'Sans'], ruby: 'Texte du bas', rubys: ['Lecture', 'Mon nom', 'Aucun'],
    moods: ['Toutes', 'Nature', 'Force', 'Élégance', 'Vertu'], fonts: ['Pinceau soigné', 'Pinceau épais', 'Pinceau fluide', 'Pinceau ancien', 'Plume', 'Imprimé ancien', 'Imprimé classique', 'Extra-gras'], auto: 'Détection automatique', olang: 'Autre (lettres latines)',
    guess: 'Cette lecture est une estimation. Si elle ne convient pas, écrivez-la comme elle se prononce dans « Prononciation », par exemple « maikeru ».', ok: 'La lecture n’est pas exacte ? Corrigez-la dans « Prononciation », en kana ou en lettres latines.',
    han: 'Votre nom est déjà en kanji, il reste donc tel quel. Pour une version selon le son, saisissez la prononciation dans « Prononciation ».', none: 'Saisissez un nom pour commencer.', bad: 'Ce système d’écriture n’est pas encore pris en charge. Saisissez le son dans « Prononciation ».',
    a1: 'Qu’est-ce que l’ateji ?', a2: 'Les ateji sont des kanji employés pour leur son. Le mot « café », par exemple, peut s’écrire 珈琲. Les noms étrangers s’écrivent normalement en katakana : la version en kanji est donc un jeu, et il n’y a jamais une seule bonne réponse.',
    b1: 'Avant de le rendre permanent', b2: 'Ce ne sont pas des noms officiels, et un lecteur japonais ne devinera pas toujours le son sans les katakana à côté. Certains kanji ont une lecture abrégée, comme dans les prénoms japonais. Avant un tatouage ou un sceau gravé, faites vérifier par une personne qui parle japonais.',
    foot: 'Les noms sont convertis dans votre navigateur et ne sont envoyés nulle part. Polices au pinceau : TW-Kai (ministère des Affaires numériques, Taïwan), Kouzan Gyosho (Aoyagi Kouzan), Aoyagi Reisho Simo (Aoyagi Kouzan, SIMO). Les autres polices viennent de Google Fonts.' },
  de: { title: 'Dein Name in japanischen Kanji', lead: 'Schreib deinen Namen so, wie du ihn in deiner Sprache schreibst. Jedes Kanji wird nach dem Klang gewählt, und die Bedeutung kannst du dir aussuchen.',
    name: 'Dein Name', lang: 'Sprache des Namens', sound: 'Aussprache', try: 'Oder probier ein Beispiel', again: 'Andere Version', copy: 'Kopieren', save: 'Bild speichern', copied: 'Kopiert', nocopy: 'Kopieren fehlgeschlagen',
    h2: 'Was jedes Kanji bedeutet', pick: 'Wähl ein anderes Kanji mit gleichem Klang, um dein Namensschild zu ändern.', mood: 'Stimmung', font: 'Schrift', wide: 'Richtung', wides: ['Senkrecht', 'Waagerecht'], frame: 'Rahmen', frames: ['Mit', 'Ohne'], ruby: 'Text darunter', rubys: ['Lesung', 'Mein Name', 'Keiner'],
    moods: ['Alle', 'Natur', 'Stärke', 'Anmut', 'Tugend'], fonts: ['Feiner Pinsel', 'Dicker Pinsel', 'Fließender Pinsel', 'Alter Pinsel', 'Feder', 'Alter Druck', 'Klassischer Druck', 'Extrafett'], auto: 'Automatisch erkennen', olang: 'Andere (lateinische Schrift)',
    guess: 'Diese Lesung ist geschätzt. Wenn sie falsch klingt, gib sie unter „Aussprache“ nach dem Klang ein, zum Beispiel „maikeru“.', ok: 'Die Lesung stimmt nicht ganz? Ändere sie unter „Aussprache“ in Kana oder lateinischen Buchstaben.',
    han: 'Dein Name ist schon in Kanji geschrieben und bleibt deshalb, wie er ist. Für eine Version nach Klang gib die Lautung unter „Aussprache“ ein.', none: 'Gib einen Namen ein, um zu beginnen.', bad: 'Diese Schrift wird noch nicht unterstützt. Gib die Lautung unter „Aussprache“ ein.',
    a1: 'Was sind Ateji?', a2: 'Ateji sind Kanji, die wegen ihres Klangs verwendet werden. Kaffee zum Beispiel kann man 珈琲 schreiben. Ausländische Namen schreibt man normalerweise in Katakana. Eine Kanji-Version ist also eine Spielerei, und es gibt nie nur eine richtige Lösung.',
    b1: 'Bevor es für immer ist', b2: 'Das sind keine offiziellen Namen, und ohne Katakana daneben erraten Japaner den Klang vielleicht nicht. Manche Kanji haben eine verkürzte Lesung, wie in japanischen Vornamen. Lass das Ergebnis vor einem Tattoo oder einem geschnitzten Stempel von jemandem prüfen, der Japanisch kann.',
    foot: 'Namen werden in deinem Browser umgewandelt und nirgendwohin gesendet. Pinselschriften: TW-Kai (Ministerium für digitale Angelegenheiten, Taiwan), Kouzan Gyosho (Aoyagi Kouzan), Aoyagi Reisho Simo (Aoyagi Kouzan, SIMO). Die übrigen Schriften werden von Google Fonts geladen.' },
  it: { title: 'Il tuo nome in kanji giapponesi', lead: 'Scrivi il tuo nome come lo scrivi nella tua lingua. Ogni kanji è scelto per il suono, e puoi sceglierne il significato.',
    name: 'Il tuo nome', lang: 'Lingua del nome', sound: 'Come si pronuncia', try: 'Oppure prova un esempio', again: 'Altra versione', copy: 'Copia', save: 'Salva immagine', copied: 'Copiato', nocopy: 'Copia non riuscita',
    h2: 'Che cosa significa ogni kanji', pick: 'Scegli un altro kanji con lo stesso suono per cambiare il tuo cartellino.', mood: 'Carattere', font: 'Stile di scrittura', wide: 'Direzione', wides: ['Verticale', 'Orizzontale'], frame: 'Cornice', frames: ['Sì', 'No'], ruby: 'Testo in basso', rubys: ['Lettura', 'Il mio nome', 'Niente'],
    moods: ['Qualsiasi', 'Natura', 'Forza', 'Eleganza', 'Virtù'], fonts: ['Pennello ordinato', 'Pennello spesso', 'Pennello fluido', 'Pennello antico', 'Penna', 'Stampa antica', 'Stampa classica', 'Extra grassetto'], auto: 'Rileva automaticamente', olang: 'Altra (lettere latine)',
    guess: 'Questa lettura è una stima. Se non suona bene, scrivila secondo il suono in «Come si pronuncia», per esempio «maikeru».', ok: 'La lettura non è precisa? Correggila in «Come si pronuncia», in kana o in lettere latine.',
    han: 'Il tuo nome è già in kanji, quindi resta com’è. Per una versione basata sul suono, scrivi la pronuncia in «Come si pronuncia».', none: 'Scrivi un nome per iniziare.', bad: 'Questo sistema di scrittura non è ancora supportato. Scrivi la pronuncia in «Come si pronuncia».',
    a1: 'Che cosa sono gli ateji?', a2: 'Gli ateji sono kanji usati per il loro suono. «Caffè», per esempio, si può scrivere 珈琲. I nomi stranieri si scrivono di solito in katakana, quindi la versione in kanji è un gioco e non esiste mai una sola risposta giusta.',
    b1: 'Prima di renderlo permanente', b2: 'Non sono nomi ufficiali, e un lettore giapponese potrebbe non indovinare il suono senza il katakana accanto. Alcuni kanji usano una lettura abbreviata, come nei nomi propri giapponesi. Prima di un tatuaggio o di un timbro inciso, fai controllare il risultato a chi parla giapponese.',
    foot: 'I nomi vengono convertiti nel tuo browser e non vengono inviati da nessuna parte. Caratteri a pennello: TW-Kai (Ministero degli Affari Digitali, Taiwan), Kouzan Gyosho (Aoyagi Kouzan), Aoyagi Reisho Simo (Aoyagi Kouzan, SIMO). Gli altri caratteri sono caricati da Google Fonts.' },
};
const SEAL = {
  es: { h: 'Conviértelo en un sello', p: 'Un diseño de prueba para un sello de nombre (hanko). Los archivos están a tamaño real, listos para enseñárselos a un fabricante de sellos.', which: 'Nombre que se usa', all: 'Nombre completo', shape: 'Forma', shapes: ['Redondo', 'Cuadrado'], style: 'Grabado', styles: ['Letras rojas', 'Letras blancas'],
    size: 'Tamaño', mirror: 'Imagen invertida, para grabar la cara del sello', svg: 'Guardar contorno (SVG)', png: 'Guardar imagen (PNG)', real: 'Tamaño real aproximado', failed: 'No se guardó',
    long: 'En un sello caben hasta 9 kanji. Elige una parte del nombre.', font: 'A este tipo de letra le faltan algunos de estos kanji, o no se pudo cargar. Prueba con otro.', wait: 'Dibujando…', ok: 'Casi todas las líneas y espacios miden 0,2 mm o más.',
    thin: 'Algunas líneas o espacios miden menos de 0,2 mm y pueden perderse al grabar. Prueba un tamaño mayor o una letra más gruesa.', note: 'No es un sello registrado ni oficial. Pide a alguien que hable japonés que revise los kanji antes de fabricar nada.' },
  fr: { h: 'En faire un sceau', p: 'Un essai de sceau à votre nom (hanko). Les fichiers sont à taille réelle, prêts à être montrés à un graveur.', which: 'Nom à utiliser', all: 'Nom entier', shape: 'Forme', shapes: ['Rond', 'Carré'], style: 'Gravure', styles: ['Lettres rouges', 'Lettres blanches'],
    size: 'Taille', mirror: 'Image inversée, pour graver la face du sceau', svg: 'Enregistrer le contour (SVG)', png: 'Enregistrer l’image (PNG)', real: 'Taille réelle approximative', failed: 'Non enregistré',
    long: 'Un sceau contient 9 kanji au maximum. Choisissez une partie du nom.', font: 'Il manque certains de ces kanji dans ce style, ou il n’a pas pu être chargé. Essayez-en un autre.', wait: 'Dessin en cours…', ok: 'Presque tous les traits et espaces font au moins 0,2 mm.',
    thin: 'Certains traits ou espaces font moins de 0,2 mm et risquent de disparaître à la gravure. Essayez une taille plus grande ou un style plus épais.', note: 'Ce n’est pas un sceau enregistré ni officiel. Faites vérifier les kanji par une personne qui parle japonais avant toute fabrication.' },
  de: { h: 'Mach einen Stempel daraus', p: 'Ein Probeentwurf für einen Namensstempel (Hanko). Die Dateien sind in Originalgröße, fertig zum Vorzeigen beim Stempelmacher.', which: 'Verwendeter Name', all: 'Ganzer Name', shape: 'Form', shapes: ['Rund', 'Eckig'], style: 'Schnitt', styles: ['Rote Schrift', 'Weiße Schrift'],
    size: 'Größe', mirror: 'Spiegelbild, zum Schneiden der Stempelfläche', svg: 'Umriss speichern (SVG)', png: 'Bild speichern (PNG)', real: 'Ungefähre Originalgröße', failed: 'Nicht gespeichert',
    long: 'Auf einen Stempel passen bis zu 9 Kanji. Wähl einen Teil des Namens.', font: 'In dieser Schrift fehlen einige dieser Kanji, oder sie konnte nicht geladen werden. Probier eine andere.', wait: 'Wird gezeichnet…', ok: 'Fast alle Linien und Lücken sind mindestens 0,2 mm breit.',
    thin: 'Einige Linien oder Lücken sind schmaler als 0,2 mm und können beim Schneiden verloren gehen. Probier eine größere Größe oder eine kräftigere Schrift.', note: 'Kein registrierter oder amtlicher Stempel. Lass die Kanji von jemandem prüfen, der Japanisch kann, bevor etwas hergestellt wird.' },
  it: { h: 'Trasformalo in un timbro', p: 'Un disegno di prova per un timbro con il nome (hanko). I file sono a grandezza reale, pronti da mostrare a chi incide timbri.', which: 'Nome da usare', all: 'Nome intero', shape: 'Forma', shapes: ['Rotondo', 'Quadrato'], style: 'Incisione', styles: ['Lettere rosse', 'Lettere bianche'],
    size: 'Dimensione', mirror: 'Immagine speculare, per incidere la faccia del timbro', svg: 'Salva contorno (SVG)', png: 'Salva immagine (PNG)', real: 'Circa a grandezza reale', failed: 'Non salvato',
    long: 'Un timbro contiene fino a 9 kanji. Scegli una parte del nome.', font: 'A questo stile mancano alcuni di questi kanji, oppure non è stato possibile caricarlo. Provane un altro.', wait: 'Disegno in corso…', ok: 'Quasi tutte le linee e gli spazi misurano almeno 0,2 mm.',
    thin: 'Alcune linee o spazi misurano meno di 0,2 mm e potrebbero perdersi nell’incisione. Prova una dimensione maggiore o uno stile più spesso.', note: 'Non è un timbro registrato né ufficiale. Fai controllare i kanji a chi parla giapponese prima di produrre qualcosa.' },
};
// 漢字の意味: 字|スペイン語|フランス語|ドイツ語|イタリア語
const MEAN = { es: {}, fr: {}, de: {}, it: {} };
`亜|siguiente, Asia|suivant, Asie|nächster, Asien|successivo, Asia
愛|amor|amour|Liebe|amore
阿|ladera|flanc de colline|Hang|pendio
安|paz|paix|Frieden|pace
伊|este; Italia|celui-ci ; Italie|dieser; Italien|questo; Italia
依|confiar en|s’appuyer sur|sich verlassen auf|affidarsi a
衣|vestidura|vêtement|Gewand|veste
唯|único|unique|einzig|unico
威|dignidad|dignité|Würde|dignità
宇|universo, alero|univers, avant-toit|Universum, Dachvorsprung|universo, gronda
羽|pluma|plume|Feder|piuma
雨|lluvia|pluie|Regen|pioggia
恵|bendición|bienfait|Segen|benedizione
絵|dibujo|image|Bild|pittura
江|ensenada|bras de mer|Bucht|insenatura
栄|gloria|gloire|Ruhm|gloria
央|centro|centre|Mitte|centro
緒|hilo, vínculo|fil, lien|Faden, Band|filo, legame
桜|flor de cerezo|fleur de cerisier|Kirschblüte|fiore di ciliegio
雄|héroe|héros|Held|eroe
香|fragancia|parfum|Duft|profumo
花|flor|fleur|Blume|fiore
佳|excelente|excellent|vortrefflich|eccellente
歌|canción|chant|Lied|canto
嘉|alegre, alabado|joyeux, loué|freudig, gepriesen|lieto, lodato
希|esperanza|espoir|Hoffnung|speranza
輝|resplandor|éclat|Glanz|splendore
貴|noble|noble|edel|nobile
樹|árbol|arbre|Baum|albero
葵|malvarrosa|rose trémière|Stockrose|malvarosa
久|duradero|durable|dauerhaft|duraturo
玖|joya negra|joyau noir|schwarzer Edelstein|gioiello nero
空|cielo|ciel|Himmel|cielo
紅|carmesí|cramoisi|Karmesinrot|cremisi
華|esplendor, flor|splendeur, fleur|Pracht, Blüte|splendore, fiore
袈|hábito de monje|robe de moine|Mönchsgewand|veste da monaco
湖|lago|lac|See|lago
心|corazón|cœur|Herz|cuore
虎|tigre|tigre|Tiger|tigre
鼓|tambor|tambour|Trommel|tamburo
沙|arena fina|sable fin|feiner Sand|sabbia fine
咲|florecer|fleurir|blühen|fiorire
紗|gasa de seda|gaze de soie|Seidengaze|garza di seta
彩|color|couleur|Farbe|colore
佐|ayudar|aider|helfen|aiutare
志|propósito|résolution|Vorsatz|proposito
詩|poesía|poésie|Poesie|poesia
史|historia|histoire|Geschichte|storia
紫|violeta|violet|Violett|viola
獅|león|lion|Löwe|leone
寿|larga vida|longue vie|langes Leben|lunga vita
須|necesario|nécessaire|notwendig|necessario
珠|perla|perle|Perle|perla
朱|bermellón|vermillon|Zinnoberrot|vermiglio
素|puro, sencillo|pur, simple|rein, schlicht|puro, semplice
世|mundo|monde|Welt|mondo
瀬|rápidos|rapides|Stromschnelle|rapide
星|estrella|étoile|Stern|stella
礎|piedra angular|pierre angulaire|Grundstein|pietra angolare
想|pensamiento|pensée|Gedanke|pensiero
多|abundante|abondant|reichlich|abbondante
太|grande, robusto|grand, robuste|groß, kräftig|grande, robusto
汰|seleccionar|trier|auslesen|selezionare
大|grande|grand|groß|grande
千|mil|mille|tausend|mille
智|sabiduría|sagesse|Weisheit|saggezza
知|conocimiento|connaissance|Wissen|conoscenza
茅|hierba plateada|herbe argentée|Silbergras|erba argentata
津|puerto|port|Hafen|porto
都|capital|capitale|Hauptstadt|capitale
月|luna|lune|Mond|luna
天|firmamento|ciel, cieux|Himmelreich|cielo, paradiso
手|mano|main|Hand|mano
斗|Osa Mayor|Grande Ourse|Großer Wagen|Grande Carro
翔|volar alto|prendre son essor|emporfliegen|librarsi in volo
兎|conejo|lapin|Hase|coniglio
刀|espada japonesa|sabre|Schwert|spada
奈|manzano silvestre|pommier sauvage|Holzapfelbaum|melo selvatico
那|aquel, grácil|cela, gracieux|jener, anmutig|quello, aggraziato
菜|verduras|légumes verts|Blattgemüse|verdura
南|sur|sud|Süden|sud
仁|compasión|bienveillance|Mitgefühl|compassione
虹|arcoíris|arc-en-ciel|Regenbogen|arcobaleno
爾|tú|toi|du|tu
縫|coser|coudre|nähen|cucire
布|tela|étoffe|Stoff|stoffa
音|sonido|son|Klang|suono
祢|sacerdote sintoísta|prêtre shinto|Schrein-Priester|sacerdote shintoista
峰|cumbre|cime|Berggipfel|vetta
乃|«de» en japonés clásico|« de » en japonais classique|„von“ im klassischen Japanisch|«di» in giapponese classico
野|campo abierto|plaine|offenes Feld|campo aperto
能|capacidad|capacité|Fähigkeit|capacità
葉|hoja|feuille|Blatt|foglia
波|ola|vague|Welle|onda
巴|emblema en espiral|emblème en virgules|Wirbelwappen|stemma a spirale
陽|luz del sol|lumière du soleil|Sonnenlicht|luce del sole
飛|volar|voler|fliegen|volare
妃|princesa consorte|princesse consort|Prinzgemahlin|principessa consorte
緋|escarlata|écarlate|Scharlachrot|scarlatto
日|sol|soleil|Sonne|sole
風|viento|vent|Wind|vento
富|riqueza|richesse|Reichtum|ricchezza
芙|loto|lotus|Lotusblume|loto
扶|apoyar|soutenir|unterstützen|sostenere
平|calma|calme|Ruhe|calma
辺|orilla, borde|rivage, bord|Ufer, Rand|riva, bordo
穂|espiga|épi|Ähre|spiga
帆|vela de barco|voile de bateau|Segel|vela
保|proteger|préserver|bewahren|preservare
歩|caminar|marcher|gehen|camminare
真|verdad|vérité|Wahrheit|verità
舞|danza|danse|Tanz|danza
麻|cáñamo|chanvre|Hanf|canapa
茉|jazmín|jasmin|Jasmin|gelsomino
万|diez mil|dix mille|zehntausend|diecimila
美|belleza|beauté|Schönheit|bellezza
海|mar|mer|Meer|mare
実|fruto, realidad|fruit, réalité|Frucht, Wirklichkeit|frutto, realtà
光|luz|lumière|Licht|luce
未|aún por venir|encore à venir|noch bevorstehend|ancora da venire
夢|sueño|rêve|Traum|sogno
武|guerrero|guerrier|Krieger|guerriero
睦|armonía|entente|Eintracht|concordia
霧|niebla|brume|Nebel|nebbia
芽|brote|pousse|Spross|germoglio
女|mujer|femme|Frau|donna
萌|brotar|bourgeonner|knospen|germogliare
百|cien|cent|hundert|cento
茂|frondoso|luxuriant|üppig grün|rigoglioso
桃|melocotón|pêche|Pfirsich|pesca
弥|cada vez más|de plus en plus|immer mehr|sempre più
矢|flecha|flèche|Pfeil|freccia
也|«ser» en japonés clásico|« être » en japonais classique|„sein“ im klassischen Japanisch|«essere» in giapponese classico
夜|noche|nuit|Nacht|notte
八|ocho|huit|acht|otto
優|amable, excelente|doux, excellent|sanft, hervorragend|gentile, eccellente
結|atar, unir|nouer, lier|knüpfen, verbinden|legare, unire
由|razón|raison|Grund|ragione
友|amigo|ami|Freund|amico
夕|atardecer|soir|Abend|sera
代|generación|génération|Generation|generazione
良|bueno|bon|gut|buono
羅|seda fina|soie fine|feine Seide|seta fine
来|venir|venir|kommen|venire
楽|alegría, música|joie, musique|Freude, Musik|gioia, musica
理|razón, verdad|raison, vérité|Vernunft, Wahrheit|ragione, verità
莉|jazmín|jasmin|Jasmin|gelsomino
里|pueblo natal|village natal|Heimatdorf|villaggio natale
梨|pera|poire|Birne|pera
利|ventaja|avantage|Vorteil|vantaggio
瑠|lapislázuli|lapis-lazuli|Lapislazuli|lapislazzuli
流|corriente|courant|Strömung|corrente
琉|azul de gema|bleu de gemme|Edelsteinblau|azzurro gemma
留|permanecer|rester|bleiben|restare
玲|tintineo de joyas|tintement de joyaux|Klang von Juwelen|tintinnio di gioielli
麗|hermoso|ravissant|lieblich|leggiadro
礼|cortesía|courtoisie|Höflichkeit|cortesia
怜|sabio|sage|klug|saggio
路|camino|chemin|Weg|sentiero
露|rocío|rosée|Tau|rugiada
呂|tono musical|ton musical|musikalischer Ton|tono musicale
朗|alegre, claro|enjoué, clair|heiter, klar|allegro, chiaro
和|armonía; Japón|harmonie ; Japon|Harmonie; Japan|armonia; Giappone
輪|anillo|anneau|Ring|anello
環|anillo, círculo|anneau, cercle|Ring, Kreis|anello, cerchio
雅|elegancia|élégance|Eleganz|eleganza
賀|celebración|célébration|Glückwunsch|celebrazione
牙|colmillo|croc|Fangzahn|zanna
義|justicia|justice|Gerechtigkeit|giustizia
儀|ceremonia|cérémonie|Zeremonie|cerimonia
祇|dios de la tierra|dieu de la terre|Erdgottheit|dio della terra
具|estar equipado|être équipé|ausgerüstet sein|essere dotato
倶|juntos|ensemble|zusammen|insieme
夏|verano|été|Sommer|estate
悟|iluminación|éveil|Erleuchtung|illuminazione
護|custodiar|garder|beschützen|custodire
吾|yo mismo|moi-même|ich selbst|me stesso
瑚|coral|corail|Koralle|corallo
五|cinco|cinq|fünf|cinque
座|asiento; constelación|siège ; constellation|Sitz; Sternbild|seggio; costellazione
慈|misericordia|miséricorde|Barmherzigkeit|misericordia
治|gobernar|gouverner|regieren|governare
児|niño|enfant|Kind|bambino
図|dibujo, plano|dessin, plan|Zeichnung, Plan|disegno, mappa
是|correcto, justo|correct, juste|richtig, gerecht|corretto, giusto
蔵|almacén|entrepôt|Speicher|magazzino
舵|timón|gouvernail|Steuerruder|timone
陀|como en «Buda»|comme dans « Bouddha »|wie in „Buddha“|come in «Buddha»
伝|transmitir; leyenda|transmettre ; légende|überliefern; Legende|tramandare; leggenda
出|partir|se mettre en route|aufbrechen|partire
弟|hermano menor, discípulo|petit frère, disciple|jüngerer Bruder, Schüler|fratello minore, discepolo
努|esfuerzo|effort|Mühe, Fleiß|impegno
度|grado; veces|degré ; fois|Grad; Mal|grado; volta
土|tierra|terre|Erde|terra
芭|platanera; como en el poeta Basho|bananier ; comme dans le poète Basho|Bananenstaude; wie beim Dichter Basho|banano; come nel poeta Basho
馬|caballo|cheval|Pferd|cavallo
琵|laúd biwa|luth biwa|Biwa-Laute|liuto biwa
葡|uva|raisin|Weintraube|uva
部|sección, gremio|section, corporation|Abteilung, Gilde|sezione, corporazione
慕|añorar|chérir|sich sehnen|anelare
菩|árbol bodhi|arbre de la Bodhi|Bodhi-Baum|albero della Bodhi
比|comparar|comparer|vergleichen|confrontare
伽|narración; incienso|art du conte ; encens|Erzählkunst; Weihrauch|narrazione; incenso
究|profundizar|approfondir|ergründen|approfondire
宮|palacio, santuario|palais, sanctuaire|Palast, Schrein|palazzo, santuario
京|capital, Kioto|capitale, Kyoto|Hauptstadt, Kyoto|capitale, Kyoto
巨|gigante|géant|riesig|gigante
舎|morada|demeure|Wohnstätte|dimora
写|retratar|représenter|abbilden|ritrarre
守|proteger|protéger|schützen|proteggere
渚|playa|plage|Strand|spiaggia
書|caligrafía|calligraphie|Kalligrafie|calligrafia
茶|té|thé|Tee|tè
宙|cosmos|cosmos|Weltall|cosmo
忠|lealtad|loyauté|Treue|lealtà
蝶|mariposa|papillon|Schmetterling|farfalla
社|santuario|sanctuaire|Schrein|santuario
蛇|serpiente (de buena suerte)|serpent (porte-bonheur)|Schlange (Glücksbringer)|serpente (portafortuna)
城|castillo|château|Burg|castello
叙|relatar|raconter|erzählen|narrare
龍|dragón|dragon|Drache|drago
隆|prosperidad|prospérité|Wohlstand|prosperità
涼|brisa fresca|brise fraîche|kühle Brise|brezza fresca
諒|comprensión|compréhension|Verständnis|comprensione
響|resonancia|résonance|Widerhall|risonanza
秀|excelencia|excellence|Vortrefflichkeit|eccellenza
修|dominar un arte|maîtriser un art|sich vervollkommnen|padroneggiare
祥|buen augurio|bon augure|gutes Omen|buon auspicio
昇|ascender|s’élever|aufsteigen|ascendere
重|en capas, de peso|en couches, de poids|geschichtet, gewichtig|stratificato, di peso
丈|estatura|stature|Körpergröße|statura
遼|lejano|lointain|weit entfernt|remoto
駿|caballo veloz|coursier|schnelles Pferd|destriero
春|primavera|printemps|Frühling|primavera
俊|genial|brillant d’esprit|hochbegabt|geniale
純|pureza|pureté|Reinheit|purezza
潤|humedad, lustre|fraîcheur, lustre|Feuchte, Schimmer|umidità, lucentezza
順|buen orden|bon ordre|gute Ordnung|buon ordine
藍|índigo|indigo|Indigo|indaco
蒼|azul profundo|bleu profond|Tiefblau|blu profondo
碧|verde jade|vert jade|Jadegrün|verde giada
秋|otoño|automne|Herbst|autunno
明|luminoso|lumineux|hell|luminoso
晶|cristal|cristal|Kristall|cristallo
朝|mañana|matin|Morgen|mattino
杏|albaricoque|abricot|Aprikose|albicocca
綾|seda labrada|soie façonnée|gemusterte Seide|seta operata
有|tener|avoir|haben|avere
郁|aroma intenso|parfum riche|voller Duft|profumo intenso
育|criar|élever|aufziehen|crescere
一|uno|un|eins|uno
韻|rima|rime|Reim|rima
雲|nube|nuage|Wolke|nuvola
英|brillantez; Inglaterra|éclat ; Angleterre|Brillanz; England|genialità; Inghilterra
瑛|brillo de cristal|éclat de cristal|Kristallglanz|bagliore di cristallo
永|eternidad|éternité|Ewigkeit|eternità
園|jardín|jardin|Garten|giardino
円|círculo|cercle|Kreis|cerchio
縁|destino, vínculo|destin, lien|Schicksal, Verbindung|destino, legame
旺|floreciente|florissant|blühend, kraftvoll|fiorente
凰|fénix|phénix|Phönix|fenice
王|rey|roi|König|re
恩|gratitud|gratitude|Dankbarkeit|gratitudine
櫂|remo|rame|Ruder|remo
快|deleite|plaisir|Wohlgefühl|diletto
勝|victoria|victoire|Sieg|vittoria
冠|corona|couronne|Krone|corona
莞|sonrisa suave|doux sourire|sanftes Lächeln|sorriso lieve
岳|gran montaña|grande montagne|hoher Berg|grande montagna
学|aprendizaje|étude|Lernen|studio
岩|roca|roc|Fels|roccia
菊|crisantemo|chrysanthème|Chrysantheme|crisantemo
金|oro|or|Gold|oro
欣|gozo|joie|Freude|gioia
銀|plata|argent|Silber|argento
国|país|pays|Land|paese
薫|brisa fragante|brise parfumée|duftende Brise|brezza profumata
群|multitud, bandada|foule, troupeau|Menge, Schar|folla, stormo
慧|perspicacia|clairvoyance|Einsicht|intuito
圭|tablilla de jade|tablette de jade|Jadetafel|tavoletta di giada
蛍|luciérnaga|luciole|Glühwürmchen|lucciola
景|paisaje|paysage|Landschaft|paesaggio
剣|espada|épée|Schwert|spada
賢|sabio|sage|weise|saggio
健|sano|en bonne santé|gesund|sano
源|origen, manantial|origine, source|Ursprung, Quelle|origine, sorgente
玄|misterio|mystère|Geheimnis|mistero
煌|centelleante|étincelant|funkelnd|scintillante
幸|felicidad|bonheur|Glück|felicità
紺|azul marino|bleu marine|Marineblau|blu scuro
豪|magnífico|magnifique|großartig|magnifico
剛|fortaleza|robustesse|Festigkeit|vigore
厳|solemne|solennel|feierlich, streng|solenne
才|talento|talent|Talent|talento
朔|luna nueva|nouvelle lune|Neumond|luna nuova
聡|agudo|vif d’esprit|scharfsinnig|perspicace
燦|brillante|éclatant|strahlend|sfolgorante
山|montaña|montagne|Berg|montagna
森|bosque|forêt|Wald|foresta
新|nuevo|nouveau|neu|nuovo
陣|campamento militar|camp militaire|Heerlager|accampamento
静|sereno|paisible|still|quieto
島|isla|île|Insel|isola
白|blanco|blanc|weiß|bianco
翠|verde jade, martín pescador|vert jade, martin-pêcheur|Jadegrün, Eisvogel|verde giada, martin pescatore
水|agua|eau|Wasser|acqua
鈴|campanilla|clochette|Glöckchen|campanella
澄|claro, sereno|limpide, serein|klar, gelassen|limpido, sereno
聖|sagrado|sacré|heilig|sacro
誠|sinceridad|sincérité|Aufrichtigkeit|sincerità
清|puro|pur|rein|puro
泉|fuente|source|Quelle|fonte
仙|sabio de la montaña|ermite des montagnes|Bergweiser|eremita dei monti
善|bondad|bonté|Güte|bontà
禅|zen|zen|Zen|zen
奏|tocar música|jouer de la musique|musizieren|suonare
颯|viento vivo|vent vif|frischer Wind|vento vivace
尊|venerado|vénéré|verehrt|venerato
泰|tranquilo, grande|paisible, grand|ruhig, groß|tranquillo, grande
鷹|halcón|faucon|Falke|falco
高|alto|haut|hoch|alto
滝|cascada|cascade|Wasserfall|cascata
拓|abrir camino|défricher|Neuland erschließen|aprire la strada
琢|pulir una gema|polir une gemme|einen Edelstein schleifen|levigare una gemma
竹|bambú|bambou|Bambus|bambù
玉|joya|joyau|Juwel|gioiello
丹|rojo cinabrio|rouge cinabre|Zinnober|rosso cinabro
暖|cálido|chaud|warm|caldo
珍|tesoro raro|trésor rare|seltener Schatz|tesoro raro
鶴|grulla|grue|Kranich|gru
帝|emperador|empereur|Kaiser|imperatore
禎|buena fortuna|bonne fortune|Glück, Segen|buona sorte
貞|fiel|fidèle|treu|fedele
哲|filosofía|philosophie|Philosophie|filosofia
鉄|hierro|fer|Eisen|ferro
典|texto clásico|texte classique|klassische Schrift|testo classico
照|brillar|briller|scheinen|splendere
殿|gran salón|grande salle de palais|Palasthalle|sala di palazzo
塔|torre|tour|Turm|torre
時|tiempo|temps|Zeit|tempo
朋|compañero|compagnon|Gefährte|compagno
敦|afectuoso|chaleureux|warmherzig|affettuoso
道|el camino, la vía|la voie|der Weg|la via
童|niño|enfant|Kind|fanciullo
直|honesto|honnête|ehrlich|onesto
尚|estimado|estimé|geschätzt|stimato
西|oeste|ouest|Westen|ovest
忍|perseverancia; ninja|endurance ; ninja|Ausdauer; Ninja|resistenza; ninja
念|reflexión profunda|pensée profonde|tiefer Gedanke|pensiero profondo
年|año|année|Jahr|anno
信|confianza|confiance|Vertrauen|fiducia
紀|crónica|chronique|Chronik|cronaca
晴|cielo despejado|ciel dégagé|klarer Himmel|cielo sereno
遥|distante|lointain|fern|distante
範|modelo, ejemplo|modèle, exemple|Vorbild, Beispiel|modello, esempio
磐|roca firme|roche-mère|Felsgrund|roccia salda
姫|princesa|princesse|Prinzessin|principessa
寛|generoso|généreux|großzügig|generoso
洋|océano|océan|Ozean|oceano
広|amplio|vaste|weit|ampio
品|gracia, refinamiento|grâce, raffinement|Anmut, Feinheit|grazia, raffinatezza
敏|agudo, ágil|vif, agile|aufgeweckt, flink|acuto, agile
楓|arce|érable|Ahorn|acero
福|buena fortuna|bonheur, chance|Glück|buona fortuna
藤|glicinia|glycine|Blauregen|glicine
文|escritura|écrit|Schrift|scrittura
鳳|fénix|phénix|Phönix|fenice
宝|tesoro|trésor|Schatz|tesoro
本|origen; libro|origine ; livre|Ursprung; Buch|origine; libro
槙|árbol de hoja perenne|conifère persistant|immergrüner Baum|albero sempreverde
正|correcto, verdadero|juste, vrai|richtig, wahr|giusto, vero
松|pino|pin|Kiefer|pino
丸|redondo|rond|rund|rotondo
満|pleno|plein|voll|pieno
幹|tronco|tronc|Baumstamm|tronco
民|el pueblo|le peuple|das Volk|il popolo
杜|arboleda sagrada|bosquet sacré|heiliger Hain|boschetto sacro
紋|blasón familiar|blason familial|Familienwappen|stemma di famiglia
門|puerta|portail|Tor|portale
康|buena salud|bonne santé|gute Gesundheit|buona salute
悠|sin prisa|sans hâte|gemächlich|senza fretta
勇|valentía|courage|Mut|coraggio
雪|nieve|neige|Schnee|neve
弓|arco|arc|Bogen|arco
吉|buena suerte|bonne chance|Glück|buona fortuna
雷|trueno|tonnerre|Donner|tuono
頼|confianza|confiance|Verlass|affidabilità
蘭|orquídea|orchidée|Orchidee|orchidea
嵐|tormenta|tempête|Sturm|tempesta
陸|tierra firme|terre ferme|Festland|terraferma
凛|digno|digne|würdevoll|dignitoso
琳|joya|joyau|Juwel|gioiello
律|ritmo, ley|rythme, loi|Rhythmus, Gesetz|ritmo, legge
類|especie, clase|espèce, genre|Art, Gattung|specie, genere
塁|fortaleza|forteresse|Festung|fortezza
蓮|loto|lotus|Lotus|loto
恋|enamoramiento|sentiment amoureux|Verliebtheit|innamoramento
廉|integridad|intégrité|Redlichkeit|integrità
六|seis|six|sechs|sei
論|razonamiento|raisonnement|Argumentation|ragionamento
湾|bahía|baie|Bucht|baia
若|juventud|jeunesse|Jugend|gioventù
翼|ala|aile|Flügel|ala
力|fuerza|force|Kraft|forza
昴|las Pléyades|les Pléiades|die Plejaden|le Pleiadi
望|deseo|souhait|Wunsch|desiderio`
  .split('\n').forEach(l => { const [k, ...m] = l.split('|'); Object.keys(MEAN).forEach((c, i) => MEAN[c][k] = m[i]); });
root.LANG = { UI, SEAL, MEAN };
})(typeof window === 'undefined' ? globalThis : window);
