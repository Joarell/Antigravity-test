# Recipe Fact Sheet Schema Directive

This directive defines the deterministic structure for recipe data used within the Recipe Fact Sheet application.

## Core Schema

All recipe data extracted or manually entered must adhere to this structure:

- **title**: String (The name of the recipe)
- **category**: String (e.g., "Main Course", "Dessert", "Appetizer")
- **profit_percent**: Number (Desired profit margin %)
- **labor_rate_min**: Number (Labor cost per minute)
- **labor_time_week**: Number (Minutes per week)
- **labor_cost_month**: Number (Calculated: rate * time * 4)
- **yield**: String (Number of servings)
- **prep_time**: String (Preparation duration)
- **cook_time**: String (Cooking duration)
- **ingredients**: Array of Objects
    - **item**: String (Name of the ingredient)
    - **weight_g**: Number (Base weight in grams)
    - **required_qty**: Number (Quantity used in recipe)
    - **product_price**: Number (Price of the base weight)
    - [x] **calculated_price**: Number (Result of (qty/weight)*price)
- **fixed_costs**: Array of Objects
    - **label**: String (e.g. "Rent", "Utilities")
    - **amount**: Number (Cost value)
- **instructions**: Array of Strings (Numbered steps)
- **grand_total**: Number (Sum of all costs)

## Extraction Guidelines

When parsing text from a PDF:
1. Identify the **title** as the most prominent text at the top of the document.
2. Look for keywords like "Yield" or "Serves" for the **yield** field.
3. Find the "Ingredients" section and parse line-by-line using common patterns (e.g., `[Quantity] [Unit] [Item]`).
4. Identify "Directions", "Method", or "Instructions" for the step-by-step list.
