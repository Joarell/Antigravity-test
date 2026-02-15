/**
 * Domain Layer: Pure Business Logic
 */

export class Ingredient {
    constructor(item = '', weightG = 0, requiredQty = 0, productPrice = 0) {
        this.item = item;
        this.weightG = parseFloat(weightG) || 0;
        this.requiredQty = parseFloat(requiredQty) || 0;
        this.productPrice = parseFloat(productPrice) || 0;
    }

    get total() {
        if (this.weightG > 0) {
            return (this.requiredQty / this.weightG) * this.productPrice;
        }
        return 0;
    }
}

export class FixedCost {
    constructor(label = '', amount = 0) {
        this.label = label;
        this.amount = parseFloat(amount) || 0;
    }
}

export class Recipe {
    constructor(data = {}) {
        this.title = data.title || '';
        this.category = data.category || '';
        this.profitPercent = parseFloat(data.profitPercent) || 0;
        this.laborRateMin = parseFloat(data.laborRateMin) || 0;
        this.laborTimeWeek = parseFloat(data.laborTimeWeek) || 0;
        this.yield = data.yield || '';
        this.prepTime = data.prepTime || '';
        this.cookTime = data.cookTime || '';
        this.instructions = data.instructions || '';

        this.ingredients = (data.ingredients || []).map(ing =>
            new Ingredient(ing.item, ing.weight_g, ing.required_qty, ing.product_price)
        );

        this.fixedCosts = (data.fixedCosts || []).map(cost =>
            new FixedCost(cost.label, cost.amount)
        );
    }

    get laborCostMonthly() {
        return this.laborRateMin * this.laborTimeWeek * 4;
    }

    get ingredientsTotal() {
        return this.ingredients.reduce((sum, ing) => sum + ing.total, 0);
    }

    get fixedCostsTotal() {
        return this.fixedCosts.reduce((sum, cost) => sum + cost.amount, 0);
    }

    get grandTotal() {
        return this.ingredientsTotal + this.laborCostMonthly + this.fixedCostsTotal;
    }
}
