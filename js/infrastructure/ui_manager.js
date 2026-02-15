/**
 * Infrastructure Layer: UI Management (Facade / Presenter)
 * Coordinates specialized UI handlers.
 */
import { FieldHandler } from './ui/field_handler.js';
import { RowManager } from './ui/row_manager.js';
import { StatusManager } from './ui/status_manager.js';

export class UIManager {
    constructor(callbacks = {}) {
        this.callbacks = callbacks;
        this.init();
    }

    init() {
        this.recipeForm = document.getElementById('recipe-form');
        this.dropZone = document.getElementById('drop-zone');
        this.pdfInput = document.getElementById('pdf-input');
        this.addIngredientBtn = document.getElementById('add-ingredient');
        this.addFixedCostBtn = document.getElementById('add-fixed-cost');
        this.btnSave = document.getElementById('btn-save');
        this.btnClear = document.getElementById('btn-clear');

        this.fields = new FieldHandler();
        this.rows = new RowManager({
            ingredients: document.getElementById('ingredients-container'),
            fixedCosts: document.getElementById('fixed-costs-container')
        }, {
            onValueChange: this.callbacks.onValueChange
        });
        this.status = new StatusManager();
    }

    // --- Delegation Methods ---

    renderIngredientRow(data) { return this.rows.renderIngredientRow(data); }
    renderFixedCostRow(data) { return this.rows.renderFixedCostRow(data); }

    getFormData() {
        return {
            ...this.fields.getValues(),
            ingredients: this.rows.getIngredientsData(),
            fixedCosts: this.rows.getFixedCostsData()
        };
    }

    setFormData(data) {
        this.fields.setValues(data);
        this.rows.setIngredientRows(data.ingredients);
        this.rows.setFixedCostRows(data.fixedCosts);
    }

    updateCalculations(recipe) {
        this.rows.updateIngredientRowDisplays(recipe.ingredients);
        this.fields.updateFinancials(recipe.laborCostMonthly, recipe.grandTotal);
    }

    updateStatus(step, state) { this.status.updateStatus(step, state); }
    clearStatus() { this.status.clearStatus(); }
    showFeedback() { this.status.showFeedback(); }
}
