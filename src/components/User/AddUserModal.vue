<template>
  <div v-if="visible" class="modal fade show" style="display: block; background: rgba(0,0,0,0.5);">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Add New User</h5>
          <button class="btn-close" @click="closeModal"></button>
        </div>
        <div v-if="errors && typeof errors === 'string'" class="alert alert-danger py-2">
            {{ errors }}
        </div>
        <div class="modal-body">
          <form @submit.prevent="saveUser">
            <div class="mb-3">
              <label class="form-label">Name</label>
              <input type="text" v-model="form.name" class="form-control" />
              <small v-if="errors && typeof errors === 'object' && errors.name" class="text-danger">{{ errors.name }}</small>
            </div>
            <div class="mb-3">
              <label class="form-label">Email</label>
              <input type="email" v-model="form.email" class="form-control" />
              <small v-if="errors && typeof errors === 'object' && errors.email" class="text-danger">{{ errors.email }}</small>
            </div>
            <div class="mb-3">
              <label class="form-label">Password</label>
              <input type="password" v-model="form.password" class="form-control" />
              <small v-if="errors && typeof errors === 'object' && errors.password" class="text-danger">{{ errors.password }}</small>
            </div>
            <div class="mb-3">
              <label class="form-label">Confirm password</label>
              <input type="password" v-model="form.confirm_password" class="form-control" />
              <small v-if="errors && typeof errors === 'object' && errors.confirm_password" class="text-danger">{{ errors.confirm_password }}</small>
            </div>
          </form>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" @click="closeModal">Close</button>
          <button class="btn btn-primary" @click="saveUser">
            Save
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, defineProps, defineEmits } from 'vue'
const errors = ref(null)
const form = ref({ name: '', email: '', password: ''})

const props = defineProps({
  visible: Boolean,
  errors: { 
      type: [Object, String, null],
      default: () => null,
    }
})
const emit = defineEmits(['close', 'create'])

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

watch(() => props.visible, (visible) => {
  if (!visible) {
    form.value = { name: '', email: '', password: '' }
    errors.value = {}
  }
})

const closeModal = () => {
  form.value = {
    name: '', 
    email: '', 
    password: ''
  };
  errors.value = {}; 
  emit('close')
};


const saveUser = () => {
  emit('create', form.value)
}
</script>
