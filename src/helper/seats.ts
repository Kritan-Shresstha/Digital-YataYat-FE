// Seats are laid out 2 + 2 across: 1A 1B | 1C 1D, 2A 2B | 2C 2D ...
// The backend uses the same rule (src/utils/seats.js).
const SEAT_LETTERS = ['A', 'B', 'C', 'D']

export const generateSeatLabels = (totalSeats: number): string[] =>
  Array.from({ length: totalSeats }, (_, i) => `${Math.floor(i / 4) + 1}${SEAT_LETTERS[i % 4]}`)
