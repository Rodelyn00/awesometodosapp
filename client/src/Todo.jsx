export default function Todo(props) {

  const updateTodo = async (todoId, todoStatus) => {
    const res = await fetch(`/api/todos/${todoId}`, {
      method: "PUT",
      body: JSON.stringify({ status: !todoStatus }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const json = await res.json();

    if (json.acknowledged) {
      props.setTodos((currentTodos) =>
        currentTodos.map((todo) =>
          todo._id === todoId
            ? { ...todo, status: !todo.status }
            : todo
        )
      );
    }
  };

  // ✅ DELETE FUNCTION (already correct, just clean version)
  const deleteTodo = async (todoId) => {
    const res = await fetch(`/api/todos/${todoId}`, {
      method: "DELETE",
    });

    const json = await res.json();

    if (json.acknowledged) {
      props.setTodos((currentTodos) =>
        currentTodos.filter((todo) => todo._id !== todoId)
      );
    }
  };

  return (
    <div className="todo">
      <p>{props.todo.todo}</p>

      <div className="mutations">
        {/* ✅ TOGGLE STATUS */}
        <button
          className="todo__status"
          onClick={() => updateTodo(props.todo._id, props.todo.status)}
        >
          {props.todo.status ? "☑" : "☐"}
        </button>

        {/* ✅ DELETE TODO */}
        <button
          className="todo__delete"
          onClick={() => deleteTodo(props.todo._id)}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}