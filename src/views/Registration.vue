<template>
  <div>
    <h1>Room Registration</h1>

    <form @submit.prevent="submitForm">
      <input v-model="name" placeholder="Full Name" required />
      <input v-model="email" type="email" placeholder="Email" required />
      
      <select v-model="room">
        <option disabled value="">Select Room</option>
        <option>Single</option>
        <option>Double</option>
        <option>Suite</option>
      </select>

      <button type="submit">Register</button>
    </form>

    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const room = ref('')
const message = ref('')

const submitForm = () => {
  if (!name.value || !email.value || !room.value) {
    message.value = "Please fill all fields"
    return
  }

  message.value = `✅ ${name.value} registered for a ${room.value} room`
}
</script>