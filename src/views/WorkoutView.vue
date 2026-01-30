<script setup>
    import { ref } from 'vue'
    import { useFetch } from '@/js/fetch'
    
    //let TodaysDate = new Date()
    const newWorkoutDate = ref()
    const newWorkoutWhat = ref("biking")
    const newWorkoutDesc = ref()
    const newWorkoutTime = ref()
    const newWorkoutFar = ref()
    const newWorkoutBorg = ref(13)
    const activities = ref(["biking", "walking", "running"])
    const workouts = ref(["biking", "walking", "running"])
const url = "http://localhost:8080/api/v1/newActivity/"
const url1 = "http://localhost:8080/api/v1/workout/"


async function getList(){
    let returnFetch = await useFetch(url, "GET")
    console.log(returnFetch)
    if (returnFetch.error != "no error") {
        console.log(returnFetch.error)
    } else {
        console.log("List successfully fetched")
        activities.value = returnFetch.data
    }
}

async function getWorkouts(){
    let returnFetch = await useFetch(url1, "GET")
    console.log(returnFetch)
    if (returnFetch.error != "no error") {
        console.log(returnFetch.error)
    } else {
        console.log("Workouts successfully fetched")
        workouts.value = returnFetch.data
    }
}

async function saveWorkout(){
 let newWorkout = {
    date : newWorkoutDate.value,
    comment : newWorkoutDesc.value,
    borg: newWorkoutBorg.value,
    what: newWorkoutWhat.value.id,
    time: newWorkoutTime.value,
    far: newWorkoutFar.value
 }

 console.log(newWorkout)
 
 let returnFetch = await useFetch(url1, "POST", newWorkout)
    console.log(returnFetch)
getList()
}

async function deleteWorkout(id){
  let returnFetch = await useFetch(url1 + id, "DELETE")

  if (returnFetch.error != "no error") {
    console.log(returnFetch)
  } else {
    
    console.log("Workout successfully deleted")
    getWorkouts()
  }

}

getList()
getWorkouts()

    </script>

<template>
   
    
  <main>
    date<input type="date" v-model="newWorkoutDate">
    <br>
    comment<input type="text" v-model="newWorkoutDesc">
    <br>
    <select v-model="newWorkoutWhat" >
        <option v-for="activity in activities" :key="activity.id" :value="activity">{{ activity.name }}</option>
    </select>
    <br>
    how exhausting was it (Borg-scale)<input type="range" min="6" max="20" v-model="newWorkoutBorg">
    <br>
        <div v-if="newWorkoutWhat.timeBool">
            For how long time<input type="number" v-model="newWorkoutTime" :placeholder="'time in ' + newWorkoutWhat.timeUnit">
            <br>
        </div>

        <div v-if="newWorkoutWhat.farBool">
            For how long distance<input type="number" v-model="newWorkoutFar" :placeholder="'distance in ' + newWorkoutWhat.farUnit" >
            <br>
        </div>
    <button @click="saveWorkout">Add workout</button>

    <div v-for="workout in workouts" :key="workout.id">
      <p><span> {{ workout.comment }} </span> <span v-on:click="deleteWorkout(workout.id)">❌</span></p>
    </div>
  </main>
</template>