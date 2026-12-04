import { useDraggable } from "@dnd-kit/core";
import "./Premises.css"

export default function Premises({ premise , type}) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: premise.id,
        data: {
            type: type,
            premise: premise
        }
    });

    const style = transform ? {
            transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        } : undefined;

    return (
        <div 
        ref={setNodeRef}
        {...listeners}
        {...attributes}
        style={style}
        className="draggable-premise">
            {premise.statement}
        </div>
    );
}

