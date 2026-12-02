import "./QuizUI.css";
import Rules from "../components/Rules"
import { useState } from "react";
import { DndContext } from "@dnd-kit/core";
import Premises from "../components/Premises";
import Droppable from "../components/Droppable";

const ruleList = [
    { id: crypto.randomUUID(), rule: "Modus Ponens" },
    { id: crypto.randomUUID(), rule: "Modus Tollens" },
    { id: crypto.randomUUID(), rule: "Hypothetical Syllogism" },
    { id: crypto.randomUUID(), rule: "Disjunctive Syllogism" },
    { id: crypto.randomUUID(), rule: "Constructive Dilemma" },
    { id: crypto.randomUUID(), rule: "Simplification" },
    { id: crypto.randomUUID(), rule: "Conjunction" },
    { id: crypto.randomUUID(), rule: "Addition" },    
];

// const data = [
//     { id: 1, premises: ["pvq", "-p", "q"] }
// ]

const QuizUI = ({ onClick }) => {
    const [selectedRule, setSelectedRule] = useState(null)
    const [slots, setSlots] = useState({
        "premise-1": null,
        "premise-2": null,
        "rule-slot": null
    })

    function handleDragEnd(event) {
        const draggedItem = event.active.data.current;
        const droppedZone = event.over?.data.current;

        if (!droppedZone) return;

        if (draggedItem.type === droppedZone.accepts) {
            const updatedSlots = { ...slots }

            if (event.over.id === "premise-1") {
                updatedSlots["premise-1"] = draggedItem
            }

            if (event.over.id === "premise-2") {
                updatedSlots["premise-1"] = draggedItem
            }

            if (event.over.id === "rule-slot") {
                updatedSlots["rule-slot"] = draggedItem
            }

            setSlots(updatedSlots)
        }
    }

    return (
        <div className="quiz-ui">
            <div className="main-content">
                <DndContext onDragEnd={handleDragEnd}>
                    <div className="premise-container">
                        <Droppable id="premise-1" accepts="premise">
                            <div>{slots["premise-1"] ? slots["premise-1"].premise.statement : "insert premise 1"}</div>
                        </Droppable>

                        <Droppable id="premise-2" accepts="premise">
                            <div>{slots["premise-2"] ? slots["premise-2"].premise.statement : "insert premise 2"}</div>
                        </Droppable>

                        <Droppable id="rule-slot" accepts="rule">
                            <div className="inserted-item">{slots["rule-slot"] ? slots["rule-slot"].rule.rule : "insert rule"}</div>
                        </Droppable>                    
                    </div>
                    <div className="rules-container">
                        {/* {data[0].premises.map(premise => 
                            <Premises premise={premise}/>
                        )} */}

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

export default QuizUI