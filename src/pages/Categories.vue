<template>
  <div class="mt-5" style="margin:10rem;">
    <h2>Note Categories</h2>
    <span>Organize and manage your thoughts by topic</span>
    <div class="d-flex justify-content-end">
      <button class="btn btn-primary mt-3" @click="openDialog">+ Add Category</button>
    </div>
    <div 
      style=" max-height: 70vh;overflow-y: auto;">
      <div class="d-flex gap-5 mt-4 flex-wrap justify-content-center border rounded p-4 bg-light">
        <template v-for="(cat, idx) in paginatedCategories" :key="idx">
          <div class="card custom-card" @click="showDetailProfile(cat)">
            <img :src="cat.image || 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png'"
              class="card-img-top custom-image" alt="profile" />
            <div class="card-body text-center">
              <h5 class="card-title">{{ cat.username }}</h5>
              <p class="text-secondary mb-1">{{ cat.gender }}</p>
              <p class="text-secondary mb-1">{{ cat.dob }}</p>
              <p class="text-secondary">{{ cat.pob }}</p>
  
              <div class="d-flex justify-content-between mt-3">
                <button class="btn btn-danger btn-sm" @click="openDeleteDialog(idx)">Delete</button>
                <button class="btn btn-primary btn-sm" @click="editCategory(cat, idx)">Edit</button>
              </div>
            </div>
          </div>
        </template>
      
        <div v-if="showDeleteDialog" class="dialog-backdrop-confirm">
          <div class="dialog-box-confirm bg-white p-4 rounded shadow">
            <h5>Are you sure?</h5>
            <p>You want to delete this category.</p>
  
            <div class="d-flex justify-content-end gap-2 mt-3">
              <button class="btn btn-secondary btn-sm" @click="cancelDelete">
                Cancel
              </button>
              <button class="btn btn-danger btn-sm" @click="confirmDelete">
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- <div class="d-flex justify-content-center gap-3 mt-4">
        <button class="btn btn-secondary" @click="prevPage" :disabled="currentPage === 1">
          Previous
        </button>
        <div class="">
          <span style="border:1px solid; padding: 10px;">1</span>
          <span style="border:1px solid;padding: 10px;">2</span>
          <span style="border:1px solid; padding: 10px;">3</span>
        </div>

        <button class="btn btn-secondary" @click="nextPage" :disabled="currentPage === totalPages">
          Next
        </button>
      </div> -->
      <div class="d-flex justify-content-center align-items-center gap-3 mt-4">
  <button class="btn btn-outline-secondary btn-sm" 
          @click="prevPage" 
          :disabled="currentPage === 1">
    Previous
  </button>

  <div class="d-flex gap-2">
    <span
      v-for="page in totalPages"
      :key="page"
      @click="currentPage = page"
      class="page-number"
      :class="{ active: currentPage === page }"
    >
      {{ page }}
    </span>
  </div>

  <button class="btn btn-outline-secondary btn-sm" 
          @click="nextPage" 
          :disabled="currentPage === totalPages">
    Next
  </button>
</div>
    </div>
    <CategoryDialog v-model="showDialog" :form="form" title="Add Category" @submit="submitCategory" />
  </div>

</template>

<script setup lang="ts">

import { ref, computed } from 'vue';
import CategoryDialog from '../components/CategoryDialog.vue';
import router from '@/router';

interface Category {
  image: string;
  username: string;
  gender: string;
  dob: string;
  pob: string;
}

