export const problems = [
    {
        // id yung question number
        id: 1, 
        premises: [
            { id: "p1", statement: "A → B", source: "given", type: "given"},
            { id: "p2", statement: "(B ∨ C) → (D ∧ E)", source: "given", type: "given"},
            { id: "p3", statement: "A", source: "given", type: "given"},
        ],
        conclusion: "D"
    },
    
    {
        id: 2, 
        premises: [
            { id: "p1", statement: "K → L", source: "given", type: "given"},
            { id: "p2", statement: "(M → N) ^ S", source: "given", type: "given"},
            { id: "p3", statement: "N → T", source: "given", type: "given"},
            { id: "p4", statement: "K ∨ M", source: "given", type: "given"},
        ],
        conclusion: "L ∨ T"
    },

    {
        id: 3, 
        premises: [
            { id: "p1", statement: "¬M ^ N", source: "given", type: "given"},
            { id: "p2", statement: "P → M", source: "given", type: "given"},
            { id: "p3", statement: "Q ^ R", source: "given", type: "given"},
            { id: "p4", statement: "(¬P ^ Q) → S", source: "given", type: "given"},
        ],
        conclusion: "S ∨ T"
    },

    {
        id: 4, 
        premises: [
            { id: "p1", statement: "(P → R) → (M → P)", source: "given", type: "given"},
            { id: "p2", statement: "(P ∨ V) → (P → R)", source: "given", type: "given"},
            { id: "p3", statement: "P ∨ M", source: "given", type: "given"},
            { id: "p4", statement: "(¬P ^ Q) → S", source: "given", type: "given"},
        ],
        conclusion: "R ∨ P"
    },

    {
        id: 5, 
        premises: [
            { id: "p1", statement: "(M ∨ N) → (F → G)", source: "given", type: "given"},
            { id: "p2", statement: "D → ¬C", source: "given", type: "given"},
            { id: "p3", statement: "¬C → B", source: "given", type: "given"},
            { id: "p4", statement: "M ^ H", source: "given", type: "given"},
            { id: "p5", statement: "D ∨ F", source: "given", type: "given"},
        ],
        conclusion: "B ∨ G"
    },

    {
        id: 6, 
        premises: [
            { id: "p1", statement: "(¬F ∨ X) → (P ∨ T)", source: "given", type: "given"},
            { id: "p2", statement: "F → P", source: "given", type: "given"},
            { id: "p3", statement: "¬P", source: "given", type: "given"},
        ],
        conclusion: "T"
    },

    {
        id: 7, 
        premises: [
            { id: "p1", statement: "¬M → Q", source: "given", type: "given"},
            { id: "p2", statement: "R → ¬T", source: "given", type: "given"},
            { id: "p3", statement: "¬M ∨ R", source: "given", type: "given"},
        ],
        conclusion: "Q ∨ ¬T"

    },

      {
        id: 8, 
        premises: [
            { id: "p1", statement: "(¬M ^ ¬N) → [(¬M ∨ H) ] → (K ^ L)", source: "given", type: "given"},
            { id: "p2", statement: "¬M ^ (C → D)", source: "given", type: "given"},
            { id: "p3", statement: "¬N ^ (F ↔ G)", source: "given", type: "given"},
        ],
        conclusion: "K ^ ¬N"

    },


];