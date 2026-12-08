# C++ debugging lab

This lab demonstrates the smallest useful C++ evidence slice for the AI
Training Coach: read a short example, identify a behavioral bug, make the
smallest correction, and test representative inputs.

The intentional bug is `total =+ value`. That is assignment of the positive
value to `total`; it is not the compound addition operator `total += value`.

## Run the passing test

```bash
g++ -std=c++20 -Wall -Wextra -pedantic fixed.cpp tests.cpp -o cpp-lab-tests
./cpp-lab-tests
rm cpp-lab-tests
```

The test covers an empty vector, one value, and multiple values. A passing
compile and test demonstrate this example's behavior only; they do not prove
production C++ proficiency or autonomy-system readiness.

## What remains outside the lab

- No production Hivemind or Shield code is used.
- No external system is called.
- The lab does not measure learner mastery by itself.
- A human still decides whether the exercise is technically and instructionally
  ready to publish.
