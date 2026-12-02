import { useDroppable } from "@dnd-kit/core";

export default function Droppable({ id, accepts, children }) {
    const { isOver, setNodeRef } = useDroppable({
        id: id,
        data: {
            accepts: accepts
        }
    });

    const style = {
        backgroundColor: isOver ? "#d1fae5" : "#eeeeee",
        border: "2px dashed #888",
        margin: "5px",
        width: "7rem",
        height: "4rem"
    };

    return (
        <div ref={setNodeRef} style={style}>
            {children}
        </div>
    );
}

