import { useDraggable } from "@dnd-kit/core";
import "./Rules.css"

export default function Rules ({ rule }) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: rule.id,
        data: {
            type: "rule",
            rule: rule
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
            <h1>{rule.rule}</h1>
        </div>
    );
}