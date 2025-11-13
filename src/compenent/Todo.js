import React, { useState, useEffect } from "react";
function TodoList() {
  const [todos, setTodos] = useState([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((response) => response.json())
      .then((data) => setTodos(data.slice(0,20)))
      .catch((error) => console.error("Erreur lors du chargement :", error));
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Liste des Tâches</h1>
      <div style={styles.grid}>
        {todos.map((todo) => (
          <div
            key={todo.id}
            style={{
              ...styles.card,
              backgroundColor: todo.completed ? "#d4edda" : "#f8f9fa",
              border: todo.completed
                ? "2px solid #28a745"
                : "2px dashed #6c757d",
            }}
          >
            <h3>{todo.title}</h3>
            <p>
              Statut :{" "}
              <strong style={{ color: todo.completed ? "#28a745" : "#6c757d" }}>
                {todo.completed ? "Terminée": "Non terminée"}
              </strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// 🎨 Styles simples
const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#ffffff",
  },
  title: {
    textAlign: "center",
    color: "#333",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "15px",
    marginTop: "20px",
  },
  card: {
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
  },
};
export default TodoList;