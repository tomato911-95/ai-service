<template>
  <main class="flex-1 p-4">
    <h2 class="text-xl font-semibold mb-4">Main Content Area</h2>
    <ul>
      <li v-for="(msg, index) in messageHistory" :key="index" class="mb-2">
        <strong>{{ msg.role }}:</strong> {{ msg.content }}
      </li>
    </ul>
    <footer class="mt-4 flex">
      <input
        type="text"
        placeholder="Type here"
        v-model="userMessage"
        class="input flex-1"
      />
      <button class="btn btn-primary ml-2" @click="sendMessage">Send</button>
    </footer>
  </main>
</template>

<script lang="ts" setup>
import io from "socket.io-client";
import { ref } from "vue";

const message = ref("Waiting for server message...");
const userMessage = ref("");
const messageHistory = ref<string[]>([]);

const socket = io("http://localhost:3000", {
  transports: ["websocket"], // 优先WebSocket
  withCredentials: true, // 如果后端启用credentials
});
socket.on("chat message", (msg) => {
  console.log("Message from server:", msg);

  messageHistory.value.push({
    role: "system",
    content: msg,
  });
});
const clearMessages = () => {
  message.value = "";
};

const sendMessage = () => {
  if (!userMessage.value.trim()) return;

  messageHistory.value.push({
    role: "user",
    content: userMessage.value,
  });
  socket.emit("chat message", userMessage.value);
  clearMessages();
};
</script>
