import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { updateTodo } from "../features/todoSlice/todoSlice";

function UpdateTodo({ selectedTodo }) {
  const [updatedTodo, setUpdatedTodo] = useState(selectedTodo.todo);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(
      updateTodo({
        id: selectedTodo.id,
        todo: updatedTodo,
      })
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-x-3 mt-12">
      <input
        type="text"
        className="w-80 bg-gray-800 rounded border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
        placeholder="Enter a Todo..."
        value={updatedTodo}
        onChange={(e) => setUpdatedTodo(e.target.value)}
      />
      <button
        type="submit"
        className="text-white bg-green-800 border-0 py-2 px-6 focus:outline-none hover:bg-green-500 rounded text-lg"
      >
        Update
      </button>
    </form>
  );
}

export default UpdateTodo;
