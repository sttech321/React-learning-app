import { useState } from 'react';

import './App.css';
import { dummyData } from './data/todo';
import TodoItem from './components/TodoItem';
import AddTodoForm from './components/AddTodoForm';
import TodoSummary from './components/TodoSummary';

function App() {
    const [todos, setTodos] = useState(dummyData);

     function setTodoCompleted(id: number, completed: boolean) {
        setTodos(todos =>
                todos.map(todo =>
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

    function deleteAllSelectedTodo(){
        
        setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
    }

    return (
        <main className="py-10 h-screen space-y-5 overflow-y-auto">
            <h1 className="text-center font-bold text-3xl">Your Todo</h1>

            {/* Form centered */}
            <AddTodoForm onSubmit={addTodo} />

            {/* Todo list aligned with form */}
             
                <div className="max-w-lg mx-auto rounded-md p-5 space-y-2">
                    {todos.map((todo, index) => (
                        <TodoItem
                            key={index}
                            todo={todo}
                            onCompleteChange={setTodoCompleted}
                            onDelete={deleteTodo}
                        />
                    ))}
                    {todos.length == 0 && (
                        <p className="text-center py-0">No todo list added yet.</p>
                    )}
                    <TodoSummary todos={todos} deleteAllSelected={deleteAllSelectedTodo} />

                </div>
            
        </main>
    );
}

export default App;
