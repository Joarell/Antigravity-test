/**
 * Execution Layer: Low-level PDF Text Extraction
 * Handles interaction with pdf.js.
 */

export class PDFExtractor {
    /**
     * Extracts raw text from a PDF file.
     * @param {File} file 
     * @returns {Promise<string>}
     */
    async extractText(file) {
        if (!window.pdfjsLib) {
            throw new Error('PDF.js library not loaded');
        }

        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let fullText = '';

        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            fullText += content.items.map(item => item.str).join(' ');
        }

        return fullText;
    }
}
