<template>
  <div class="login-page d-flex justify-content-center align-items-center" style="min-height: 80vh;">
    <RouterView />
  </div>
</template>

<script setup>
import { watch } from 'vue';
import { RouterView } from 'vue-router'

</script>

<style>
.login-page {
  background-color: #f4f6f9;
}
</style>
