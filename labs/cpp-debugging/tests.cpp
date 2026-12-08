#include <cassert>
#include <vector>

int sum_values(const std::vector<int>& values);

int main() {
  assert(sum_values({}) == 0);
  assert(sum_values({7}) == 7);
  assert(sum_values({1, 2, 3, 4}) == 10);
}
