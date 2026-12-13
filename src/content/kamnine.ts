import { qa, type Journey, type QA } from '../core/types';

// Source: zapiski/07-kamnine-in-minerali.md, zapiski/08-preverjanja-znanja.md

const kamnine: QA[] = [
  qa('Kaj so kamnine?', 'Naravni skupki zrn več mineralov', 'Čiste snovi iz enega samega kristala', 'Ostanki nekoč živečih bitij', 'Strjene kapljice vode v tleh'),
  qa('V kakšni obliki najdemo minerale?', 'V obliki kristalov', 'V obliki vlaken', 'V obliki celic', 'V obliki kapljic'),
  qa('Kako se imenuje nauk o Zemljinih kamninah?', 'Geologija', 'Biologija', 'Geografija', 'Ekologija'),
  qa('Kako nastanejo magmatske kamnine?', 'Z ohlajanjem magme', 'S povezovanjem usedlin', 'S preobrazbo ob tlaku', 'S preperevanjem skal'),
  qa('Kako nastanejo sedimentne kamnine?', 'S povezovanjem usedlin', 'Z ohlajanjem magme', 'S taljenjem v plašču', 'Z ohlajanjem lave'),
  qa('Kaj spremeni kamnine v metamorfne?', 'Povišan tlak in temperatura', 'Veter, voda in ledeniki', 'Padavine in zmrzovanje', 'Hitro ohlajanje lave'),
  qa('Kje pogosto najdemo fosile?', 'V sedimentnih kamninah', 'V magmatskih kamninah', 'V vulkanskem steklu', 'V kristalih kremena'),
  qa('Kaj nastane pri hitrem ohlajanju lave?', 'Vulkansko steklo (obsidian)', 'Preobražena kamnina (marmor)', 'Usedlinska kamnina (apnenec)', 'Globočnina s kristali (granit)'),
  qa('Kateri mineral prevladuje v apnencu?', 'Kalcit', 'Kremen', 'Sadra', 'Pirit'),
  qa('S čim prepoznamo apnenec?', 'S klorovodikovo kislino', 'Z destilirano vodo', 'Z močnim magnetom', 'S kompasom'),
  qa('Kako imenujemo prozorne kristale kremena?', 'Kamena strela', 'Vulkansko steklo', 'Lehnjak', 'Tuf'),
  qa('Za kaj je kremen pomembna surovina?', 'Za proizvodnjo stekla', 'Za pridobivanje aluminija', 'Za izdelavo plastike', 'Za pridobivanje soli'),
];

const povrsje: QA[] = [
  qa('Katere so plasti Zemlje?', 'Jedro, plašč in skorja', 'Jedro, magma in prst', 'Plašč, prst in ozračje', 'Skorja, lava in voda'),
  qa('Kje najdemo kamnine?', 'V zemeljski skorji', 'V Zemljinem jedru', 'V ozračju', 'Samo na morskem dnu'),
  qa('Kje je vulkansko delovanje živahno?', 'Na stiku oceanskih in celinskih plošč', 'Na sredini starih celinskih plošč', 'V nižavjih z debelo plastjo prsti', 'V jezerih z veliko usedlinami'),
  qa('Katere kamnine prevladujejo v Sloveniji?', 'Sedimentne', 'Magmatske', 'Metamorfne'),
  qa('Katera kamnina je v Sloveniji najpogostejša?', 'Apnenec', 'Granit', 'Marmor', 'Bazalt'),
  qa('Kje v Sloveniji so magmatske in metamorfne kamnine pogostejše?', 'Na Pohorju', 'Na Krasu', 'Ob morju', 'V Prekmurju'),
  qa('Kaj je prst?', 'Vrhnji del skorje iz preperelih kamnin', 'Strjena magma na dnu vulkana', 'Spodnji del plašča iz raztaljenih kamnin', 'Usedlina soli na morskem dnu'),
  qa('Kaj povzroči kemijsko preperevanje?', 'Kisel dež', 'Korenine rastlin', 'Zmrznjena voda', 'Močan veter'),
  qa('Kaj povzroči biološko preperevanje?', 'Rastline', 'Kisel dež', 'Zmrzovanje', 'Ledeniki'),
  qa('Kaj se dolgoročno zgodi, če posekajo obsežen gozd?', 'Voda in veter odnašata zemljo', 'Zemlja postane bolj rodovitna', 'Kamnine nehajo preperevati', 'Nastane več nove prsti'),
  qa('Kaj je v semenu?', 'Kalček, mlada rastlinica', 'Plod z mladim cvetom', 'Cvetni prah za opraševanje', 'Kos prsti z mineralnimi snovmi'),
  qa('Kaj ima razvit kalček?', 'Lističe, stebelce in koreninico', 'Cvetove, plodove in semena', 'Lubje, veje in široko krošnjo', 'Samo tanko semensko lupino'),
];

