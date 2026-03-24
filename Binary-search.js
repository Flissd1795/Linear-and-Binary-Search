// While loop
function binarySearchLoop(dataset, value) {
    let low = 0;
    let high = dataset.length -1;

    while (low <= high) {
        let middle = Math.floor((low + high) / 2);
        if (dataset[middle] === value) {
            return `value ${value} found at index ${middle}`
        }

        // Check if middle value is higher/lower than value
        if (value < dataset[middle]) {
            // Move low/high pointers based on this
            high = middle - 1;
        } else if (value > dataset[middle]) {
            low = middle + 1;
        }
    }
    return 'value not found'
}

console.log(binarySearchLoop([1, 2, 3, 4, 5], 3))
console.log(binarySearchLoop([1, 2, 3, 4, 5], 0))
console.log(binarySearchLoop([1, 2, 3, 4, 5], 5))
console.log(binarySearchLoop([10, 20, 30, 40, 50], 30))


// Recursion 
function binarySearchRecursion(dataset, value, low = 0, high = dataset.length - 1) {
    if (low > high) {
        return 'value not found'
    }

    let middle = Math.floor((low + high) / 2);

    if (dataset[middle] === value) {
        return `value ${value} found at index ${middle}`
    } else if (value < dataset[middle]) {
        return binarySearchRecursion(dataset, value, low, middle - 1)
    } else if (value > dataset[middle]) {
        return binarySearchRecursion(dataset, value, low + 1, high)
    }
}

console.log(binarySearchRecursion([1, 2, 3, 4, 5], 3))
console.log(binarySearchRecursion([1, 2, 3, 4, 5], 0))
console.log(binarySearchRecursion([1, 2, 3, 4, 5], 5))
console.log(binarySearchRecursion([10, 20, 30, 40, 50], 30))