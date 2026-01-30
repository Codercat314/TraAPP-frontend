import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useGraphData = defineStore('graphdata', () => {
  const startDate = ref()
  const endDate = ref()
  const activityId = ref()

  return { startDate, endDate, activityId }
})