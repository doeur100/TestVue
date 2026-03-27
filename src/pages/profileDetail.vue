<template>
  <div class="profile-page d-flex justify-content-center align-items-center min-vh-100">
    <div class="card shadow p-4 profile-card">

      <!-- Profile Image -->
      <div class="text-center">
        <img
          :src="profile.image"
          alt="Profile"
          class="profile-img"
        />
      </div>

      <!-- User Info -->
      <div class="text-center mt-5 pt-4">
        <h2>{{ profile.username }}</h2>
        <p>{{ profile.gender }}</p>
        <p>{{ profile.dob }}</p>
        <p>{{ profile.pob }}</p>
      </div>

      <!-- Buttons -->
      <div class="d-flex justify-content-center gap-3">
        <button class="btn btn-outline-primary px-4 rounded-pill">
          My Account
        </button>
        <button class="btn btn-outline-danger px-4 rounded-pill">
          Sign Out
        </button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute();


const profile = {
  image: String(route.query.image || ''),
  username: String(route.query.username || ''),
  gender: String(route.query.gender || ''),
  dob: String(route.query.dob || ''),
  pob: String(route.query.pob || '')
};
</script>

<style scoped>
.profile-page {
  background: ghostwhite;
  background-image: url('https://wallpapers.com/images/hd/profile-background-ep0rjaotterh7xjq.jpg');
  background-size: cover;
  background-position: center;
}

.profile-card {
  width: 40rem;
  min-height: 25rem;
  border-radius: 15px;
  position: relative;
}

.profile-img {
  width: 210px;
  height: 210px;
  border-radius: 50%;
  object-fit: cover;
  margin-top: -100px;
  border: 4px solid white;
}
</style>