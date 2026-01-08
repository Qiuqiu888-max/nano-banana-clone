// app/api/chat/route.ts
import { OpenAI } from "openai";
import { NextResponse } from "next/server";

// 1. 初始化客户端
const client = new OpenAI({
  apiKey: process.env.SILICONFLOW_API_KEY, // 从 .env.local 读取
  baseURL: process.env.SILICONFLOW_BASE_URL, // 硅基流动地址
});

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    // 2. 调用硅基流动的智谱模型
    const response = await client.chat.completions.create({
      model: "zai-org/GLM-4.6", // ⚠️ 这里指定使用智谱 GLM-4.6 模型
      messages: [
        { role: "system", content: "你是一个乐于助人的 AI 助手。" },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
    });

    // 3. 返回结果给前端
    const reply = response.choices[0].message.content;
    return NextResponse.json({ result: reply });

  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch response from SiliconFlow" },
      { status: 500 }
    );
  }
}