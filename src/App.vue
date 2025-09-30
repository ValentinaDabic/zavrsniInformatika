<template>
  <v-app>
    <v-app-bar app color="primary" dark>
      <v-toolbar-title>Umjetna inteligencija</v-toolbar-title>
      <v-spacer />
      <v-btn to="/" text>Početna</v-btn>
      <v-btn to="/povijest" text>Povijest</v-btn>
      <v-btn to="/suvremena" text>Suvremena AI</v-btn>
      <v-btn to="/filozofija" text>Filozofija</v-btn>
      <v-btn to="/eksperimenti" text>Eksperimenti</v-btn>
      <v-btn to="/data" text>API Podaci</v-btn> <!-- Dodano -->
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup>
</script>
