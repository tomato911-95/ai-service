const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const { OpenAI } = require("openai");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
// 启用 CORS，允许所有来源跨域访问
app.use(cors({
  origin: '*', // 或指定前端origin，如 'http://localhost:3000'
  methods: ['GET', 'POST', 'OPTIONS'],
  credentials: true // 如果需要cookie
}));
const server = http.createServer(app,{
  cors: {
    origin: '*', // 开发阶段用'*'，生产指定域名如 'https://your-frontend.com'
    methods: ['GET', 'POST'],
    credentials: true
  }
});
const io = new Server(server);

// 连接MongoDB
// mongoose.connect("mongodb://localhost:27017/ai_chatbot", {
//   useNewUrlParser: true,
// });

// 定义会话Schema（可选）
// const SessionSchema = new mongoose.Schema({
//   sessionId: String,
//   messages: Array,
// });
// const Session = mongoose.model("Session", SessionSchema);

const openai = new OpenAI({
  apiKey: "sk-0ebf997b2d3e442987df9884b68e6f8b",
  baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1",
});

// Socket.io事件
io.on("connection", (socket) => {
  console.log("User connected");
  const sessionId = socket.id; // 使用socket.id作为会话ID

  socket.on("chat message", async (msg) => {
    // 保存用户消息到数据库（可选）
    // let session = await Session.findOne({ sessionId });
    // if (!session) session = new Session({ sessionId, messages: [] });
    // session.messages.push({ role: "user", content: msg });
    // await session.save();
    console.log("Message received:", msg);
    // 调用AI生成回复
    const completion = await openai.chat.completions.create({
      model: "deepseek-v3",
      messages: [
        { role: "user", content: msg },
        // ...session.messages,
      ],
        stream: false,
    });
    const reply = completion.choices[0].message.content;

    // 保存AI回复
    // session.messages.push({ role: "assistant", content: reply });
    // await session.save();

    // 发送回复
    socket.emit("chat message", reply);
  });

  socket.on("disconnect", () => console.log("User disconnected"));
});

server.listen(3000, () => console.log("Server running on port 3000"));
