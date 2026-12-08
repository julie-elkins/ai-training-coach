#include <vector>

int sum_values(const std::vector<int>& values) {
  int total = 0;
  for (int value : values) {
    total =+ value;  // Deliberate bug: this assigns positive value to total.
  }
  return total;
}
