<template>
  <div v-if="modelValue" class="dialog-backdrop">
    <div class="dialog-box p-4 bg-white rounded shadow" style="max-width: 400px; margin: 100px auto;">
      <h4>{{ title }}</h4>
      <form @submit.prevent="onSubmit">
        <div class="mb-2">
          <label class="form-label">Image URL</label>
          <input v-model="localForm.image" type="text" class="form-control" placeholder="Image URL" />
        </div>
        <div class="mb-2">
          <label class="form-label">Username</label>
          <input v-model="localForm.username" type="text" class="form-control" placeholder="Username" required />
        </div>
        <div class="mb-2">
          <label class="form-label">Gender</label>
          <select v-model="localForm.gender" class="form-control" required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div class="mb-2">
          <label class="form-label">Date of Birth</label>
          <input v-model="localForm.dob" type="date" class="form-control" required />
        </div>
        <div class="mb-2">
          <label class="form-label">Place of Birth</label>
          <input v-model="localForm.pob" type="text" class="form-control" placeholder="Place of Birth" required />
        </div>
        <div class="d-flex justify-content-end gap-2 mt-3">
          <button type="button" class="btn btn-secondary" @click="$emit('update:modelValue', false)">Cancel</button>
          <button type="submit" class="btn btn-primary">Submit</button>
        </div>
      </form>
    </div>
    <div class="dialog-overlay" @click="$emit('update:modelValue', false)"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

interface Category {
  image: string;
  username: string;
  gender: string;
  dob: string;
  pob: string;
}

const props = defineProps({
  modelValue: Boolean,
  title: {
    type: String,
    default: 'Add Category',
  },
  form: {
    type: Object as () => Category,
    default: () => ({ image: '', username: '', gender: '', dob: '', pob: '' }),
  },
});
const emit = defineEmits(['update:modelValue', 'submit']);

const localForm = ref<Category>({ ...props.form });

watch(
  () => props.modelValue,
  (val) => {
    if (val) {
      localForm.value = { ...props.form };
    }
  }
);

function onSubmit() {
  emit('submit', { ...localForm.value });
  emit('update:modelValue', false);
}
</script>

<style scoped>
.dialog-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 1050;
}
.dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0,0,0,0.3);
  z-index: 1040;
}
.dialog-box {
  position: relative;
  z-index: 1060;
}
</style>
