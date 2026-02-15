/**
 * Entry Point: Application Wiring (Composition Root)
 */
import { UIManager } from './infrastructure/ui_manager.js';
import { RecipeService } from './application/recipe_service.js';
import { PDFExtractor } from './execution/pdf_extractor.js';
import { RecipeParser } from './domain/services/recipe_parser.js';

// Initialize PDF.js worker
if (window.pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Instantiate Infrastructure
    const ui = new UIManager({
        onValueChange: () => service.syncFromUI()
    });
    const extractor = new PDFExtractor();
    const parser = new RecipeParser();

    // 2. Instantiate Application Service with dependencies injected
    const service = new RecipeService(ui, extractor, parser);

    // 3. Bind Events (Bridge between DOM and Service)
    bindUIEvents(ui, service);
    initializeDefaults(ui, service);
});

function bindUIEvents(ui, service) {
    // Row Actions
    ui.addIngredientBtn?.addEventListener('click', () => ui.renderIngredientRow());
    ui.addFixedCostBtn?.addEventListener('click', () => ui.renderFixedCostRow());

    // Global Actions
    ui.btnSave?.addEventListener('click', (e) => {
        e.preventDefault();
        service.save();
    });
    ui.btnClear?.addEventListener('click', () => service.clear());

    // Import Actions (Drag & Drop)
    if (ui.dropZone) {
        ui.dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            ui.dropZone.style.borderColor = 'var(--accent-blue)';
            ui.dropZone.style.background = '#eff6ff';
        });

        ui.dropZone.addEventListener('dragleave', () => {
            ui.dropZone.style.borderColor = 'var(--border-color)';
            ui.dropZone.style.background = 'transparent';
        });

        ui.dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            ui.dropZone.style.borderColor = 'var(--border-color)';
            ui.dropZone.style.background = 'transparent';
            const file = e.dataTransfer.files[0];
            service.importFromPDF(file);
        });

        ui.dropZone.addEventListener('click', () => ui.pdfInput.click());
        ui.pdfInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) service.importFromPDF(file);
        });
    }
}

function initializeDefaults(ui, service) {
    ui.renderIngredientRow();
    ui.renderIngredientRow();
    ui.renderFixedCostRow();
    service.syncFromUI();
}
