<template>
  <v-container>
    <h1 class="text-center my-6">Povijesni razvoj</h1>

    <h3 class="mb-4">Antičke ideje</h3>
    <v-card class="pa-4 mb-6" outlined>
      <p>
        Ideja o stvaranju umjetnih bića koja oponašaju ljudsku inteligenciju nije suvremeni izum, već ima duboke
        korijene u ljudskoj imaginaciji. Još u grčkoj mitologiji pojavljuje se lik Talosa, brončanog diva koji je,
        prema predaji, čuvao otok Kretu. Talos je bio golema mehanička figura, stvorena od bronce, koja je tri puta
        dnevno obilazila obalu kako bi otjerala neprijatelje. Prema nekim verzijama mita, Talosa je izradio sam bog
        Hefest, zaštitnik kovača i zanatlija, poznat po svojoj povezanosti s vatrom i tehnikom. Talosovo tijelo imalo
        je samo jednu venu koja je bila zatvorena čavlom, a u njoj je kolala božanska tekućina. Njegova smrt nastupila
        je kada je Medeja izvadila čavao i time ga lišila života. Ova priča nije samo mitološka znatiželja nego i rani
        prikaz ljudske fascinacije mogućnošću da se izradi umjetni „pomoćnik“ koji oponaša ljudske funkcije.
      </p>
      <v-img :src="foto1" alt="Antička ideja - Talos" class="my-4" max-height="350" contain></v-img>
    </v-card>

    <h3 class="mb-4">17. – 19. stoljeće</h3>
    <v-card class="pa-4 mb-6" outlined>
      <p>
        U ranome novom vijeku filozofi i matematičari počinju razvijati prve teorijske temelje za kasniji razvoj
        umjetne inteligencije. René Descartes smatrao je da se ljudsko tijelo može usporediti s mehanizmom te da je
        razmišljanje ono što nas razlikuje od strojeva. Gottfried Wilhelm Leibniz uvodi ideju univerzalnog jezika
        <i>characteristica universalis</i> kojim bi se sve znanstvene i logičke istine mogle zapisati, te
        <i>calculus ratiocinator</i>, zamišljenu metodu mehaničkog zaključivanja. U 19. stoljeću Charles Babbage
        razvija Analitički stroj, prvu zamisao univerzalnog računala koje se može programirati za različite zadatke.
        Ada Lovelace predložila je algoritam za izračun Bernoullijevih brojeva i nagađala da bi se slični algoritmi
        mogli primijeniti i na glazbu, jezik ili umjetnost.
      </p>
    </v-card>

    <h3 class="mb-4">20. stoljeće</h3>
    <v-card class="pa-4 mb-6" outlined>
      <p>
        Sredinom 20. stoljeća dolazi trenutak koji mijenja smjer razvoja tehnologije. Mladi matematičar Alan Turing
        uveo je koncept Turingova stroja 1936. godine, i postavio pitanje „Mogu li strojevi misliti?”. Njegov poznati
        Turingov test predložio je način kako provjeriti može li se ponašanje računala razlikovati od ljudskog. U to
        vrijeme razvijala se i matematička logika te prve elektroničke računalne mašine, što je omogućilo stvaranje
        osnovnih algoritama i postavilo temelje za rani razvoj inteligentnih sustava.
      </p>
    </v-card>
  </v-container>
</template>

<script setup>
import foto1 from '../assets/foto1.png'
</script>
