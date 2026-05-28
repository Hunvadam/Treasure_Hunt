// =====================================================
//  TREASURE HUNT CONFIGURATION
//  Edit the PIN and CLUE for each slot below.
//  PINs must be exactly 4 digits (e.g. 1234).
//  Clues are the text shown when a player scans the QR code.
// =====================================================

const HUNT_CONFIG = {
  title: "The Treasure Hunt",

  // =====================================================
  //  OPENING RIDDLE
  //  This riddle is shown on the board before the slots.
  //  Its answer is the code for Slot 1.
  //  Write your riddle here — it will appear on screen.
  // =====================================================
  riddle: "I mark the start of every quest. Remember a special year to continue onward.",

  slots: [

// =====================================================
//  CLUE SLOTS
//  Each object added to this array automatically creates
//  a new clue slot on the board.
//
//  The total number of clues and QR codes updates
//  automatically based on how many entries exist here.
// =====================================================

    // Location 1
    { pin: "1234", clue: "This is an example clue. Replace it with your own hidden location." },
    // Location 2
    { pin: "5678", clue: "Another example clue goes here. Rhymes are optional but encouraged." },
    // Location 3
    { pin: "9101", clue: "Search somewhere clever, hidden, or unexpected to continue the hunt." },
    // Location 4
    { pin: "1121", clue: "You can hide clues indoors, outdoors, inside books, or under objects." },
    // Location 5
    { pin: "3141", clue: "Short clues are easier. Longer clues usually feel more mysterious." }
    
  ]
};
