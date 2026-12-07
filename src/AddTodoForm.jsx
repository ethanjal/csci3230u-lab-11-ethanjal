import { useState } from "react";
export default function AddTodoForm({onAdd}) {
    const [text, setText] = useState("");
// <input value={text} onChange={(e) => setText(e.target.value)} … />
// on submit: onAdd(text.trim()), then setText("")
    function handleSubmit(event) {
        event.preventDefault();
        // …call onAdd with input.value (trimmed), then input.value = ""
        onAdd(text.trim());
        setText("")
    }
    // <form onSubmit={handleSubmit}>: an <input name="text" placeholder="Add a todo…"> + an "Add" button
    return(
        <form onSubmit={handleSubmit}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a todo…"/>
            <button type="submit">Add</button>
        </form>
    )
}