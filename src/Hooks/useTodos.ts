import { useEffect, useState } from "react";
import { dummyData } from "../data/todo";

export default function useTodos() {
    const [todos, setTodos] = useState(() => {
        const savedTodos = JSON.parse(localStorage.getItem('todos') || '[]');
        return savedTodos.length > 0 ? savedTodos : dummyData;
    });

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    function setTodoCompleted(id: number, completed: boolean) {
        setTodos((todos) =>
            todos.map((todo) =>
                todo.id === id ? { ...todo, completed } : todo
            )
        );
    }

    function addTodo(title: string) {
        setTodos((todos) => [
            {
                id: Date.now(),
                title,
                completed: false,
            },
            ...todos,
        ]);
    }

    function deleteTodo(id: number) {
        setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    }

    function deleteAllSelectedTodo() {
        setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
    }

    return {
        todos,setTodoCompleted, addTodo, deleteTodo, deleteAllSelectedTodo
    }
}
