export function isValidProposition(proposition) {
    return /^-?[A-Z]$/.test(proposition.trim());
}

export function parseConditional(premise) {
    const parts = premise.split("→");
    
    if (parts.length === 2) {
        const [ antecedent, consequent ] = parts.map(item => item.trim());

        if (!isValidProposition(antecedent) || !isValidProposition(consequent)) return null;

        return {
            antecedent,
            consequent
        };
    }

    return null
}

