<template>
  <div class="container">


    <!-- título -->
    <h1>Crear Rutina</h1>

    <!-- input nombre rutina -->
    <input 
      class="input"
      v-model="store.currentRoutine.name"
      placeholder="Nombre de la rutina"
    />

    <!-- ========================= -->
    <!-- BUSCADOR -->
    <!-- ========================= -->
    <input 
      class="input"
      v-model="search"
      placeholder="Buscar ejercicio..."
    />

    <!-- lista de resultados -->
    <div class="results">

      <div 
        v-for="(ex, i) in filteredExercises" 
        :key="i"
        class="result"
        @click="addExercise(ex)"
      >
        <!-- imagen -->
        <img :src="ex.img" />

        <!-- info -->
        <div>
          <p>{{ ex.name }}</p>
          <small>{{ ex.muscle }}</small>
        </div>

      </div>

    </div>

    <!-- ========================= -->
    <!-- EJERCICIOS AGREGADOS -->
    <!-- ========================= -->

    <div 
      v-for="(ex, i) in store.currentRoutine.exercises" 
      :key="i"
      class="exercise-box"
    >

      <h3>{{ ex.name }}</h3>

      <!-- series -->
      <div v-for="(set, j) in ex.sets" :key="j" class="set">

        <input v-model="set.kg" placeholder="KG" />
        <input v-model="set.reps" placeholder="REPS" />

      </div>

      <!-- agregar serie -->
      <button @click="store.addSet(i)">
        + Agregar serie
      </button>

    </div>

    <!-- guardar -->
    <button class="save" @click="store.saveRoutine">
      Guardar Rutina
    </button>

  </div>
</template>

<script setup>
import pressBanca from '@/assets/pressBanca.jpg'
import { ref, computed } from 'vue'
import { useRoutineStore } from '../stores/routine'

const store = useRoutineStore()

// texto de búsqueda
const search = ref('')

// ejercicios de prueba (luego backend)
const exercises = ref([
  {
    name: 'Press Banca',
    muscle: 'Pecho',
    img: pressBanca
  },
  {
    name: 'Sentadilla',
    muscle: 'Pierna',
    img: 'https://via.placeholder.com/50'
  },
  {
    name: 'Curl Bíceps',
    muscle: 'Bíceps',
    img: 'https://via.placeholder.com/50'
  }
])

// filtro dinámico
const filteredExercises = computed(() => {
  return exercises.value.filter(e =>
    e.name.toLowerCase().includes(search.value.toLowerCase())
  )
})

// agregar ejercicio
const addExercise = (ex) => {
  store.addExercise(ex.name)
}
</script>

<style scoped>

.container {
  padding: 20px;
  background: #0f0f0f;
  min-height: 100vh;
  color: white;
}

/* inputs */
.input {
  width: 100%;
  padding: 12px;
  margin-bottom: 10px;
  background: #1a1a1a;
  border: none;
  color: white;
}

/* resultados búsqueda */
.results {
  margin-bottom: 20px;
}

.result {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #1a1a1a;
  padding: 10px;
  margin-bottom: 5px;
  cursor: pointer;
}

.result:hover {
  border-left: 3px solid #00ff88;
}

/* imagen */
img {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

/* caja ejercicio */
.exercise-box {
  background: #1a1a1a;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 10px;
}

/* sets */
.set {
  display: flex;
  gap: 10px;
  margin-bottom: 5px;
}

.set input {
  flex: 1;
  padding: 8px;
}

/* botón guardar */
.save {
  width: 100%;
  padding: 15px;
  background: #00ff88;
  border: none;
  font-weight: bold;
}

button {
  margin-top: 10px;
  cursor: pointer;
}

</style>