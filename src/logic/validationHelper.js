export function isValidProposition(proposition) {
    return /^-?[A-Z]$/.test(proposition.trim());
}

export function normalizeProposition(proposition) {
    proposition = proposition.trim();

    // Remove parentheses around individual propositions
    proposition = proposition.replace(/\(([A-Z]|-[A-Z])\)/g, "$1");

    // Remove redundant parentheses around the entire expression
    while (proposition.startsWith("(") && proposition.endsWith(")")) {
        let depth = 0;
        let coversEntireExpression = true;

        for (let i = 0; i < proposition.length; i++) {
            if (proposition[i] === "(") depth++;
            if (proposition[i] === ")") depth--;

            if (depth === 0 && i < proposition.length - 1) {
                coversEntireExpression = false;
                break;
            }
        }

        if (!coversEntireExpression) break;

        proposition = proposition.slice(1, -1).trim();
    }

    return proposition;
}

export function parseConditional(premise) {
    const operators = getTopLevelOperators(premise);

    if (operators.length !== 1 || operators[0].operator !== "→") return null;

    const parts = splitAtTopLevelOperator(premise, "→");

    if (!parts) return null;

    const [antecedent, consequent] = parts;

    if (!antecedent || !consequent) return null;

    return { antecedent, consequent };
}

export function normalizeExpression(expression) {
    return expression.trim();
}

export function hasBalancedParentheses(expression) {
    let count = 0;

    for (const character of expression) {
        if (character === "(") count++;
        if (character === ")") count--;

        if (count < 0) return false;
    }

    return count === 0;
}

export function isValidExpression(expression) {
    expression = normalizeExpression(expression);

    if (!expression || !hasBalancedParentheses(expression)) {
        return false;
    }

    return true;
}

export function getTopLevelOperators(expression) {
    expression = normalizeExpression(expression);

    if (!hasBalancedParentheses(expression)) return [];

    const operators = ["→", "∧", "∨"];
    const found = [];
    let depth = 0;

    for (let i = 0; i < expression.length; i++) {
        const character = expression[i];

        if (character === "(") {
            depth++;
            continue;
        }

        if (character === ")") {
            depth--;
            continue;
        }

        if (depth === 0 && operators.includes(character)) {
            found.push({
                operator: character,
                index: i
            });
        }
    }

    return found;
}

export function splitAtTopLevelOperator(expression, operator) {
    expression = normalizeExpression(expression);

    if (!hasBalancedParentheses(expression)) return null;

    let depth = 0;

    for (let i = 0; i < expression.length; i++) {
        const character = expression[i];

        if (character === "(") {
            depth++;
            continue;
        }

        if (character === ")") {
            depth--;
            continue;
        }

        if (depth === 0 && character === operator) {
            return [
                expression.slice(0, i).trim(),
                expression.slice(i + 1).trim()
            ];
        }
    }

    return null;
}