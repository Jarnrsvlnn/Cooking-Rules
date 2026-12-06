export function checkPremiseExists(premises, statement) {
    return premises.some(premise => premise.statement === statement);
}

export function getRequiredPremises(rule) {
    switch (rule) {
        case "MP":
        case "MT":
        case "HS":
        case "DS":
        case "CD":
        case "Conj":
            return 2;

        case "Simp":
        case "Add":
            return 1;

        default:
            return 0;
    }
}

export function checkCraftingSlots(craftingSlot) {
    if (!craftingSlot["rule-slot"]) return false;
    
    const rule = craftingSlot["rule-slot"].rule.rule;
    const premiseCount = getRequiredPremises(rule);
    
    if (premiseCount === 0) return false;
    if (!craftingSlot["premise-1"]) return false;
    if (premiseCount === 2 && !craftingSlot["premise-2"]) return false;
        
    return true;
}