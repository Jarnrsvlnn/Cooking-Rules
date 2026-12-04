export function modusPonens(premise1, premise2) {
    const parts = premise1.split("→");

    if (parts.length !== 2) return null;

    const antecedent = parts[0].trim()
    const consequent = parts[1].trim()

    if (premise2 !== antecedent) return null;
    
    return consequent
}   