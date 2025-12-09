<template>
  <div>
    <h1>Welcome to VueJS {{ user.name }}</h1>
    <h2>Your age is: {{ user.age }}</h2>
    <h2>Your city is: {{ user.address.city }}</h2>
    <h2>Your country is: {{ user.address.country }}</h2>

    <h3>Count: {{ count }}</h3>

    <button @click="increment()">Increase Count</button>
    <button @click="reset()">Reset Count</button>

    <h3>{{ sayHi() }}</h3>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";

const user = reactive({
  name: "Phu",
  age: 20,
  address: {
    city: "HCM",
    country: "Vietnam"
  }
});

const count = ref(0);

function increment() {
  count.value++;
}

function reset() {
  count.value = 0;
}

function sayHi() {
  return "Hello VueJS!";
}
</script>
