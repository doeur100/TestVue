

<template>
  <!-- <div class="w-100 h-100 bg-dark text-light position-fixed top-0 start-0" style="min-height:100vh;min-width:100vw;">
    <div class="row h-100 w-100 m-0">
      <aside class="col-2 d-flex flex-column justify-content-between py-4 bg-secondary h-100" style="min-height:100vh;">
        <div>
          <div class="d-flex align-items-center mb-4">
            <span class="fs-2 me-2">📝</span>
            <div>
              <div class="fw-bold">NoteApp</div>
              <div class="small text-muted">Personal Workspace</div>
            </div>
          </div>
          <nav class="nav flex-column mb-4">
            <router-link to="/dashboard" class="nav-link active text-light bg-dark rounded mb-2">Notes</router-link>
            <router-link to="/categories" class="nav-link text-light mb-2">Categories</router-link>
            <router-link to="/favorites" class="nav-link text-light mb-2">Favorites</router-link>
            <router-link to="/archive" class="nav-link text-light mb-2">Archive</router-link>
            <router-link to="/settings" class="nav-link text-light mb-2">Settings</router-link>
          </nav>
        </div>
        <div class="d-flex align-items-center">
          <div class="rounded-circle bg-warning me-2" style="width:36px;height:36px;"></div>
          <div>
            <div class="fw-bold">Alex Johnson</div>
            <div class="small">Pro Plan</div>
          </div>
        </div>
      </aside>
      <main class="col-10 d-flex flex-column h-100" style="min-height:100vh;">
        <header class="d-flex align-items-center justify-content-between py-4 px-5">
          <input class="form-control w-50 me-3 bg-dark text-light border-secondary" type="text" placeholder="Search notes, tags, or content..." />
          <div class="d-flex align-items-center gap-3">
            <span class="fs-4 text-muted">🔔</span>
            <button class="btn btn-primary fw-bold">+ New Note</button>
          </div>
        </header>

        <router-view />
      </main>
    </div>
  </div> -->
  <div class="w-100 h-100  position-fixed top-0 start-0">

    <router-view />
  </div>

</template>
<script setup lang="ts">

</script>
<style>
@import 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css';
</style>
 