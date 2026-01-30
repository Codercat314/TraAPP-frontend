<script setup>
import VueApexCharts from 'vue3-apexcharts'
import { ref } from 'vue'
import { useFetch } from '@/js/fetch'


//import { storeToRefs } from 'pinia'
//import { useGraphData } from '@/stores/graphdata'
const url1 = "http://localhost:8080/api/v1/workout/"
//const { graphInput } = storeToRefs(useGraphData())
const values = ref([])
const labels = ref([])
const workouts = ref()
const chartOptions = ref({labels : []})
const series = ref([])

async function getWorkouts(){
    let returnFetch = await useFetch(url1, "GET")
    console.log(returnFetch)
    if (returnFetch.error != "no error") {
        console.log(returnFetch.error)
    } else {
        console.log("Workouts successfully fetched")
        workouts.value = returnFetch.data
        console.log(workouts.value.length)

        sortValues()
    }
}

function sortValues(){
for (let i = 0; i < workouts.value.length; i++) {
    const workout = workouts.value[i];
    const index = labels.value.indexOf(workout.borg)
    if (-1 !== index) {
        values.value[index] = values.value[index] + 1
        
    } else {
        labels.value.push(workout.borg)
        values.value.push(1)
    }

}
    //chartOptions.value.labels = labels.value
    chartOptions.value = {
        labels: labels.value,
        chart: {
            type: 'donut'
        }
    }
    series.value = values.value

console.log(labels.value)
console.log(values.value)
}

getWorkouts()


</script>

<template>
    Start Week<input type="week">
    <br>
    End Week<input type="week">
  <div class="example">
    <VueApexCharts
      width="500"
      height="350"
      type="donut"
      :options="chartOptions"
      :series="series"
    ></VueApexCharts>
  </div>
</template>

<style scoped></style>