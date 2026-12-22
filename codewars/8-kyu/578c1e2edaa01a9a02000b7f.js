// Solution for the 578c1e2edaa01a9a02000b7f problem at CodeWars: Crash Override (8 kyu)

function aliasGen(first, last){
    
  const startsWithLetterRegExp = /^[^a-z]/i
  if(startsWithLetterRegExp.test(first) || startsWithLetterRegExp.test(last)){
    return 'Your name must start with a letter from A - Z.'
  }
  
  return `${firstName[first[0].toUpperCase()]} ${surname[last[0].toUpperCase()]}`;
}