<template>
  
    <div class="app-wrapper">
      <Header />
      <Sidebar />
      <main class="app-main">
        <ContantHeader :name="firstSegment" />
        <div class="app-content">
          <div class="container-fluid">
            <RouterView />
          </div> 
        </div>
      </main>
      <Footer />
    </div>

</template>

<script setup>
import { computed, onMounted } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import Header from '@/components/Layout/Header.vue'
import Sidebar from '@/components/Layout/Sidebar.vue'
import Footer from '@/components/Layout/Footer.vue'
import ContantHeader from '@/components/Layout/ContantHeader.vue'
import { useAuthStore } from '@/stores/authStore'

const route = useRoute()
const auth = useAuthStore()
const router = useRouter() 

const firstSegment = computed(() => route.path.split('/')[1] || '')

onMounted(() => {
  // Double-check user authentication
  if (!auth.token) {
    // Optional: clear user data before redirecting
    auth.logout?.() 
    router.push('/login')
  }
})

</script>
