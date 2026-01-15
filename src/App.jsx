import { useEffect, useState } from "react";
import { Link } from "react-router";
import "./App.css";
import ListStyled from "./components/ListStyled";
import ItemList from "./components/itemList";
import { getPosts } from "./services/api";

function App() {
  const [tareas, setTareas] = useState([]);
  const [tareaInput, setTareaInput] = useState("");

  const agregarTarea = () => {
    if (tareaInput.trim() === "") return;
    setTareas([...tareas, tareaInput]);
    setTareaInput("");
  };

  //useEffect es un hook que se ejecuta cuando el componente se monta o cuando cambian las dependencias que
  //le debes pasar 2 parámetros, el primero es una función y el segundo un array de dependencias (del cual depende el hook)
  useEffect(() => {
    getPosts().then((post) => console.log(post));
  }, []);

  return (
    <>
      <h1>TODO List</h1>
      <input
        type="text"
        placeholder="Add a new task"
        value={tareaInput}
        onChange={(e) => setTareaInput(e.target.value)}
      />

      <button onClick={agregarTarea}>Add</button>

      <ListStyled>
        {tareas.map((tarea, index) => (
          <ItemList key={index}>{tarea}</ItemList>
        ))}
      </ListStyled>
      <Link to="/Hola">Ir a Hola</Link>
    </>
  );
}

export default App;
