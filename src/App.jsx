// import React, { useState } from 'react'

// const App = () => {

//   const [input , setInput] = useState("")
//   const [allArry , setAllArry] = useState([])
//   const [update , setUpdate] = useState(null)
//   const [up , setUp]= useState(false)

//   let handlechange = (e)=> {
//     setInput(e.target.value);
//   }

//   let handleClick = ()=> {
//     if(!input.trim()) return
//     setAllArry([...allArry, input])
//     setInput("")
//   }

//   let handleDelete = (index)=> {
//     let newArry = [...allArry];
//     newArry.splice(index , 1)
//     setAllArry(newArry)
//   }

//   let handleEdit = (index, item)=> {
//     setInput(item)
//     setUpdate(index)
//     setUp(true)
//   }

//   let handleUpdate = ()=> {
//     let newArry = [...allArry];
//     newArry[update] = input
//     setAllArry(newArry)
//     setInput("")
//     setUp(false)
//   }

//   return (
//     <>
//     <h1>TODO</h1>
//     {/* <input value={input} onChange={handlechange} type="text" /> */}
//     <input value={input} onChange={handlechange} onKeyDown={(e) => {
//     if (e.key === "Enter") {
//       up ? handleUpdate() : handleClick();
//     }
//   }}
//   type="text"/>

//     {
//       up ? 
//       <button disabled={!input.trim()} onClick={handleUpdate}>Update</button>
//       :
//       <button onClick={handleClick}>Submit</button>
//     }

//     <ol>
//       {
//         allArry.map((item, index)=> (
//           <li key={index}>
//             {item}
//             <button onClick={()=>handleEdit(index, item)}>Edit</button>
//             <button onClick={()=>handleDelete(index)}>Delete</button>
//           </li>
//         ))
//       }
//     </ol>

//     </>
//   )
// }

// export default App


//! profitional 

import React, { useState } from "react";

const App = () => {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  // Handle Input
  const handleChange = (e) => {
    setInput(e.target.value);
  };

  // Add Todo
  const handleAdd = () => {
    if (!input.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: input.trim(),
    };

    setTodos((prev) => [...prev, newTodo]);
    setInput("");
  };

  // Delete Todo
  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // Edit Todo
  const handleEdit = (todo) => {
    setInput(todo.text);
    setEditId(todo.id);
  };

  // Update Todo
  const handleUpdate = () => {
    if (!input.trim()) return;

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === editId ? { ...todo, text: input.trim() } : todo
      )
    );

    setEditId(null);
    setInput("");
  };

  // Handle Enter Key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      editId ? handleUpdate() : handleAdd();
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>TODO</h1>

      <input
        type="text"
        value={input}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Enter your task..."
      />

      {editId ? (
        <button disabled={!input.trim()} onClick={handleUpdate}>
          Update
        </button>
      ) : (
        <button disabled={!input.trim()} onClick={handleAdd}>
          Submit
        </button>
      )}

      <ol>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => handleEdit(todo)}>Edit</button>
            <button onClick={() => handleDelete(todo.id)}>Delete</button>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default App;