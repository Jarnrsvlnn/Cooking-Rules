import "./QuizUI.css";
import Rules from "../components/Rules"
import { useState } from "react";
import { DndContext } from "@dnd-kit/core";
import Premises from "../components/Premises";
import Droppable from "../components/Droppable";
import { problems } from "../data/problems";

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

function QuizUI ({ onClick }) {
    const [premises, setPremises] = useState(problems[0].premises);
    const [craftingSlot, setCraftingSlot] = useState({
        "premise-1": null,
        "premise-2": null,
        "rule-slot": null
    })

    function handleDragEnd(event) {
        const draggedItem = event.active.data.current;
        const droppedZone = event.over?.data.current;

        if (!droppedZone) return;

        if (draggedItem.type === droppedZone.accepts) {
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

            setCraftingSlot(updatedSlots)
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
    }

    return (
        <div className="quiz-ui">
            <div className="main-content">
                <DndContext onDragEnd={handleDragEnd}>
                    <div className="premise-container">
                        <div className="pre-defined-premise">
                            {premises.map((premise) => 
                                <Premises key={premise.id} premise={premise} />
                            )}
                        </div>
                        
                        <div className="answered-premise">
                            <Droppable id="premise-1" accepts="premise">
                                {craftingSlot["premise-1"] ? craftingSlot["premise-1"].premise.statement : "insert premise 1"}
                            </Droppable>

                            <Droppable id="premise-2" accepts="premise">
                                {craftingSlot["premise-2"] ? craftingSlot["premise-2"].premise.statement : "insert premise 2"}
                            </Droppable>

                            <Droppable id="rule-slot" accepts="rule">
                                {craftingSlot["rule-slot"] ? craftingSlot["rule-slot"].rule.rule : "insert rule"}
                            </Droppable> 
                        </div>                   
                    </div>
                    <div className="rules-container"> 

                        {ruleList.map((rule) =>
                            <Rules key={rule.id} rule={rule}/>
                        )}
                    </div>
                </DndContext>
            </div>

            <button onClick={onClick}>Home</button>
        </div>
    );
}

function checkPremiseExists(premises, statement) {
    return premises.some(premise => premise.statement === statement);
}
export default QuizUI