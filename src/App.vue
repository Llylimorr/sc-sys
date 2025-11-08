<template>
  <div id="app" class="flex min-h-screen bg-gray-100">

    <Sidebar />

    <div class="flex-1 ml-64 flex flex-col">

      <nav class="sticky top-0 z-20 bg-white shadow-md p-4 flex items-center justify-end h-16">
          <button class="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
            AD
          </button>
      </nav>

      <main class="p-6">
        <RouterView />
      </main>

    </div>
  </div>
</template>

<script setup>
import Sidebar from './components/Sidebar.vue';
import { RouterView } from 'vue-router';
// Note: You must also ensure your src/main.js is set up to use the router!
</script>
