import "./QuizUI.css";
import Rules from "../components/Rules"
import { useState } from "react";
import { DndContext } from "@dnd-kit/core";
import Premises from "../components/Premises";
import Droppable from "../components/Droppable";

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

const problems = [
    [
        { id: "1", statement: "P → Q" },
        { id: "2", statement: "P" },
        { id: "3", statement: "Q → R" }
    ],
];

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
                updatedSlots["premise-2"] = draggedItem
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
                        <div className="pre-defined-premise">
                            {problems[0].map((premise) => 
                                <Premises key={premise.id} premise={premise} />
                            )}
                        </div>
                        
                        <div className="answered-premise">
                            <Droppable id="premise-1" accepts="premise">
                                {slots["premise-1"] ? slots["premise-1"].premise.statement : "insert premise 1"}
                            </Droppable>

                            <Droppable id="premise-2" accepts="premise">
                                {slots["premise-2"] ? slots["premise-2"].premise.statement : "insert premise 2"}
                            </Droppable>

                            <Droppable id="rule-slot" accepts="rule">
                                {slots["rule-slot"] ? slots["rule-slot"].rule.rule : "insert rule"}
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

export default QuizUI