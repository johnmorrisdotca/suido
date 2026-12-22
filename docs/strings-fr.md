# Suido's words, in English and French

Made from `src/strings.ts` by `pnpm docs:make`; a test fails if the two differ, so this list is never out of date.

**The French has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name. `{name}` and the other braces are filled in when shown. A line
with `One` at the end of its name is the singular, said in English when the count is 1.

| Name | English | French |
| --- | --- | --- |
| `board` | Suido board, {width} by {height} | Grille Suido de {width} sur {height} |
| `restart` | Start over | Recommencer |
| `hint` | Hint | Indice |
| `turningClockwise` | Turning ↻ clockwise | Rotation horaire ↻ |
| `turningAnticlockwise` | Turning ↺ anticlockwise | Rotation antihoraire ↺ |
| `progressNetwork` | The water reaches {wet} of {of} pieces | Pièces atteintes par l'eau : {wet} sur {of} |
| `progressDrains` | The water reaches {wet} of {of} drains | Drains atteints par l'eau : {wet} sur {of} |
| `progressPath` | The water has run through {wet} pieces | L'eau a traversé {wet} pièces |
| `progressPathNone` | The water has not left the inlet | L'eau n'a pas quitté l'entrée |
| `leaks` | {n} open ends | {n} bouts ouverts |
| `leaksNone` | no leaks | aucune fuite |
| `solved` | Solved in {n} turns. Every pipe is joined and nothing is left open. | Résolu en {n} coups. Tous les tuyaux sont raccordés et rien n'est laissé ouvert. |
| `solvedDrains` | Solved in {n} turns. The water reaches every drain and nothing is left open. | Résolu en {n} coups. L'eau atteint chaque drain et rien n'est laissé ouvert. |
| `solvedPath` | Solved in {n} turns. The water runs from the inlet to the outlet in one path. | Résolu en {n} coups. L'eau coule de l'entrée à la sortie en un seul chemin. |
| `solvedBefore` | Solved before: the answer is shown. Start over to play it again. | Déjà résolu : la solution est affichée. Recommencez pour la rejouer. |
| `turns` | {n} turns | Coups : {n} |
| `par` | par {n} | Objectif : {n} |
| `hints` | {n} hints | Indices : {n} |
| `zoomLabel` | Zoom the board | Zoomer sur la grille |
| `zoomOut` | Zoom out − | Zoom arrière − |
| `zoomIn` | Zoom in + | Zoom avant + |
| `zoomFit` | Whole board | Grille entière |
| `hinted` | Try turning the piece that is lit. | Essayez de tourner la pièce allumée. |
| `noHint` | Every piece the water needs already faces the right way. | Chaque pièce dont l'eau a besoin est déjà bien orientée. |
| `shapeBlank` | bare ground | terrain nu |
| `shapeEnd` | end | bout |
| `shapeStraight` | straight | droit |
| `shapeElbow` | elbow | coude |
| `shapeTee` | T piece | té |
| `shapeCross` | cross | croix |
| `cell` | Row {row}, column {col}: {what} | Rangée {row}, colonne {col} : {what} |
| `cellPump` | pump | pompe |
| `cellDrain` | drain | drain |
| `cellLocked` | locked | verrouillée |
| `cellBig` | part of a big piece | partie d'une grande pièce |
| `cellBlock` | turns with its block | tourne avec son bloc |
| `cellWet` | wet | mouillée |
| `plain` | Plain | Simple |
| `plainSays` | One pump, and every piece of pipe must carry water. | Une seule pompe, et l'eau doit atteindre chaque pièce de tuyau. |
| `twistDrains` | Drains | Drains |
| `twistDrainsSays` | Reach every drain. Pieces the water does not need may stay dry, facing any way. | Atteignez chaque drain. Les pièces dont l'eau n'a pas besoin peuvent rester sèches, tournées dans n'importe quel sens. |
| `twistPumps` | Pumps | Pompes |
| `twistPumpsSays` | More than one pump, each feeding its own pipes. | Plusieurs pompes, chacune alimentant ses propres tuyaux. |
| `twistLocked` | Locked pieces | Pièces verrouillées |
| `twistLockedSays` | A piece with a padlock cannot be turned. It already faces the right way, so build from it. | Une pièce munie d'un cadenas ne peut pas tourner. Elle est déjà bien orientée : servez-vous-en comme point de départ. |
| `twistWalls` | Walls | Murs |
| `twistWallsSays` | Water cannot cross a wall: a pipe open towards one runs out. | L'eau ne peut pas traverser un mur : un tuyau ouvert vers un mur fuit. |
| `twistWrap` | Edges join | Bords reliés |
| `twistWrapSays` | The edges of the board join: water leaving the right side comes in at the left, and the bottom at the top. | Les bords de la grille se rejoignent : l'eau qui sort à droite revient à gauche, et celle qui sort en bas revient en haut. |
| `twistInletOutlet` | Inlet to outlet | De l'entrée à la sortie |
| `twistInletOutletSays` | Water comes in at the top left and must leave at the bottom right, in one path with no branches. The other pieces are decoys and stay dry. | L'eau entre en haut à gauche et doit sortir en bas à droite, en un seul chemin sans embranchement. Les autres pièces sont des leurres et restent sèches. |
| `twistBigPieces` | Big pieces | Grandes pièces |
| `twistBigPiecesSays` | A big piece fills four squares and has up to eight openings. One tap turns the whole piece a quarter, where it stands. | Une grande pièce occupe quatre cases et a jusqu'à huit ouvertures. Touchez-la pour la faire tourner tout entière d'un quart de tour, sur place. |
| `twistBlockTurns` | Block turns | Blocs tournants |
| `twistBlockTurnsSays` | Where four pieces are ringed by a dashed line, a tap on the ring in the middle turns all four together: each moves round to the next place as it turns. They cannot be turned on their own. | Quand quatre pièces sont entourées d'un pointillé, touchez l'anneau du milieu pour les faire tourner ensemble : chacune passe à la place suivante en tournant. Elles ne peuvent pas tourner seules. |

