//Código relacionado a la interacción con una API externa, esto es un ejemplo de cómo obtener datos desde un servicio web.
//no tiene que ver con el proyecto actual, es solo para conocimiento adicional.

//fetch('https://jsonplaceholder.typicode.com/posts/1')
// .then((response) => response.json())
// .then((json) => console.log(json));

export const getPosts = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  return response.json();
};

// de esta forma usando axios, hay muchos métodos http que se pueden usar como post, put, delete, etc.
import axios from "axios";

export const getPostsAxios = async () => {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/posts/1"
  );
  return response.data;
};
