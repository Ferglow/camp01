import "./App.css";
import Testimonio from "./components/Testimonio";

function App() {
  return (
    <div className="App">
      <div className="contenedor-principal">
        <h1>Comunidad de Desarrolladores en America Latina:</h1>
        <Testimonio
          nombre="Fernando Andres Hernandez"
          pais="México"
          imagen="uno"
          cargo="Ingeniería en Informática"
          empresa="Universidad Nacional"
          testimonio="Me gusta mucho la programación y disfruto aprender nuevas tecnologías. Este curso me ha ayudado a mejorar mis habilidades y a entender mejor los conceptos fundamentales de la informática."
        />
        <Testimonio
          nombre="Fernando Andres Hernandez"
          pais="México"
          imagen="dos"
          cargo="Ingeniería en Informática"
          empresa="Universidad Nacional"
          testimonio="Me gusta mucho la programación y disfruto aprender nuevas tecnologías. Este curso me ha ayudado a mejorar mis habilidades y a entender mejor los conceptos fundamentales de la informática."
        />
        <Testimonio
          nombre="Fernando Andres Hernandez"
          pais="México"
          imagen="tres"
          cargo="Ingeniería en Informática"
          empresa="Universidad Nacional"
          testimonio="Me gusta mucho la programación y disfruto aprender nuevas tecnologías. Este curso me ha ayudado a mejorar mis habilidades y a entender mejor los conceptos fundamentales de la informática."
        />
        <Testimonio
          nombre="Fernando Andres Hernandez"
          pais="México"
          imagen="cuatro"
          cargo="Ingeniería en Informática"
          empresa="Universidad Nacional"
          testimonio="Me gusta mucho la programación y disfruto aprender nuevas tecnologías. Este curso me ha ayudado a mejorar mis habilidades y a entender mejor los conceptos fundamentales de la informática."
        />
      </div>
    </div>
  );
}

export default App;
