/**
 * UI Component: Row Manager
 * Manages dynamic rows for ingredients and fixed costs.
 */

export class RowManager {
    constructor(containers, callbacks) {
        this.ingredientsContainer = containers.ingredients;
        this.fixedCostsContainer = containers.fixedCosts;
        this.onValueChange = callbacks.onValueChange;
    }

    renderIngredientRow(data = {}) {
        const row = document.createElement('div');
        row.className = 'ingredient-row';
        row.innerHTML = `
            <input type="text" placeholder="Ingredient name" value="${data.item || ''}" class="ing-item">
            <input type="number" placeholder="Weight" value="${data.weight_g || ''}" class="ing-weight">
            <input type="number" placeholder="Qty" value="${data.required_qty || ''}" class="ing-qty">
            <input type="number" placeholder="Price" value="${data.product_price || ''}" class="ing-price">
            <input type="text" value="0.00" class="ing-total" readonly style="background: #f9fafb; font-weight: 600;">
            <button type="button" class="btn-remove" title="Remove row">
                <i class="fas fa-times-circle"></i>
            </button>
        `;

        this.bindRowEvents(row);
        this.ingredientsContainer.appendChild(row);
        row.style.animation = 'fadeIn 0.3s ease forwards';
        return row;
    }

    renderFixedCostRow(data = {}) {
        const row = document.createElement('div');
        row.className = 'fixed-cost-row';
        row.innerHTML = `
            <input type="text" placeholder="e.g., Rent, Utilities" value="${data.label || ''}" class="fixed-label">
            <input type="number" placeholder="Amount" value="${data.amount || ''}" class="fixed-amount">
            <button type="button" class="btn-remove" title="Remove row">
                <i class="fas fa-times-circle"></i>
            </button>
        `;

        this.bindRowEvents(row);
        this.fixedCostsContainer.appendChild(row);
        row.style.animation = 'fadeIn 0.3s ease forwards';
        return row;
    }

    bindRowEvents(row) {
        const inputs = row.querySelectorAll('input:not([readonly])');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (this.onValueChange) this.onValueChange();
            });
        });

        const removeBtn = row.querySelector('.btn-remove');
        removeBtn.addEventListener('click', () => {
            row.style.opacity = '0';
            row.style.transform = 'translateX(20px)';
            setTimeout(() => {
                row.remove();
                if (this.onValueChange) this.onValueChange();
            }, 200);
        });
    }

    getIngredientsData() {
        return Array.from(this.ingredientsContainer.querySelectorAll('.ingredient-row')).map(row => ({
            item: row.querySelector('.ing-item').value,
            weight_g: row.querySelector('.ing-weight').value,
            required_qty: row.querySelector('.ing-qty').value,
            product_price: row.querySelector('.ing-price').value
        }));
    }

    getFixedCostsData() {
        return Array.from(this.fixedCostsContainer.querySelectorAll('.fixed-cost-row')).map(row => ({
            label: row.querySelector('.fixed-label').value,
            amount: row.querySelector('.fixed-amount').value
        }));
    }

    setIngredientRows(ingredients) {
        this.ingredientsContainer.innerHTML = '';
        if (ingredients && ingredients.length > 0) {
            ingredients.forEach(ing => this.renderIngredientRow(ing));
        } else {
            this.renderIngredientRow();
        }
    }

    setFixedCostRows(fixedCosts) {
        this.fixedCostsContainer.innerHTML = '';
        if (fixedCosts && fixedCosts.length > 0) {
            fixedCosts.forEach(cost => this.renderFixedCostRow(cost));
        } else {
            this.renderFixedCostRow();
        }
    }

    updateIngredientRowDisplays(ingredients) {
        const rows = this.ingredientsContainer.querySelectorAll('.ingredient-row');
        rows.forEach((row, index) => {
            const ingTotal = ingredients[index]?.total || 0;
            row.querySelector('.ing-total').value = ingTotal.toFixed(2);
        });
    }
}
