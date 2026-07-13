function findLowStockItems(quantities: number[], threshold: number): number[] {

    let result: number[] = [];

    for (let quantity of quantities) {
        if (quantity < threshold) {
            result.push(quantity);
        }
    }

    return result;
}

console.log(findLowStockItems([20, 5, 12, 8, 30], 10));