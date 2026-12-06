import { useDraggable } from "@dnd-kit/core";
import "./Premises.css"

export default function Premises({ premise, type, slotID}) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: slotID ? `slot-${slotID}-${premise.id}` : premise.id,
        data: {
            type: slotID ? "slot-item" : type,
            premise: premise,
            slotID: slotID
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

