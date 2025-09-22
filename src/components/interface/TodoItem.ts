import { Todo } from "../../types/todo";

export interface TodoItemProps {
    todo:Todo,
    onCompleteChange: (id:number , completed:boolean ) => void ;
    onDelete: (id:number) => void;
}