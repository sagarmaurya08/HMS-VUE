<template>
  <div v-if="visible" class="modal fade show" style="display: block; background: rgba(0,0,0,0.5);" tabindex="-1" aria-labelledby="addModalLabel" aria-modal="true">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="addModalLabel">{{ formData.id ? 'Edit Role' : 'Add A New Role' }}</h5>
          <button type="button" class="btn-close" @click="closeModal" aria-label="Close"></button>
        </div>
        <div v-if="errors && typeof errors === 'string'" class="alert alert-danger py-2">
            {{ errors }}
        </div>
        <div class="modal-body">
          <form @submit.prevent="saveRole">
            <div class="mb-3">
              <label for="title" class="form-label">Name</label>
              <input type="text" id="title" class="form-control" v-model="formData.name" />
              <small v-if="errors && typeof errors === 'object' && errors.name" class="text-danger px-2">{{ errors.name }}</small>
            </div>
            <div class="mb-3">
              <label for="author" class="form-label">Slug (As: admin, user, etc..)</label>
              <input type="text" id="author" class="form-control" v-model="formData.slug" />
              <small v-if="errors && typeof errors === 'object' && errors.slug" class="text-danger px-2">{{ errors.slug }}</small>
            </div>
            <div class="mb-3">
              <label for="description" class="form-label">Description</label>
              <textarea id="description" class="form-control" rows="3" v-model="formData.description"></textarea>
            </div>
          </form>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" @click="closeModal">Close</button>
          <button type="button" class="btn btn-primary" @click="saveRole">{{ formData.id ? 'Update' : 'Save' }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, defineEmits, defineProps } from 'vue';

const formData = ref({
  name: '',
  description: '',
})
const errors = ref(null)

// const validateRole = () => {
//   errors.value = {}
//   if (!formData.value.name) {
//     errors.value.name = "Name is required"
//   }

//   if (!formData.value.description) {
//     errors.value.description = "Description is required"
//   }
//   return Object.keys(errors.value).length === 0
// }
  
const props = defineProps({
    visible: Boolean,
    roleData: { 
        type: Object, 
        default: () => ({}) 
    },
    errors: {
      type: [Object, String, null],
      default: () => null,
    }
})

const emit = defineEmits(['close', 'create', 'update'])
// --- When prop changes (for edit) ---
watch(() => props.roleData, (newData) => {
  if (newData && Object.keys(newData).length > 0) {
    formData.value = { ...newData } // populate form for editing
  } else {
    formData.value = { name: '', slug: '', description: '' }
  }
}, { immediate: true })

watch(() => props.errors, (newErrors) => {
    if (!newErrors) {
      errors.value = null
      return
    }

    if (typeof newErrors === 'string') {
      errors.value = newErrors
    } else if (typeof newErrors === 'object') {
      errors.value = { ...newErrors }
    }
  },
  { immediate: true }
)

const closeModal = () => {
  formData.value = {
    name: '',
    description: '',
  };
  errors.value = {}; 
  emit('close')
};

const saveRole = () => {
    //if (!validateRole()) return
    if (formData.value.id) {
        emit('update', formData.value) // editing existing
    } else {
        emit('create', formData.value) // creating new
    }
};

</script>
