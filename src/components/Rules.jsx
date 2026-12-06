import { useDraggable } from "@dnd-kit/core";
import "./Rules.css"

export default function Rules ({ rule, slotID }) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: slotID ? `slot-${slotID}-${rule.id}` : rule.id,
        data: {
            type: slotID ? "slot-item" : "rule",
            rule: rule,
            slotID: slotID
        }
    })

    const style = transform ? {
            transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        } : undefined;
    
    return (
        <div
        ref={setNodeRef}
        {...listeners}
        {...attributes}
        style={style}
        className="draggable-rules">
            {rule.rule}
        </div>  
    );
}