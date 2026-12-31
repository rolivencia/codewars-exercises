// Solution for the 6ad649de715eb5f5359a7e62 problem at CodeWars: Battery Bars (8 kyu)

#include <string.h>

void battery_bars(unsigned percent, char *bars) {
    char full_battery[] = "[.....]";
    unsigned int number_of_bars = percent / 20;
  
    for(unsigned i = 1; i <= number_of_bars; i++) {
      full_battery[i] = '#';
    }
  
    memcpy(bars, full_battery, sizeof(full_battery));
}