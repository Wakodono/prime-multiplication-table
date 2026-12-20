import { primes, products, table, isValidN } from './prime-multiplication-table.js'

test('N is 1', () => {
    expect(primes(1)).toEqual([2])
})

test('N is 3', () => {
    expect(primes(3)).toEqual([2, 3, 5])
})

test('N is 5', () => {
    expect(primes(5)).toEqual([2, 3, 5, 7, 11])
})

test('N is 10', () => {
    expect(primes(10)).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29])
})

describe('products', () => {
    test('returns 3 rows', () => {
        expect(products([2, 3, 5])).toEqual(
            [[4, 6, 10], [6, 9, 15], [10, 15, 25]]
        )
    })

    test('one prime returns one row', () => {
        expect(products([2])).toEqual([[4]])
    })
})

describe('table', () => {
    test('return grid of products and labels', () => {
        expect(table([2, 3, 5])).toEqual(
            [
                ['', 2, 3, 5],
                [2, 4, 6, 10], 
                [3, 6, 9, 15], 
                [5, 10, 15, 25]
            ]
        )
    })

    test('return a single column and row', () => {
        expect(table([2])).toEqual(
            [
                ['', 2],
                [2, 4]
            ]
        )
    })
})

describe('isValidN', () => {
    test('accepts a whole number of at least 1', () => {
        expect(isValidN(1)).toBe(true)
        expect(isValidN('3')).toBe(true)
    })

    test('rejects missing, zero, negative, decimal, and words', () => {
        expect(isValidN(undefined)).toBe(false)
        expect(isValidN(0)).toBe(false)
        expect(isValidN(-2)).toBe(false)
        expect(isValidN(2.5)).toBe(false)
        expect(isValidN('hello')).toBe(false)
    })
})