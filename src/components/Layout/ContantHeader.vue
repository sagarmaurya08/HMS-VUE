<template> 
  <div class="app-content-header">
    <!--begin::Container-->
    <div class="container-fluid">
      <!--begin::Row-->
      <div class="row">
        <div class="col-sm-6"><h3 class="mb-0 text-capitalize">{{ name }}</h3></div>
        <div class="col-sm-6">
          <ol class="breadcrumb float-sm-end">
            <li class="breadcrumb-item"><a href="#">Home</a></li>
            <li class="breadcrumb-item active text-capitalize" aria-current="page">{{ name }}</li>
          </ol>
        </div>
      </div>
      <!--end::Row-->
    </div>
    <!--end::Container-->
  </div>        
</template>

<script setup>
const props = defineProps({
  name: {
    type: String,
    required: true
  }
})
</script>
<style scoped>
.app-main .app-content-header {
    background-color: #e4e4e4;
}
</style>