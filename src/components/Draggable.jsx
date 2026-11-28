import { useDraggable } from "@dnd-kit/core";
import "./Draggable.css"

export default function Draggable ({ rule }) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: rule.id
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
        className="draggable">
            <h1>{rule.rule}</h1>
        </div>
    );
}