import { useDroppable } from "@dnd-kit/core";

export default function Premises() {
    const { isOver, setNodeRef } = useDroppable({
        id: "answer-slot"
    });

    const style = {
        backgroundColor: isOver ? "#d1fae5" : "#eeeeee",
        border: "2px dashed #888",
        padding: "30px"
    };

    return (
        <div ref={setNodeRef} style={style}>
            Drop rule here
        </div>
    );
}

