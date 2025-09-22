import { Trash2 } from "lucide-react";
import { TodoItemProps } from "./interface/TodoItem";

 

function TodoItem({todo, onCompleteChange, onDelete}: TodoItemProps) {

    
    return (
        <div className="flex items-center gap-1">
            <label className="flex items-center gap-2 border px-4 py-2 rounded-md border-gray-400 hover:grayscale cursor-pointer grow">
                <input type="checkbox" className="scale-125" checked={todo.completed} onChange={(e) => onCompleteChange(todo.id, e.target.checked)} />
                    <span className={todo.completed ? 'line-through text-gray-400' : ''} >
                        {todo.title}
                    </span>
            </label>
            <button>
                <Trash2 size={20} className=" text-gray-400" onClick={() =>onDelete(todo.id)}/>
            </button>
        </div>
    );

} 

export default TodoItem;