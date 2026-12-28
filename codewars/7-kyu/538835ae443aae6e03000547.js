// Solution for the 538835ae443aae6e03000547 problem at CodeWars: Functional Addition (7 kyu)

// As regular curried functions
function add(n) {
  return function(m) {
    return n + m
  }
}

// As arrow curried functions
const add = a => b => a + b