// app/api/generate-image/route.ts
import { OpenAI } from "openai";
import { NextResponse } from "next/server";

// 初始化客户端
const client = new OpenAI({
  apiKey: process.env.SILICONFLOW_API_KEY, // 从 .env.local 读取
  baseURL: process.env.SILICONFLOW_BASE_URL || "https://api.siliconflow.cn/v1", // 硅基流动地址
});

export async function POST(req: Request) {
  try {
    const { prompt, image } = await req.json();

    // 根据是否提供图像选择不同的模型
    let response;
    if (image) {
      // 如果有图像，使用Qwen图像编辑模型
      response = await client.images.generate({
        model: "Qwen/Qwen-Image-Edit-2509",
        prompt: prompt,
        n: 1,
        size: "1024x1024",
        image: image
      });
    } else {
      // 如果没有图像，使用Kwai-Kolors图像生成模型
      response = await client.images.generate({
        model: "Kwai-Kolors/Kolors",
        prompt: prompt,
        n: 1,
        size: "1024x1024"
      });
    }

    // 返回结果给前端
    const imageUrl = response.data[0].url;
    return NextResponse.json({ result: imageUrl });

  } catch (error) {
    console.error("API Error:", error);
    console.error("Error details:", JSON.stringify(error, Object.getOwnPropertyNames(error)));
    return NextResponse.json(
      { 
        error: "Failed to generate image",
        details: process.env.NODE_ENV === 'development' ? JSON.stringify(error, Object.getOwnPropertyNames(error)) : undefined
      },
      { status: 500 }
    );
  }
}