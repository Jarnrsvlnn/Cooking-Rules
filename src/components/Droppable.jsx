import { useDroppable } from "@dnd-kit/core";
import "../pages/QuizUI.css";

export default function Droppable({ id, accepts, children }) {
    const { isOver, setNodeRef } = useDroppable({
        id: id,
        data: {
            accepts: accepts
        }
    });

    return (
        <div ref={setNodeRef} className="inserted-item">
            {children}
        </div>
    );
}

