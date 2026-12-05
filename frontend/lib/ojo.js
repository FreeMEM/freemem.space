/**
 * El ojo de FreeMEM en píxeles, al estilo de los sprites que pinta una terminal
 * junto al fastfetch. Sale de un ojo pintado al óleo, reducido a 48 × 36
 * con 23 colores.
 *
 * OJO = { ancho, alto, pixeles: [{ x, y, c }] }. TIRAS une los píxeles seguidos
 * del mismo color en una sola tira, para que el SVG pese poco.
 */

const PALETA = {
  a: '#231108',
  b: '#2f160a',
  c: '#512913',
  d: '#5f311c',
  e: '#6f3317',
  f: '#754120',
  g: '#764629',
  h: '#775845',
  i: '#884826',
  j: '#893919',
  k: '#934d27',
  l: '#945430',
  m: '#98694d',
  n: '#9c623b',
  o: '#a45633',
  p: '#a76a46',
  q: '#b07552',
  r: '#b5815a',
  s: '#b8896c',
  t: '#c37a5c',
  u: '#c5865b',
  v: '#c78f70',
  w: '#cd9f88',
}

const MAPA = [
  'qqqqqqqqqqqqqqpppnnnlliillllnnnnnllllllnnppppppp',
  'qqqqqqqqppqqpppnliggdddddfffffgglnnnnnnpnnpppppp',
  'qqqqqpppppnnnlgffddccbbbbbbbbbbbccflnnppppnpppqq',
  'qqppppppnllgfdccbbbbaaabbbbbbbbbbbbccgnpqqpppppq',
  'qppnnnnlggdccbbaaaaaaaaaabbbbbbbbbbbbbcfnqqqpppp',
  'pppnnnigfcbaaaaaaaaaaabbbbbcccccddddcccbcgnqqppp',
  'ppnnlggdcbaaaaaaaabbbbbbcccddefgiiiigffedcdgpppp',
  'pnllgdcbaaaaaaaabbccccccdfgillnnnmpppnlkgffdlpqp',
  'nlfdcbbaaaaaaabccccddefgilllnnnnpppqqqppnnlllnpp',
  'lfdbbbbaaaaabbccddefiiillllnnnnnnppppqqqqpppnnpp',
  'iecbbaaaaabbccddefiikklkkkkllllnnnnpppqqqqqqqppp',
  'idcbbaaaabcddeeeefiiiiikkkikklllnnnppppqqqqqqqpp',
  'fcbbbaabbceeeeeeeeeeejiiiiiiiiikllnnpppqqqqqqqqp',
  'fcbbbabbcefeeeedcdeeeeeeeeejiiiiiillnnpppqqqqqqq',
  'ecbbbbcdfiieeedcccccccccccccceejiikkklnpppqqqqqq',
  'ebbbcdfiiijeeecccdflnqqqqqpngccceiikkkllnpqqqqqq',
  'iccdflkkkieeeddeinpqtuvvvsvvvsqldceikkkklnpqqqqq',
  'ligillkkieeeedfnqqqtttvvvqwwvvvtpieeiikkilnpqqqq',
  'nnnnookkjeedeipqqqpqttvuqmsswwsvtpokiiiiiilnpqqq',
  'ppppokkjjeeeipqqpqpgpgdcbbbbcdgppppookiiiiiilnpq',
  'qqqpokijjeeeoooolidbbbbbaabbbaabbdikooliiiffilnn',
  'ruuqolkkjeejkokfcbccdcbbbbbhgcbabccbcefiiifefgii',
  'uuutpooojejjjjdcdggddbbccbabaabbbcgdbbdeeeeeeeef',
  'vuuuqnoojjjjjcbdgmmggbbccbaaaabbbclgcceffeeeeeef',
  'vvuuqppokkjjdbdgmqqmmcbeebbbbbcbbgmldgiiffeeedef',
  'vvvuuqqpokjdccgmqssssgbejeccccebcmhdfiinmlifeeeg',
  'vuvvvvsqojeccdlprsvwwsgcejjjjjccggfekkknqqmligil',
  'vuuvvvspojdeijlprssvwwsmcceeecdgffikkknqqqqpnnnq',
  'uuuursqokkjjijkpqssvwwwwsmhggmmmnokkklptsssqqqqr',
  'uuurrqnllliedeioqrvwwwwwwwwsmhmnookkinqsvsssstss',
  'rrqqppnlnpnkeefilmrrssssqmhgglooookklqrsvsvvvsss',
  'qqqpppnnppnliijedigiglllgillkloookklqrsvvvwwvvvs',
  'qppppqqqrqplijjjjiiiiiiifiijikikknnqrsvvvwwwwwww',
  'qqppqqrsssqpifjjjjjjjijeeeeejjiinqrssvvwwwwwwwww',
  'qqqqqqrssvvspieeeeeeeeeddeeeeilmqsvvvvwwwwwwwwww',
  'qqqqqqqqrsvvvqnfeeeeeeeeeefiinqsvvvvwwwwwwwwwwww',
]

export const OJO = {
  ancho: MAPA[0].length,
  alto: MAPA.length,
  pixeles: MAPA.flatMap((fila, y) => [...fila].map((k, x) => ({ x, y, c: PALETA[k] })).filter(p => p.c)),
}

/** Las tiras [x, y, largo, color] de cada fila */
export const TIRAS = MAPA.flatMap((fila, y) => {
  const tiras = []
  for (let x = 0; x < fila.length; ) {
    let fin = x
    while (fin + 1 < fila.length && fila[fin + 1] === fila[x]) fin++
    if (PALETA[fila[x]]) tiras.push([x, y, fin - x + 1, PALETA[fila[x]]])
    x = fin + 1
  }
  return tiras
})
