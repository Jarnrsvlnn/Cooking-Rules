import { isValidProposition, parseConditional } from "./validationHelper";

export function modusPonens(premise1, premise2) {
    const parsedConditional = parseConditional(premise1);

    if (!parsedConditional) return null;

    if (premise2.trim !== parsedConditional.antecedent) return null;

    return parsedConditional.consequent;   
}

export function modusTollens(premise1, premise2) {
    const parsedConditional = parseConditional(premise1);

    if (!parsedConditional) return null;

    const negatedCons = `-${parsedConditional.consequent}`

    if (premise2.trim() !== negatedCons) return null;

    return `-${parsedConditional.antecedent}`;
}

export function hypotheticalSyllogism(premise1, premise2) {
    const parsedCondition1 = parseConditional(premise1);
    const parsedCondition2 = parseConditional(premise2);

    if (!parsedCondition1 || !parsedCondition2) return null;

    const { antecedent: antecedent1, consequent: consequent1 }   = parsedCondition1
    const { antecedent: antecedent2, consequent: consequent2 } = parsedCondition2

    if (consequent1 !== antecedent2) return null;

    return `${antecedent1} → ${consequent2}`;
}

export function disjunctiveSyllogism(premise1, premise2) {
    if (!premise1.includes("∨") && !premise2.includes("-")) return null;

    const [ antecedent, consequent ] = premise1.split("∨").map(item => item.trim());

    if (premise2.split("-").map(item => item.trim())[1] !== antecedent) return null;

    return consequent
}

export function constructiveDilemma(premise1, premise2) {
    const pattern1 = /^\(([a-zA-Z]) → ([a-zA-Z])\) ∧ \(([a-zA-Z]) → ([a-zA-Z])\)$/;
    const pattern2 = /^([a-zA-Z]) ∨ ([a-zA-Z])$/;

    const match1 = premise1.trim().match(pattern1);
    const match2 = premise2.trim().match(pattern2);

    if (!match1 || !match2) return null;

    const [, p, q, r, s] = match1;
    const [, p2, r2] = match2;

    if (p !== p2 || r !== r2) return null;

    return `${q} ∨ ${s}`;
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