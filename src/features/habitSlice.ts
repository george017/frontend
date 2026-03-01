import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchHabits } from "./habitAPI";



// 1. Definición de la estructura de un Hábito
type Habit = {
  _id: string;
  title: string;
  description: string;
  createdAt: string;
  days: number;
  lastDone: Date;
  lastUpdate: Date;
}

// 2. Definición del estado inicial
type HabitState = {
  habits: Habit[];
}

const initialState: HabitState = {
  habits: []
}

// 3. Función asíncrona para traer los datos (Thunk)
export const fetchHabitsThunk = createAsyncThunk("habit/fetchHabits", async () => {
  return await fetchHabits();
});

// 4. Configuración del Slice (Lógica de Redux)
const habitSlice = createSlice({
  name: "habits",
  initialState,
  reducers: {
    addHabits: (state, action) => {
      state.habits = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchHabitsThunk.fulfilled, (state, action) => {
      state.habits = action.payload;
    })
  }
});

// 5. Exportación de las acciones y el reducer
export const { addHabits } = habitSlice.actions;
export default habitSlice.reducer;