// Solution for the 545993ee52756d98ca0010e1 problem at CodeWars: Enumerable Magic #4 (8 kyu)

#include <stdbool.h>
#include <stddef.h>

typedef bool (*Predicate)(int);

bool none(const int* arr, size_t size, Predicate fun)
{
    bool all_are_false = true;
  
    for(unsigned i = 0; i<size && all_are_false; i++){
      if(fun(arr[i])){
        all_are_false = false;
      }
    }
  
    return all_are_false;
}