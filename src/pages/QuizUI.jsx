import "./QuizUI.css";
import Draggable from "../components/Draggable"
import { useState } from "react";
import { DndContext } from "@dnd-kit/core";
import Premises from "../components/Premises";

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

const QuizUI = ({ onClick }) => {
    const [rules, setRules] = useState(ruleList)

    return (
        <div className="quiz-ui">
            <DndContext>
                <div className="premise-container">
                    <Premises />
                </div>
                <div className="rules-container">
                    {rules.map((rule) =>
                        <Draggable key={rule.id} rule={rule}/>
                    )}
                </div>
            </DndContext>

            {/* <h1>Quiz page</h1>
            <button onClick={onClick}>Home</button> */}
        </div>
    );
}

export default QuizUI