## Level tags

Made from `src/tags.data.ts`: each tag's name and the other words that find it.

| Tag | English | French | English search words | French search words |
| --- | --- | --- | --- | --- |
| `puzzle` | Puzzle | Casse-tête | puzzle game, logic puzzle, brain teaser | jeu de réflexion |
| `one-player` | One player | Un joueur | single player, solo, 1 player | solo, un seul joueur |
| `pipe-puzzle` | Pipe puzzle | Tuyaux à raccorder | pipes, pipe connecting, plumbing, water | tuyaux, plomberie, eau |
| `square` | Square board | Grille carrée | square | carrée, carré |
| `rectangle` | Rectangle board | Grille rectangulaire | rectangle, rectangular | rectangle, rectangulaire |
| `elongated` | Long board | Grille allongée | elongated, long, narrow, tall | allongée, longue |
| `small` | Small board | Petite grille | small, little, mini | petite |
| `medium-size` | Medium board | Grille moyenne | medium size, mid-size | taille moyenne |
| `large` | Large board | Grande grille | large, big | grande |
| `huge` | Huge board | Très grande grille | huge, very large, giant | immense, géante |
| `plain` | Basic rules | Règles de base | plain, classic, no twists | classique, simple |
| `drains` | Drains | Drains | drain, multiple drains | évacuation, évacuations |
| `multiple-pumps` | Several pumps | Plusieurs pompes | pumps, multiple pumps, two pumps | pompes |
| `locked-pieces` | Locked pieces | Pièces verrouillées | locked, padlock, fixed pieces | pièces fixes, cadenas |
| `walls` | Walls | Murs | wall | mur |
| `wraparound` | Edges join | Bords reliés | wrap, wrap around, wrapping, torus | bords qui se rejoignent |
| `inlet-outlet` | Inlet to outlet | De l'entrée à la sortie | inlet, outlet, one path | entrée, sortie |
| `big-pieces` | Big pieces | Grandes pièces | big piece, 2x2 pieces | grande pièce |
| `block-turns` | Block turns | Blocs tournants | linked block, linked blocks, rotating blocks | bloc, blocs |
| `easy` | Easy | Facile | beginner | débutant |
| `medium` | Medium | Moyen | intermediate | intermédiaire, moyenne |
| `hard` | Hard | Difficile | difficult, expert, challenging | ardu |
