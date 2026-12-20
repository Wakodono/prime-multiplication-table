const userInput = Number(process.argv[2])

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

/*
|      |  2   |  3   |  5   |
|  2   |  4   |  6   |  10  |
|  3   |  6   |  9   |  15  |
|  5   |  10  |  15  |  25  |
*/

const grid = table(primes(userInput))


const lastRow = grid[grid.length - 1]
const biggest = lastRow[lastRow.length - 1]
const width = biggest.toString().length

grid.forEach(row => {

    const paddedRow = row.map(cell => '  ' + cell.toString().padEnd(width) + '  ')
    const printedLine = '|' + paddedRow.join('|') + '|'
    
    console.log(printedLine)
})