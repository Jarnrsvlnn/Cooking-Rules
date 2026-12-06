import { parseConditional, normalizeProposition, splitAtTopLevelOperator, getTopLevelOperators } from "./validationHelper";

export function modusPonens(premise1, premise2) {
    const parsed = parseConditional(premise1);

    console.log("Received premise 1:", premise1);
    console.log("Received premise 2:", premise2);
    console.log("Parsed conditional:", parsed);

    if (!parsed) return null;

    console.log("Antecedent comparison:", 
        premise2.trim() === parsed.antecedent
    );

    if ( normalizeProposition(premise2) !== normalizeProposition(parsed.antecedent)) return null;

    return normalizeProposition(parsed.consequent);
}

export function modusTollens(premise1, premise2) {
    const parsedConditional = parseConditional(premise1);

    if (!parsedConditional) return null;

    const negatedCons = `-${parsedConditional.consequent}`

    if (normalizeProposition(premise2) !== normalizeProposition(negatedCons)) return null;

    return `-${parsedConditional.antecedent}`;
}

export function hypotheticalSyllogism(premise1, premise2) {
    const parsedCondition1 = parseConditional(normalizeProposition(premise1));
    const parsedCondition2 = parseConditional(normalizeProposition(premise2));

    if (!parsedCondition1 || !parsedCondition2) return null;

    const { antecedent: antecedent1, consequent: consequent1 } = parsedCondition1;
    const { antecedent: antecedent2, consequent: consequent2 } = parsedCondition2;

    if (normalizeProposition(consequent1) !== normalizeProposition(antecedent2)) return null;

    return `${antecedent1} → ${consequent2}`;
}

export function disjunctiveSyllogism(premise1, premise2) {
    const parts = splitAtTopLevelOperator(premise1, "∨");

    if (!parts) return null;

    const [left, right] = parts;

    const normalizedPremise = normalizeProposition(premise2);

    if (normalizedPremise === normalizeProposition(`-${left}`)) {
        return right;
    }

    if (normalizedPremise === normalizeProposition(`-${right}`)) {
        return left;
    }

    return null;
}

export function constructiveDilemma(premise1, premise2) {
    const conditionalParts = splitAtTopLevelOperator(premise1, "∧");
    const disjunctionParts = splitAtTopLevelOperator(premise2, "∨");

    if (!conditionalParts || !disjunctionParts) return null;

    const conditional1 = parseConditional(
        normalizeProposition(conditionalParts[0])
    );

    const conditional2 = parseConditional(
        normalizeProposition(conditionalParts[1])
    );

    if (!conditional1 || !conditional2) return null;

    const [left, right] = disjunctionParts;

    if (normalizeProposition(conditional1.antecedent) !== normalizeProposition(left) || normalizeProposition(conditional2.antecedent) !== normalizeProposition(right)) return null;

    return `${conditional1.consequent} ∨ ${conditional2.consequent}`;
}

export function conjunction(premise1, premise2) {
    premise1 = normalizeProposition(premise1);
    premise2 = normalizeProposition(premise2);

    if (premise1 === premise2) return null;

    return `(${premise1}) ∧ (${premise2})`;
}

export function simplification(premise) {
    premise = normalizeProposition(premise);

    const parts = splitAtTopLevelOperator(premise, "∧");

    if (!parts) return null;

    return parts[0];
}

export function addition(premise, newConsequent) {
    if (newConsequent === null || !newConsequent.trim()) return null;

    const propositionLength = getTopLevelOperators(premise).length;
    
    premise = premise.trim();
    newConsequent = newConsequent.toUpperCase().trim();

    if (normalizeProposition(newConsequent) === normalizeProposition(premise)) return null;
    
    return propositionLength >= 1 ? `(${premise}) ∨ ${newConsequent}` : `${premise} ∨ ${newConsequent}`;
}