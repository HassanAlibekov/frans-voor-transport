// 1000 transportwoorden. "# thema" begint een thema, daarna "frans|nederlands".
// Voortgang wordt per volgnummer bewaard: voeg nieuwe woorden alleen ONDERAAN toe.
const WORDS_RAW = `
# Voertuigen
le camion|de vrachtwagen
le poids lourd|het zware vrachtvoertuig
la camionnette|de bestelwagen
la voiture|de auto
le véhicule|het voertuig
le tracteur routier|de trekker
la remorque|de aanhangwagen
la semi-remorque|de oplegger
le camion-citerne|de tankwagen
le camion frigorifique|de koelwagen
le camion-benne|de kiepwagen
le camion plateau|de open vrachtwagen
la bâche|het dekzeil
la caisse mobile|de wissellaadbak
le porte-conteneurs|de containerwagen
le porte-voitures|de autotransporter
la dépanneuse|de takelwagen
l'autobus (m)|de stadsbus
l'autocar (m)|de reisbus
la moto|de motorfiets
le vélo|de fiets
la trottinette|de step
le taxi|de taxi
l'ambulance (f)|de ziekenwagen
la voiture de police|de politiewagen
le camion de pompiers|de brandweerwagen
le chariot élévateur|de vorkheftruck
la grue|de kraan
la pelleteuse|de graafmachine
le convoi exceptionnel|het uitzonderlijk vervoer
le train routier|de vrachtwagencombinatie
le véhicule électrique|het elektrische voertuig
le véhicule utilitaire|het bedrijfsvoertuig
la flotte|de vloot
la bétonnière|de betonmixer
le tracteur agricole|de landbouwtractor
le fourgon|de gesloten bestelwagen
la caravane|de caravan
le vélo cargo|de bakfiets
le camion porteur|de bakwagen
# Onderdelen van de vrachtwagen
la cabine|de cabine
la roue|het wiel
l'essieu (m)|de as
le châssis|het chassis
la portière|het portier
le pare-brise|de voorruit
la vitre|het raam (auto)
le rétroviseur|de achteruitkijkspiegel
l'essuie-glace (m)|de ruitenwisser
le phare|de koplamp
le feu arrière|het achterlicht
le clignotant|de richtingaanwijzer
le pare-chocs|de bumper
la plaque d'immatriculation|de nummerplaat
le réservoir|de brandstoftank
le hayon élévateur|de laadklep
la porte arrière|de achterdeur
le plancher|de vloer
la sellette d'attelage|de koppelschotel
le pivot d'attelage|de koppelpen
la béquille|de steunpoot
le crochet d'attelage|de trekhaak
la ridelle|het zijschot
le rideau coulissant|het schuifzeil
le toit|het dak
le marchepied|de opstap
le capot|de motorkap
le garde-boue|het spatbord
la roue de secours|het reservewiel
le feu stop|het remlicht
le feu de recul|het achteruitrijlicht
le feu antibrouillard|de mistlamp
le klaxon|de claxon
la serrure|het slot
la poignée|de handgreep
le câble électrique|de elektrische kabel
la prise|het stopcontact
le flexible d'air|de luchtslang
la caméra de recul|de achteruitrijcamera
le déflecteur|de windgeleider
# Motor en techniek
le moteur|de motor
la batterie|de accu
la boîte de vitesses|de versnellingsbak
l'embrayage (m)|de koppeling
le radiateur|de radiator
l'huile (f)|de olie
le filtre à huile|het oliefilter
le filtre à air|het luchtfilter
la courroie|de riem
la pompe|de pomp
l'alternateur (m)|de dynamo
le démarreur|de startmotor
le pot d'échappement|de uitlaat
le turbo|de turbo
l'injecteur (m)|de verstuiver
le liquide de refroidissement|de koelvloeistof
la suspension|de vering
l'amortisseur (m)|de schokdemper
la direction assistée|de stuurbekrachtiging
le fusible|de zekering
l'ampoule (f)|het lampje
le capteur|de sensor
la soupape|de klep (motor)
le cylindre|de cilinder
le joint|de pakking
la fuite|het lek
la puissance|het vermogen
le couple|het koppel
le régime moteur|het toerental
la chaleur|de hitte
la pression|de druk
le compresseur|de compressor
la transmission|de aandrijving
l'arbre de transmission (m)|de aandrijfas
le bruit|het geluid / het lawaai
la fumée|de rook
la vibration|de trilling
la graisse|het vet
le niveau d'huile|het oliepeil
la jauge|de peilstok / de meter
# Banden, remmen en veiligheid
le pneu|de band
la crevaison|de lekke band
la pression des pneus|de bandenspanning
la jante|de velg
le pneu neige|de winterband
la chaîne à neige|de sneeuwketting
le frein|de rem
le frein à main|de handrem
le frein moteur|de motorrem
le ralentisseur|de retarder
le disque de frein|de remschijf
la plaquette de frein|het remblok
le liquide de frein|de remvloeistof
la ceinture de sécurité|de veiligheidsgordel
le gilet de sécurité|het veiligheidshesje
le casque|de helm
les gants (m)|de handschoenen
les chaussures de sécurité (f)|de veiligheidsschoenen
les lunettes de protection (f)|de veiligheidsbril
l'extincteur (m)|de brandblusser
la trousse de secours|de verbandtrommel
le triangle de signalisation|de gevarendriehoek
la cale|de wielkeg
la lampe de poche|de zaklamp
la sécurité|de veiligheid
le danger|het gevaar
le risque|het risico
dangereux|gevaarlijk
sûr|veilig
la distance de sécurité|de veiligheidsafstand
la distance de freinage|de remafstand
l'angle mort (m)|de dode hoek
l'alarme (f)|het alarm
la protection|de bescherming
l'usure (f)|de slijtage
usé|versleten
la profondeur du profil|de profieldiepte
glissant|glad
la sortie de secours|de nooduitgang
l'airbag (m)|de airbag
# Cabine en dashboard
le volant|het stuur
le siège|de zetel / de stoel
le tableau de bord|het dashboard
le levier de vitesse|de versnellingspook
la pédale|het pedaal
l'accélérateur (m)|het gaspedaal
la pédale de frein|het rempedaal
le compteur de vitesse|de snelheidsmeter
le compteur kilométrique|de kilometerteller
la clé|de sleutel
le contact|het contact
le bouton|de knop
le voyant|het controlelampje
l'écran (m)|het scherm
le GPS|het navigatiesysteem
la radio|de radio
la climatisation|de airco
le chauffage|de verwarming
la ventilation|de ventilatie
la couchette|het slaapbed (cabine)
le rideau|het gordijn
le frigo|de koelkast
la boîte à gants|het handschoenenkastje
le pare-soleil|de zonneklep
le miroir|de spiegel
le régulateur de vitesse|de cruisecontrol
le limiteur de vitesse|de snelheidsbegrenzer
la marche arrière|de achteruit
la marche avant|de vooruit
le point mort|de vrijloop / de neutraalstand
la première vitesse|de eerste versnelling
les feux de détresse (m)|de alarmlichten
les feux de croisement (m)|de dimlichten
les feux de route (m)|het grootlicht
le chargeur|de oplader
le téléphone portable|de gsm
le kit mains libres|de handsfreeset
l'accoudoir (m)|de armleuning
l'appuie-tête (m)|de hoofdsteun
le coussin|het kussen
# Weg en infrastructuur
la route|de weg
l'autoroute (f)|de snelweg
la rue|de straat
le chemin|het pad
la voie|de rijstrook
la voie d'accès|de invoegstrook
la bande d'arrêt d'urgence|de pechstrook
la sortie|de afrit / de uitgang
l'entrée (f)|de oprit / de ingang
l'échangeur (m)|het knooppunt
le carrefour|het kruispunt
le rond-point|de rotonde
le pont|de brug
le tunnel|de tunnel
le virage|de bocht
la pente|de helling
la montée|de klim
la descente|de afdaling
le passage à niveau|de overweg
le passage piéton|het zebrapad
le trottoir|de stoep
la piste cyclable|het fietspad
le parking|de parking
l'aire de repos (f)|de rustplaats
l'aire de service (f)|het servicestation
la station-service|het tankstation
le péage|de tol
le poste de péage|het tolhuisje
le périphérique|de ringweg
la route nationale|de nationale weg
la route départementale|de departementale weg
le centre-ville|het stadscentrum
la zone industrielle|het industrieterrein
la banlieue|de voorstad
le village|het dorp
la ville|de stad
le chantier|de werf / de werkzaamheden
le nid-de-poule|de put in de weg
la barrière|de slagboom
l'impasse (f)|de doodlopende straat
# Verkeer en borden
la circulation|het verkeer
le trafic|de verkeersdrukte
l'embouteillage (m)|de file
le bouchon|de opstopping
le feu rouge|het rode licht
le feu vert|het groene licht
les feux de signalisation (m)|de verkeerslichten
le panneau|het bord
le panneau de signalisation|het verkeersbord
la limitation de vitesse|de snelheidsbeperking
la vitesse|de snelheid
la priorité|de voorrang
la priorité à droite|de voorrang van rechts
le sens unique|het eenrichtingsverkeer
le sens interdit|de verboden rijrichting
l'interdiction (f)|het verbod
interdit|verboden
autorisé|toegelaten
obligatoire|verplicht
la déviation|de omleiding
les travaux (m)|de wegenwerken
le ralentissement|de vertraging (verkeer)
l'heure de pointe (f)|het spitsuur
le piéton|de voetganger
le cycliste|de fietser
l'automobiliste (m/f)|de automobilist
le code de la route|het verkeersreglement
l'amende (f)|de boete
l'infraction (f)|de overtreding
le radar|de flitspaal
le contrôle|de controle
la police|de politie
le gendarme|de rijkswachter
la hauteur limitée|de beperkte hoogte
le poids maximal|het maximumgewicht
la zone de basses émissions|de lage-emissiezone
la ligne continue|de doorgetrokken streep
la ligne discontinue|de onderbroken streep
le marquage au sol|de wegmarkering
le stationnement|het parkeren
# Rijden en manoeuvres
conduire|rijden / besturen
démarrer|starten
s'arrêter|stoppen
freiner|remmen
accélérer|versnellen
ralentir|vertragen
tourner|afslaan / draaien
reculer|achteruitrijden
avancer|vooruitrijden
stationner|parkeren
se garer|zich parkeren
doubler|voorbijsteken
dépasser|inhalen / overschrijden
croiser|kruisen
suivre|volgen
traverser|oversteken
rouler|rijden (rollen)
changer de voie|van rijstrook wisselen
faire demi-tour|omkeren
céder le passage|voorrang verlenen
klaxonner|claxonneren
manœuvrer|manoeuvreren
la manœuvre|het manoeuvre
le créneau|het achterwaarts inparkeren
atteler|aankoppelen
dételer|afkoppelen
passer la vitesse|schakelen
embrayer|koppelen
couper le moteur|de motor uitzetten
allumer les phares|de koplampen aandoen
éteindre|uitdoen
attacher la ceinture|de gordel vastmaken
regarder dans le rétroviseur|in de spiegel kijken
respecter|respecteren
quitter l'autoroute|de snelweg verlaten
s'insérer|invoegen
déraper|slippen
la conduite|het rijden (rijstijl)
le permis de conduire|het rijbewijs
le conducteur|de bestuurder
# Richting en plaats
à gauche|links
à droite|rechts
tout droit|rechtdoor
devant|voor
derrière|achter
à côté de|naast
entre|tussen
sous|onder
sur|op
au-dessus de|boven
en face de|tegenover
près de|dicht bij
loin de|ver van
ici|hier
là-bas|daar
partout|overal
le nord|het noorden
le sud|het zuiden
l'est (m)|het oosten
l'ouest (m)|het westen
la direction|de richting
l'itinéraire (m)|de route
le trajet|het traject
la carte routière|de wegenkaart
l'adresse (f)|het adres
le numéro|het nummer
le code postal|de postcode
le pays|het land
la région|de streek
la distance|de afstand
le raccourci|de kortere weg
le détour|de omweg
le point de départ|het vertrekpunt
la destination|de bestemming
l'étape (f)|de etappe / de tussenstop
le coin|de hoek
au bout de|op het einde van
à l'intérieur|binnen
à l'extérieur|buiten
jusqu'à|tot aan
# Laden en lossen
charger|laden
décharger|lossen
le chargement|de lading
le déchargement|het lossen
la charge|de last
la charge utile|het laadvermogen
le quai|de laadkade
le quai de chargement|het laadperron
la rampe|de laadhelling
le numéro de quai|het kadenummer
le transpalette|de transpallet
le transpalette électrique|de elektrische transpallet
le diable|de steekkar
soulever|optillen
pousser|duwen
tirer|trekken
déposer|neerzetten
empiler|stapelen
gerbable|stapelbaar
fragile|breekbaar
lourd|zwaar
léger|licht (gewicht)
plein|vol
vide|leeg
à moitié plein|halfvol
la surcharge|de overbelasting
surchargé|overladen
le mètre de plancher|de laadmeter
le poids|het gewicht
le poids brut|het brutogewicht
le poids net|het nettogewicht
la balance|de weegschaal
le pont-bascule|de weegbrug
peser|wegen
compter|tellen
vérifier|nakijken
le chargement partiel|de deellading
le groupage|de groepage
le chargement complet|de volle lading
la place|de plaats
# Magazijn
l'entrepôt (m)|het magazijn / de loods
le magasinier|de magazijnier
le stock|de voorraad
le stockage|de opslag
stocker|opslaan
l'étagère (f)|het rek
le rayonnage|de stellingen
l'allée (f)|het gangpad
la commande|de bestelling
préparer la commande|de bestelling klaarmaken
le préparateur de commandes|de orderpicker
la réception|de ontvangst
l'expédition (f)|de verzending
expédier|verzenden
trier|sorteren
le tri|de sortering
scanner|scannen
le code-barres|de streepjescode
l'étiquette (f)|het etiket
étiqueter|etiketteren
l'inventaire (m)|de inventaris
la référence|de referentie
la quantité|de hoeveelheid
l'article (m)|het artikel
le produit|het product
manquant|ontbrekend
disponible|beschikbaar
la rupture de stock|het voorraadtekort
la zone d'attente|de wachtzone
la chambre froide|de koelcel
le convoyeur|de transportband
le bac|de bak
le chariot|de kar
la cour|de binnenplaats
le portail|de poort
le badge|de badge
le gardien|de bewaker
la porte sectionnelle|de sectionaaldeur
la plateforme logistique|het logistiek centrum
le retour|de retour / de terugkeer
# Verpakking en ladingzekering
la palette|de pallet
la palette Europe|de europallet
le carton|de kartonnen doos
le colis|het pakket
la caisse|de kist
le sac|de zak
le fût|het vat
le conteneur|de container
l'emballage (m)|de verpakking
emballer|inpakken
déballer|uitpakken
le film étirable|de rekfolie
filmer une palette|een pallet wikkelen
le ruban adhésif|de plakband
le papier bulle|de noppenfolie
la sangle|de spanband
sangler|vastsjorren
l'arrimage (m)|de ladingzekering
arrimer|de lading vastzetten
la corde|het touw
la chaîne|de ketting
le tapis antidérapant|de antislipmat
la cornière|de hoekbeschermer
la barre d'arrimage|de sjorbalk
le tendeur|de spanner
fixer|bevestigen
serrer|aanspannen
desserrer|losmaken
le nœud|de knoop
le cliquet|de ratel
le scellé|het zegel
sceller|verzegelen
couvrir|bedekken
bâcher|afdekken met zeil
le couvercle|het deksel
la bouteille|de fles
le rouleau|de rol
la bobine|de haspel / de coil
le cadre|het raamwerk
la cage grillagée|de gitterbox
# Goederen
la marchandise|de goederen
les denrées alimentaires (f)|de voedingswaren
les fruits (m)|het fruit
les légumes (m)|de groenten
la viande|het vlees
le poisson|de vis
les boissons (f)|de dranken
les produits laitiers (m)|de zuivelproducten
les produits surgelés (m)|de diepvriesproducten
les produits frais (m)|de verse producten
le bois|het hout
l'acier (m)|het staal
le fer|het ijzer
le métal|het metaal
le verre|het glas
le plastique|het plastic
le papier|het papier
le sable|het zand
le gravier|het grind
le béton|het beton
la brique|de baksteen
le ciment|het cement
les matériaux de construction (m)|de bouwmaterialen
les meubles (m)|de meubels
les vêtements (m)|de kleding
les appareils électroménagers (m)|de huishoudtoestellen
les pièces détachées (f)|de wisselstukken
les machines (f)|de machines
les outils (m)|het gereedschap
les médicaments (m)|de geneesmiddelen
les produits chimiques (m)|de chemische producten
le bétail|het vee
les céréales (f)|het graan
la farine|het meel
les déchets (m)|het afval
la ferraille|het schroot
le courrier|de post
le vrac|de bulkgoederen
la valeur|de waarde
périssable|bederfelijk
# Documenten
le document|het document
la lettre de voiture|de vrachtbrief
le CMR|de CMR-vrachtbrief
le bon de livraison|de leveringsbon
le bon de commande|de bestelbon
la facture|de factuur
le reçu|het ontvangstbewijs
la signature|de handtekening
signer|ondertekenen
le cachet|de stempel
tamponner|stempelen
la copie|de kopie
l'original (m)|het origineel
la carte grise|het inschrijvingsbewijs
l'assurance (f)|de verzekering
l'attestation d'assurance (f)|het verzekeringsbewijs
la licence de transport|de transportvergunning
l'autorisation (f)|de toelating
la carte d'identité|de identiteitskaart
le passeport|het paspoort
le contrat|het contract
le formulaire|het formulier
remplir|invullen
la liste de colisage|de paklijst
la date|de datum
la remarque|de opmerking
la réserve|het voorbehoud
le dossier|het dossier
le certificat|het certificaat
la preuve de livraison|het leveringsbewijs
le numéro de commande|het bestelnummer
le numéro de référence|het referentienummer
le nom|de naam
le prénom|de voornaam
la page|de bladzijde
le stylo|de balpen
imprimer|afdrukken
l'imprimante (f)|de printer
valable|geldig
périmé|vervallen
# Douane en grens
la douane|de douane
le douanier|de douanebeambte
la frontière|de grens
la déclaration|de aangifte
déclarer|aangeven
l'importation (f)|de invoer
l'exportation (f)|de uitvoer
importer|invoeren
exporter|uitvoeren
les droits de douane (m)|de invoerrechten
la taxe|de belasting
la TVA|de btw
le transit|de doorvoer
le dédouanement|de inklaring
dédouaner|inklaren
l'agent en douane (m)|de douaneagent
l'origine (f)|de oorsprong
le certificat d'origine|het oorsprongscertificaat
la fouille|het doorzoeken
fouiller|doorzoeken
la contrebande|de smokkel
le passager clandestin|de verstekeling
le visa|het visum
l'Union européenne (f)|de Europese Unie
la Belgique|België
la France|Frankrijk
les Pays-Bas (m)|Nederland
l'Allemagne (f)|Duitsland
le Luxembourg|Luxemburg
la Suisse|Zwitserland
l'Espagne (f)|Spanje
l'Italie (f)|Italië
l'Angleterre (f)|Engeland
l'étranger (m)|het buitenland
la quarantaine|de quarantaine
bloquer|blokkeren
confisquer|in beslag nemen
en règle|in orde
le contrôle des documents|de documentencontrole
la zone franche|de vrijhandelszone
# Bedrijf en mensen
l'entreprise (f)|het bedrijf
la société de transport|het transportbedrijf
le transporteur|de vervoerder
le chauffeur|de chauffeur
le routier|de vrachtwagenchauffeur
le chef|de baas
le patron|de werkgever
l'employé (m)|de werknemer
l'ouvrier (m)|de arbeider
le collègue|de collega
le client|de klant
le fournisseur|de leverancier
l'expéditeur (m)|de afzender
le destinataire|de geadresseerde
le livreur|de bezorger
le répartiteur|de dispatcher
le planificateur|de planner
le mécanicien|de mecanicien
le cariste|de heftruckchauffeur
le responsable|de verantwoordelijke
le sous-traitant|de onderaannemer
le commissionnaire de transport|de expediteur
la logistique|de logistiek
le transport|het vervoer
le service|de dienst
le bureau|het kantoor
l'usine (f)|de fabriek
le magasin|de winkel
le siège social|de maatschappelijke zetel
l'équipe (f)|de ploeg
le travail|het werk
travailler|werken
le salaire|het loon
l'intérimaire (m/f)|de uitzendkracht
la formation|de opleiding
l'expérience (f)|de ervaring
le métier|het beroep
l'embauche (f)|de aanwerving
le syndicat|de vakbond
la grève|de staking
# Levering en planning
la livraison|de levering
livrer|leveren
l'enlèvement (m)|de ophaling
enlever|ophalen
la tournée|de ronde
le rendez-vous|de afspraak
le planning|de planning
l'horaire (m)|de uurregeling
le créneau horaire|het tijdvenster
le retard|de vertraging
en retard|te laat
en avance|te vroeg
à l'heure|op tijd
le délai|de termijn
urgent|dringend
l'arrivée (f)|de aankomst
arriver|aankomen
le départ|het vertrek
partir|vertrekken
attendre|wachten
l'attente (f)|het wachten
annuler|annuleren
reporter|uitstellen
confirmer|bevestigen (afspraak)
prévoir|voorzien
organiser|organiseren
le jour férié|de feestdag
le jour ouvrable|de werkdag
le week-end|het weekend
aujourd'hui|vandaag
demain|morgen
hier|gisteren
ce matin|deze ochtend
cet après-midi|deze namiddag
ce soir|deze avond
tôt|vroeg
tard|laat
la semaine|de week
le mois|de maand
le suivi|de opvolging
# Rij- en rusttijden
le temps de conduite|de rijtijd
le temps de repos|de rusttijd
la pause|de pauze
faire une pause|pauze nemen
se reposer|rusten
le repos journalier|de dagelijkse rust
le repos hebdomadaire|de wekelijkse rust
le tachygraphe|de tachograaf
la carte conducteur|de bestuurderskaart
le disque|de schijf
l'heure (f)|het uur
la minute|de minuut
la journée|de dag (duur)
la nuit|de nacht
le travail de nuit|het nachtwerk
l'heure supplémentaire (f)|het overuur
la fatigue|de vermoeidheid
fatigué|moe
dormir|slapen
se réveiller|wakker worden
le réveil|de wekker
le repas|de maaltijd
le café|de koffie
la douche|de douche
les toilettes (f)|de toiletten
le lavabo|de wastafel
l'hôtel (m)|het hotel
la chambre|de kamer
le restaurant|het restaurant
le relais routier|het wegrestaurant
le petit-déjeuner|het ontbijt
le déjeuner|het middagmaal
le dîner|het avondeten
la nuitée|de overnachting
le parking sécurisé|de beveiligde parking
la durée|de duur
la limite|de grens (maximum)
dépasser le temps|de tijd overschrijden
l'enregistrement (m)|de registratie
la double équipe|de dubbele bemanning
# Pech en ongeval
la panne|de pech
en panne|defect
tomber en panne|in panne vallen
la panne sèche|zonder brandstof vallen
l'accident (m)|het ongeval
la collision|de aanrijding
le choc|de botsing / de schok
heurter|aanrijden
le constat amiable|het aanrijdingsformulier
le dégât|de schade
le dommage|de beschadiging
endommagé|beschadigd
cassé|kapot
casser|breken
la rayure|de kras
la bosse|de deuk
le témoin|de getuige
le blessé|de gewonde
blessé|gewond
l'urgence (f)|het noodgeval
appeler les secours|de hulpdiensten bellen
les pompiers (m)|de brandweer
l'hôpital (m)|het ziekenhuis
le médecin|de dokter
la douleur|de pijn
l'aide (f)|de hulp
aider|helpen
au secours|help!
l'incendie (m)|de brand
le feu|het vuur
le vol|de diefstal
voler|stelen
le voleur|de dief
perdre|verliezen
perdu|verloren
le dépannage|de pechhulp
remorquer|slepen
la responsabilité|de aansprakelijkheid
la faute|de fout
la plainte|de klacht
# Garage en onderhoud
le garage|de garage
l'entretien (m)|het onderhoud
la réparation|de herstelling
réparer|herstellen
la révision|de grote onderhoudsbeurt
le contrôle technique|de technische keuring
la pièce de rechange|het reserveonderdeel
remplacer|vervangen
changer un pneu|een band vervangen
gonfler|oppompen
dégonflé|leeggelopen (band)
la vidange|de olieverversing
le cric|de krik
la clé en croix|de kruissleutel
la clé plate|de steeksleutel
le tournevis|de schroevendraaier
le marteau|de hamer
la pince|de tang
la vis|de schroef
le boulon|de bout
l'écrou (m)|de moer
la perceuse|de boormachine
la boîte à outils|de gereedschapskist
le câble de démarrage|de startkabel
nettoyer|schoonmaken
laver|wassen
le lavage|de wasbeurt
propre|schoon
sale|vuil
le chiffon|de doek
l'eau (f)|het water
le savon|de zeep
le balai|de bezem
balayer|vegen
le devis|de offerte
la garantie|de garantie
l'atelier (m)|de werkplaats
fonctionner|werken (toestel)
le problème|het probleem
la solution|de oplossing
# Tanken, tol en kosten
le carburant|de brandstof
le gazole|de diesel
l'essence (f)|de benzine
l'AdBlue (m)|de AdBlue
faire le plein|voltanken
la pompe à essence|de benzinepomp
la carte carburant|de tankkaart
la carte bancaire|de bankkaart
le code secret|de pincode
payer|betalen
le paiement|de betaling
les espèces (f)|het contant geld
la monnaie|het wisselgeld
le billet|het biljet / het kaartje
la pièce|het muntstuk
le ticket de caisse|het kasticket
la caisse enregistreuse|de kassa
le prix|de prijs
le coût|de kost
les frais (m)|de kosten
cher|duur
bon marché|goedkoop
gratuit|gratis
le tarif|het tarief
la remise|de korting
la consommation|het verbruik
consommer|verbruiken
la borne de recharge|de laadpaal
recharger|opladen
le télépéage|de elektronische tol
le badge de péage|de tolbadge
la vignette|het vignet
la taxe kilométrique|de kilometerheffing
le remboursement|de terugbetaling
rembourser|terugbetalen
le compte|de rekening
la dépense|de uitgave
le budget|het budget
le bidon|de jerrycan
le gaz naturel|het aardgas
# Gevaarlijke stoffen en temperatuur
les matières dangereuses (f)|de gevaarlijke stoffen
inflammable|ontvlambaar
explosif|explosief
toxique|giftig
corrosif|bijtend
radioactif|radioactief
le gaz|het gas
le liquide|de vloeistof
le solide|de vaste stof
la plaque orange|het oranje bord
l'étiquette de danger (f)|het gevaarsetiket
la consigne de sécurité|de veiligheidsinstructie
la fuite de gaz|het gaslek
le masque|het masker
le certificat ADR|het ADR-certificaat
la citerne|de tank (transport)
la vanne|de afsluiter
le tuyau|de slang / de buis
vidanger|leegmaken
déverser|morsen / storten
l'absorbant (m)|het absorptiemiddel
évacuer|ontruimen
la température|de temperatuur
le froid|de kou
froid|koud
chaud|warm
congelé|bevroren
réfrigéré|gekoeld
la chaîne du froid|de koudeketen
le groupe frigorifique|de koelmotor
le thermomètre|de thermometer
le degré|de graad
refroidir|afkoelen
chauffer|verwarmen
l'enregistreur de température (m)|de temperatuurrecorder
l'isolation (f)|de isolatie
l'hygiène (f)|de hygiëne
l'environnement (m)|het milieu
la pollution|de vervuiling
l'interdiction de fumer (f)|het rookverbod
# Trein, vliegtuig en schip
le train|de trein
le train de marchandises|de goederentrein
la gare|het station
la voie ferrée|de spoorweg
le wagon|de wagon
la locomotive|de locomotief
le rail|de rail
le quai de gare|het perron
le métro|de metro
le tramway|de tram
l'arrêt de bus (m)|de bushalte
l'avion (m)|het vliegtuig
l'aéroport (m)|de luchthaven
le fret aérien|de luchtvracht
la soute|het laadruim
la piste|de landingsbaan
décoller|opstijgen
atterrir|landen
le bateau|de boot
le navire|het schip
le port|de haven
le terminal|de terminal
la péniche|het binnenschip
le ferry|de veerboot
l'écluse (f)|de sluis
le canal|het kanaal
le fleuve|de rivier
la mer|de zee
le capitaine|de kapitein
l'équipage (m)|de bemanning
l'ancre (f)|het anker
embarquer|inschepen
débarquer|ontschepen
le portique|de portaalkraan
le transport maritime|het zeevervoer
le transport routier|het wegvervoer
le transport ferroviaire|het spoorvervoer
le transport combiné|het gecombineerd vervoer
le passager|de passagier
la correspondance|de aansluiting
# Communicatie
appeler|bellen / roepen
le téléphone|de telefoon
le message|het bericht
envoyer|sturen
recevoir|ontvangen
le courriel|de e-mail
répondre|antwoorden
la question|de vraag
la réponse|het antwoord
demander|vragen
parler|spreken
comprendre|begrijpen
expliquer|uitleggen
répéter|herhalen
traduire|vertalen
la langue|de taal
bonjour|goedendag
bonsoir|goedenavond
au revoir|tot ziens
merci|dank u
s'il vous plaît|alstublieft
excusez-moi|excuseer mij
d'accord|akkoord
oui|ja
non|nee
peut-être|misschien
le renseignement|de inlichting
l'accueil (m)|het onthaal
signaler|melden
prévenir|verwittigen
refuser|weigeren
accepter|aanvaarden
la réclamation|de reclamatie
satisfait|tevreden
le malentendu|het misverstand
qui|wie
quand|wanneer
où|waar
pourquoi|waarom
combien|hoeveel
# Weer, maten en eigenschappen
le temps|het weer / de tijd
la pluie|de regen
la neige|de sneeuw
le verglas|de ijzel
le brouillard|de mist
le vent|de wind
la tempête|de storm
l'orage (m)|het onweer
le soleil|de zon
le gel|de vorst
mouillé|nat
sec|droog
la visibilité|de zichtbaarheid
la longueur|de lengte
la largeur|de breedte
la hauteur|de hoogte
le volume|het volume
le mètre|de meter (maat)
le mètre cube|de kubieke meter
le kilomètre|de kilometer
le kilo|de kilo
la tonne|de ton
le litre|de liter
grand|groot
petit|klein
long|lang
court|kort
large|breed
étroit|smal
haut|hoog
bas|laag
rapide|snel
lent|traag
nouveau|nieuw
vieux|oud
ouvert|open
fermé|gesloten
libre|vrij
occupé|bezet
le début|het begin
`;
