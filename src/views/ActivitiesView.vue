<script setup>
    import { ref } from 'vue';
    import { useFetch } from '@/js/fetch';

    const url = "http://localhost:8080/api/v1/newActivity/"
    const activityName = ref("name")
    const farBool = ref(false)
    const timeBool = ref(false)
    const farUnit = ref("m")
    const timeUnit = ref("min")
    const activities = ref([])
  
async function saveActivity() {
    let newActivity = {
        name: activityName.value,
        farBool: farBool.value,
        farUnit : farUnit.value,
        timeBool: timeBool.value,
        timeUnit: timeUnit.value
    }

    console.log(newActivity)
    //newActivity = "testIn"

    let returnFetch =await useFetch(url, "POST", newActivity)
    console.log(returnFetch)

    
}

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

async function deleteActivity(id){
  let returnFetch = await useFetch(url + id, "DELETE")

  if (returnFetch.error != "no error") {
    console.log(returnFetch)
  } else {
    activities.value.splice(activities.value.indexOf(id),1)
    console.log("Activity successfully deleted")
    
  }

}



 getList()
</script>

<template>
  <main>
    <input type="text" v-model="activityName" placeholder="Activity">
    <br>
    include how far<input type="checkbox" v-model="farBool">
    <div v-if="farBool">
      <br>
      Which unit on far<input type="text" v-model="farUnit" >
    </div>
    <br>
    include time<input type="checkbox" v-model="timeBool">
    <div v-if="timeBool">
      <br>
      Which unit on time<input type="text" v-model="timeUnit" >
    </div>
    <br>
    <button @click="saveActivity">Save new activity</button>
    <br>
    <h2>Your activities</h2>
    <div v-for="activity in activities" :key="activity.id">
      <p><span> {{ activity.name }} </span> <span v-on:click="deleteActivity(activity.id)">❌</span></p>
    </div>
  </main>
</template>