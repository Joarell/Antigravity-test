/**
 * Domain Service: Recipe Parsing Logic
 * Uses heuristic regex to structure recipe data from raw text.
 */

export class RecipeParser {
    /**
     * Parses structured recipe data from raw text.
     * @param {string} text 
     * @returns {Object}
     */
    parse(text) {
        return {
            ...this.extractMetadata(text),
            ingredients: this.extractIngredients(text),
            instructions: this.extractInstructions(text)
        };
    }

    extractMetadata(text) {
        const titleMatch = text.match(/^(.*?)(?:Ingredients|Instructions|Yield|$)/i);
        const yieldMatch = text.match(/Yield:\s*(.*?)(?=\n|$|Prep|Cook)/i);
        const { prepPrice, cookTime } = this.extractTimes(text);

        return {
            title: titleMatch ? titleMatch[1].trim() : 'Extracted Recipe',
            yield: yieldMatch ? yieldMatch[1].trim() : 'Not found',
            prep_time: prepPrice,
            cook_time: cookTime,
            category: "Other"
        };
    }

    extractTimes(text) {
        const prepMatch = text.match(/Prep(?:aration)?\s*Time:\s*(.*?)(?=\n|$|Cook)/i);
        const cookMatch = text.match(/Cook(?:ing)?\s*Time:\s*(.*?)(?=\n|$|Yield)/i);
        return {
            prepPrice: prepMatch ? prepMatch[1].trim() : '',
            cookTime: cookMatch ? cookMatch[1].trim() : ''
        };
    }

    extractIngredients(text) {
        const ingredients = [];
        const ingPart = text.match(/Ingredients:(.*?)(?=Instructions|$) /i);
        if (ingPart) {
            const lines = ingPart[1].split(/(?=[0-9])/); // Heuristic split on numbers
            lines.forEach(line => {
                const parts = line.match(/([\d./]+)\s*(\w+)?\s*(.*)/);
                if (parts) {
                    ingredients.push({
                        item: parts[3]?.trim(),
                        required_qty: parts[1],
                        weight_g: 100, // Default for manual adjustment
                        product_price: 10.00 // Default for manual adjustment
                    });
                }
            });
        }
        return ingredients;
    }

    extractInstructions(text) {
        const instPart = text.match(/Instructions:(.*?)$/i);
        if (instPart) {
            return instPart[1].trim().split(/\d+\./).filter(s => s.trim().length > 0)
                .map(s => s.trim()).join('\n');
        }
        return '';
    }
}
