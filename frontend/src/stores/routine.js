import { defineStore } from 'pinia'

//creamos store global de tutinas 
export const useRoutineStore = defineStore('routine',{

    state: () => ({
        //aqui guardamos todas las rutinas
        routines: [],
        currentRoutine:{
            //nombre de la rutina
            name: '',
            //lsita de ejercicios
            exercises: []
        }
    }),

    actions: {
        //cambiar nombre de rutina
        setName(name){
            this.currentRoutine.name = name
        },

        //agregar ejercicios
        addExercise(exercise){
            this.currentRoutine.exercises.push({
                name: exercise,
                //cada ejercicio tendra series
                sets: []
            })
        },
        
        //agregar serie a un ejercicio
        addSet(index){
            this.currentRoutine.exercises[index].sets.push({
                kg: '',
                reps: ''
            })
        },

        //guardar rutina completa
        saveRoutine(){
            this.routines.push({ ...this.currentRoutine })

            //reiniciar para nueva rutina
            this.currentRoutine = {
                name: '',
                exercises: []
            }
        }

    }

})