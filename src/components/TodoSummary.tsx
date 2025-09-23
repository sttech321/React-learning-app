import { Trash } from "lucide-react";
import { TodoItemProps } from "./interface/TodoSummaryProps";

export default function TodoSummary({todos, deleteAllSelected}: TodoItemProps) {

   const completedTodo = todos.filter((todo) => todo.completed);


    return(
        <div className="text-center space-y-2">
            <p>
                {completedTodo.length}/{todos.length} todo completed.
            </p>
                    {completedTodo.length > 0 && (
                        <button className="text-red-600 text-sm font-semibold cursor-pointer" onClick={deleteAllSelected}> Delete All Completed </button>
                    )}
        </div>
    )

}