const showDialog = ref(false);
const editIndex = ref<number | null>(null);
const showDeleteDialog = ref(false);
const deleteIndex = ref<number | null>(null);
const currentPage = ref(1);
const itemsPerPage = 8;
// const categories = ref<Category[]>([]);
const categories = ref<Category[]>([
  {
    image: 'https://newprofilepic.photo-cdn.net//assets/images/article/profile.jpg?90af0c8',
    username: 'Sokha Khan',
    gender: 'Female',
    dob: '17-01-1990',
    pob: 'Phnom Penh',
  },
  {
    image: 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png',
    username: 'Dara Vann',
    gender: 'Male',
    dob: '05-08-1995',
    pob: 'Phoy Phet',
  },
  {
    image: 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png',
    username: 'Dara Vann',
    gender: 'Male',
    dob: '05-08-1995',
    pob: 'Phnom Penh',
  },
  {
    image: 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png',
    username: 'Dara Vann',
    gender: 'Male',
    dob: '05-08-1995',
    pob: 'Siem Reap',
  },
  {
    image: 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png',
    username: 'Dara Vann',
    gender: 'Male',
    dob: '05-08-1995',
    pob: 'Phnom Penh',
  },
  {
    image: 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png',
    username: 'Dara Vann',
    gender: 'Male',
    dob: '05-08-1995',
    pob: 'Siem Reap',
  },
  {
    image: 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png',
    username: 'Dara Vann',
    gender: 'Male',
    dob: '05-08-1995',
    pob: 'Phnom Penh',
  },
  {
    image: 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png',
    username: 'Dara Vann',
    gender: 'Male',
    dob: '05-08-1995',
    pob: 'Siem Reap',
  },
  {
    image: 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png',
    username: 'Dara Vann',
    gender: 'Male',
    dob: '05-08-1995',
    pob: 'Phnom Penh',
  },
  {
    image: 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png',
    username: 'Dara Vann',
    gender: 'Male',
    dob: '05-08-1995',
    pob: 'Siem Reap',
  }
]);

// Form fields
const form = ref<Category>({
  image: '',
  username: '',
  gender: '',
  dob: '',
  pob: '',
});


const openDialog = () => {
  showDialog.value = true;
  editIndex.value = null;

  form.value = {
    image: '',
    username: '',
    gender: '',
    dob: '',
    pob: '',
  };
};


const paginatedCategories = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return categories.value.slice(start, end);
});

const totalPages = computed(() =>
  Math.ceil(categories.value.length / itemsPerPage)
);
const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
  }
};

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
  }
};

const submitCategory = (newCategory: Category) => {
  if (editIndex.value !== null) {
    categories.value[editIndex.value] = { ...newCategory };
  } else {
    categories.value.push({ ...newCategory });
  }

  showDialog.value = false;
};
const editCategory = (item: Category, index: number) => {
  showDialog.value = true;
  editIndex.value = index;
  form.value = { ...item };
}

const openDeleteDialog = (index: number) => {
  deleteIndex.value = index;
  showDeleteDialog.value = true;
};

const confirmDelete = () => {
  if (deleteIndex.value !== null) {
    categories.value.splice(deleteIndex.value, 1);
  }

  showDeleteDialog.value = false;
  deleteIndex.value = null;
};

const cancelDelete = () => {
  showDeleteDialog.value = false;
  deleteIndex.value = null;
};

const showDetailProfile = (cat: Category) => {
  router.push({
    path: '/profileDetail',
    query: {
      image: cat.image,
      username: cat.username,
      gender: cat.gender,
      dob: cat.dob,
      pob: cat.pob
    }
  });
};
</script>


<style scoped>
.custom-card {
  width: 20rem;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
  transition: all 0.3s ease;
  border: none;
}

.custom-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18);
}

.custom-image {
  width: 100%;
  height: 220px;
  object-fit: cover;
}

.card-title {
  font-weight: 600;
}

.card-body {
  padding: 1rem;
}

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
  background: rgba(0, 0, 0, 0.3);
  z-index: 1040;
}

.dialog-box {
  position: relative;
  z-index: 1060;
}

/* // dialog confirm */
.dialog-backdrop-confirm {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  animation: fadeIn 0.3s ease;
}

.dialog-box-confirm {
  width: 300px;
  transform: scale(0.9);
  animation: zoomIn 0.3s ease forwards;
  border-radius: 12px;
}

/* //Pagination */
.page-number {
  border: 1px solid #ccc;
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: white;
}

.page-number:hover {
  background: #f1f1f1;
}

.page-number.active {
  background: #0d6efd;
  color: white;
  border-color: #0d6efd;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes zoomIn {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(-20px);
  }

  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
  
}
</style>