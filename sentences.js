// Oefenzinnen per thema: "frans|nederlands". Nieuwe zinnen alleen ONDERAAN toevoegen (voortgang per volgnummer).
const SENTENCES_RAW = `
# Voertuigen
Le camion est garé derrière l'entrepôt.|De vrachtwagen staat geparkeerd achter het magazijn.
Je conduis un poids lourd depuis dix ans.|Ik rijd al tien jaar met een zwaar vrachtvoertuig.
La semi-remorque est déjà chargée.|De oplegger is al geladen.
Nous avons besoin d'un camion frigorifique.|We hebben een koelwagen nodig.
La camionnette est trop petite pour ces palettes.|De bestelwagen is te klein voor deze pallets.
La dépanneuse arrive dans une heure.|De takelwagen komt over een uur aan.
Il faut remplacer la bâche de la remorque.|Het dekzeil van de aanhangwagen moet vervangen worden.
Le camion-citerne transporte du lait.|De tankwagen vervoert melk.
Notre flotte compte cinquante véhicules.|Onze vloot telt vijftig voertuigen.
Où est le chariot élévateur ?|Waar is de vorkheftruck?
Un convoi exceptionnel bloque la route.|Een uitzonderlijk vervoer blokkeert de weg.
Le porte-voitures transporte huit voitures.|De autotransporter vervoert acht auto's.
La grue soulève le conteneur.|De kraan tilt de container op.
Faites attention aux vélos en ville.|Let op voor fietsen in de stad.
L'ambulance doit passer.|De ziekenwagen moet erdoor.
Ce véhicule électrique est très silencieux.|Dit elektrische voertuig is heel stil.
# Onderdelen van de vrachtwagen
Le pare-brise est sale.|De voorruit is vuil.
Un feu arrière ne fonctionne pas.|Een achterlicht werkt niet.
Pouvez-vous ouvrir la porte arrière ?|Kunt u de achterdeur openen?
Le hayon élévateur est en panne.|De laadklep is defect.
Je règle le rétroviseur avant de partir.|Ik stel de achteruitkijkspiegel af voor ik vertrek.
Le réservoir est presque vide.|De brandstoftank is bijna leeg.
Quel est le numéro de votre plaque d'immatriculation ?|Wat is het nummer van uw nummerplaat?
La béquille n'est pas remontée.|De steunpoot is niet opgetrokken.
N'oubliez pas de mettre le clignotant.|Vergeet niet de richtingaanwijzer aan te zetten.
Les essuie-glaces doivent être remplacés.|De ruitenwissers moeten vervangen worden.
Le plancher de la remorque est mouillé.|De vloer van de aanhangwagen is nat.
La serrure de la portière est cassée.|Het slot van het portier is kapot.
Ouvrez le rideau coulissant, s'il vous plaît.|Open het schuifzeil, alstublieft.
Il monte dans la cabine.|Hij stapt in de cabine.
La caméra de recul m'aide beaucoup.|De achteruitrijcamera helpt me veel.
Le flexible d'air est débranché.|De luchtslang is losgekoppeld.
# Motor en techniek
Le moteur ne démarre pas.|De motor start niet.
La batterie est à plat.|De accu is plat.
Il y a une fuite d'huile sous le camion.|Er is een olielek onder de vrachtwagen.
Vérifiez le niveau d'huile chaque semaine.|Controleer het oliepeil elke week.
Le moteur fait un bruit bizarre.|De motor maakt een vreemd geluid.
La boîte de vitesses est automatique.|De versnellingsbak is automatisch.
De la fumée noire sort du pot d'échappement.|Er komt zwarte rook uit de uitlaat.
Le radiateur chauffe trop.|De radiator wordt te warm.
Il manque du liquide de refroidissement.|Er is te weinig koelvloeistof.
Un fusible a sauté.|Er is een zekering gesprongen.
Le mécanicien change le filtre à air.|De mecanicien vervangt het luchtfilter.
L'embrayage est usé.|De koppeling is versleten.
La courroie doit être changée.|De riem moet vervangen worden.
Je sens une vibration dans le volant.|Ik voel een trilling in het stuur.
Ce moteur a beaucoup de puissance.|Deze motor heeft veel vermogen.
Le capteur indique une erreur.|De sensor geeft een fout aan.
# Banden, remmen en veiligheid
Le pneu arrière gauche est crevé.|De linkerachterband is lek.
Je contrôle la pression des pneus.|Ik controleer de bandenspanning.
Les freins font du bruit.|De remmen maken lawaai.
Portez toujours votre gilet de sécurité.|Draag altijd uw veiligheidshesje.
Le casque est obligatoire sur le chantier.|De helm is verplicht op de werf.
Attachez votre ceinture de sécurité.|Maak uw veiligheidsgordel vast.
Gardez vos distances de sécurité.|Houd uw veiligheidsafstand.
La route est glissante ce matin.|De weg is glad deze ochtend.
Où se trouve l'extincteur ?|Waar bevindt zich de brandblusser?
Il y a un cycliste dans l'angle mort.|Er is een fietser in de dode hoek.
Mettez la cale devant la roue.|Leg de wielkeg voor het wiel.
Les pneus neige sont obligatoires en montagne.|Winterbanden zijn verplicht in de bergen.
Serrez le frein à main avant de descendre.|Trek de handrem aan voor u uitstapt.
La trousse de secours est sous le siège.|De verbandtrommel ligt onder de stoel.
Les chaussures de sécurité protègent les pieds.|Veiligheidsschoenen beschermen de voeten.
Placez le triangle derrière le véhicule.|Plaats de gevarendriehoek achter het voertuig.
# Cabine en dashboard
Un voyant rouge s'allume sur le tableau de bord.|Er gaat een rood controlelampje branden op het dashboard.
Le GPS ne trouve pas l'adresse.|Het navigatiesysteem vindt het adres niet.
J'ai laissé les clés sur le contact.|Ik heb de sleutels in het contact gelaten.
La climatisation ne marche plus.|De airco werkt niet meer.
Je dors dans la couchette.|Ik slaap in het slaapbed.
Passez la marche arrière.|Zet hem in achteruit.
Allumez les feux de détresse.|Zet de alarmlichten aan.
Le limiteur est réglé à quatre-vingt-dix kilomètres à l'heure.|De snelheidsbegrenzer is ingesteld op negentig kilometer per uur.
Mon téléphone portable est déchargé.|Mijn gsm is leeg.
As-tu un chargeur pour la voiture ?|Heb je een oplader voor de auto?
Baissez le chauffage, il fait trop chaud.|Zet de verwarming lager, het is te warm.
Le siège est très confortable.|De stoel is heel comfortabel.
Appuyez sur ce bouton pour démarrer.|Druk op deze knop om te starten.
Il téléphone avec le kit mains libres.|Hij belt met de handsfreeset.
Le compteur indique trois cent mille kilomètres.|De teller geeft driehonderdduizend kilometer aan.
Mes papiers sont dans la boîte à gants.|Mijn papieren zitten in het handschoenenkastje.
# Weg en infrastructuur
Prenez la prochaine sortie.|Neem de volgende afrit.
Au rond-point, prenez la deuxième sortie.|Neem op de rotonde de tweede afrit.
Le pont est trop bas pour mon camion.|De brug is te laag voor mijn vrachtwagen.
Je m'arrête à la prochaine aire de repos.|Ik stop op de volgende rustplaats.
Le tunnel est fermé cette nuit.|De tunnel is vannacht gesloten.
L'entrepôt se trouve dans la zone industrielle.|Het magazijn bevindt zich in het industrieterrein.
Il y a un poste de péage après l'échangeur.|Er is een tolhuisje na het knooppunt.
Restez sur la voie de droite.|Blijf op de rechterrijstrook.
Attention, le virage est dangereux.|Opgelet, de bocht is gevaarlijk.
Le parking pour camions est complet.|De vrachtwagenparking is volzet.
C'est une impasse, il faut faire demi-tour.|Het is een doodlopende straat, we moeten omkeren.
La descente est longue et raide.|De afdaling is lang en steil.
Les camions sont interdits au centre-ville.|Vrachtwagens zijn verboden in het stadscentrum.
Il s'est arrêté sur la bande d'arrêt d'urgence.|Hij is op de pechstrook gestopt.
Le périphérique est toujours chargé.|De ringweg is altijd druk.
La barrière ne s'ouvre pas.|De slagboom gaat niet open.
# Verkeer en borden
Il y a un embouteillage de dix kilomètres.|Er staat een file van tien kilometer.
Le feu est rouge, arrêtez-vous.|Het licht is rood, stop.
La vitesse est limitée à cinquante.|De snelheid is beperkt tot vijftig.
J'ai reçu une amende pour excès de vitesse.|Ik heb een boete gekregen voor overdreven snelheid.
Suivez la déviation.|Volg de omleiding.
La police contrôle les camions.|De politie controleert de vrachtwagens.
Vous n'avez pas la priorité.|U hebt geen voorrang.
Cette rue est à sens unique.|Deze straat heeft eenrichtingsverkeer.
Il y a des travaux sur l'autoroute.|Er zijn wegenwerken op de snelweg.
J'évite les heures de pointe.|Ik vermijd de spitsuren.
Le stationnement est interdit ici.|Parkeren is hier verboden.
Regardez bien les panneaux.|Kijk goed naar de borden.
Un piéton traverse la rue.|Een voetganger steekt de straat over.
Il y a un radar après le pont.|Er staat een flitspaal na de brug.
La circulation est dense ce soir.|Het verkeer is druk vanavond.
La hauteur est limitée à quatre mètres.|De hoogte is beperkt tot vier meter.
# Rijden en manoeuvres
Tournez à gauche au feu.|Sla links af aan het licht.
Reculez lentement jusqu'au quai.|Rijd langzaam achteruit tot aan de kade.
Avancez encore un peu.|Rijd nog een beetje vooruit.
Je ne peux pas faire demi-tour ici.|Ik kan hier niet omkeren.
Vous devez céder le passage.|U moet voorrang verlenen.
Il a freiné trop tard.|Hij heeft te laat geremd.
Coupez le moteur pendant le chargement.|Zet de motor uit tijdens het laden.
Ralentissez, il y a une école.|Vertraag, er is een school.
Ne doublez pas dans le tunnel.|Haal niet in in de tunnel.
Je dois atteler la remorque.|Ik moet de aanhangwagen aankoppelen.
Le camion a dérapé sur le verglas.|De vrachtwagen is geslipt op de ijzel.
Pouvez-vous déplacer votre camion ?|Kunt u uw vrachtwagen verplaatsen?
Cette manœuvre est difficile.|Dit manoeuvre is moeilijk.
J'ai mon permis de conduire depuis 2010.|Ik heb mijn rijbewijs sinds 2010.
Allumez vos phares dans le tunnel.|Doe uw koplampen aan in de tunnel.
Changez de voie maintenant.|Verander nu van rijstrook.
# Richting en plaats
Où dois-je aller ?|Waar moet ik naartoe?
Continuez tout droit jusqu'au carrefour.|Rijd rechtdoor tot aan het kruispunt.
Le bureau est à droite de l'entrée.|Het kantoor is rechts van de ingang.
Quelle est l'adresse exacte ?|Wat is het juiste adres?
Je suis perdu, pouvez-vous m'aider ?|Ik ben verdwaald, kunt u me helpen?
C'est loin d'ici ?|Is het ver van hier?
L'entrepôt est en face de la gare.|Het magazijn ligt tegenover het station.
Garez-vous à côté du camion bleu.|Parkeer naast de blauwe vrachtwagen.
Je roule vers le sud de la France.|Ik rijd naar het zuiden van Frankrijk.
Nous arrivons bientôt à destination.|We komen binnenkort op de bestemming aan.
Quel est le meilleur itinéraire ?|Wat is de beste route?
Je connais un raccourci.|Ik ken een kortere weg.
Attendez à l'extérieur, s'il vous plaît.|Wacht buiten, alstublieft.
Le quai est au bout de la cour.|De kade is op het einde van de binnenplaats.
Il reste cent kilomètres jusqu'à Lyon.|Het is nog honderd kilometer tot Lyon.
Quel est le code postal ?|Wat is de postcode?
# Laden en lossen
Je viens charger dix palettes.|Ik kom tien pallets laden.
À quel quai dois-je me mettre ?|Aan welke kade moet ik gaan staan?
Où puis-je décharger ?|Waar kan ik lossen?
Le chargement est trop lourd.|De lading is te zwaar.
Combien pèse cette palette ?|Hoeveel weegt deze pallet?
Attention, c'est fragile !|Opgelet, het is breekbaar!
Vous pouvez empiler les cartons.|U kunt de dozen stapelen.
Le camion est vide.|De vrachtwagen is leeg.
Avez-vous un transpalette ?|Hebt u een transpallet?
Le déchargement prend une heure.|Het lossen duurt een uur.
Il me reste deux mètres de plancher.|Ik heb nog twee laadmeter over.
Le camion est en surcharge.|De vrachtwagen is overladen.
Poussez la palette vers le fond.|Duw de pallet naar achteren.
Passez d'abord sur le pont-bascule.|Rijd eerst over de weegbrug.
Il faut compter les colis.|De pakketten moeten geteld worden.
Il n'y a plus de place dans la remorque.|Er is geen plaats meer in de aanhangwagen.
# Magazijn
L'entrepôt ouvre à six heures.|Het magazijn opent om zes uur.
La commande n'est pas encore prête.|De bestelling is nog niet klaar.
Présentez-vous à la réception.|Meld u aan bij de ontvangst.
Cet article n'est plus en stock.|Dit artikel is niet meer op voorraad.
Il manque deux cartons.|Er ontbreken twee dozen.
Scannez le code-barres.|Scan de streepjescode.
Le magasinier prépare la commande.|De magazijnier maakt de bestelling klaar.
L'étiquette est illisible.|Het etiket is onleesbaar.
La quantité ne correspond pas.|De hoeveelheid klopt niet.
Laissez la marchandise dans la zone d'attente.|Laat de goederen in de wachtzone.
Nous faisons l'inventaire en décembre.|We doen de inventaris in december.
Le badge ouvre le portail.|De badge opent de poort.
Rangez les caisses sur l'étagère.|Zet de kisten in het rek.
Les colis sont triés par région.|De pakketten worden per streek gesorteerd.
Ne restez pas dans l'allée.|Blijf niet in het gangpad staan.
Avez-vous la référence du produit ?|Hebt u de referentie van het product?
# Verpakking en ladingzekering
La marchandise est bien arrimée.|De goederen zijn goed vastgezet.
Il me faut quatre sangles.|Ik heb vier spanbanden nodig.
La palette est cassée.|De pallet is kapot.
Le film étirable est déchiré.|De rekfolie is gescheurd.
Serrez bien les sangles.|Span de spanbanden goed aan.
L'emballage est endommagé.|De verpakking is beschadigd.
Notez le numéro du scellé.|Noteer het nummer van het zegel.
Utilisez des tapis antidérapants.|Gebruik antislipmatten.
Vous devez échanger les palettes Europe.|U moet de europallets omruilen.
Le conteneur est scellé.|De container is verzegeld.
Le couvercle du fût est ouvert.|Het deksel van het vat is open.
Couvrez la marchandise, il pleut.|Bedek de goederen, het regent.
Chaque colis pèse vingt kilos.|Elk pakket weegt twintig kilo.
Les cartons sont mouillés.|De dozen zijn nat.
Mettez des cornières sous les sangles.|Leg hoekbeschermers onder de spanbanden.
Emballez les verres dans du papier bulle.|Pak de glazen in met noppenfolie.
# Goederen
Quelle marchandise transportez-vous ?|Welke goederen vervoert u?
Je transporte des fruits et des légumes.|Ik vervoer fruit en groenten.
La viande doit rester froide.|Het vlees moet koud blijven.
Nous livrons des matériaux de construction.|Wij leveren bouwmaterialen.
Ce camion transporte des machines lourdes.|Deze vrachtwagen vervoert zware machines.
Les produits surgelés sont à l'arrière.|De diepvriesproducten staan achteraan.
Le verre est très fragile.|Het glas is erg breekbaar.
Les bouteilles sont cassées.|De flessen zijn kapot.
Quelle est la valeur de la marchandise ?|Wat is de waarde van de goederen?
On attend une livraison de sable.|We wachten op een levering zand.
Les médicaments sont livrés la nuit.|De geneesmiddelen worden 's nachts geleverd.
Les déchets vont au centre de recyclage.|Het afval gaat naar het recyclagecentrum.
Il y a trois rouleaux d'acier à bord.|Er zijn drie rollen staal aan boord.
Ces denrées sont périssables.|Deze voedingswaren zijn bederfelijk.
Les meubles sont protégés par des couvertures.|De meubels zijn beschermd met dekens.
Les pièces détachées arrivent demain.|De wisselstukken komen morgen aan.
# Documenten
Voici la lettre de voiture.|Hier is de vrachtbrief.
Pouvez-vous signer ici ?|Kunt u hier tekenen?
J'ai besoin d'un cachet et d'une signature.|Ik heb een stempel en een handtekening nodig.
Vos papiers, s'il vous plaît.|Uw papieren, alstublieft.
Le bon de livraison n'est pas correct.|De leveringsbon is niet juist.
Remplissez ce formulaire.|Vul dit formulier in.
Gardez une copie du document.|Bewaar een kopie van het document.
Votre permis est périmé.|Uw rijbewijs is vervallen.
Quel est le numéro de commande ?|Wat is het bestelnummer?
Notez vos remarques sur le CMR.|Noteer uw opmerkingen op de CMR.
Avez-vous un stylo ?|Hebt u een balpen?
La facture sera envoyée par courriel.|De factuur wordt per e-mail verstuurd.
J'ai oublié ma carte d'identité.|Ik ben mijn identiteitskaart vergeten.
Il manque un document.|Er ontbreekt een document.
La date n'est pas lisible.|De datum is niet leesbaar.
Écrivez votre nom en majuscules.|Schrijf uw naam in hoofdletters.
# Douane en grens
Avez-vous quelque chose à déclarer ?|Hebt u iets aan te geven?
Nous passons la frontière cette nuit.|We gaan vannacht de grens over.
Le camion est bloqué à la douane.|De vrachtwagen staat vast aan de douane.
Le douanier veut voir les documents.|De douanebeambte wil de documenten zien.
D'où vient cette marchandise ?|Waar komen deze goederen vandaan?
Le dédouanement n'est pas terminé.|De inklaring is niet afgerond.
Je viens de Belgique et je vais en Espagne.|Ik kom uit België en ga naar Spanje.
Les droits de douane sont déjà payés.|De invoerrechten zijn al betaald.
Ouvrez les portes pour le contrôle.|Open de deuren voor de controle.
Il faut un certificat d'origine.|Er is een oorsprongscertificaat nodig.
L'agent en douane s'occupe de la déclaration.|De douaneagent zorgt voor de aangifte.
Tous vos papiers sont en règle.|Al uw papieren zijn in orde.
Combien de temps dure le contrôle ?|Hoelang duurt de controle?
Cette entreprise exporte vers la Suisse.|Dit bedrijf voert uit naar Zwitserland.
Ils ont fouillé toute la remorque.|Ze hebben de hele aanhangwagen doorzocht.
La marchandise reste en transit.|De goederen blijven in doorvoer.
# Bedrijf en mensen
Je travaille pour une société de transport.|Ik werk voor een transportbedrijf.
Le client n'est pas content.|De klant is niet tevreden.
Appelez votre responsable.|Bel uw verantwoordelijke.
Mon collègue vous remplace demain.|Mijn collega vervangt u morgen.
Nous cherchons un chauffeur expérimenté.|We zoeken een ervaren chauffeur.
Le cariste est en pause.|De heftruckchauffeur heeft pauze.
Qui est l'expéditeur ?|Wie is de afzender?
Le destinataire est absent.|De geadresseerde is afwezig.
Le répartiteur m'a envoyé une nouvelle mission.|De dispatcher heeft me een nieuwe opdracht gestuurd.
Il y a une grève aujourd'hui.|Er is vandaag een staking.
L'usine ferme à dix-sept heures.|De fabriek sluit om zeventien uur.
Il suit une formation de chauffeur.|Hij volgt een opleiding tot chauffeur.
Son salaire est payé à la fin du mois.|Zijn loon wordt op het einde van de maand betaald.
Le bureau est au premier étage.|Het kantoor is op de eerste verdieping.
Nous travaillons avec un sous-traitant.|Wij werken met een onderaannemer.
J'aime mon métier.|Ik hou van mijn beroep.
# Levering en planning
J'ai rendez-vous à huit heures.|Ik heb een afspraak om acht uur.
Je serai en retard d'une demi-heure.|Ik zal een half uur te laat zijn.
À quelle heure fermez-vous ?|Hoe laat sluit u?
La livraison est prévue pour demain matin.|De levering is gepland voor morgenochtend.
Le client a annulé la commande.|De klant heeft de bestelling geannuleerd.
Je dois livrer avant midi.|Ik moet leveren voor de middag.
C'est urgent.|Het is dringend.
Combien de temps faut-il attendre ?|Hoelang moeten we wachten?
Vous êtes en avance.|U bent te vroeg.
Il me reste trois clients à livrer.|Ik moet nog bij drie klanten leveren.
Nous sommes arrivés à l'heure.|We zijn op tijd aangekomen.
Peut-on reporter le rendez-vous ?|Kunnen we de afspraak uitstellen?
Ma tournée commence à cinq heures.|Mijn ronde begint om vijf uur.
Demain est un jour férié.|Morgen is een feestdag.
Je pars tôt demain matin.|Ik vertrek morgenochtend vroeg.
Le planning a changé.|De planning is veranderd.
# Rij- en rusttijden
Je dois faire une pause de quarante-cinq minutes.|Ik moet een pauze van vijfenveertig minuten nemen.
Je n'ai plus de temps de conduite.|Ik heb geen rijtijd meer.
Insérez votre carte conducteur.|Steek uw bestuurderskaart in.
Le tachygraphe enregistre les heures.|De tachograaf registreert de uren.
Je suis fatigué, je dois dormir.|Ik ben moe, ik moet slapen.
Puis-je passer la nuit ici ?|Mag ik hier overnachten?
Où sont les toilettes ?|Waar zijn de toiletten?
Y a-t-il une douche pour les chauffeurs ?|Is er een douche voor de chauffeurs?
Un café, s'il vous plaît.|Een koffie, alstublieft.
Le repas est bon et pas cher.|De maaltijd is lekker en niet duur.
Il a conduit neuf heures aujourd'hui.|Hij heeft vandaag negen uur gereden.
Mon repos se termine à six heures.|Mijn rust eindigt om zes uur.
Je me réveille à quatre heures.|Ik word om vier uur wakker.
Ce parking est sécurisé.|Deze parking is beveiligd.
Le travail de nuit est mieux payé.|Nachtwerk wordt beter betaald.
Nous roulons en double équipe.|We rijden met dubbele bemanning.
# Pech en ongeval
Je suis en panne sur l'autoroute.|Ik sta in panne op de snelweg.
J'ai eu un accident.|Ik heb een ongeval gehad.
Appelez une ambulance !|Bel een ziekenwagen!
Personne n'est blessé.|Er is niemand gewond.
Il faut remplir un constat amiable.|We moeten een aanrijdingsformulier invullen.
Prenez des photos des dégâts.|Neem foto's van de schade.
On a volé ma marchandise.|Mijn goederen zijn gestolen.
J'ai perdu mes clés.|Ik heb mijn sleutels verloren.
Le camion a heurté le mur.|De vrachtwagen heeft de muur geraakt.
Ce n'est pas ma faute.|Het is niet mijn fout.
Il y a un incendie dans l'entrepôt.|Er is brand in het magazijn.
Pouvez-vous m'aider ?|Kunt u me helpen?
Avez-vous vu l'accident ?|Hebt u het ongeval gezien?
Le véhicule doit être remorqué.|Het voertuig moet gesleept worden.
Où est l'hôpital le plus proche ?|Waar is het dichtstbijzijnde ziekenhuis?
Il y a une rayure sur la portière.|Er is een kras op het portier.
# Garage en onderhoud
Le camion est au garage.|De vrachtwagen staat in de garage.
Combien coûte la réparation ?|Hoeveel kost de herstelling?
Quand sera-t-il réparé ?|Wanneer zal hij hersteld zijn?
Il faut changer le pneu.|De band moet vervangen worden.
Le contrôle technique est la semaine prochaine.|De technische keuring is volgende week.
Avez-vous un cric ?|Hebt u een krik?
Je dois laver le camion.|Ik moet de vrachtwagen wassen.
La remorque doit être propre et sèche.|De aanhangwagen moet schoon en droog zijn.
Passe-moi le tournevis.|Geef me de schroevendraaier.
La pièce de rechange est commandée.|Het reserveonderdeel is besteld.
La réparation est sous garantie.|De herstelling valt onder garantie.
J'ai trouvé le problème.|Ik heb het probleem gevonden.
Balayez la remorque après le déchargement.|Veeg de aanhangwagen na het lossen.
L'entretien se fait tous les six mois.|Het onderhoud gebeurt om de zes maanden.
Pouvez-vous me faire un devis ?|Kunt u me een offerte maken?
Les outils sont dans la boîte.|Het gereedschap zit in de kist.
# Tanken, tol en kosten
Je dois faire le plein.|Ik moet voltanken.
Où est la station-service la plus proche ?|Waar is het dichtstbijzijnde tankstation?
Acceptez-vous la carte carburant ?|Aanvaardt u de tankkaart?
Je voudrais un reçu, s'il vous plaît.|Ik zou graag een ontvangstbewijs willen, alstublieft.
Le gazole est cher en ce moment.|Diesel is duur op dit moment.
Je paie en espèces.|Ik betaal contant.
Combien coûte le péage ?|Hoeveel kost de tol?
Ce camion consomme trente litres aux cent kilomètres.|Deze vrachtwagen verbruikt dertig liter per honderd kilometer.
La carte ne fonctionne pas.|De kaart werkt niet.
Il n'y a plus d'AdBlue.|Er is geen AdBlue meer.
Les frais sont remboursés par l'entreprise.|De kosten worden terugbetaald door het bedrijf.
Gardez le ticket de caisse.|Bewaar het kasticket.
Avez-vous de la monnaie ?|Hebt u wisselgeld?
La vignette est obligatoire dans ce pays.|Het vignet is verplicht in dit land.
La borne de recharge est occupée.|De laadpaal is bezet.
Le parking est gratuit le dimanche.|De parking is gratis op zondag.
# Gevaarlijke stoffen en temperatuur
Je transporte des matières dangereuses.|Ik vervoer gevaarlijke stoffen.
Ce produit est très inflammable.|Dit product is zeer ontvlambaar.
Il est interdit de fumer ici.|Het is verboden hier te roken.
La température doit rester à quatre degrés.|De temperatuur moet op vier graden blijven.
Le groupe frigorifique est en panne.|De koelmotor is defect.
Portez un masque et des gants.|Draag een masker en handschoenen.
La plaque orange est à l'avant du camion.|Het oranje bord hangt vooraan op de vrachtwagen.
Respectez la chaîne du froid.|Respecteer de koudeketen.
Contrôlez la température avant de charger.|Controleer de temperatuur voor u laadt.
Du liquide coule de la citerne.|Er loopt vloeistof uit de tank.
Évacuez la zone immédiatement !|Ontruim de zone onmiddellijk!
Avez-vous le certificat ADR ?|Hebt u het ADR-certificaat?
Fermez la vanne.|Sluit de afsluiter.
Il fait trop chaud dans la remorque.|Het is te warm in de aanhangwagen.
Ce gaz est toxique.|Dit gas is giftig.
Lisez les consignes de sécurité.|Lees de veiligheidsinstructies.
# Trein, vliegtuig en schip
Le train de marchandises part ce soir.|De goederentrein vertrekt vanavond.
Le conteneur arrive au port demain.|De container komt morgen in de haven aan.
Je prends le ferry pour l'Angleterre.|Ik neem de veerboot naar Engeland.
Le navire a deux jours de retard.|Het schip heeft twee dagen vertraging.
L'avion décolle à midi.|Het vliegtuig stijgt op om twaalf uur.
Le fret aérien est rapide mais cher.|Luchtvracht is snel maar duur.
La péniche passe l'écluse.|Het binnenschip vaart door de sluis.
Où est la gare ?|Waar is het station?
Le bateau reste au port à cause de la tempête.|De boot blijft in de haven door de storm.
Présentez-vous au terminal trois.|Meld u aan bij terminal drie.
Les wagons sont déjà chargés.|De wagons zijn al geladen.
Le transport maritime est moins cher.|Zeevervoer is goedkoper.
L'équipage est à bord.|De bemanning is aan boord.
Le bus s'arrête devant l'aéroport.|De bus stopt voor de luchthaven.
Nous débarquons dans une heure.|We gaan over een uur van boord.
Le train est plus écologique que le camion.|De trein is milieuvriendelijker dan de vrachtwagen.
# Communicatie
Bonjour, je viens pour une livraison.|Goedendag, ik kom voor een levering.
Parlez-vous néerlandais ?|Spreekt u Nederlands?
Je ne comprends pas.|Ik begrijp het niet.
Pouvez-vous répéter plus lentement ?|Kunt u dat trager herhalen?
Je vous rappelle dans cinq minutes.|Ik bel u over vijf minuten terug.
Quel est votre numéro de téléphone ?|Wat is uw telefoonnummer?
Merci beaucoup et bonne route !|Heel erg bedankt en goede reis!
Je voudrais signaler un problème.|Ik zou een probleem willen melden.
Prévenez le client, s'il vous plaît.|Verwittig de klant, alstublieft.
Le client refuse la marchandise.|De klant weigert de goederen.
Excusez-moi, où est l'accueil ?|Excuseer mij, waar is het onthaal?
Je n'ai pas reçu votre message.|Ik heb uw bericht niet ontvangen.
Pouvez-vous m'expliquer le chemin ?|Kunt u me de weg uitleggen?
Pourquoi le quai est-il fermé ?|Waarom is de kade gesloten?
D'accord, j'attends ici.|Akkoord, ik wacht hier.
Je parle un peu français.|Ik spreek een beetje Frans.
# Weer, maten en eigenschappen
Il y a beaucoup de brouillard ce matin.|Er is veel mist deze ochtend.
Il neige dans les Alpes.|Het sneeuwt in de Alpen.
Le vent est très fort sur le pont.|De wind is erg sterk op de brug.
Quelle est la hauteur de votre camion ?|Wat is de hoogte van uw vrachtwagen?
La remorque mesure treize mètres de long.|De aanhangwagen is dertien meter lang.
Le camion pèse quarante tonnes.|De vrachtwagen weegt veertig ton.
La rue est trop étroite.|De straat is te smal.
La visibilité est mauvaise.|De zichtbaarheid is slecht.
Attention au verglas !|Opgelet voor ijzel!
Le quai numéro cinq est libre.|Kade nummer vijf is vrij.
Il pleut depuis hier.|Het regent sinds gisteren.
Le nouveau camion est plus rapide.|De nieuwe vrachtwagen is sneller.
Le magasin est encore ouvert.|De winkel is nog open.
Quel temps fait-il à Paris ?|Wat voor weer is het in Parijs?
Le colis est plus grand que prévu.|Het pakket is groter dan voorzien.
Il fait froid cette nuit.|Het is koud vannacht.
`;
