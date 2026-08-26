import Image from "next/image";
import styles from "./page.module.css";
import Pokemones from "../data/Pokedex.json"

export default function Home() {
  return (
    <div>
      <h1>Pokedex</h1>
      <div className="contenedor_main">
        {
          Pokemones.map((pokemon,i) => 
            (<div className="contenedor_pokemon" key={i}>
              <img src={"iconos/" + pokemon.id + ".jpg"} alt={"imagen de: "+pokemon.nombre} height="80px" width="80px"></img> 
              <div>ID: {pokemon.id}</div>
              <div>Nombre: {pokemon.nombre}</div> 
            </div>)
          )
        }
      </div>
    </div>
  );
}
