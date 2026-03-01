import './App.css'
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchHabitsThunk } from "./features/habitSlice";
import type { RootState, AppDispatch } from './features/store';
import Habits from './habits';

function App() {
  const dispatch = useDispatch<AppDispatch>();
  
  // Extraemos los hábitos y, opcionalmente, el estado (si lo tienes en tu slice)
  const habits = useSelector((state: RootState) => state.habits.habits);

  useEffect(() => {
    console.log("1. El componente App se ha montado.");
    
    // Disparamos la acción y capturamos si hay errores en la promesa
    dispatch(fetchHabitsThunk())
      .unwrap()
      .then((data) => {
        console.log("2. ¡Datos recibidos con éxito!", data);
      })
      .catch((error) => {
        console.error("2. Error al obtener hábitos:", error);
      });
  }, [dispatch]);

  // Debug: Ver que tiene la variable 'habits' en cada renderizado
  console.log("3. Renderizando App con hábitos:", habits);

  return (
    <div className="App">
      <h1>Mis Hábitos</h1>
      <hr />
      
      {/* Verificamos si el array existe antes de pasarlo al componente */}
      {habits && habits.length > 0 ? (
        <Habits habits={habits} />
      ) : (
        <div style={{ padding: '20px', color: '#666' }}>
          <p>No hay hábitos disponibles o se están cargando...</p>
          <small>Revisa la pestaña Redux y Console para más detalles.</small>
        </div>
      )}
    </div>
  )
}

export default App;