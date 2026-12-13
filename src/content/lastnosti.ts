import { qa, type Journey, type QA } from '../core/types';

// Source: zapiski/05-lastnosti-snovi.md, zapiski/06-nevarne-snovi.md, zapiski/08-preverjanja-znanja.md

const snovne: QA[] = [
  qa('Kaj pove gostota snovi?', 'Kolikšno maso ima dana prostornina', 'Kolikšno prostornino ima dano telo', 'Kako se snov upira praskanju', 'Kako dobro snov prevaja toploto'),
  qa('Ali je gostota odvisna od količine snovi?', 'Ne, odvisna je od vrste snovi', 'Da, večji kos ima večjo gostoto', 'Da, manjši kos ima večjo gostoto', 'Da, odvisna je od mase kosa'),
  qa('Delci v snovi so bolj narazen. Kakšna je gostota?', 'Manjša', 'Večja', 'Enaka'),
  qa('Zakaj led plava na vodi?', 'Ker ima manjšo gostoto kot voda', 'Ker ima večjo gostoto kot voda', 'Ker ima manjšo maso kot voda', 'Ker je trši od tekoče vode'),
  qa('Pri kateri temperaturi ima voda največjo gostoto?', 'Pri 4 °C', 'Pri 0 °C', 'Pri 100 °C', 'Pri 21 °C'),
  qa('Kaj je toplotna prevodnost?', 'Kako dobro snov prevaja toploto', 'Kako dobro snov prevaja tok', 'Kako hitro se snov stali', 'Koliko toplote snov odda soncu'),
  qa('Snov, skozi katero električni tok ne teče, je …', 'Izolator', 'Prevodnik', 'Magnet', 'Zmes'),
  qa('Katera kovina ima magnetne lastnosti?', 'Železo', 'Baker', 'Aluminij', 'Zlato'),
  qa('Zakaj se igla v kompasu obrne?', 'Nanjo vpliva magnetno polje Zemlje', 'Nanjo vpliva privlačnost Sonca', 'Nanjo vpliva veter v ozračju', 'Nanjo vpliva toplota Zemlje'),
  qa('Od česa so odvisne lastnosti snovi?', 'Od vrste delcev in agregatnega stanja', 'Od velikosti in oblike predmeta', 'Od mase in prostornine predmeta', 'Od barve in količine snovi'),
  qa('V čisti snovi so delci …', 'Vsi enaki', 'Različni med seboj', 'Vsaj treh vrst', 'Vedno nepremični'),
];

const nevarne: QA[] = [
  qa('Kako imenujemo znake za nevarne snovi?', 'Piktogrami', 'Diagrami', 'Hologrami', 'Kartogrami'),
  qa('Koliko je oznak za nevarne snovi?', '9', '6', '7', '12'),
  qa('Kakšne so oznake za nevarne snovi?', 'Rdeč romb s črno sličico', 'Rumen krog s črno sličico', 'Moder kvadrat z belo sličico', 'Zelen trikotnik z belo sličico'),
  qa('Kaj naredimo z neznano nevarno snovjo, ki je ne potrebujemo več?', 'Ne damo je med komunalne odpadke', 'Damo jo v koš za mešane odpadke', 'Damo jo med odpadno embalažo', 'Damo jo med biološke odpadke'),
  qa('Katera zaščita je primerna pri delu z nevarnimi snovmi?', 'Rokavice, očala in halja', 'Kapa, šal in sončna očala', 'Copati, predpasnik in kapa', 'Kratke hlače in majica'),
  qa('Katera od teh je nevarna snov v domačem okolju?', 'Barve in laki', 'Kuhinjska sol', 'Pitna voda', 'Sladkor'),
  qa('Kaj od naštetega sodi med nevarne odpadke?', 'Akumulatorji in baterije', 'Časopisi in zvezki', 'Olupki sadja in zelenjave', 'Stekleni kozarci'),
  qa('Kdaj lahko eksplozivna snov eksplodira?', 'Ob udarcu ali visoki temperaturi', 'Ob stiku z mrzlo pitno vodo', 'Ko jo shranimo v temen prostor', 'Ko jo pravilno označimo'),
];

