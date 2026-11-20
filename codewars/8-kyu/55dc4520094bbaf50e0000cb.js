// Solution for the 55dc4520094bbaf50e0000cb problem at CodeWars: Training on Wilson Primes (8 kyu)

amIWilson(p) {
  // We evaluate the numbers directly since these three are the only known Wilson primes up to 100,000,000
  // Evaluating the formula given in the problem statement involves evaluating a factorial function, which 
  // goes out of bounds quickly
  return [5, 13, 563].includes(p)
}