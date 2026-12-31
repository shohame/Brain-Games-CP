# Game catalog

120 planned entries in the original ID order, each with a proposed slug, category, status and rule intent. A full independent game SPEC.md is required before implementation. English titles here are planning labels; localized display titles belong in each SPEC and games.json. Proposed slugs are stable for a new repository; preserve real implemented paths during migration.

Status values: pending, in_progress, blocked, complete. Only complete games are listed in the runtime registry and status counts must agree with PROJECT_STATUS.md. Finish the current game first; otherwise select lowest pending ID. No silent skips. Keep related variants materially distinct; do not count isomorphic or near-identical variants as new mechanics when applying the at-least-100-distinct goal. If replacement is necessary, append a new ID and record the reason rather than reusing an implemented ID. Generic display names avoid proprietary branding.

| ID | Game | Slug | Category | Status | Rule intent |
|---|---|---|---|---|---|---|
| 001 | Tic Tac Toe | tic-tac-toe | Board strategy | complete | Alternate X and O on a 3x3 board; form three aligned marks before the opponent, otherwise draw. |
| 002 | Four in a Row | connect-four | Board strategy | complete | Drop discs into a 7x6 grid under gravity; first to align four wins. |
| 003 | Tower of Hanoi | tower-of-hanoi | Board strategy | complete | Move disks between three pegs, one at a time, never placing a larger disk on a smaller one. |
| 004 | Wolf Sheep and Carrot | river-crossing | Board strategy | complete | Ferry wolf, sheep and carrot with a farmer and one-item boat without leaving a dangerous pair alone. |
| 005 | Checkers | checkers | Board strategy | complete | Move diagonally, capture by jumping and promote to kings; document the chosen draughts variant. |
| 006 | Chess | chess | Board strategy | complete | Standard chess: legal movement, checkmate/draw, promotion, castling and en passant; legal moves verified. |
| 007 | Reversi | reversi | Board strategy | complete | Place discs to flank opponent lines, flip captured discs, pass if no legal moves; majority wins. |
| 008 | Gomoku | gomoku | Board strategy | complete | Alternate stones on a grid; first to make a line of five wins under documented variant rules. |
| 009 | Nine Men's Morris | nine-mens-morris | Board strategy | complete | Place and move stones to form mills; remove opposing stones and defeat opponent by immobilization or reduction. |
| 010 | Three Men's Morris | three-mens-morris | Board strategy | complete | Place three stones each, then move along board connections to form a line; prevent endless repetition. |
| 011 | Hex | hex | Board strategy | complete | Place colored stones on a hex grid; connect opposite sides assigned to each player. |
| 012 | Dots and Boxes | dots-and-boxes | Board strategy | complete | Draw one edge per turn; close a box to score and take another turn; most boxes wins. |
| 013 | Maze Race | maze-race | Board strategy | complete | Race pawns across a board while placing walls that preserve a path for both players. |
| 014 | Oware | oware | Board strategy | complete | Sow seeds around pits and capture under the selected traditional Oware rules, including starvation rules. |
| 015 | Kalah | kalah | Board strategy | complete | Sow seeds into pits and own store; extra turns and opposite-pit captures; most seeds wins. |
| 016 | Fanorona | fanorona | Board strategy | complete | Move pieces on connected grid; capture by approach or withdrawal; document capture chain constraints. |
| 017 | Alquerque | alquerque | Board strategy | complete | Move along connected grid and capture opposing stones by jumping. |
| 018 | Fox and Geese | fox-and-geese | Board strategy | complete | Asymmetric game: herding geese immobilize the fox; the fox jumps to reduce the flock. |
| 019 | Hare and Hounds | hare-and-hounds | Board strategy | complete | Hounds advance to trap the hare, which wins by escaping past them or forcing a stalemate under stated rules. |
| 020 | Konane | konane | Board strategy | complete | Remove starting stones then alternate orthogonal jumps over opposing stones; no legal move loses. |
| 021 | Sudoku | sudoku | Logic grids | complete | Fill rows, columns and 3x3 boxes with 1-9 without repeats; generate or verify unique solutions. |
| 022 | Kakuro | kakuro | Logic grids | complete | Fill runs with distinct digits 1-9 whose sums equal clues in both directions. |
| 023 | Arithmetic Cage Grid | arithmetic-grid | Logic grids | complete | Fill Latin-square digits so cages meet target arithmetic operations; validate unique solutions. |
| 024 | Futoshiki | futoshiki | Logic grids | complete | Fill Latin-square numbers respecting marked less-than and greater-than relations. |
| 025 | Nonogram | nonogram | Logic grids | complete | Shade cells so contiguous run lengths match row and column clues. |
| 026 | Hitori | hitori | Logic grids | complete | Shade duplicates so unshaded rows/columns have no repeats, shaded cells are nonadjacent and white area is connected. |
| 027 | Hashiwokakero | hashiwokakero | Logic grids | complete | Join numbered islands using one or two straight bridges without crossing; all islands form a connected network. |
| 028 | Nurikabe | nurikabe | Logic grids | complete | Shade a connected river with no 2x2 black block; white islands contain one clue and its specified area. |
| 029 | Slitherlink | slitherlink | Logic grids | complete | Form a single closed loop along grid edges; each number states adjacent loop-edge count. |
| 030 | Akari | akari | Logic grids | complete | Place lamps in white squares, light all white cells, obey numbered walls and avoid lamps illuminating each other. |
| 031 | Tents and Trees | tents-and-trees | Logic grids | complete | Pair each tree with one orthogonal tent, tents never touch including diagonally, obey row and column counts. |
| 032 | Skyscrapers | skyscrapers | Logic grids | complete | Fill Latin-square heights to satisfy the numbers of visible buildings from each edge. |
| 033 | Binary Puzzle | binary-puzzle | Logic grids | complete | Fill with two symbols, balanced rows/columns, no three consecutive identical symbols, no duplicate rows/columns. |
| 034 | Star Battle | star-battle | Logic grids | complete | Place fixed-count stars in rows, columns and regions; stars cannot touch including diagonally. |
| 035 | Masyu | masyu | Logic grids | complete | Draw a single loop that turns at black circles and goes straight through white circles with prescribed adjacent turns. |
| 036 | Shikaku | shikaku | Logic grids | complete | Partition into nonoverlapping rectangles each containing exactly one clue indicating its area. |
| 037 | Fillomino | fillomino | Logic grids | complete | Partition grid into orthogonal regions of sizes matching clues; equal-size regions cannot share an edge. |
| 038 | Heyawake | heyawake | Logic grids | complete | Shade according to room clues; black cells nonadjacent, white connected, and white runs cross at most one room boundary. |
| 039 | Yajilin | yajilin | Logic grids | complete | Shade cells matching arrow counts and draw one loop through all other available cells; black cells nonadjacent. |
| 040 | Kurodoko | kurodoko | Logic grids | complete | Shade nonadjacent cells so each clue counts visible white cells including itself; white cells connected. |
| 041 | Fifteen Puzzle | fifteen-puzzle | Spatial puzzles | complete | Slide numbered tiles on 4x4 board into order using the blank; generate only reachable states. |
| 042 | Eight Puzzle | eight-puzzle | Spatial puzzles | complete | Solve the 3x3 sliding variant with move-optimal challenges; count related variant separately from distinct mechanics. |
| 043 | Sokoban | sokoban | Spatial puzzles | complete | Push crates to goals, never pull or push multiple crates; generate original solvable levels. |
| 044 | Tangram | tangram | Spatial puzzles | complete | Manipulate seven geometric pieces to fill target silhouettes without overlaps; original targets. |
| 045 | Pentomino Packing | pentomino-packing | Spatial puzzles | complete | Rotate/reflect five-cell shapes to tile target region exactly with no overlap. |
| 046 | Traffic Sliding Puzzle | traffic-puzzle | Spatial puzzles | complete | Slide vehicles along their axes to open an exit for the target vehicle; create original solvable layouts. |
| 047 | Klotski | klotski | Spatial puzzles | complete | Slide mixed-size blocks through free space until a specified large block reaches its goal. |
| 048 | Unblock Sliding Blocks | sliding-blocks | Spatial puzzles | complete | Move blocks of assorted orientations or shapes into target configurations; different objective from a single traffic exit. |
| 049 | Peg Solitaire | peg-solitaire | Spatial puzzles | complete | Jump a peg over an adjacent peg into empty hole and remove jumped peg; aim for one remaining. |
| 050 | Chinese Checkers | chinese-checkers | Spatial puzzles | complete | Move or chain jumps on a star board toward opposite home triangle under documented multiplayer rules. |
| 051 | Knight Tour | knight-tour | Spatial puzzles | complete | Visit every square exactly once with chess-knight moves; offer open or closed tour where solvable. |
| 052 | Eight Queens | eight-queens | Spatial puzzles | complete | Place eight queens on chessboard so no pair attacks along row, column or diagonal. |
| 053 | Lights Out | lights-out | Spatial puzzles | complete | Toggle cell and selected neighbors to turn all lights off; generate reachable states. |
| 054 | Pipe Connection | pipe-connection | Spatial puzzles | complete | Rotate pipe tiles until goal network is connected with required endpoints and no improper leaks. |
| 055 | Number Link | number-link | Spatial puzzles | complete | Link equal endpoints using disjoint orthogonal paths satisfying specified full-board-coverage rule. |
| 056 | Maze Escape | maze-escape | Spatial puzzles | complete | Navigate a procedurally generated maze toward exit; guarantee a path and handle wall collisions. |
| 057 | Mirror Laser Puzzle | mirror-laser | Spatial puzzles | complete | Place or rotate mirrors so a ray reaches required targets; handle loops and barriers. |
| 058 | Cube Net Folding | cube-net-folding | Spatial puzzles | complete | Identify or construct six-square nets that fold into a cube without overlap. |
| 059 | Matchstick Squares | matchstick-squares | Spatial puzzles | complete | Move a specified number of virtual sticks to achieve a target number of squares or pattern. |
| 060 | Polyomino Tiling | polyomino-tiling | Spatial puzzles | complete | Tile varied boards with polyomino sets and optional holes; differs from fixed pentomino set. |
| 061 | Code Breaking | code-breaking | Math and deduction | complete | Guess hidden symbol code and receive exact-position and wrong-position matches without double-counting. |
| 062 | Bulls and Cows | bulls-and-cows | Math and deduction | complete | Guess secret distinct-digit number using exact matches and misplaced-digit clues. |
| 063 | Twenty Four Game | twenty-four | Math and deduction | complete | Combine four supplied numbers with arithmetic operations to reach 24, using each once. |
| 064 | Target Numbers | countdown-numbers | Math and deduction | complete | Use subset of given numbers and permitted integer arithmetic to hit or approach a target. |
| 065 | Cryptarithm | cryptarithm | Math and deduction | complete | Assign distinct digits to letters in an arithmetic equation; disallow leading zero. |
| 066 | Magic Square | magic-square | Math and deduction | complete | Place distinct numbers so rows, columns and both main diagonals have equal sum. |
| 067 | Number Pyramid | number-pyramid | Math and deduction | complete | Fill missing values using adjacent-sum or stated arithmetic relationship across rows. |
| 068 | Water Jug Puzzle | water-jugs | Math and deduction | complete | Pour, fill and empty two or more fixed-capacity jugs to measure the target volume. |
| 069 | Bridge and Torch | bridge-and-torch | Math and deduction | complete | Move at most two people across a bridge with one torch; minimize time given individual speeds. |
| 070 | Missionaries and Cannibals | missionaries-and-cannibals | Math and deduction | complete | Ferry two groups in a limited-capacity boat without the second outnumbering the first where the first is present. |
| 071 | Jealous Couples Crossing | jealous-couples-crossing | Math and deduction | complete | Ferry paired travelers without leaving a participant with another partner unless their own is present; define constraints clearly. |
| 072 | Counterfeit Coin | counterfeit-coin | Math and deduction | complete | Locate an odd-weight coin with a limited number of balance-scale comparisons; state whether heavier/lighter known. |
| 073 | Monty Hall Simulator | monty-hall | Math and deduction | complete | Choose a door, observe valid host reveal and choose keep/switch; prediction challenge and repeated-trial comparison. |
| 074 | Nim | nim | Math and deduction | complete | Remove any positive number from one heap; last move wins under normal-play rules, optional misere mode. |
| 075 | Wythoff Nim | wythoff-nim | Math and deduction | complete | Remove any positive number from one of two heaps or equally from both; last move wins. |
| 076 | Kayles | kayles | Math and deduction | complete | Knock down one pin or adjacent pair; remaining segments are independent; last move wins. |
| 077 | Sprouts | sprouts | Math and deduction | complete | Draw noncrossing lines between dots, adding a dot per move; maximum degree three; no legal move loses. |
| 078 | Chomp | chomp | Math and deduction | complete | Choose a grid cell and consume it with all cells below/right; taking poisoned cell loses. |
| 079 | Hackenbush | hackenbush | Math and deduction | complete | Cut legal colored graph edges and remove edges disconnected from ground; no legal move loses. |
| 080 | Game of Fifteen | game-of-fifteen | Math and deduction | complete | Draft numbers 1-9 alternately; first to own a triple totaling 15 wins; recognize isomorphism to tic-tac-toe. |
| 081 | Memory Pairs | memory-pairs | Cards and memory | complete | Flip two hidden cards, collect matching pairs, remember locations; score moves or multiplayer matches. |
| 082 | Sequence Repeat | sequence-repeat | Cards and memory | complete | Observe growing symbol sequences and reproduce them in order; feedback not dependent on sound/color alone. |
| 083 | Attribute Matching | attribute-matching | Cards and memory | complete | Select triples in which each attribute is either all same or all different; use original abstract symbols. |
| 084 | Klondike Solitaire | klondike | Cards and memory | complete | Build ascending suit foundations with tableau descending alternating colors and documented draw mode. |
| 085 | FreeCell | freecell | Cards and memory | complete | Build suit foundations using tableau alternating sequences and free cells; move capacity enforced. |
| 086 | Spider Solitaire | spider | Cards and memory | complete | Build descending rank sequences in tableau; remove completed same-suit runs. |
| 087 | Pyramid Solitaire | pyramid-solitaire | Cards and memory | complete | Remove exposed card pairs summing to 13 (king alone); clear pyramid under stated draw rules. |
| 088 | Golf Solitaire | golf-solitaire | Cards and memory | complete | Clear tableau by playing exposed cards adjacent in rank to waste; document ace/king wrapping. |
| 089 | TriPeaks Solitaire | tripeaks-solitaire | Cards and memory | complete | Clear exposed cards on three peaks using rank-adjacent moves and stock. |
| 090 | Accordion Solitaire | accordion-solitaire | Cards and memory | complete | Compress row of cards by matching rank/suit to allowed prior cards; minimize remaining piles. |
| 091 | Clock Solitaire | clock-solitaire | Cards and memory | complete | Distribute/reveal cards by rank into clock piles before the final king; present outcome rules honestly. |
| 092 | Mahjong Solitaire | mahjong-solitaire | Cards and memory | complete | Remove identical exposed free tiles from a solvable fixed layout. |
| 093 | Concentration Numbers | number-memory | Cards and memory | complete | View numbered positions briefly then select in ascending or specified order; adapt difficulty. | View numbered positions briefly then select in ascending or specified order; adapt difficulty. |
| 094 | Visual Pattern Recall | visual-pattern-recall | Cards and memory | complete | Memorize highlighted grid pattern and reproduce exact locations. | Memorize highlighted grid pattern, reproduce after hiding; grade exactness and avoid color-only cues. |
| 095 | Sequence Reconstruction | sequence-reconstruction | Cards and memory | complete | Reorder shuffled symbols from a briefly shown sequence or logical clues. | Reorder shuffled symbols from a briefly presented sequence or logical ordering clues. |
| 096 | Word Ladder | word-ladder | Cards and memory | complete | Change one letter per step to reach target using valid same-length words. | Change one letter per step to reach target through valid same-length words; use licensed/local bilingual word sets. |
| 097 | Anagrams | anagrams | Cards and memory | complete | Rearrange letters into valid target words from a fixed word bank. | Rearrange letters into valid target words from an original or licensed word bank. |
| 098 | Hangman | hangman | Cards and memory | complete | Guess letters of a hidden word before mistakes run out. | Guess letters of a hidden word before mistakes run out; use neutral educational visuals. |
| 099 | Word Search | word-search | Cards and memory | complete | Find hidden listed words in a fixed grid with localized directions. | Find hidden listed words on generated grid including localized directions and keyboard/touch. |
| 100 | Crossword Mini | mini-crossword | Cards and memory | complete | Solve intersecting words from a locally authored bilingual fixed mini-crossword. | Solve intersecting word clues from original layouts and locally authored bilingual content. |
| 101 | Minesweeper | minesweeper | Additional classics | complete | Reveal safe 5x5 cells using neighbor counts with a fixed mine layout. | Reveal cells and infer hidden mines from neighbor counts; safe first action and documented solvability mode. |
| 102 | Number Merge | number-merge | Additional classics | complete | Slide and merge equal tiles toward 2048 in an original board. | Slide grid tiles, combine equal values, spawn new tiles and reach target; implement original visual design. |
| 103 | SameGame | samegame | Additional classics | complete | Remove connected equal-symbol groups with gravity and compaction. | Remove connected groups of equal symbols, apply gravity and column compaction; score remaining tiles. |
| 104 | Flood Fill | flood-fill | Additional classics | complete | Change owned region color to absorb matching neighbors within move budget. | Change owned region color to absorb matching neighboring cells within move budget. |
| 105 | Word Grid | word-grid | Additional classics | complete | Find valid adjacent-letter paths in a fixed grid with a local word bank. | Find valid adjacent-letter paths without reusing cells; local word bank and original visual style. |
| 106 | Battleship Logic | battleship-logic | Additional classics | complete | Deduce a fixed non-touching ship layout from row/column clues. | Deduce non-touching ship positions from row/column counts and cell clues, not blind shooting. |
| 107 | Black Box Deduction | black-box | Additional classics | complete | Infer hidden atoms from rays including reflection and absorption fixtures. | Infer hidden atom locations from rays entering/exiting grid, including reflection and absorption. |
| 108 | Einstein Logic Puzzle | einstein-logic | Additional classics | complete | Match original entities across categories using fixed uniquely valid clues. | Match entities across categories using clues; generate original valid uniquely solvable instances. |
| 109 | Hidato | hidato | Additional classics | complete | Place consecutive numbers so successive cells touch orthogonally or diagonally. | Place consecutive numbers so successive cells touch orthogonally or diagonally. |
| 110 | Numbrix | numbrix | Additional classics | complete | Place consecutive numbers forming a single orthogonal path. | Place consecutive numbers forming a single orthogonal path through grid. |
| 111 | Tapa | tapa | Additional classics | complete | Shade the wall without 2x2 blocks and satisfy fixed clue runs. | Shade connected wall without 2x2 shaded block; clue groups specify runs of shaded neighbors. |
| 112 | Dominosa | dominosa | Additional classics | complete | Partition the numbered grid into adjacent domino pairs exactly once. | Partition numbered grid into adjacent domino pairs, each unordered value pair exactly once. |
| 113 | Galaxies | galaxies | Additional classics | complete | Divide grid into connected rotationally symmetric regions around centers. | Divide grid into connected regions each rotationally symmetric around exactly one marked center. |
| 114 | Kropki Sudoku | kropki-sudoku | Additional classics | complete | Apply Sudoku with fixed difference-one and ratio-two relationships. | Apply Sudoku with marked adjacent digit relationships (difference one or ratio two); state negative-constraint convention. |
| 115 | Four Color Map | four-color-map | Additional classics | complete | Color adjacent regions so no neighboring regions share a color. | Color original planar map regions with up to four colors so adjacent regions differ. |
| 116 | Hamiltonian Path | hamiltonian-path | Additional classics | complete | Traverse every vertex exactly once following a fixed known path. | Traverse every vertex exactly once following graph edges; generate graphs with known path. |
| 117 | Euler Trail | euler-trail | Additional classics | complete | Traverse every fixed edge exactly once on a supported graph. | Traverse every edge exactly once; vertices may repeat; ensure graph supports requested trail/circuit. |
| 118 | Sliding Coin Swap | sliding-coin-swap | Additional classics | complete | Move labeled coins through empty neighboring positions to swap groups. | Move labeled coins through empty neighboring positions under stated rules to reach swapped arrangement. |
| 119 | Toads and Frogs | toads-and-frogs | Additional classics | complete | Swap groups by forward moves or jumps over opposite pieces. | Swap two groups on a line; move forward into empty space or jump one opposite piece; never move backward. |
| 120 | Tower of London | tower-of-london | Additional classics | complete | Rearrange colored balls among unequal-capacity pegs to a fixed target. | Rearrange colored balls among unequal-capacity pegs to a displayed target, minimizing moves. |
