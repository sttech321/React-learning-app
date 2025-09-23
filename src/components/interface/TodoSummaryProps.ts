import { Todo } from "../../types/todo";

export interface TodoItemProps {
    todos:Todo[];
    deleteAllSelected:() => void;
}