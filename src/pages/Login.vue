
<template>
  <div class="login-page" style="background:#181F2A; min-height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:center;">
    <div style="width:350px; background:#1A2233; border-radius:24px; box-shadow:0 8px 32px rgba(0,0,0,0.2); padding:32px;">
      <div style="display:flex; flex-direction:column; align-items:center; margin-bottom:32px;">
        <div style="background:#2563eb; border-radius:16px; padding:24px; margin-bottom:8px;">
          <svg width="48" height="48" fill="white" viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#2563eb"/><path d="M7 7h10v2H7V7zm0 4h10v2H7v-2zm0 4h6v2H7v-2z" fill="white"/></svg>
        </div>
        <div style="color:#2563eb; font-weight:600; letter-spacing:1px;">ENCRYPTED</div>
      </div>
      <h2 style="color:white; text-align:center; font-weight:700; margin-bottom:8px;">Welcome Back</h2>
      <div style="color:#AAB4C3; text-align:center; margin-bottom:24px;">Securely access your notes and ideas.</div>
      <form>
        <div style="margin-bottom:16px;">
          <label style="color:#AAB4C3; font-size:14px; font-weight:500;">Email Address</label>
          <div style="position:relative;">
            <input type="email" class="form-control" v-model="email" placeholder="name@example.com" style="background:#232B3E; color:white; border:none; border-radius:12px; padding-left:40px;">
            <span style="position:absolute; left:12px; top:50%; transform:translateY(-50%); color:#AAB4C3;">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M2 6l10 7 10-7" stroke="#AAB4C3" stroke-width="2"/><rect x="2" y="6" width="20" height="12" rx="2" stroke="#AAB4C3" stroke-width="2"/></svg>
            </span>
          </div>
        </div>
        <div style="margin-bottom:8px;">
          <label style="color:#AAB4C3; font-size:14px; font-weight:500;">Password</label>
          <div style="position:relative;">
            <input type="password" v-model="password" class="form-control" placeholder="Enter your password" style="background:#232B3E; color:white; border:none; border-radius:12px; padding-left:40px;">
            <span style="position:absolute; left:12px; top:50%; transform:translateY(-50%); color:#AAB4C3;">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M12 17a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2a2 2 0 0 0 2 2zm6-6V9a6 6 0 0 0-12 0v2" stroke="#AAB4C3" stroke-width="2"/></svg>
            </span>
            <span style="position:absolute; right:12px; top:50%; transform:translateY(-50%); color:#AAB4C3; cursor:pointer;">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" stroke="#AAB4C3" stroke-width="2"/><circle cx="12" cy="12" r="3" stroke="#AAB4C3" stroke-width="2"/></svg>
            </span>
          </div>
        </div>
        <div style="text-align:right; margin-bottom:24px;">
          <a href="#" style="color:#2563eb; font-size:14px; text-decoration:none;">Forgot password?</a>
        </div>
        <button @click="onSubmit" type="submit" class="btn btn-primary w-100 mb-3" style="background:#2563eb; border-radius:12px; font-weight:600; font-size:16px;">Login</button>
        <button type="button" class="btn w-100 mb-3" style="background:#232B3E; color:white; border-radius:12px; font-weight:600; font-size:16px;">
          <span style="margin-right:8px;">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="#AAB4C3" stroke-width="2"/><circle cx="12" cy="12" r="4" stroke="#AAB4C3" stroke-width="2"/></svg>
          </span>
          Login with Face ID
        </button>
      </form>
      <div style="text-align:center; color:#AAB4C3; margin-top:16px;">
        Don't have an account?
        <a href="#" style="color:#2563eb; font-weight:600; text-decoration:none;">Create Account</a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Add login logic here
import router from '@/router';
import { ref } from 'vue';
const count = 0;
const savedEmail = 'dara@gmail.com';
const savedPassword = '123';

const email = ref('');
const password = ref('');

const onSubmit = () => {
  // count.value++;
  if (email.value === savedEmail && password.value === savedPassword) {
    router.push('/categories');
  } else {
    alert('Wrong email or password');
  }
};

</script>

<style scoped>
.login-page input.form-control {
  box-shadow: none;
}
.login-page .btn-primary {
  box-shadow: 0 4px 16px #2563eb33;
}
</style>
