<template>
  <div style="display: flex; justify-content:center; height:100%; width: 100%; align-items:center;background-image: url('https://images.unsplash.com/photo-1506744038136-46273834b3fb');
    background-size: cover; background-position: center;">
    <div style="display: flex; gap:2rem; border:1px solid #ccc;  border-radius:12px; height:40rem;width:65rem;">
      <div style="background-image: url('https://images.unsplash.com/photo-1506744038136-46273834b3fb'); 
          background-size: cover; 
          background-position: center;
          height:100%;
          width:100%">
        <div
          style="color:white; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:1rem; padding:2rem;">
          <h2>Get Stated</h2>
          <span>Already have an account ?</span>
          <div>
            <button class="border p-2 "
              style="width:5.2rem; border-radius: 5px; background: none; color: aliceblue;">Login</button>
          </div>
        </div>
      </div>
      <div style="width:65rem; padding:20px; margin-top:5rem;">
        <h2 class="text-center">Create Account</h2>
        <!-- <form>
          <div class="mb-3">
            <label for="email" class="form-label">Email address</label>
            <input type="email" class="form-control" id="email" placeholder="Enter email">
          </div>
          <div class="mb-3">
            <label for="password" class="form-label">Password</label>
            <input type="password" class="form-control" id="password" placeholder="Password">
          </div>
          <div class="mb-3">
            <label for="confirmPassword" class="form-label">Confirm Password</label>
            <input type="password" class="form-control" id="confirmPassword" placeholder="Confirm Password">
          </div>
          <button type="submit" class="btn btn-success w-100">Register</button>
        </form> -->
        <form @submit.prevent="onSubmit">
          <div class="mb-3">
            <label>Email address</label>
            <input type="email" class="form-control" v-model="email" placeholder="Enter email">
          </div>

          <div class="mb-3">
            <label>Password</label>
            <!-- <input type="password" class="form-control" v-model="password" placeholder="Password"> -->
            <input type="password" class="form-control" v-model="password" placeholder="Password"
              @focus="showPasswordDialog = true" @blur="showPasswordDialog = false" />
          </div>

          <transition name="fade-slide">
            <div v-if="showPasswordDialog" class="password-popup">
              <p :class="{ valid: hasMinLength }">✔ Minimum 8 characters</p>
              <p :class="{ valid: hasNumber }">✔ Contains number</p>
              <p :class="{ valid: hasUppercase }">✔ Uppercase letter</p>
              <p :class="{ valid: hasLowercase }">✔ Lowercase letter</p>
              <p :class="{ valid: hasSpecialChar }">✔ Special symbol</p>
            </div>
          </transition>

          <div class="mb-3">
            <label>Confirm Password</label>
            <input type="password" class="form-control" v-model="confirmPassword" placeholder="Confirm Password">
            <p v-if="confirmPassword" :class="{ valid: passwordMatch }">
              {{ passwordMatch ? '✔ Password matched' : '❌ Password not matched' }}
            </p>
          </div>

          <button type="submit" class="btn btn-success w-100">Register</button>
        </form>
        <div v-if="showSuccess" class="dialog-backdrop">
          <div class="dialog-box bg-white p-4 rounded shadow text-center">
            <h4>✅ Register Successful</h4>
            <p>Your account has been created.</p>
            <button class="btn btn-primary mt-2" @click="closeDialog">
              OK
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const showPasswordDialog = ref(false);
const showSuccess = ref(false);

const hasMinLength = computed(() => password.value.length >= 8);
const hasNumber = computed(() => /\d/.test(password.value));
const hasUppercase = computed(() => /[A-Z]/.test(password.value));
const hasLowercase = computed(() => /[a-z]/.test(password.value));
const hasSpecialChar = computed(() => /[!@#$%^&*(),.?":{}|<>]/.test(password.value));

const passwordMatch = computed(() => password.value === confirmPassword.value);

const onSubmit = () => {
  if (
    hasMinLength.value &&
    hasNumber.value &&
    hasUppercase.value &&
    hasLowercase.value &&
    hasSpecialChar.value &&
    passwordMatch.value
  ) {
    showSuccess.value = true;
  } else {
    alert('Please complete all password conditions.');
  }
};

const closeDialog = () => {
  showSuccess.value = false;
};
</script>

<style scoped>
.password-check p {
  font-size: 14px;
  margin: 4px 0;
  color: red;
  transition: 0.3s;
}

.password-check p.valid {
  color: green;
}

.dialog-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
}

.dialog-box {
  width: 320px;
  animation: zoomIn 0.3s ease;
}

.password-popup {
  position: absolute;
  background: white;
  border: 1px solid #ddd;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  border-radius: 12px;
  padding: 12px 16px;
  width: 250px;
  margin-top: 8px;
  z-index: 100;
}

.password-popup p {
  font-size: 13px;
  margin: 4px 0;
  color: red;
  transition: 0.3s;
}

.password-popup p.valid {
  color: green;
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

@keyframes zoomIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
