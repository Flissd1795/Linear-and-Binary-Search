function linearSearch(dataset, value) {
    for (let i = 0; i < dataset.length; i++) {
        if (data[i] === value) {
            return `found value ${value} at index ${i}`
        }
    }
    return `${value} doesn't exist in dataset`
}

console.log(linearSearch([1, 2, 3], 2))
console.log(linearSearch([1, 3, 2], 0))
console.log(linearSearch([1, 2, 5, 4], 5))