// Boss only: utrjevanje iz zvezka in preverjanja.
const zmajeva: QA[] = [
  qa('Zakaj vodni organizmi pozimi preživijo pod ledom?', 'Voda zmrzne na površini, pri dnu pa ne', 'Voda zmrzne pri dnu, na površini pa ne', 'Led potone in ogreje vodo pri dnu', 'Led prepušča toploto iz zraka v vodo'),
  qa('Zakaj je gostota ledu manjša od gostote vode?', 'Delci so v ledu bolj narazen', 'Delci so v ledu bolj skupaj', 'Delci so v ledu manjši', 'Delcev v ledu ni več'),
  qa('Zakaj juho serviramo v keramični skledi?', 'Keramika je boljši izolator od kovine', 'Keramika bolje prevaja toploto', 'Keramika ima magnetne lastnosti', 'Keramika prevaja električni tok'),
  qa('Železen žebelj ovijemo z žico, po kateri teče tok. Kaj se zgodi?', 'Žebelj postane magnet', 'Žebelj postane izolator', 'Žebelj izgubi gostoto', 'Žebelj se raztopi'),
  qa('Kaj velja za majhen in velik kos čistega zlata?', 'Imata enako gostoto', 'Imata enako maso', 'Imata enako prostornino', 'Večji ima večjo gostoto'),
  qa('Kaj pomeni, da je snov topna v vodi?', 'V vodi jo lahko raztopimo', 'Na vodi vedno plava', 'V vodi vedno potone', 'V vodi se vedno stali'),
  qa('Zakaj je stiropor primeren za izolacijo hiš?', 'Je lahek in slabo prevaja toploto', 'Je težek in dobro prevaja toploto', 'Je magneten in prevaja tok', 'Je trd in ima veliko gostoto'),
  qa('Katera lastnost gume je pomembna pri avtu?', 'Prožnost', 'Topnost', 'Magnetnost', 'Prevodnost'),
  qa('Kako moramo shranjevati nevarne snovi?', 'Pravilno označene in shranjene', 'V praznih steklenicah od soka', 'Brez oznak na kuhinjski polici', 'V odprtih posodah na soncu'),
];

const p = (ime: string) => `pikto-${ime}`;

