/**
 * UI Component: Field Handler
 * Manages static form fields.
 */

export class FieldHandler {
    constructor() {
        this.titleInput = document.getElementById('recipe-title');
        this.categorySelect = document.getElementById('recipe-category');
        this.yieldInput = document.getElementById('recipe-yield');
        this.prepTimeInput = document.getElementById('prep-time');
        this.cookTimeInput = document.getElementById('cook-time');
        this.instructionsTextarea = document.getElementById('instructions');

        this.profitPercentInput = document.getElementById('profit-percent');
        this.laborRateInput = document.getElementById('labor-rate');
        this.laborTimeWeekInput = document.getElementById('labor-time-week');
        this.laborCostMonthInput = document.getElementById('labor-cost-month');
        this.grandTotalSpan = document.getElementById('grand-total');
    }

    getValues() {
        return {
            title: this.titleInput?.value || '',
            category: this.categorySelect?.value || '',
            profitPercent: this.profitPercentInput?.value || '',
            laborRateMin: this.laborRateInput?.value || '',
            laborTimeWeek: this.laborTimeWeekInput?.value || '',
            yield: this.yieldInput?.value || '',
            prepTime: this.prepTimeInput?.value || '',
            cookTime: this.cookTimeInput?.value || '',
            instructions: this.instructionsTextarea?.value || ''
        };
    }


    setValues(data) {
        if (this.titleInput) this.titleInput.value = data.title || '';
        if (this.categorySelect) this.categorySelect.value = data.category || '';
        if (this.profitPercentInput) this.profitPercentInput.value = data.profitPercent || '';
        if (this.laborRateInput) this.laborRateInput.value = data.laborRateMin || '';
        if (this.laborTimeWeekInput) this.laborTimeWeekInput.value = data.laborTimeWeek || '';
        if (this.yieldInput) this.yieldInput.value = data.yield || '';
        if (this.prepTimeInput) this.prepTimeInput.value = data.prepTime || '';
        if (this.cookTimeInput) this.cookTimeInput.value = data.cookTime || '';
        if (this.instructionsTextarea) this.instructionsTextarea.value = data.instructions || '';
    }

    updateFinancials(laborCostMonthly, grandTotal) {
        if (this.laborCostMonthInput) {
            this.laborCostMonthInput.value = laborCostMonthly.toFixed(2);
        }
        if (this.grandTotalSpan) {
            this.grandTotalSpan.textContent = grandTotal.toFixed(2);
        }
    }
}
