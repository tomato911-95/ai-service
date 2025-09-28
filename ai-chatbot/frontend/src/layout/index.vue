<template>
    <div class="flex h-screen">
        <Aside class="h-full" />
        <div class="flex flex-col flex-1">
        <Header />
        <Main class="flex-1 overflow-auto" />
        <Footer />
        </div>
    </div>
</template>

<script setup lang="ts">
import Header from "./Header.vue";
import Aside from "./Aside.vue";
import Footer from "./Footer.vue";
import Main from "./Main.vue";
</script>