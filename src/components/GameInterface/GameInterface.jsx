/* eslint-disable no-unused-vars */
import { useState } from "react";
import "./GameInterface.css";
import Home from "../../pages/Home";
import QuizUI from "../../pages/QuizUI";

function GameInterface () {
    return (
        <div className="game-interface">
            <QuizUI/>
        </div>
    );
}

export default GameInterface