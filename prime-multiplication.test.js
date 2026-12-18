import { primes } from './prime-multiplication-table.js'

test('N is 1', () => {
    expect(primes(1)).toEqual([2])
})

test('N is 3', () => {
    expect(primes(3)).toEqual([2, 3, 5])
})

test('N is 5', () => {
    expect(primes(5)).toEqual([2, 3, 5, 7, 11])
})