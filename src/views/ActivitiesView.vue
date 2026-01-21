<script setup>
    import { ref } from 'vue';
    import { useFetch } from '@/js/fetch';

    const url = "http://localhost:8080/api/v1/newActivity/"
    const activityName = ref("name")
    const farBool = ref(false)
    const timeBool = ref(false)
async function saveActivity() {
    let newActivity = {
        name: activityName.value,
        far: farBool.value,
        time: timeBool.value
    }

    //newActivity = "testIn"

    let returnFetch =await useFetch(url, "POST", newActivity)
    console.log(returnFetch)

    
}
</script>

<template>
  <main>
    <input type="text" v-model="activityName" placeholder="Activity">
    <br>
    include how far<input type="checkbox" v-model="farBool">
    <br>
    include time<input type="checkbox" v-model="timeBool">
    <br>
    <button @click="saveActivity">Save new activity</button>
  </main>
</template>