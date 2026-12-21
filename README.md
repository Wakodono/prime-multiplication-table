# Prime multiplication table

This Node.js program prints a multiplication table of the first N prime numbers. The table is `(N + 1)` by `(N + 1)`, because the first row and first column are labels.

## How to run it

You need Node.js installed.

From this folder:

```bash
npm install
```

Print the table for a chosen N:

```bash
node prime-multiplication-table.js 3
```

If you leave N off, or type something that is not a whole number of at least 1, the program asks you to enter N:

```bash
node prime-multiplication-table.js
```

Run the tests:

```bash
npm test
```

## Example output

This is the table for N = 11:

![Multiplication table for the first 11 primes](images/n-11-table.png)

## What I am pleased with

I wrote my own prime finder, using my previous JavaScript experience and worked through the task step by step. 

My program checks each number from 2 upward and keeps it only when no smaller number divides it exactly.

The work is split into small functions:

- `primes` builds the list
- `products` builds the multiplication rows
- `table` adds the labels
- `printTable` prints the grid with aligned columns

That split means another prime algorithm could be swapped in, as long as it takes N and returns the first N primes. Also, separating concerns makes it a lot easier to spot where something has gone wrong.

I wrote practical unit tests that covered various lengths of input. I was pleased that I could write these tests from what I already knew.

The printed columns stay lined up when N grows and the products get more digits. The program uses the bottom-right product, which is always the biggest number, to decide the cell width.

## What I would do with more time

- Develop my capability in faster prime algorithms, such as the Sieve of Eratosthenes, for larger N
- Add tests for printing and the prompt
- Let the user choose a largest N the program will accept, so a huge number cannot freeze the terminal
- Build a small web page as another way to enter N and see the table