// Boss only: trdota, minerali, uporaba.
const golemova: QA[] = [
  qa('Kakšna je razlika med mineralom in kamnino?', 'Mineral je čista snov, kamnina zmes', 'Mineral je zmes, kamnina čista snov', 'Mineral je živ, kamnina neživa', 'Mineral je usedlina, kamnina kristal'),
  qa('Kaj pove Mohsova lestvica?', 'Trdoto mineralov', 'Gostoto mineralov', 'Starost mineralov', 'Barvo mineralov'),
  qa('Kateri mineral je najtrši?', 'Diamant', 'Korund', 'Topaz', 'Kremen'),
  qa('Kateri mineral je najmehkejši?', 'Lojevec', 'Sadra', 'Kalcit', 'Fluorit'),
  qa('Kaj na mehkejši kamnini naredi trša kamnina?', 'Razo', 'Sled', 'Usedlino', 'Kristal'),
  qa('Po čem ločimo sled od raze?', 'Sled lahko izbrišemo, raze pa ne', 'Razo lahko izbrišemo, sledi pa ne', 'V sledi se noht zatakne, v razi ne', 'Sled je vedno globlja od raze'),
  qa('Katera kamnina nastane iz vulkanskega pepela?', 'Tuf', 'Lehnjak', 'Breča', 'Gnajs'),
  qa('Katera kamnina se izloča na vodnih rastlinah?', 'Lehnjak', 'Tuf', 'Skrilavec', 'Bazalt'),
  qa('Kaj pomeni metamorfoza kamnin?', 'Preobrazbo', 'Preperevanje', 'Usedanje', 'Taljenje'),
];

