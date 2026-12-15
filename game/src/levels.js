// levels.js — the six paintings and where their quiet lies hide.
// Coordinates are in the 800 x 600 painting space; r is the click radius.
import { drawHarbour, drawAlpine, drawObservatory } from "./scenes-a.js";
import { drawGarden, drawMarket, drawCove } from "./scenes-b.js";

export const LEVELS = [
  {
    id: "harbour", name: "Harbour Dawn", draw: drawHarbour,
    sub: "Fishing boats, first light, and a lighthouse keeping secrets.",
    diffs: [
      { x: 640, y: 105, r: 62, label: "The sun has swollen" },
      { x: 121, y: 301, r: 52, label: "The lighthouse band changed colour" },
      { x: 462, y: 350, r: 60, label: "The great sail turned coral" },
      { x: 312, y: 112, r: 56, label: "Two extra gulls joined the flock" },
      { x: 686, y: 288, r: 40, label: "An upstairs window went dark" },
      { x: 426, y: 263, r: 42, label: "The mast pennant changed colour" },
      { x: 205, y: 500, r: 46, label: "The buoy changed colour" },
      { x: 752, y: 392, r: 46, label: "The pier lamp is unlit" },
    ],
  },
  {
    id: "alpine", name: "Alpine Village", draw: drawAlpine,
    sub: "Cable cars, chalets, and a clock that cannot agree with itself.",
    diffs: [
      { x: 600, y: 278, r: 54, label: "The cable car changed colour" },
      { x: 190, y: 135, r: 58, label: "The left peak lost its snow cap" },
      { x: 445, y: 285, r: 52, label: "The chimney smoke vanished" },
      { x: 392, y: 383, r: 40, label: "A heart glows in the chalet window" },
      { x: 92, y: 470, r: 66, label: "The great foreground pine is missing" },
      { x: 151, y: 396, r: 52, label: "The trail sign names another village" },
      { x: 674, y: 362, r: 44, label: "The clock tells a different hour" },
      { x: 538, y: 420, r: 50, label: "The flower-box blooms changed colour" },
      { x: 262, y: 512, r: 56, label: "The swan left the lake" },
    ],
  },
  {
    id: "observatory", name: "Desert Observatory", draw: drawObservatory,
    sub: "A dome, a telescope, and camels who have seen the stars move.",
    diffs: [
      { x: 540, y: 150, r: 66, label: "The planet lost its ring" },
      { x: 465, y: 300, r: 58, label: "The telescope swung and changed trim" },
      { x: 435, y: 345, r: 50, label: "The dome slit stands open" },
      { x: 125, y: 388, r: 44, label: "The cactus bloom changed colour" },
      { x: 618, y: 424, r: 56, label: "The lead camel's saddle changed colour" },
      { x: 448, y: 84, r: 48, label: "A new star joined the constellation" },
      { x: 232, y: 456, r: 44, label: "The rover's beacon went dark" },
      { x: 578, y: 503, r: 50, label: "The survey flag was pulled up" },
      { x: 688, y: 92, r: 56, label: "The moon changed phase" },
    ],
  },
  {
    id: "garden", name: "Rain Garden", draw: drawGarden,
    sub: "A greenhouse, a fountain, and weather that cannot make up its mind.",
    diffs: [
      { x: 560, y: 180, r: 66, label: "The rainbow's bands swapped places" },
      { x: 452, y: 338, r: 46, label: "The stone bird left the fountain" },
      { x: 640, y: 268, r: 48, label: "The butterfly changed colour" },
      { x: 356, y: 428, r: 62, label: "The umbrella changed colour" },
      { x: 622, y: 500, r: 46, label: "The frog left its lily pad" },
      { x: 202, y: 365, r: 48, label: "A greenhouse pane turned rose" },
      { x: 180, y: 516, r: 66, label: "The front tulips changed colour" },
      { x: 516, y: 552, r: 48, label: "The snail wandered off" },
    ],
  },
  {
    id: "market", name: "Night Market", draw: drawMarket,
    sub: "Lanterns, spice bowls, silk bolts — and one very sleepy cat.",
    diffs: [
      { x: 400, y: 183, r: 44, label: "A lantern changed colour" },
      { x: 134, y: 357, r: 66, label: "The spice stall awning changed colour" },
      { x: 400, y: 307, r: 54, label: "The middle sign changed its word" },
      { x: 648, y: 472, r: 56, label: "The cat left its crate" },
      { x: 150, y: 505, r: 58, label: "The oranges became apples" },
      { x: 96, y: 84, r: 54, label: "The crescent moon faces the other way" },
      { x: 186, y: 243, r: 44, label: "A string-light bulb went dark" },
      { x: 280, y: 362, r: 44, label: "The bunting turned plain teal" },
      { x: 400, y: 460, r: 46, label: "The vendor's hat changed colour" },
      { x: 698, y: 226, r: 54, label: "The balloon floated away" },
    ],
  },
  {
    id: "cove", name: "Coral Cove", draw: drawCove,
    sub: "Half above the waves, half below — a turtle keeps the ledger.",
    diffs: [
      { x: 342, y: 344, r: 50, label: "A spot is missing from the turtle's shell" },
      { x: 624, y: 326, r: 48, label: "One fish in the school turned gold" },
      { x: 302, y: 492, r: 62, label: "The treasure chest stands open" },
      { x: 112, y: 490, r: 64, label: "The great coral changed colour" },
      { x: 118, y: 330, r: 58, label: "The diver's bubble trail grew longer" },
      { x: 658, y: 102, r: 46, label: "The ship's flag changed colour" },
      { x: 520, y: 524, r: 56, label: "The anchor vanished from the sand" },
      { x: 660, y: 438, r: 54, label: "The jellyfish changed colour" },
      { x: 420, y: 540, r: 52, label: "The clam closed over its pearl" },
      { x: 612, y: 556, r: 46, label: "A starfish is missing from the sand" },
    ],
  },
];
