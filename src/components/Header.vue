<template>
  <nav>
    <h2>UBUMWEHotel</h2>
    <router-link to="/">Home</router-link>
    <router-link to="/about">About</router-link>
    <router-link to="/contacts">Contacts</router-link>
    <router-link to="/registration">Registration</router-link>
  </nav>
</template>

<script setup>
// no logic needed for now
</script>

<style>
nav {
  display: flex;
  gap: 15px;
  background: #333;
  color: white;
  padding: 10px;
}
a {
  color: white;
  text-decoration: none;
}
</style>