// Solution for the 5202ef17a402dd033c000009 problem at CodeWars: Training on Title Case (6 kyu)

function titleCase(title, minorWords) {
  
    if(title === ''){
      return ''
    }
  
    const titleWordsList = (title ?? '').toLowerCase().split(' ')
    const minorWordsList = (minorWords ?? '').toLowerCase().split(' ')
  
    return titleWordsList.map((word, index) => {
      
      if(index === 0){
        return capitalize(word)
      }
      
      return minorWordsList.includes(word) ? word : capitalize(word)
    }).join(' '); 
}

function capitalize(word){
  return word.slice(0,1).toUpperCase() + word.slice(1).toLowerCase()
}
