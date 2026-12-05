export function modusPonens(premise1, premise2) {
    if (!premise1.includes("→")) return null;

    const parts = premise1.split("→");

    if (parts.length !== 2) return null;

    const [ antecedent, consequent ] = parts.map(item => item.trim())

    if (premise2 !== antecedent) return null;
    
    return consequent
}

export function modusTollens(premise1, premise2) {
    if (!premise1.includes("→")) return null;

    const parts = premise1.split("→");

    if (parts.length !== 2) return null;

    const [ antecedent, consequent ] = parts.map(item => item.trim())
    const negatedCons = `-${consequent}`

    if (premise2 !== negatedCons) return null;

    return "-" + antecedent
}

export function hypotheticalSyllogism(premise1, premise2) {
    if (!premise1.includes("→") || !premise2.includes("→")) return null;

    const [ antecedent1, consequent1 ] = premise1.split("→").map(item => item.trim())
    const [ antecedent2, consequent2 ] = premise2.split("→").map(item => item.trim())

    if (consequent1 !== antecedent2) return null;

    return `${antecedent1} → ${consequent2}`;
}

export function disjunctiveSyllogism(premise1, premise2) {
    if (!premise1.includes("∨") && !premise2.includes("-")) return null;

    const [ antecedent, consequent ] = premise1.split("∨").map(item => item.trim());

    if (premise2.split("-").map(item => item.trim())[1] !== antecedent) return null;

    return consequent
}

export function conjunction(premise1, premise2) {
    premise1 = premise1.trim()
    premise2 = premise2.trim()

    if (premise1 === premise2) return null; 
    
    return `${premise1} ∧ ${premise2}`;
}

export function simplification(premise) {
    if (!premise.includes("∧")) return null;

    const parts = premise.split("∧")

    return parts[0].trim();
}

export function addition(premise, newConsequent) {
    premise = premise.trim();
    newConsequent = newConsequent.trim();
    if (newConsequent === premise) return null;
    
    return `${premise} ∨ ${newConsequent}`;
}