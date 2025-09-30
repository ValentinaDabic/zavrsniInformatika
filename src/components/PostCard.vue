<template>
  <v-card class="ma-2 h-100" variant="outlined" elevation="1">
    <v-card-title class="text-capitalize line-clamp-2">
      {{ item.title }}
    </v-card-title>

    <v-card-text class="text-body-2 line-clamp-4">
      {{ item.body }}
    </v-card-text>

    <v-divider />

    <v-card-actions class="justify-end">
      <v-btn
        size="small"
        color="primary"
        variant="flat"
        @click="emit('edit', item)"
        aria-label="Uredi"
      >
        Uredi
      </v-btn>
      <v-btn
        size="small"
        color="error"
        variant="tonal"
        @click="emit('delete', item.id)"
        aria-label="Obriši"
      >
        Obriši
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
const props = defineProps({
  item: { type: Object, required: true },
});

const emit = defineEmits(['edit', 'delete']);
</script>

<style scoped>
.h-100 { height: 100%; }

/* 2-linijsko i 4-linijsko “clampanje” teksta */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.line-clamp-4 {
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