export const lastnosti: Journey = {
  id: 'lastnosti',
  title: 'Lastnosti in nevarne snovi',
  icon: '⚗️',
  blurb: 'Gostota, prevodnost, magneti in piktogrami',
  theme: { bg: 0xf3e3ff, ink: '#3b2a4a', dark: false, accent: 0xb07cff },
  stages: [
    {
      scene: 'Match', icon: '🔎', label: 'Lastnosti snovi',
      data: {
        title: 'Lastnosti snovi',
        perRound: 3,
        pairs: [
          { a: 'Topnost', b: 'Snov lahko raztopimo v vodi' },
          { a: 'Gostota', b: 'Razmerje med maso in prostornino' },
          { a: 'Trdota', b: 'Snov se upira praskanju' },
          { a: 'Električna prevodnost', b: 'Snov prevaja električni tok' },
          { a: 'Magnetne lastnosti', b: 'Magnet privlači snov' },
          { a: 'Toplotna prevodnost', b: 'Kako dobro snov prevaja toploto' },
        ],
      },
      recap: [
        'Lastnosti snovi: topnost, gostota, trdota, prevodnost, magnetne lastnosti, agregatno stanje.',
        'Gostota pove, kolikšno maso ima dana prostornina snovi.',
      ],
    },
    {
      scene: 'Sorter', icon: '🧪', label: 'Čista snov ali zmes?',
      data: {
        title: 'Čista snov ali zmes?',
        bins: [
          { label: 'Čista snov', emoji: '💎', color: 0xcdeeff },
          { label: 'Zmes', emoji: '🥣', color: 0xffe9b8 },
        ],
        items: [
          { text: 'Destilirana voda', emoji: '💧', bin: 0 },
          { text: 'Čisti sladkor', emoji: '🍬', bin: 0 },
          { text: 'Baker', emoji: '🪙', bin: 0 },
          { text: 'Kisik', emoji: '🫧', bin: 0 },
          { text: 'Zrak', emoji: '🌬️', bin: 1 },
          { text: 'Morska voda', emoji: '🌊', bin: 1 },
          { text: 'Granit', emoji: '🪨', bin: 1 },
        ],
      },
      recap: [
        'Čiste snovi: destilirana voda, čisti sladkor, baker, posamezni plini.',
        'Zmesi (dve ali več snovi): zrak, morska voda, granit.',
      ],
    },
    {
      scene: 'Sorter', icon: '🥄', label: 'Se raztopi v vodi?',
      data: {
        title: 'Topnost v vodi',
        bins: [
          { label: 'Topno v vodi', emoji: '🥛', color: 0xcdeeff },
          { label: 'Ni topno', emoji: '⏬', color: 0xffd9a8 },
        ],
        items: [
          { text: 'Sol', emoji: '🧂', bin: 0 },
          { text: 'Sladkor', emoji: '🍬', bin: 0 },
          { text: 'Kis', emoji: '🍶', bin: 0 },
          { text: 'Železo', emoji: '🔩', bin: 1 },
          { text: 'Olje', emoji: '🫒', bin: 1 },
          { text: 'Mivka', emoji: '🏖️', bin: 1 },
          { text: 'Vata', emoji: '☁️', bin: 1 },
        ],
      },
      recap: [
        'V vodi se raztopijo: sol, sladkor, kis.',
        'Ne raztopijo se: železo, olje, mivka, vata.',
      ],
    },
    {
      scene: 'Sequence', icon: '🍯', label: 'Stolp gostote',
      data: {
        title: 'Stolp gostote: od zgoraj navzdol',
        startLabel: 'zgoraj (najmanjša gostota)',
        endLabel: 'spodaj (največja gostota)',
        items: [
          { text: 'Alkohol', emoji: '🧴' },
          { text: 'Olje', emoji: '🫒' },
          { text: 'Voda', emoji: '💧' },
          { text: 'Med', emoji: '🍯' },
        ],
      },
      recap: [
        'Kapljevine z manjšo gostoto plavajo na tistih z večjo: alkohol, olje, voda, med.',
        'Led plava na vodi, ker ima manjšo gostoto. Voda je najgostejša pri 4 °C.',
      ],
    },
    {
      scene: 'Sorter', icon: '⚡', label: 'Prevodnik ali izolator?',
      data: {
        title: 'Ali prevaja električni tok?',
        bins: [
          { label: 'Prevodnik', emoji: '⚡', color: 0xfff0a8 },
          { label: 'Izolator', emoji: '🛡️', color: 0xd9d6ff },
        ],
        items: [
          { text: 'Železen žebelj', emoji: '🔩', bin: 0 },
          { text: 'Bakrena žica', emoji: '🔌', bin: 0 },
          { text: 'Kovinska žlica', emoji: '🥄', bin: 0 },
          { text: 'Les', emoji: '🪵', bin: 1 },
          { text: 'Plastika', emoji: '🧴', bin: 1 },
          { text: 'Papir', emoji: '📄', bin: 1 },
          { text: 'Stiropor', emoji: '📦', bin: 1 },
          { text: 'Slama', emoji: '🌾', bin: 1 },
        ],
      },
      recap: [
        'Prevodniki prevajajo električni tok, npr. kovine.',
        'Izolatorji ga ne prevajajo: les, plastika, papir, stiropor, slama.',
      ],
    },
    {
      scene: 'Catch', icon: '🧲', label: 'Gostota in prevodnost',
      data: { title: 'Lastnosti snovi', questions: snovne, count: 9 },
      recap: [
        'Gostota ni odvisna od količine snovi. Bolj narazen so delci, manjša je.',
        'Toplotna prevodnost pove, kako dobro snov prevaja toploto.',
        'Nekatere kovine (npr. železo) imajo magnetne lastnosti.',
      ],
    },
    {
      scene: 'Match', icon: '☠️', label: 'Piktogrami',
      data: {
        title: 'Oznake za nevarne snovi',
        perRound: 4,
        pairs: [
          { a: '', ia: p('eksplozivno'), b: 'Eksplozivna snov' },
          { a: '', ia: p('vnetljivo'), b: 'Vnetljiva snov' },
          { a: '', ia: p('oksidativno'), b: 'Oksidativna snov' },
          { a: '', ia: p('jedko'), b: 'Jedka snov' },
          { a: '', ia: p('plin'), b: 'Plin v jeklenki' },
          { a: '', ia: p('okolje'), b: 'Nevarno za okolje' },
          { a: '', ia: p('organizem'), b: 'Različni škodljivi vplivi na organizem' },
          { a: '', ia: p('strupeno'), b: 'Strupena snov' },
        ],
      },
      recap: [
        'Znaki za nevarnost so piktogrami: rdeč romb s črno sličico. Vseh je 9.',
        'Plamen: vnetljivo. Plamen nad krogom: oksidativno. Lobanja: strupeno.',
      ],
    },
    {
      scene: 'Sorter', icon: '🧤', label: 'Varno ravnanje',
      data: {
        title: 'Kako ravnamo z nevarnimi snovmi?',
        bins: [
          { label: 'Pravilno', emoji: '✅', color: 0xb9f3d3 },
          { label: 'Narobe', emoji: '⛔', color: 0xffc9c9 },
        ],
        items: [
          { text: 'Nadenem si zaščitne rokavice', emoji: '🧤', bin: 0 },
          { text: 'Nosim zaščitna očala', emoji: '🥽', bin: 0 },
          { text: 'Posodo označim z znakom za nevarnost', emoji: '🏷️', bin: 0 },
          { text: 'Ob nesreči pokličem pomoč', emoji: '🆘', bin: 0 },
          { text: 'Neznano snov vržem med komunalne odpadke', emoji: '🗑️', bin: 1 },
          { text: 'Nevarno snov zlijem v naravo', emoji: '🌳', bin: 1 },
          { text: 'Shranim snov v posodo brez oznake', emoji: '🫙', bin: 1 },
        ],
      },
      recap: [
        'Nevarne snovi morajo biti pravilno označene in shranjene.',
        'Uporabljamo rokavice, očala, masko, haljo. Ne odlagamo jih med komunalne odpadke.',
      ],
    },
    {
      scene: 'Catch', icon: '🧯', label: 'Nevarne snovi',
      data: { title: 'Nevarne snovi', questions: nevarne, count: 7 },
      recap: [
        'Doma so nevarni: barve in laki, goriva in topila, škropiva, čistila, baterije, zdravila.',
        'Nevarnih snovi nikoli ne damo v posodo za komunalne odpadke.',
      ],
    },
    {
      scene: 'Boss', icon: '🐲', label: 'Boss: Strupeni zmaj',
      data: { title: 'Končni boj: lastnosti snovi', boss: { emoji: '🐲', name: 'Strupeni zmaj' }, questions: [...zmajeva, snovne[1], snovne[5], nevarne[0], nevarne[4]], count: 10 },
      recap: [
        'Led plava in ščiti življenje pod seboj.',
        'Kovine prevajajo, les in stiropor izolirata.',
        'Pred uporabo snovi preberi oznake.',
      ],
    },
  ],
};
