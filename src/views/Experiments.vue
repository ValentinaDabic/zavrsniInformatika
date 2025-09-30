<template>
  <v-container>
    <h1 class="text-center my-6">Filozofski eksperimenti</h1>

    <!-- Turingov test -->
    <h3 class="mb-2">Turingov test (Alan Turing)</h3>
    <v-card class="pa-4 mb-6" outlined>
      <p>
        Sredinom 20. stoljeća, britanski matematičar Alan Turing predlaže eksperiment poznat kao Turingov test, metoda
        za procjenu može li stroj imitirati ljudsku inteligenciju. Turing predlaže jednostavan koncept u kojem osoba
        (ispitivač) komunicira putem tipkovnice s dva subjekta, s jednim čovjekom i jednim strojem, bez da vidi tko je tko.
        Ako ispitanik ne može pouzdano razlikovati stroj od čovjeka, stroj se smatra „inteligentnim“.
      </p>
      <p class="mt-3">
        Turingov test fokusira se na ponašanje stroja i njegovu sposobnost da oponaša ljudsku inteligenciju, a ne na njegovo
        stvarno razumijevanje ili svijest. Može li se stroj „smatrati inteligentnim“ samo zato što se ponaša kao čovjek,
        ili je potrebno da posjeduje unutarnje razumijevanje? Njegov koncept i danas služi kao temelj za procjenu sposobnosti
        UI sustava, od chatbotova do naprednih generativnih modela.
      </p>
    </v-card>

    <!-- Kineska soba -->
    <h3 class="mb-2">Kineska soba (John Searle)</h3>
    <v-card class="pa-4 mb-6" outlined>
      <p>
        John Searle, američki filozof uma, 1980. godine predlaže misaoni eksperiment poznat kao Kineska soba,
        s ciljem da pokaže granice razumijevanja umjetne inteligencije. Želio je osporiti ideju „jake umjetne inteligencije“
        prema kojoj računalni program, ako dovoljno dobro manipulira simbolima, može posjedovati istinsko razumijevanje.
      </p>
      <p class="mt-3">
        Eksperiment zamišlja osobu zatvorenu u sobi koja ne zna kineski jezik. Osoba prima poruke napisane kineskim znakovima,
        a pomoću opsežnog priručnika s pravilima, napisanog na jeziku koji razumije, pronalazi odgovarajuće simbole koje treba
        vratiti kao odgovor. Iz perspektive izvanjskog promatrača, čini se da osoba tečno komunicira na kineskom,
        iako zapravo ne razumije niti jednu riječ, samo slijedi sintaktička pravila.
      </p>
      <p class="mt-3">
        Searle time želi pokazati da računala rade isto to: manipuliraju simbolima prema unaprijed definiranim pravilima
        bez ikakvog stvarnog razumijevanja značenja. Zaključak je da čak i ako sustav prolazi Turingov test i daje odgovore
        koji izgledaju inteligentno, to ne znači da stroj zaista „misli“ ili razumije.
      </p>
    </v-card>

    <!-- Trolley problem -->
    <h3 class="mb-2">Trolley problem</h3>
    <v-card class="pa-4 mb-6" outlined>
      <p>
        Jedan od najpoznatijih misaonih eksperimenata u filozofiji etike, Trolley problem, izvorno zamišljen u kontekstu
        ljudskih odluka, dobro ilustrira složenost takvih situacija. U klasičnoj verziji eksperimenta, tramvaj juri prema
        pet osoba koje se nalaze na kolosijeku. Jedna osoba stoji na sporednom kolosijeku, a promatrač mora odlučiti hoće li
        skrenuti tramvaj, spašavajući pet života, ali pri tome žrtvujući jednog pojedinca.
      </p>
      <p class="mt-3">
        Primjena ovog problema na autonomna vozila i robote donosi konkretne, praktične etičke izazove. Ako stroj naiđe na
        situaciju u kojoj je neizbježna šteta, kako odlučiti tko će biti pogođen? Treba li algoritam prioritet dati većem
        broju života, putnicima u vozilu ili pješacima? Koja moralna pravila trebaju biti unaprijed programirana i kako
        osigurati da sustav djeluje pravedno u svakoj situaciji? Također postoje dileme tko snosi posljedice odluka stroja –
        proizvođač, programer, vlasnik vozila ili stroj sam?
      </p>
      <p class="mt-3">
        Kako očuvati ljudsku autonomiju i moralnu odgovornost u svijetu u kojem algoritmi i strojevi sve više preuzimaju odluke
        koje utječu na ljudske živote? Trolley problem postaje simbol i upozorenje da je razvoj UI filozofski i etički proces
        koji zahtijeva stalnu refleksiju i regulaciju.
      </p>
    </v-card>
  </v-container>
</template>

<script setup>
</script>
