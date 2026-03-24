# Linear-and-Binary-Search

What is linear search?
- Starting from the first element, check each item one by one until you find the target (or reach the end)

Linear time complexity
- O(n)
- Worst case we check every element 

When to use linear search
- Small datasets
- When data is unsorted 
- Speed isn't important


What is a binary search?
- Search algorithm that finds the position of a target value within a sorted array
- Half the array is eliminated during each step
- Start in the middle: check if the middle value is greater than our target value
- Disregard either the first or second half of the array based on this info
- Finally, we will be left with only the target value


Binary time complexity
- O(log n)
- The larger the dataset, a binary search becomes more and more efficient 

When to use binary search
- Large datasets: we eliminate half the elements we're searching through during each turn (e.g. if we have 1m elements we disregard 500k elements on the first turn)
