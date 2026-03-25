<template>
  <div class="container mt-5">
    <h2>Edit Note</h2>
    <form>
      <div class="mb-3">
        <label class="form-label">Title</label>
        <input type="text" class="form-control" placeholder="Title">
      </div>
      <div class="mb-3">
        <label class="form-label">Content</label>
        <textarea class="form-control" rows="4" placeholder="Content"></textarea>
      </div>
      <div class="mb-3">
        <label class="form-label">Category</label>
        <select class="form-select">
          <option>Work</option>
          <option>Study</option>
          <option>Personal</option>
          <option>Ideas</option>
        </select>
      </div>
      <div class="mb-3">
        <label class="form-label">Attach File</label>
        <input type="file" class="form-control">
      </div>
      <button type="submit" class="btn btn-success">Save</button>
    </form>
  </div>
</template>

<script setup lang="ts">
// ...existing code...
</script>

<style scoped>
/* ...existing code... */
</style>
