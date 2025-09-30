<template>
  <v-container>
    <h1 class="text-center my-6">FILOZOFSKI TEMELJI UMJETNE INTELIGENCIJE</h1>
    <h3 class="text-center mb-4">Što je umjetna inteligencija?</h3>

    <v-card class="pa-4 mb-8" outlined>
      <p>
        Umjetna inteligencija predstavlja sposobnost uređaja da oponaša ljudske aktivnosti poput razmišljanja, učenja, planiranja i stvaranja novih ideja.
        Ona omogućuje sustavima da promatraju okolinu, razmotre što vide i pronađu rješenja kako bi postigli cilj. Računalo u tom procesu prima podatke,
        zatim ih obrađuje i na kraju daje odgovore. Sustavi umjetne inteligencije imaju sposobnost učenja iz prethodnih situacija, pa tako prilagođavaju
        svoje ponašanje i djeluju samostalno u novim situacijama. Tu uključujemo različite pristupe i tehnologije, od strojno i dubokog učenja do prirodnog jezika,
        računalnog vida i robotskih sustava. UI je tehnička disciplina koja također postaje i filozofski izazov. Tako se kroz povijest pa sve do sada vode dileme
        do koje mjere seže samostalnost i napredovanje ovih sustava.
      </p>
    </v-card>

    <v-row class="g-4">
      <v-col cols="12" md="6">
        <v-card>
          <v-img :src="imgKrug" alt="AI Krug" height="300" contain></v-img>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card>
          <v-img :src="imgRuka" alt="AI Ruka" height="300" cover></v-img>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import imgKrug from '../assets/ai_krug.png'
import imgRuka from '../assets/ai_ruka.png'
</script>
