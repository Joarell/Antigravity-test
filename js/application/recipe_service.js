/**
 * Application Layer: Service Orchestration
 */
import { Recipe } from '../domain/models.js';

export class RecipeService {
    /**
     * @param {UIManager} ui 
     * @param {PDFExtractor} extractor 
     * @param {RecipeParser} parser 
     */
    constructor(ui, extractor, parser) {
        this.ui = ui;
        this.extractor = extractor;
        this.parser = parser;
        this.currentRecipe = new Recipe();
    }

    // --- Domain Orchestration ---

    syncFromUI() {
        const formData = this.ui.getFormData();
        // Map UI format back to Recipe format
        this.currentRecipe = new Recipe({
            ...formData,
            fixedCosts: formData.fixedCosts.map(c => ({ label: c.label, amount: parseFloat(c.amount) || 0 })),
            ingredients: formData.ingredients.map(i => ({
                item: i.item,
                weight_g: parseFloat(i.weight_g) || 0,
                required_qty: parseFloat(i.required_qty) || 0,
                product_price: parseFloat(i.product_price) || 0
            }))
        });
        this.ui.updateCalculations(this.currentRecipe);
    }

    // --- Infrastructure Actions ---

    async importFromPDF(file) {
        if (!file || file.type !== 'application/pdf') {
            throw new Error('Invalid PDF file');
        }

        this.ui.clearStatus();
        this.ui.updateStatus('upload', 'done');
        this.ui.updateStatus('parse', 'active');

        try {
            const text = await this.extractor.extractText(file);
            this.ui.updateStatus('parse', 'done');
            this.ui.updateStatus('extract', 'active');

            const recipeData = this.parser.parse(text);
            this.ui.updateStatus('extract', 'done');
            this.ui.updateStatus('done', 'active');

            // Set data in UI and then sync to domain
            this.ui.setFormData(this.mapParsedData(recipeData));
            this.syncFromUI();

            this.ui.updateStatus('done', 'done');
            this.ui.showFeedback();
        } catch (error) {
            console.error('Import failed:', error);
            this.ui.clearStatus();
            throw error;
        }
    }

    mapParsedData(data) {
        return {
            title: data.title,
            category: data.category,
            yield: data.yield,
            prepTime: data.prep_time,
            cookTime: data.cook_time,
            instructions: data.instructions,
            ingredients: data.ingredients || [],
            fixedCosts: data.fixed_costs || []
        };
    }

    save() {
        if (!this.currentRecipe.title) {
            alert('Please enter at least a recipe title.');
            return;
        }
        alert(`Recipe "${this.currentRecipe.title}" has been saved with total cost of $${this.currentRecipe.grandTotal.toFixed(2)}.`);
    }

    clear() {
        if (confirm('Clear all form data?')) {
            this.ui.setFormData({});
            this.syncFromUI();
            this.ui.clearStatus();
        }
    }
}
