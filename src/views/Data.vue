<template>
  <v-container>
    <h1 class="text-h4 font-weight-bold mb-6">Galerija (API podaci)</h1>

    <v-row class="mb-4" align="center">
      <v-col cols="12" md="8">
        <v-text-field
          v-model="search"
          label="Pretraži po naslovu"
          clearable
        />
      </v-col>
      <v-col cols="12" md="4" class="d-flex justify-end">
        <v-btn color="primary" @click="openCreate" prepend-icon="mdi-plus">
          Dodaj novi
        </v-btn>
      </v-col>
    </v-row>

    <!-- Grid kartica -->
    <v-row>
      <v-col
        v-for="item in pagedItems"
        :key="item.id"
        cols="12"
        sm="6"
        md="4"
      >
        <v-card class="ma-2 h-100" variant="outlined">
          <v-img
            :src="item.thumbnailUrl"
            height="180"
            cover
            class="mb-2"
          />
          <v-card-title class="text-capitalize line-clamp-2">
            {{ item.title }}
          </v-card-title>
          <v-card-text>Album #{{ item.albumId }}</v-card-text>
          <v-card-actions>
            <v-btn size="small" color="primary" @click="openEdit(item)">
              Uredi
            </v-btn>
            <v-btn size="small" color="error" @click="deleteItem(item.id)">
              Obriši
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Paginacija -->
    <div class="d-flex justify-center mt-6">
      <v-pagination
        v-model="page"
        :length="totalPages"
        :total-visible="7"
        prev-icon="mdi-chevron-left"
        next-icon="mdi-chevron-right"
      />
    </div>

    <!-- MODAL: create / edit -->
    <v-dialog v-model="dialog" max-width="640">
      <v-card>
        <v-card-title class="text-h6">
          {{ isNew ? 'Dodaj novu fotku' : 'Uredi fotku' }}
        </v-card-title>

        <v-card-text>
          <v-form ref="formRef" v-model="formValid" validate-on="input">
            <v-text-field
              v-model="form.title"
              :rules="[rules.required, rules.min3]"
              label="Naslov"
              class="mb-3"
              maxlength="100"
              counter
            />
            <v-text-field
              v-model="form.thumbnailUrl"
              :rules="[rules.required]"
              label="URL slike"
              class="mb-3"
            />
            <v-text-field
              v-model="form.albumId"
              label="Album ID"
              type="number"
            />
          </v-form>
        </v-card-text>

        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="closeDialog">Odustani</v-btn>
          <v-btn color="primary" :disabled="!formValid" @click="saveItem">
            Spremi
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- SNACKBAR -->
    <v-snackbar v-model="snackbar.show" :timeout="2000" location="top">
      {{ snackbar.text }}
      <template #actions>
        <v-btn variant="text" @click="snackbar.show = false">Zatvori</v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, onMounted, computed, watch } from "vue";
import api from "../services/api";

/* STATE */
const items = ref([]);
const search = ref("");
const page = ref(1);
const pageSize = ref(6);

const dialog = ref(false);
const isNew = ref(true);
const formRef = ref();
const formValid = ref(false);
const form = ref({ id: null, title: "", thumbnailUrl: "", albumId: 1 });

const snackbar = ref({ show: false, text: "" });

/* RULES */
const rules = {
  required: (v) => (!!v && v.toString().trim().length > 0) || "Obavezno polje",
  min3: (v) => (v && v.trim().length >= 3) || "Min. 3 znaka",
};

/* FETCH */
onMounted(async () => {
  const { data } = await api.get("/photos", { params: { _limit: 48 } });
  items.value = data;
});

/* FILTAR + PAGINACIJA */
const filteredItems = computed(() => {
  const q = search.value.trim().toLowerCase();
  if (!q) return items.value;
  return items.value.filter((it) => it.title.toLowerCase().includes(q));
});

const totalPages = computed(() =>
  Math.max(1, Math.ceil(filteredItems.value.length / pageSize.value))
);

const pagedItems = computed(() => {
  const start = (page.value - 1) * pageSize.value;
  return filteredItems.value.slice(start, start + pageSize.value);
});

watch(search, () => (page.value = 1));

/* CRUD (lokalno) */
function openCreate() {
  isNew.value = true;
  form.value = { id: null, title: "", thumbnailUrl: "", albumId: 1 };
  dialog.value = true;
}

function openEdit(item) {
  isNew.value = false;
  form.value = { ...item };
  dialog.value = true;
}

async function saveItem() {
  const ok = await formRef.value?.validate();
  if (!ok.valid) return;

  if (isNew.value) {
    const newItem = { ...form.value, id: Date.now() };
    items.value.unshift(newItem);
    snackbar.value = { show: true, text: "Fotka dodana." };
  } else {
    const idx = items.value.findIndex((x) => x.id === form.value.id);
    if (idx !== -1) items.value[idx] = { ...form.value };
    snackbar.value = { show: true, text: "Fotka ažurirana." };
  }

  closeDialog();
}

function deleteItem(id) {
  if (confirm("Sigurno obrisati ovu fotku?")) {
    items.value = items.value.filter((x) => x.id !== id);
    snackbar.value = { show: true, text: "Fotka obrisana." };
  }
}

function closeDialog() {
  dialog.value = false;
  form.value = { id: null, title: "", thumbnailUrl: "", albumId: 1 };
}
</script>

<style scoped>
.h-100 { height: 100%; }
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
