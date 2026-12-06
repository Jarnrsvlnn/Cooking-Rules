import "./QuizUI.css";
import Rules from "../components/Rules"
import { useState } from "react";
import { DndContext } from "@dnd-kit/core";
import Premises from "../components/Premises";
import Droppable from "../components/Droppable";
import { problems } from "../data/problems";
import { 
    addition, 
    conjunction, 
    constructiveDilemma, 
    disjunctiveSyllogism, 
    hypotheticalSyllogism, 
    modusPonens, 
    modusTollens, 
    simplification 
} from "../logic/inference";   

const ruleList = [
    { id: crypto.randomUUID(), rule: "MP" },
    { id: crypto.randomUUID(), rule: "MT" },
    { id: crypto.randomUUID(), rule: "HS" },
    { id: crypto.randomUUID(), rule: "DS" },    
    { id: crypto.randomUUID(), rule: "CD" },
    { id: crypto.randomUUID(), rule: "Simp" },
    { id: crypto.randomUUID(), rule: "Conj" },
    { id: crypto.randomUUID(), rule: "Add" },    
];

function QuizUI () {
    const [craftingSlot, setCraftingSlot] = useState({
        "premise-1": null,
        "premise-2": null,
        "rule-slot": null
    });
    const [craftingResult, setCraftingResult] = useState(null);
    const [showAdditionInput, setShowAdditionInput] = useState(false);
    const [additionInputValue, setAdditionInputValue] = useState("");
    const [currentProblem, setCurrentProblem] = useState(0);
    const problem = problems[currentProblem]
    const [premises, setPremises] = useState(problem.premises);
    const [showSuccess, setShowSuccess] = useState(false);

    function handleDragEnd(event) {
        const draggedItem = event.active.data.current;
        const droppedZone = event.over?.data.current;

        if (!droppedZone) return;

        if (draggedItem.type === droppedZone.accepts) {
            if (event.over.id === "derived-slot") {
                handleSetPremises(draggedItem.premise.statement, draggedItem.premise.derivedFrom)
                setCraftingResult(null)
                setCraftingSlot({
                    "premise-1": null,
                    "premise-2": null,
                    "rule-slot": null
                })

                return;
            }

            const updatedSlots = { ...craftingSlot }

            if (event.over.id === "premise-1") {
                updatedSlots["premise-1"] = draggedItem
            }

            if (event.over.id === "premise-2") {
                updatedSlots["premise-2"] = draggedItem
            }

            if (event.over.id === "rule-slot") {
                updatedSlots["rule-slot"] = draggedItem
            }

            setCraftingResult(null);    
            setCraftingSlot(updatedSlots);

            if (checkCraftingSlots(updatedSlots)) {
                const selectedRule = updatedSlots["rule-slot"].rule.rule;

                if (selectedRule === "Add") {
                    setShowAdditionInput(true);
                } else {
                    handleCrafting(updatedSlots);
                }
            }
        }
    }

    function handleSetPremises(statement, derivedFrom) {
        if (checkPremiseExists(premises, statement)) return;

        const derivedPremise = {
            id: crypto.randomUUID(),
            statement: statement,
            type: "derived",
            derivedFrom: derivedFrom
        }

        const updatedPremise = [...premises, derivedPremise];

        setPremises(updatedPremise)

        if (statement === problem.conclusion) setShowSuccess(true); 
    }

    function handleCrafting(slots) {
        const premise1 = slots["premise-1"].premise.statement;
        const premise2 = slots["premise-2"] ? slots["premise-2"].premise.statement : null
        const rule = slots["rule-slot"].rule.rule;
        const requiredPremiseCount = getRequiredPremises(rule)

        if (requiredPremiseCount === 2) {
            if (rule === "MP") {
                const result = modusPonens(premise1, premise2);

                if (result) {
                    setCraftingResult({
                        id: crypto.randomUUID(),
                        statement: result,
                        derivedFrom: {
                            premises: [slots["premise-1"].premise.id, slots["premise-2"].premise.id],
                            rule: rule  
                        }
                    });
                }
            }

            if (rule === "MT") {
                const result = modusTollens(premise1, premise2);

                if (result) {
                    setCraftingResult({
                        id: crypto.randomUUID(),
                        statement: result,
                        derivedFrom: {
                            premises: [slots["premise-1"].premise.id, slots["premise-2"].premise.id],
                            rule: rule
                        }
                    });
                }
            }

            if (rule === "HS") {
                const result = hypotheticalSyllogism(premise1, premise2);

                if (result) {
                    setCraftingResult({
                        id: crypto.randomUUID(),
                        statement: result,
                        derivedFrom: {
                            premises: [slots["premise-1"].premise.id, slots["premise-2"].premise.id],
                            rule: rule
                        }
                    });
                }
            }

            if (rule === "DS") {
                const result = disjunctiveSyllogism(premise1, premise2);

                if (result) {
                    setCraftingResult({
                        id: crypto.randomUUID(),
                        statement: result,
                        derivedFrom: {
                            premises: [slots["premise-1"].premise.id, slots["premise-2"].premise.id],
                            rule: rule
                        }
                    });
                }
            }

            if (rule === "CD") {
                const result = constructiveDilemma(premise1, premise2);

                if (result) {
                    setCraftingResult({
                        id: crypto.randomUUID(),
                        statement: result,
                        derivedFrom: {
                            premises: [slots["premise-1"].premise.id, slots["premise-2"].premise.id],
                            rule: rule
                        }
                    });
                }
            }

            if (rule === "Conj") {
                const result = conjunction(premise1, premise2);

                if (result) {
                    setCraftingResult({
                        id: crypto.randomUUID(),
                        statement: result,
                        derivedFrom: {
                            premises: [slots["premise-1"].premise.id, slots["premise-2"].premise.id],
                            rule: rule
                        }
                    });
                }
            }
        }

        if (requiredPremiseCount === 1) {
            if (rule === "Simp") {
                const result = simplification(premise1);

                if (result) {
                    setCraftingResult({
                        id: crypto.randomUUID(),
                        statement: result,
                        derivedFrom: {
                            premises: [slots["premise-1"].premise.id],
                            rule: rule
                        }
                    });
                }
            }

            if (rule === "Add") {
                const result = addition(premise1, additionInputValue);

                if (result) {
                    setCraftingResult({
                        id: crypto.randomUUID(),
                        statement: result,
                        derivedFrom: {
                            premises: [slots["premise-1"].premise.id],
                            rule: rule
                        }
                    });       
                    
                    setAdditionInputValue("")
                    setShowAdditionInput(false)
                }
            }
        }
    }

    function handleAdditionInput(e) {
        setAdditionInputValue(e.target.value)
    }

    function handleNextProblem() {
        if (currentProblem === problems.length - 1) {
            // completion of game
            return;
        }

        const nextProblem = currentProblem + 1;
        
        setCurrentProblem(nextProblem);
        setPremises(problems[nextProblem].premises);
        setShowSuccess(false);

        setCraftingSlot({
            "premise-1": null,
            "premise-2": null,
            "rule-slot": null
        });

        setCraftingResult(null)
        setShowAdditionInput(false);
        setAdditionInputValue("");
    }

    return (
        <div className="quiz-ui">
            {showSuccess && (
                <div className="success-alert">
                    <h2>Problem Completed</h2>
                    <button onClick={handleNextProblem}>Next Problem</button>
                </div>
            )}

            <DndContext onDragEnd={handleDragEnd}>
                <div className="premise-container">
                    <div className="pre-defined-premise">
                        {premises.map((premise) => 
                            <div key={premise.id} className="current-premise-display">{premise.statement}</div>
                        )}
                    </div>

                    <Droppable id="derived-slot" accepts="derived-premise"></Droppable>
                </div>

                <div className="crafting-table">
                    <div className="upper-section">
                        <div className="craftables">
                            <Droppable id="premise-1" accepts="premise">
                                {craftingSlot["premise-1"] ? craftingSlot["premise-1"].premise.statement : "insert premise 1"}
                            </Droppable>

                            {showAdditionInput ? (
                                <input type="text" value={additionInputValue} placeholder="Enter premise" onChange={handleAdditionInput}/>
                            ) : (
                                <Droppable id="premise-2" accepts="premise">
                                    {craftingSlot["premise-2"] ? craftingSlot["premise-2"].premise.statement : "insert premise 2"}
                                </Droppable>
                            )}
                            {showAdditionInput && (
                                <button onClick={() => handleCrafting(craftingSlot)}>
                                    Confirm
                                </button>
                            )}


                            <Droppable id="rule-slot" accepts="rule">
                                {craftingSlot["rule-slot"] ? craftingSlot["rule-slot"].rule.rule : "insert rule"}
                            </Droppable> 
                        </div>

                        <div className="derived-premise">   
                            {craftingResult && (
                                <Premises
                                    premise={craftingResult}
                                    type="derived-premise"
                                />
                            )}
                        </div>
                    </div>

                    <div className="lower-section">
                        <div className="premise-inventory">
                            {premises.map((premise) => 
                                <Premises key={premise.id} premise={premise} type="premise"/>
                            )}
                        </div>

                        <div className="rules-inventory"> 
                            {ruleList.map((rule) =>
                                <Rules key={rule.id} rule={rule}/>
                            )}
                        </div>
                    </div>
                </div>
            </DndContext>
        </div>
    );
}

function checkPremiseExists(premises, statement) {
    return premises.some(premise => premise.statement === statement);
}

function getRequiredPremises(rule) {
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

function checkCraftingSlots(craftingSlot) {
    if (!craftingSlot["rule-slot"]) return false;
    
    const rule = craftingSlot["rule-slot"].rule.rule;
    const premiseCount = getRequiredPremises(rule);
    
    if (premiseCount === 0) return false;
    if (!craftingSlot["premise-1"]) return false;
    if (premiseCount === 2 && !craftingSlot["premise-2"]) return false;
        
    return true;
}

export default QuizUI