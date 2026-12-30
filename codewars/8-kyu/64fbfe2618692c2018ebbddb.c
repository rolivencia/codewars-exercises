// Solution for the 64fbfe2618692c2018ebbddb problem at CodeWars (8 kyu)

#include <stdbool.h>
#include <stddef.h>
#include <stdio.h>
#include <string.h>

void flick_switch(size_t length, const char *const array[length], bool result[length]) {  
    int flick_value = 1;
      
    for(int i = 0; (size_t)i < length; i++) {
      if(!strcmp(array[i], "flick")) {
        flick_value = flick_value == 1 ? 0 : 1;
      }
      
      result[i] = flick_value == 1 ? true : false;
    }

}