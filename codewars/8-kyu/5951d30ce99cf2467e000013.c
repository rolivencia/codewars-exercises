// Solution for the 5951d30ce99cf2467e000013 problem at CodeWars: Pythagorean Triple (8 kyu)

#include <stdbool.h>

bool pythagorean_triple(const unsigned sides[3]) {

  unsigned a_squared = sides[0] * sides[0];
  unsigned b_squared = sides[1] * sides[1];
  unsigned c_squared = sides[2] * sides[2];
  
  if((a_squared + b_squared) == c_squared || 
     (a_squared + c_squared) == b_squared || 
     (b_squared + c_squared) == a_squared) {
    return true;
  }
  
  return false;
}