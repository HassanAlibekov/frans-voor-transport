// Werkwoorden: "infinitief|nederlands|opties". Opties: E = hulpwerkwoord être, =x = vervoegd zoals x.
const VERBS = `être|zijn
avoir|hebben
aller|gaan|E
faire|doen / maken
dire|zeggen
pouvoir|kunnen / mogen
vouloir|willen
devoir|moeten
savoir|weten
voir|zien
venir|komen|E
falloir|moeten (onpersoonlijk)
prendre|nemen
mettre|zetten / leggen
croire|geloven
parler|spreken
donner|geven
trouver|vinden
passer|voorbijgaan / doorbrengen
demander|vragen
aimer|houden van / graag hebben
penser|denken
rester|blijven|E
regarder|kijken naar
comprendre|begrijpen|=prendre
attendre|wachten
arriver|aankomen|E
partir|vertrekken|E
sortir|buitengaan|E=partir
entrer|binnengaan|E
rentrer|naar huis gaan|E
retourner|terugkeren|E
monter|naar boven gaan / instappen|E
descendre|naar beneden gaan / uitstappen|E
tomber|vallen|E
devenir|worden|E=venir
revenir|terugkomen|E=venir
tenir|houden|=venir
obtenir|verkrijgen|=venir
conduire|rijden / besturen
charger|laden
décharger|lossen
livrer|leveren
rouler|rijden
freiner|remmen
démarrer|starten
tourner|afslaan / draaien
reculer|achteruitrijden
avancer|vooruitrijden
stationner|parkeren
se garer|zich parkeren
s'arrêter|stoppen
doubler|voorbijsteken
dépasser|inhalen
accélérer|versnellen
ralentir|vertragen
suivre|volgen
traverser|oversteken
transporter|vervoeren
signer|ondertekenen
remplir|invullen / vullen
vérifier|nakijken
contrôler|controleren
réparer|herstellen
remplacer|vervangen
changer|veranderen
nettoyer|schoonmaken
laver|wassen
payer|betalen
envoyer|sturen
essayer|proberen
employer|gebruiken / tewerkstellen
appeler|bellen / roepen
rappeler|terugbellen
s'appeler|heten
jeter|gooien
acheter|kopen
peser|wegen
lever|opheffen
soulever|optillen
enlever|wegnemen / ophalen
se lever|opstaan
amener|meebrengen
emmener|meenemen (iemand)
préférer|verkiezen
répéter|herhalen
espérer|hopen
régler|regelen
commencer|beginnen
placer|plaatsen
manger|eten
bouger|bewegen
échanger|omruilen
ranger|opruimen
voyager|reizen
travailler|werken
chercher|zoeken
utiliser|gebruiken
porter|dragen
apporter|brengen
laisser|laten
oublier|vergeten
expliquer|uitleggen
montrer|tonen
aider|helpen
compter|tellen
pousser|duwen
tirer|trekken
fermer|sluiten
quitter|verlaten
continuer|voortgaan
habiter|wonen
jouer|spelen
écouter|luisteren naar
étudier|studeren
gagner|winnen / verdienen
coûter|kosten
refuser|weigeren
accepter|aanvaarden
se reposer|rusten
se réveiller|wakker worden
se tromper|zich vergissen
se trouver|zich bevinden
se dépêcher|zich haasten
finir|eindigen / afmaken
choisir|kiezen
réussir|slagen
réfléchir|nadenken
agir|handelen
établir|opstellen / vestigen
avertir|waarschuwen
fournir|leveren / bezorgen
garantir|garanderen
refroidir|afkoelen
entendre|horen
répondre|antwoorden
perdre|verliezen
vendre|verkopen
rendre|teruggeven
dépendre|afhangen
interrompre|onderbreken
apprendre|leren|=prendre
reprendre|hernemen|=prendre
surprendre|verrassen|=prendre
permettre|toelaten|=mettre
promettre|beloven|=mettre
remettre|overhandigen / uitstellen|=mettre
transmettre|doorgeven|=mettre
battre|slaan
sentir|voelen / ruiken|=partir
dormir|slapen
servir|dienen / bedienen
mentir|liegen|=partir
ouvrir|openen
couvrir|bedekken|=ouvrir
découvrir|ontdekken|=ouvrir
offrir|aanbieden|=ouvrir
souffrir|lijden|=ouvrir
écrire|schrijven
décrire|beschrijven|=écrire
inscrire|inschrijven|=écrire
lire|lezen
rire|lachen
sourire|glimlachen|=rire
vivre|leven
connaître|kennen
reconnaître|herkennen|=connaître
paraître|lijken / verschijnen|=connaître
disparaître|verdwijnen|=connaître
naître|geboren worden|E
mourir|sterven|E
courir|lopen
recevoir|ontvangen
prévoir|voorzien
boire|drinken
produire|produceren|=conduire
construire|bouwen|=conduire
réduire|verminderen|=conduire
traduire|vertalen|=conduire
détruire|vernietigen|=conduire
éteindre|uitdoen
atteindre|bereiken|=éteindre
peindre|schilderen|=éteindre
craindre|vrezen|=éteindre
joindre|contacteren / verbinden|=éteindre
rejoindre|zich voegen bij|=éteindre
interdire|verbieden
suffire|volstaan
plaire|bevallen
valoir|waard zijn
pleuvoir|regenen
s'asseoir|gaan zitten
accueillir|ontvangen / onthalen
résoudre|oplossen
conclure|besluiten
fuir|vluchten / lekken`.split('\n').map(l => {
  const [inf, nl, o = ''] = l.split('|');
  return { inf, nl, etre: o.includes('E') || /^(se |s')/.test(inf), like: o.split('=')[1] || '' };
});

// p présent · f stam futur · pp voltooid deelwoord · q stam passé simple · s subjonctif · im impératif · g deelwoord · i stam imparfait
const IRR = {
  'être': { p: 'suis es est sommes êtes sont', i: 'ét', f: 'ser', pp: 'été', q: 'fu', s: 'sois sois soit soyons soyez soient', im: 'sois soyons soyez', g: 'étant' },
  'avoir': { p: 'ai as a avons avez ont', f: 'aur', pp: 'eu', q: 'eu', s: 'aie aies ait ayons ayez aient', im: 'aie ayons ayez', g: 'ayant' },
  'aller': { p: 'vais vas va allons allez vont', f: 'ir', pp: 'allé', q: 'alla', s: 'aille ailles aille allions alliez aillent', im: 'va allons allez' },
  'faire': { p: 'fais fais fait faisons faites font', f: 'fer', pp: 'fait', q: 'fi', s: 'fasse fasses fasse fassions fassiez fassent' },
  'dire': { p: 'dis dis dit disons dites disent', f: 'dir', pp: 'dit', q: 'di' },
  'interdire': { p: 'interdis interdis interdit interdisons interdisez interdisent', f: 'interdir', pp: 'interdit', q: 'interdi' },
  'suffire': { p: 'suffis suffis suffit suffisons suffisez suffisent', f: 'suffir', pp: 'suffi', q: 'suffi' },
  'pouvoir': { p: 'peux peux peut pouvons pouvez peuvent', f: 'pourr', pp: 'pu', q: 'pu', s: 'puisse puisses puisse puissions puissiez puissent', im: '-' },
  'vouloir': { p: 'veux veux veut voulons voulez veulent', f: 'voudr', pp: 'voulu', q: 'voulu', s: 'veuille veuilles veuille voulions vouliez veuillent', im: 'veuille veuillons veuillez' },
  'devoir': { p: 'dois dois doit devons devez doivent', f: 'devr', pp: 'dû', q: 'du' },
  'savoir': { p: 'sais sais sait savons savez savent', f: 'saur', pp: 'su', q: 'su', s: 'sache saches sache sachions sachiez sachent', im: 'sache sachons sachez', g: 'sachant' },
  'voir': { p: 'vois vois voit voyons voyez voient', f: 'verr', pp: 'vu', q: 'vi' },
  'prévoir': { p: 'prévois prévois prévoit prévoyons prévoyez prévoient', f: 'prévoir', pp: 'prévu', q: 'prévi' },
  'venir': { p: 'viens viens vient venons venez viennent', f: 'viendr', pp: 'venu', q: 'vin' },
  'falloir': { il: 1, p: 'faut', i: 'fall', f: 'faudr', pp: 'fallu', q: 'fallu', s: 'faille', im: '-', g: '-' },
  'pleuvoir': { il: 1, p: 'pleut', i: 'pleuv', f: 'pleuvr', pp: 'plu', q: 'plu', s: 'pleuve', im: '-', g: 'pleuvant' },
  'prendre': { p: 'prends prends prend prenons prenez prennent', f: 'prendr', pp: 'pris', q: 'pri' },
  'mettre': { p: 'mets mets met mettons mettez mettent', f: 'mettr', pp: 'mis', q: 'mi' },
  'battre': { p: 'bats bats bat battons battez battent', f: 'battr', pp: 'battu', q: 'batti' },
  'croire': { p: 'crois crois croit croyons croyez croient', f: 'croir', pp: 'cru', q: 'cru' },
  'partir': { p: 'pars pars part partons partez partent', f: 'partir', pp: 'parti', q: 'parti' },
  'dormir': { p: 'dors dors dort dormons dormez dorment', f: 'dormir', pp: 'dormi', q: 'dormi' },
  'servir': { p: 'sers sers sert servons servez servent', f: 'servir', pp: 'servi', q: 'servi' },
  'ouvrir': { p: 'ouvre ouvres ouvre ouvrons ouvrez ouvrent', f: 'ouvrir', pp: 'ouvert', q: 'ouvri' },
  'écrire': { p: 'écris écris écrit écrivons écrivez écrivent', f: 'écrir', pp: 'écrit', q: 'écrivi' },
  'lire': { p: 'lis lis lit lisons lisez lisent', f: 'lir', pp: 'lu', q: 'lu' },
  'rire': { p: 'ris ris rit rions riez rient', f: 'rir', pp: 'ri', q: 'ri' },
  'vivre': { p: 'vis vis vit vivons vivez vivent', f: 'vivr', pp: 'vécu', q: 'vécu' },
  'suivre': { p: 'suis suis suit suivons suivez suivent', f: 'suivr', pp: 'suivi', q: 'suivi' },
  'conduire': { p: 'conduis conduis conduit conduisons conduisez conduisent', f: 'conduir', pp: 'conduit', q: 'conduisi' },
  'connaître': { p: 'connais connais connaît connaissons connaissez connaissent', f: 'connaîtr', pp: 'connu', q: 'connu' },
  'naître': { p: 'nais nais naît naissons naissez naissent', f: 'naîtr', pp: 'né', q: 'naqui' },
  'mourir': { p: 'meurs meurs meurt mourons mourez meurent', f: 'mourr', pp: 'mort', q: 'mouru' },
  'courir': { p: 'cours cours court courons courez courent', f: 'courr', pp: 'couru', q: 'couru' },
  'recevoir': { p: 'reçois reçois reçoit recevons recevez reçoivent', f: 'recevr', pp: 'reçu', q: 'reçu' },
  'boire': { p: 'bois bois boit buvons buvez boivent', f: 'boir', pp: 'bu', q: 'bu' },
  'éteindre': { p: 'éteins éteins éteint éteignons éteignez éteignent', f: 'éteindr', pp: 'éteint', q: 'éteigni' },
  'plaire': { p: 'plais plais plaît plaisons plaisez plaisent', f: 'plair', pp: 'plu', q: 'plu' },
  'valoir': { p: 'vaux vaux vaut valons valez valent', f: 'vaudr', pp: 'valu', q: 'valu', s: 'vaille vailles vaille valions valiez vaillent' },
  'asseoir': { p: 'assieds assieds assied asseyons asseyez asseyent', f: 'assiér', pp: 'assis', q: 'assi' },
  'accueillir': { p: 'accueille accueilles accueille accueillons accueillez accueillent', f: 'accueiller', pp: 'accueilli', q: 'accueilli' },
  'résoudre': { p: 'résous résous résout résolvons résolvez résolvent', f: 'résoudr', pp: 'résolu', q: 'résolu' },
  'conclure': { p: 'conclus conclus conclut concluons concluez concluent', f: 'conclur', pp: 'conclu', q: 'conclu' },
  'fuir': { p: 'fuis fuis fuit fuyons fuyez fuient', f: 'fuir', pp: 'fui', q: 'fui' },
};
// Samengestelde werkwoorden: wat er in het basiswerkwoord vervangen wordt.
const SWAP = { tenir: ['v', 't'], obtenir: ['v', 'obt'], sortir: ['pa', 'so'], sentir: ['par', 'sen'], mentir: ['par', 'men'],
  offrir: ['ouv', 'off'], souffrir: ['ouv', 'souff'], paraître: ['conn', 'par'], disparaître: ['conn', 'dispar'],
  produire: ['cond', 'prod'], construire: ['cond', 'constr'], réduire: ['cond', 'réd'], traduire: ['cond', 'trad'], détruire: ['cond', 'détr'],
  inscrire: ['é', 'ins'], décrire: ['é', 'dé'], atteindre: ['éte', 'atte'], peindre: ['éte', 'pe'], craindre: ['éte', 'cra'], joindre: ['éte', 'jo'], rejoindre: ['éte', 'rejo'] };

const TENSES = [
  ['pres', 'Présent', 'Indicatif', 'nu, gewoonte: ik rijd'],
  ['pc', 'Passé composé', 'Indicatif', 'afgeronde handeling: ik heb gereden'],
  ['imp', 'Imparfait', 'Indicatif', 'beschrijving of gewoonte vroeger: ik reed'],
  ['pqp', 'Plus-que-parfait', 'Indicatif', 'vroeger dan het verleden: ik had gereden'],
  ['fp', 'Futur proche', 'Indicatif', 'binnenkort: ik ga rijden'],
  ['fut', 'Futur simple', 'Indicatif', 'toekomst: ik zal rijden'],
  ['fa', 'Futur antérieur', 'Indicatif', 'dan al voorbij: ik zal gereden hebben'],
  ['ps', 'Passé simple', 'Indicatif', 'verleden, vooral in boeken'],
  ['pa', 'Passé antérieur', 'Indicatif', 'vlak voor het passé simple, literair'],
  ['cond', 'Conditionnel présent', 'Conditionnel', 'beleefd of voorwaarde: ik zou rijden'],
  ['condp', 'Conditionnel passé', 'Conditionnel', 'ik zou gereden hebben'],
  ['subj', 'Subjonctif présent', 'Subjonctif', 'na “il faut que”, “je veux que”'],
  ['subjp', 'Subjonctif passé', 'Subjonctif', 'subjonctif, al afgerond'],
  ['subji', 'Subjonctif imparfait', 'Subjonctif', 'literair, zelden gesproken'],
  ['subjpq', 'Subjonctif plus-que-parfait', 'Subjonctif', 'literair, zelden gesproken'],
  ['ipr', 'Impératif présent', 'Impératif', 'bevel: rijd!'],
  ['ipa', 'Impératif passé', 'Impératif', 'zelden: heb dit gedaan tegen dan'],
  ['forms', 'Infinitif, participe, gérondif', 'Andere vormen', 'vormen zonder persoon'],
];
const PRON = ['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'];
const vowel = s => /^[aeiouyàâéèêëîïôûœh]/i.test(s);
const hat = q => q.endsWith('in') ? q.slice(0, -2) + 'în' : q.slice(0, -1) + { a: 'â', i: 'î', u: 'û' }[q.at(-1)];

// Geeft de enkelvoudige bouwstenen van een werkwoord.
function parts(inf, like) {
  let r = IRR[inf];
  if (!r && like) {
    const b = IRR[like], sw = SWAP[inf], pre = inf.slice(0, inf.length - like.length);
    const m = w => w === '-' ? w : sw ? w.replace(sw[0], sw[1]) : pre + w;
    r = {};
    for (const k in b) r[k] = String(b[k]).split(' ').map(m).join(' ');
  }
  if (!r && inf.endsWith('er')) {
    const w = inf.slice(0, -2);                       // stam in nous/vous
    let s = w, fs;                                    // stam voor stomme e, stam futur
    if (/^(r)?(appel|jet)$/.test(w)) s = w + w.at(-1);
    else if (/e[a-z]$/.test(w) && /(^|[^aeiouéè])e[bcdfghjklmnprstvz]$/.test(w)) s = w.slice(0, -2) + 'è' + w.at(-1);
    else if (/é([bcdfghjklmnpqrstvz]|gl)$/.test(w)) { s = w.replace(/é([^é]+)$/, 'è$1'); fs = w + 'er'; }
    else if (/[aou]y$/.test(w)) s = w.slice(0, -1) + 'i';
    if (w === 'envoy') fs = 'enverr';
    const n = /g$/.test(w) ? w + 'e' : /c$/.test(w) ? w.slice(0, -1) + 'ç' : w; // voor a/o
    r = { p: [s + 'e', s + 'es', s + 'e', n + 'ons', w + 'ez', s + 'ent'].join(' '), i: n, iw: w, f: fs || s + 'er', pp: w + 'é', q: n + 'a', qe: w };
  }
  if (!r && inf.endsWith('ir')) {
    const w = inf.slice(0, -2);
    r = { p: ['is', 'is', 'it', 'issons', 'issez', 'issent'].map(e => w + e).join(' '), f: inf, pp: w + 'i', q: w + 'i' };
  }
  if (!r) {
    const w = inf.slice(0, -2), t = /[dt]$/.test(w) ? '' : 't';
    r = { p: [w + 's', w + 's', w + t, w + 'ons', w + 'ez', w + 'ent'].join(' '), f: w + 'r', pp: w + 'u', q: w + 'i' };
  }
  return r;
}

function simple(inf, like) {
  const r = parts(inf, like), p = r.p.split(' '), il = !!r.il;
  const i = r.i || p[3].replace(/ons$/, ''), iw = r.iw || i, F = r.f, q = r.q, h = hat(q);
  const imp = [i + 'ais', i + 'ais', i + 'ait', iw + 'ions', iw + 'iez', i + 'aient'];
  const st = il ? '' : p[5].replace(/ent$/, '');
  const A = q.endsWith('a');
  const o = {
    pres: p, imp,
    fut: ['ai', 'as', 'a', 'ons', 'ez', 'ont'].map(e => F + e),
    cond: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'].map(e => F + e),
    ps: A ? [q + 'i', q + 's', q, h + 'mes', h + 'tes', (r.qe || q.slice(0, -1)) + 'èrent'] : [q + 's', q + 's', q + 't', h + 'mes', h + 'tes', q + 'rent'],
    subj: r.s ? r.s.split(' ') : [st + 'e', st + 'es', st + 'e', imp[3], imp[4], st + 'ent'],
    subji: [q + 'sse', q + 'sses', h + 't', q + 'ssions', q + 'ssiez', q + 'ssent'],
  };
  if (il) for (const k in o) o[k] = o[k].length === 1 ? [, , o[k][0]] : [, , o[k][2]];
  o.ipr = r.im === '-' ? null : r.im ? r.im.split(' ') : [/(es|vas)$/.test(p[1]) ? p[1].slice(0, -1) : p[1], p[3], p[4]];
  o.pp = r.pp;
  o.g = r.g === '-' ? null : r.g || i + 'ant';
  return o;
}

// Volledige vervoeging: { tijd: [[voornaamwoord, vorm], …] }
function conjugate(v) {
  const refl = /^(se |s')/.test(v.inf), base = v.inf.replace(/^(se |s')/, '');
  const b = simple(base, v.like), a = simple(v.etre ? 'être' : 'avoir');
  const pp = n => v.etre ? b.pp + (b.pp.endsWith('s') ? ['(e)', '(e)', '(e)', '(es)', '(e)(s)', '(es)'] : ['(e)', '(e)', '(e)', '(e)s', '(e)(s)', '(e)s'])[n] : b.pp;
  const RP = ['me', 'te', 'se', 'nous', 'vous', 'se'];
  const link = (w, f) => /^(je|me|te|se)$/.test(w) && vowel(f) ? w[0] + "'" + f : w + ' ' + f;
  const row = (que, n, f) => {
    const g = refl ? link(RP[n], f) : f;
    let pr = PRON[n];
    if (n === 0 && vowel(g)) pr = "j'";
    if (b.pres[0] === undefined && n === 2) pr = 'il';
    return [(que ? (/^i/.test(pr) ? "qu'" : 'que ') : '') + pr, g];
  };
  const six = (arr, que) => arr.map((f, n) => f && row(que, n, f)).filter(Boolean);
  const comp = (arr, que) => six(arr.map((f, n) => b.pres[n] !== undefined ? f + ' ' + pp(n) : undefined), que);
  const va = IRR.aller.p.split(' ');
  const o = {
    pres: six(b.pres), pc: comp(a.pres), imp: six(b.imp), pqp: comp(a.imp),
    fp: va.map((f, n) => b.pres[n] !== undefined && [b.pres[0] === undefined ? 'il' : PRON[n], f + ' ' + (refl ? link(RP[n], base) : base)]).filter(Boolean),
    fut: six(b.fut), fa: comp(a.fut), ps: six(b.ps), pa: comp(a.ps),
    cond: six(b.cond), condp: comp(a.cond),
    subj: six(b.subj, 1), subjp: comp(a.subj, 1), subji: six(b.subji, 1), subjpq: comp(a.subji, 1),
    ipr: b.ipr ? b.ipr.map((f, n) => ['(' + ['tu', 'nous', 'vous'][n] + ')', refl ? f + '-' + ['toi', 'nous', 'vous'][n] : f]) : [],
    ipa: b.ipr && !refl ? a.ipr.map((f, n) => ['(' + ['tu', 'nous', 'vous'][n] + ')', f + ' ' + pp([1, 3, 4][n])]) : [],
  };
  const aux = v.etre ? 'être' : 'avoir', auxg = v.etre ? 'étant' : 'ayant', P = v.etre ? b.pp + '(e)(s)' : b.pp;
  const S = f => refl ? link('se', f) : f;
  o.forms = [['infinitif présent', v.inf], ['infinitif passé', S(aux) + ' ' + P], ['participe passé', v.etre ? b.pp + '(e)(s)' : b.pp]];
  if (b.g) o.forms.push(['participe présent', S(b.g)], ['gérondif', 'en ' + S(b.g)], ['participe composé', S(auxg) + ' ' + P]);
  return o;
}