export const kamnineSvet: Journey = {
  id: 'kamnine',
  title: 'Kamnine, minerali in prst',
  icon: '🪨',
  blurb: 'Kamninski krog, Mohsova lestvica in prst',
  theme: { bg: 0xf1e0c8, ink: '#3b2a1a', dark: false, accent: 0xc98a4b },
  stages: [
    {
      scene: 'Match', icon: '📖', label: 'Pojmi',
      data: {
        title: 'Kamnine in minerali: pojmi',
        perRound: 3,
        pairs: [
          { a: 'Kamnina', b: 'Skupek zrn več mineralov' },
          { a: 'Mineral', b: 'Čista snov, pogosto v kristalih' },
          { a: 'Geologija', b: 'Nauk o Zemljinih kamninah' },
          { a: 'Metamorfoza', b: 'Preobrazba kamnin' },
          { a: 'Kamena strela', b: 'Prozorni kristali kremena' },
          { a: 'Prst', b: 'Vrhnji del skorje iz preperelih kamnin' },
        ],
      },
      recap: [
        'Kamnine so naravni skupki zrn več mineralov; najdemo jih v zemeljski skorji.',
        'Minerale najdemo v obliki kristalov. Nauk o kamninah je geologija.',
      ],
    },
    {
      scene: 'Sorter', icon: '🗂️', label: 'Tri vrste kamnin',
      data: {
        title: 'Vrste kamnin',
        bins: [
          { label: 'Magmatske', emoji: '🌋', color: 0xffc9a8 },
          { label: 'Sedimentne', emoji: '🏖️', color: 0xffe9b8 },
          { label: 'Metamorfne', emoji: '♨️', color: 0xd9d6ff },
        ],
        items: [
          { text: 'Granit', bin: 0 },
          { text: 'Bazalt', bin: 0 },
          { text: 'Tonalit', bin: 0 },
          { text: 'Apnenec', bin: 1 },
          { text: 'Peščenjak', bin: 1 },
          { text: 'Breča', bin: 1 },
          { text: 'Konglomerat', bin: 1 },
          { text: 'Glinavec', bin: 1 },
          { text: 'Marmor', bin: 2 },
          { text: 'Skrilavec', bin: 2 },
          { text: 'Gnajs', bin: 2 },
        ],
      },
      recap: [
        'Magmatske (iz magme): bazalt, granit, tonalit.',
        'Sedimentne (iz usedlin): breča, konglomerat, peščenjak, glinavec, apnenec.',
        'Metamorfne (preobražene): marmor, skrilavec, gnajs.',
      ],
    },
    {
      scene: 'Sorter', icon: '🌋', label: 'Predornine in globočnine',
      data: {
        title: 'Predornina ali globočnina?',
        bins: [
          { label: 'Predornine', emoji: '🌋', color: 0xffc9a8 },
          { label: 'Globočnine', emoji: '⛰️', color: 0xd9c4a8 },
        ],
        items: [
          { text: 'Bazalt', bin: 0 },
          { text: 'Magma prodre na površje', emoji: '🌋', bin: 0 },
          { text: 'Granit', bin: 1 },
          { text: 'Tonalit', bin: 1 },
          { text: 'Magma se strdi v notranjosti skorje', emoji: '⛰️', bin: 1 },
          { text: 'Zelo trdne, z vidnimi kristali', emoji: '💎', bin: 1 },
        ],
      },
      recap: [
        'Predornine nastanejo iz magme, ki prodre na površje (bazalt).',
        'Globočnine se strdijo v skorji; so zelo trdne, z vidnimi kristali (granit, tonalit).',
      ],
    },
    {
      scene: 'Sequence', icon: '🔁', label: 'Kamninski krog',
      data: {
        title: 'Kamninski krog',
        startLabel: 'začni s preperevanjem',
        items: [
          { text: 'Kamnine na površju preperevajo', emoji: '🌧️' },
          { text: 'Veter in voda odnašata delce', emoji: '🌬️' },
          { text: 'Nastanejo sedimentne kamnine', emoji: '🏖️' },
          { text: 'Pogreznejo se in preobrazijo', emoji: '⬇️' },
          { text: 'Ob magmi se stalijo', emoji: '🔥' },
          { text: 'Vulkan: magmatske kamnine', emoji: '🌋' },
        ],
      },
      recap: [
        'Preperevanje → odlaganje → sedimentne → (tlak, temperatura) metamorfne.',
        'Metamorfne se stalijo v magmo; z izbruhi nastanejo magmatske in krog se ponovi.',
      ],
    },
    {
      scene: 'Sequence', icon: '💎', label: 'Mohsova lestvica',
      data: {
        title: 'Mohsova trdotna lestvica',
        startLabel: 'najmehkejši',
        endLabel: 'najtrši',
        items: ['Lojevec', 'Sadra', 'Kalcit', 'Fluorit', 'Apatit', 'Ortoklaz', 'Kremen', 'Topaz', 'Korund', 'Diamant'].map((text) => ({ text })),
      },
      recap: [
        '1 lojevec, 2 sadra, 3 kalcit, 4 fluorit, 5 apatit,',
        '6 ortoklaz, 7 kremen, 8 topaz, 9 korund, 10 diamant.',
      ],
    },
    {
      scene: 'Catch', icon: '🔨', label: 'Kamnine',
      data: { title: 'Kamnine in minerali', questions: kamnine, count: 10 },
      recap: [
        'Magmatske: z ohlajanjem magme. Sedimentne: iz usedlin. Metamorfne: tlak in temperatura.',
        'Apnenec vsebuje kalcit; kremen je surovina za steklo.',
      ],
    },
    {
      scene: 'Catch', icon: '🌱', label: 'Površje in prst',
      data: { title: 'Zemlja, Slovenija in prst', questions: povrsje, count: 10 },
      recap: [
        'Plasti Zemlje: jedro, plašč, skorja. V Sloveniji je največ apnenca.',
        'Prst nastaja s preperevanjem kamnin: biološkim, kemijskim in fizikalnim.',
      ],
    },
    {
      scene: 'Boss', icon: '🗿', label: 'Boss: Kamniti golem',
      data: { title: 'Končni boj: kamnine', boss: { emoji: '🗿', name: 'Kamniti golem' }, questions: [...golemova, kamnine[5], kamnine[6], povrsje[3]], count: 10 },
      recap: [
        'Kamnine nastajajo in se spreminjajo v kamninskem krogu.',
        'Trdoto primerjamo z razenjem: Mohsova lestvica od 1 do 10.',
      ],
    },
  ],
};
