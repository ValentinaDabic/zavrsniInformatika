<template>
  <v-container>
    <h1 class="text-center my-6">Filozofska pitanja i rasprave</h1>

    <v-card class="pa-4 mb-6" outlined>
      <p>
        Razvoj umjetne inteligencije otvara niz dubokih filozofskih i etičkih pitanja koja se tiču prirode ljudskog
        razmišljanja, odgovornosti, autonomije i same definicije inteligencije. Pitanja koja su nekada bila isključivo
        teorijska, poput toga može li stroj misliti ili može li misaoni proces biti odvojen od fizičkog tijela, sada
        postaju vrlo konkretna. UI sustavi više nisu ograničeni na laboratorijske eksperimente, već ulaze u obrazovanje,
        politiku, medicinu, poslovanje i tržište rada, što dodatno naglašava problem tko donosi odluke, tko snosi
        odgovornost i gdje završava kontrola čovjeka nad strojem. Ako strojevi mogu analizirati velike količine podataka,
        donositi odluke ili upravljati informacijama brže i preciznije od ljudi, postavlja se pitanje granica ljudske
        slobode i dostojanstva te uloge čovjeka u svijetu koji sve više ovisi o tehnologiji.
      </p>
      <p class="mt-4">
        Filozofske rasprave o umjetnoj inteligenciji također se dotiču pitanja identiteta, svjesnosti i moralnog statusa
        strojeva. Ako stroj može učiti, prilagođavati se i donositi odluke koje utječu na ljudske živote, trebalo bi
        razmotriti etičke okvire i pravila koja reguliraju njegov rad. Pojava generativnih modela i sustava sposobnih za
        kreativne zadatke dodatno sve komplicira jer postavlja pitanja o autorstvu, kreativnosti i granicama čovjekove
        uloge u procesu stvaranja. Može se reći da se UI iz tehničkog alata pretvara u ogledalo naših strahova, izazova i
        dilema, prisiljavajući nas da preispitamo vlastite etičke norme, odgovornost i granice identiteta.
      </p>
      <p class="mt-4">
        Danas, kada UI sustavi imaju sposobnost učenja, prepoznavanja obrazaca i kreativnog djelovanja, filozofska pitanja
        dobivaju novi značaj. Potrebno je osigurati da tehnologija služi čovjeku, a ne obrnuto, i kako očuvati ljudsku
        autonomiju i moralnu odgovornost u svijetu u kojem granice između čovjeka i stroja postaju sve zamagljenije.
      </p>

      <v-img :src="fiz" alt="Filozofska rasprava o UI" class="my-4" max-height="360" contain />
    </v-card>
  </v-container>
</template>

<script setup>
import fiz from '../assets/fiz.png'
</script>
