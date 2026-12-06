import { getRequiredPremises } from "../components/utils/helper";
import { modusPonens, modusTollens, hypotheticalSyllogism, disjunctiveSyllogism, constructiveDilemma, conjunction, simplification, addition } from "./inference";

export function decideRule(rule, premise1, premise2, additionInputValue) {
    const requiredPremiseCount = getRequiredPremises(rule);

    if (requiredPremiseCount === 2) {
        if (rule === "MP") return modusPonens(premise1, premise2);
        if (rule === "MT") return modusTollens(premise1, premise2);
        if (rule === "HS") return hypotheticalSyllogism(premise1, premise2);
        if (rule === "DS") return disjunctiveSyllogism(premise1, premise2);
        if (rule === "CD") return constructiveDilemma(premise1, premise2);
        if (rule === "Conj") return conjunction(premise1, premise2);
    }

    if (requiredPremiseCount === 1) {
        if (rule === "Simp") return simplification(premise1);
        if (rule === "Add") return addition(premise1, additionInputValue);
    }

    return null;
}