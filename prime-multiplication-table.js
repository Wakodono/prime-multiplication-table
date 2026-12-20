import readline from 'node:readline/promises'
import { stdin as input, stdout as output } from 'node:process'

export function primes (n) {
    let list = []
    let current = 2
    
    while (list.length < n) {
        let check = 2 // current is not prime if it's divisible by this value

        while (current % check !== 0 && check < current) {
            check += 1
        }

        if (current === check) { // if current and check are equal at the end we have a prime
            list.push(current)
        }

        current += 1 // increment current and go again while the outer loop goes on
    }

    return list
}

export function products (list) {
    return list.map(multiplier => list.map(item => item * multiplier))
}

export function table (primes) {
    const headerRow = [''].concat(primes)
    const tableRows = products(primes).map((row, index) => [primes[index]].concat(row))

    return [headerRow].concat(tableRows)
}

export function isValidN (value) {
    const n = Number(value)
    return Number.isInteger(n) && n >= 1
}

export function printTable (grid) {
    const lastRow = grid[grid.length - 1]
    const biggest = lastRow[lastRow.length - 1]
    const width = biggest.toString().length

    grid.forEach(row => {
        const paddedRow = row.map(cell => '  ' + cell.toString().padEnd(width) + '  ')
        const printedLine = '|' + paddedRow.join('|') + '|'
        console.log(printedLine)
    })
}

async function readN () {
    if (isValidN(process.argv[2])) {
        return Number(process.argv[2])
    }

    const rl = readline.createInterface({ input, output })
    let answer = await rl.question('Please enter a whole number N (at least 1): ')

    while (!isValidN(answer)) {
        answer = await rl.question('That is not a whole number of at least 1. Please try again: ')
    }

    rl.close()
    return Number(answer)
}

async function main () {
    const n = await readN()
    const grid = table(primes(n))
    printTable(grid)
}

// Only run the program when this file is started with node.
// Jest imports the file, and should not print a table or wait for input.
const isDirectRun = process.argv[1] && process.argv[1].endsWith('prime-multiplication-table.js')
if (isDirectRun) {
    main()
}
