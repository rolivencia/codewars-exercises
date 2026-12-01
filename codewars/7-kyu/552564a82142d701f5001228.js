// Solution for the 552564a82142d701f5001228 problem at CodeWars: Discover the Original Price (7 kyu)

function discoverOriginalPrice(discountedPrice, salePercentage){
  return parseFloat(((discountedPrice * 100) / (100 - salePercentage)).toFixed(2))
}