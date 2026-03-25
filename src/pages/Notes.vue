<template>
  <div class="container mt-5">
    <h2>Notes</h2>
    <button class="btn btn-primary mb-3">Create Note</button>
    <table class="table table-bordered">
      <thead>
        <tr>
          <th>Title</th>
          <th>Category</th>
          <th>Date Created</th>
          <th>Favorite</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <!-- Example row -->
        <tr>
          <td>Sample Note</td>
          <td>Work</td>
          <td>2026-03-06</td>
          <td>⭐</td>
          <td>
            <button class="btn btn-warning btn-sm">Edit</button>
            <button class="btn btn-danger btn-sm">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
// ...existing code...
</script>

<style scoped>
/* ...existing code... */
</style>
