<script setup>
import { RouterLink, RouterView } from 'vue-router'

</script>

<template>
  <header>
    

      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/activities">Activities</RouterLink>
        <RouterLink to="/newworkout">New Workout</RouterLink>
      </nav>
    
  </header>

  <RouterView />
</template>

<style scoped>

</style>
