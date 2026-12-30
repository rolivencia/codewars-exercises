// Solution for the 569d488d61b812a0f7000015 problem at CodeWars: Data Reverse (6 kyu)

function dataReverse(data) {
  const stack = []  
  
  for(let i = data.length; i > 0; i-=8){
    const byte = data.slice(i-8, i)
    stack.push(byte)  
  }
  
  return stack.flat()
}