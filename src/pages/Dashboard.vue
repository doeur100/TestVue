<template>
  <section class="px-5 pb-4  overflow-auto">
    <h2 class="fw-bold mb-1">Welcome back, Alex</h2>
    <div class="mb-4 text-muted">Here's a quick look at your workspace activity.</div>
    <div class="row mb-4 g-3">
      <div class="col-md-3">
        <div class="card bg-dark text-light h-100 border border-secondary">
          <div class="card-body">
            <div class="d-flex align-items-center mb-2">
              <span class="fs-3 me-2">📄</span>
              <span class="text-success fw-bold ms-auto">+5%</span>
            </div>
            <div class="small">Total Notes</div>
            <div class="fs-4 fw-bold">1,284</div>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card bg-dark text-light h-100 border border-secondary">
          <div class="card-body">
            <div class="d-flex align-items-center mb-2">
              <span class="fs-3 me-2">⭐</span>
            </div>
            <div class="small">Favorites</div>
            <div class="fs-4 fw-bold">42</div>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card bg-dark text-light h-100 border border-secondary">
          <div class="card-body">
            <div class="d-flex align-items-center mb-2">
              <span class="fs-3 me-2">⏲️</span>
            </div>
            <div class="small text-muted">Recent</div>
            <div class="fs-4 fw-bold">12</div>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card bg-dark text-light h-100 border border-secondary">
          <div class="card-body">
            <div class="d-flex align-items-center mb-2">
              <span class="fs-3 me-2">📅</span>
            </div>
            <div class="small">Created Today</div>
            <div class="fs-4 fw-bold">4</div>
          </div>
        </div>
      </div>
    </div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <span class="fw-bold">Recent Notes</span>
      <span class="text-primary small" style="cursor:pointer;">View all notes</span>
    </div>
    <div class="row g-3 mb-4">
      <div class="col-md-6">
        <div class="card bg-dark text-light h-100">
          <div class="card-body">
            <div class="fw-bold mb-1">Quarterly Project Brainstorming</div>
            <div class="small text-muted mb-2">2h ago</div>
            <div class="mb-2">Focusing on the upcoming AI integration modules. Need to review the API documentation for the new LLM endpoints and...</div>
            <div>
              <span class="badge bg-primary me-1">WORK</span>
              <span class="badge bg-secondary">STRATEGY</span>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card bg-dark text-light h-100">
          <div class="card-body">
            <div class="fw-bold mb-1">Grocery List for Weekend</div>
            <div class="small text-muted mb-2">4h ago</div>
            <div class="mb-2">Organic spinach, almond milk, sourdough bread, avocado, chicken breast, coffee beans (dark roast), and maybe some...</div>
            <div>
              <span class="badge bg-warning text-dark">PERSONAL</span>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card bg-dark text-light h-100">
          <div class="card-body">
            <div class="fw-bold mb-1">App UI Design Feedback</div>
            <div class="small text-muted mb-2">Yesterday</div>
            <div class="mb-2">The contrast on the sidebar labels could be higher. Also check the mobile padding on the dashboard cards, they feel a bit...</div>
            <div>
              <span class="badge bg-primary me-1">DESIGN</span>
              <span class="badge bg-secondary">FEEDBACK</span>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card bg-dark text-light h-100">
          <div class="card-body">
            <div class="fw-bold mb-1">Reading List 2024</div>
            <div class="small text-muted mb-2">2 days ago</div>
            <div class="mb-2">1. The Creative Act by Rick Rubin. 2. Build by Tony Fadell. 3. Tomorrow, and Tomorrow, and Tomorrow by Gabrielle Zevin. 4...</div>
            <div>
              <span class="badge bg-primary">EDUCATION</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="card bg-dark text-light text-center py-4">
      <div class="fs-2 mb-2">☁️</div>
      <div class="mb-1">All your notes are synced to the cloud</div>
      <div class="small text-muted">Last sync: Just now</div>
    </div>
  </section>
</template>

<script setup lang="ts">

</script>

<style scoped>

</style>
