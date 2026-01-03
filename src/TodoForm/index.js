import React from "react";
import { TodoContext } from "../TodoContext";
import './TodoForm.css'


function TodoForm () {
    const {
        addTodo,
        setOpenModal,

    } = React.useContext(TodoContext);
    const [newTodoValue, setNewTodoValue] = React.useState(''); 

    const onSubmit = (event) => {
        event.preventDefault();
        addTodo(newTodoValue);
        setOpenModal(false);
    };

    const onCalcel = () => {
        setOpenModal(false);
    } 

    const onChange = (event) => {
        setNewTodoValue(event.target.value)
    }

    return(
        <form onSubmit={onSubmit}>
            <label>Escribe tu nuevo TODO</label>
            <textarea 
                placeholder="Cortar Cebolla pra el almuerzo"
                value={newTodoValue}
                onChange={onChange}
            />
            <div className="TodoForm-buttonContainer">
                <button
                    type="button" className="TodoForm-button TodoForm-buttom--cancel"
                    onClick={onCalcel}
                >cancelar</button>
                <button
                    type="submit" className="TodoForm-button TodoForm-buttom--add"
                >Añadir</button>
            </div>
        </form>
    )
}

export { TodoForm };