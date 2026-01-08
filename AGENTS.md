<!-- 文档标题：Nano Banana AI Agents -->
<!-- 用途：描述 Nano Banana 项目中的 AI 代理系统架构和功能 -->
# Nano Banana AI Agents

<!-- 项目概述章节：介绍项目的整体情况和主要功能 -->
## Project Overview
Nano Banana is an AI-powered image generation application that allows users to create stunning images from text prompts or uploaded images. The application leverages advanced AI models to transform user inputs into high-quality visual content.

<!-- AI Agents 章节：详细介绍项目中的各个 AI 代理及其功能 -->
## AI Agents

<!-- 图像生成代理：负责核心的图像生成功能 -->
### Image Generation Agent
- **Purpose**: Generate images from text prompts and/or uploaded reference images
- **Features**:
  - Accepts text prompts to create original images
  - Supports image uploads for style transfer and image-to-image generation
  - Provides real-time progress updates during image generation
  - Outputs high-resolution images with various style options

<!-- 提示增强代理：优化用户输入的提示词以获得更好的图像结果 -->
### Prompt Enhancement Agent
- **Purpose**: Improve user input prompts to generate better image results
- **Features**:
  - Analyzes and expands user prompts with relevant details
  - Suggests style modifiers, lighting conditions, and composition techniques
  - Ensures prompts are optimized for the AI image generation model

<!-- 图像处理代理：处理用户上传的图像，为AI处理做准备 -->
### Image Processing Agent
- **Purpose**: Handle image uploads and prepare them for AI processing
- **Features**:
  - Supports drag-and-drop image uploads
  - Validates and resizes images for optimal processing
  - Extracts metadata from uploaded images
  - Provides image preview functionality

<!-- 代理架构章节：展示各个代理之间的工作流程和交互关系 -->
## Agent Architecture

<!-- ASCII 架构图：直观展示用户界面与各个 AI 代理之间的数据流 -->
```
┌─────────────────┐     ┌─────────────────────┐     ┌─────────────────────┐
│  User Interface │────▶│ Prompt Enhancement  │────▶│ Image Generation    │
└─────────────────┘     │       Agent         │     │       Agent         │
                        └─────────────────────┘     └─────────────┬───────┘
                                                                  │
┌─────────────────┐     ┌─────────────────────┐                   │
│ Image Uploader  │────▶│ Image Processing    │───────────────────┘
└─────────────────┘     │       Agent         │
                        └─────────────────────┘
```

<!-- 技术栈章节：列出项目使用的主要技术和框架 -->
## Technology Stack
- **Frontend**: Next.js 16, React 19, TypeScript
- **UI Components**: Radix UI, Tailwind CSS
- **State Management**: React Hooks
- **Image Processing**: Custom React components with drag-and-drop functionality
- **AI Integration**: API endpoints for AI model interaction

<!-- 使用流程章节：详细描述用户使用应用的完整流程 -->
## Usage Flow

<!-- 步骤 1：用户输入 -->
1. **User Input**:
   - Enter a text prompt describing the desired image
   - Optionally upload a reference image

<!-- 步骤 2：提示增强 -->
2. **Prompt Enhancement**:
   - The Prompt Enhancement Agent analyzes the input
   - Expands and optimizes the prompt for better results

<!-- 步骤 3：图像处理 -->
3. **Image Processing**:
   - If an image is uploaded, the Image Processing Agent prepares it
   - Validates and resizes the image for optimal processing

<!-- 步骤 4：图像生成 -->
4. **Image Generation**:
   - The Image Generation Agent processes the enhanced prompt and/or reference image
   - Generates high-quality images using AI models
   - Returns the generated images to the user interface

<!-- 步骤 5：用户输出 -->
5. **User Output**:
   - Generated images are displayed to the user
   - Users can download or share the results

<!-- 未来增强章节：列出计划开发的新功能和改进 -->
## Future Enhancements

- **Style Transfer Agent**: Enable users to apply specific artistic styles to generated images
- **Image Editing Agent**: Allow users to refine and edit generated images within the application
- **Batch Generation Agent**: Support generating multiple images with different variations from a single prompt
- **API Access Agent**: Provide programmatic access to the image generation capabilities

<!-- 入门指南章节：提供本地运行应用的步骤 -->
## Getting Started

<!-- 本地运行步骤 -->
To run the application locally:

<!-- 步骤 1：安装依赖 -->
1. Install dependencies:
   ```bash
   pnpm install
   ```

<!-- 步骤 2：启动开发服务器 -->
2. Start the development server:
   ```bash
   pnpm dev
   ```

<!-- 步骤 3：访问应用 -->
3. Open your browser and navigate to `http://localhost:3000`

<!-- 贡献指南章节：说明如何为项目贡献代码 -->
## Contributing

Contributions are welcome! Please refer to the project's GitHub repository for more information on how to contribute.

<!-- 许可证章节：说明项目的开源许可证类型 -->
## License

MIT License