<template>
  <v-container>
    <h1 class="text-center my-6">Suvremena umjetna inteligencija</h1>

    <v-card class="pa-4 mb-6" outlined>
      <p>
        Početkom 21. stoljeća razvoj umjetne inteligencije ubrzava zahvaljujući internetu, većoj računalnoj snazi i
        velikim količinama podataka. UI sustavi počinju prepoznavati slike, prevoditi jezike, pretraživati informacije
        i upravljati vozilima, a kasnije se pojavljuju generativni modeli poput GPT-a, DALL·E-a i Midjourneyja, sposobni
        stvarati tekstove, slike i sudjelovati u kreativnim procesima.
      </p>
      <p>
        Pojava ChatGPT-a 2022. dodatno je približila umjetnu inteligenciju svakodnevnim korisnicima, pokazujući da može
        funkcionirati kao komunikacijski i radni alat. S rastom primjene u obrazovanju, politici, medicini i tržištu rada,
        postaju aktualna pitanja kontrole, odgovornosti i utjecaja UI na ljudsku slobodu i identitet.
      </p>
      <v-img :src="suvremena" alt="Suvremena umjetna inteligencija" class="my-4" max-height="350" contain></v-img>
    </v-card>
  </v-container>
</template>

<script setup>
import suvremena from '../assets/suvremena.png'
</script>
