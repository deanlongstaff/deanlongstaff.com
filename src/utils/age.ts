// Year and month only. The exact birthday is omitted from source and the
// shipped bundle. Age ticks over at the start of the birth month.
const BIRTH_YEAR = 2001;
const BIRTH_MONTH = 7; // August, 0-indexed

export function getAge(): number {
  const now = new Date();
  let age = now.getFullYear() - BIRTH_YEAR;
  if (now.getMonth() < BIRTH_MONTH) age -= 1;
  return age;
}
