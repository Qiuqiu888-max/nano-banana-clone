"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Upload, Wand2, Loader2 } from "lucide-react"

export function ImageUploader() {
  const [prompt, setPrompt] = useState("")
  const [dragActive, setDragActive] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setUploadedFile(file)
      // Generate preview URL
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
      console.log("File selected:", file)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      setUploadedFile(file)
      // Generate preview URL
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
      console.log("File dropped:", file)
    }
  }

  // Clean up preview URL to prevent memory leaks
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [previewUrl])

  const handleGenerateImage = async () => {
    if (!prompt.trim()) {
      setError("请输入生成图片的描述")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      // 如果有上传的文件，需要处理文件上传
      if (uploadedFile) {
        // 将文件转换为base64格式
        const reader = new FileReader();
        reader.readAsDataURL(uploadedFile);
        await new Promise((resolve) => {
          reader.onload = resolve;
        });
        const base64Image = reader.result as string;
        
        const response = await fetch("/api/generate-image", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ 
            prompt: prompt,
            image: base64Image
          }),
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          throw new Error(errorData.error || errorData.details || "Failed to generate image")
        }

        const data = await response.json()
        setGeneratedImage(data.result)
      } else {
        // 没有上传文件时，直接发送prompt
        const response = await fetch("/api/generate-image", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ prompt }),
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          throw new Error(errorData.error || errorData.details || "Failed to generate image")
        }

        const data = await response.json()
        setGeneratedImage(data.result)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="container">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Create Amazing Images in Seconds</h2>
            <p className="text-xl text-muted-foreground">
              Upload an image or describe your vision, and let AI bring it to life
            </p>
          </div>

          <Card className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Image Upload Area */}
              <div>
                <label className="block text-base font-medium mb-3">上传图片（可选）</label>
                {previewUrl ? (
                  <div className="relative border-2 border-dashed rounded-lg overflow-hidden mb-4">
                    <img 
                      src={previewUrl} 
                      alt="Preview of uploaded image" 
                      className="w-full h-auto object-contain max-h-[300px]"
                    />
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => {
                        setUploadedFile(null)
                        setPreviewUrl(null)
                      }}
                      className="absolute top-2 right-2 h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50/80 rounded-full"
                    >
                      ✕
                    </Button>
                    <div className="p-3 bg-muted/50">
                      <p className="text-base text-green-600 truncate">
                        ✅ {uploadedFile?.name}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div
                    className={`relative border-2 border-dashed rounded-lg p-12 text-center transition-colors flex flex-col justify-center min-h-[200px] ${dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    <Upload className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                    <p className="text-lg text-muted-foreground mb-2">拖拽图片到这里</p>
                    <p className="text-base text-muted-foreground mb-4">或</p>
                    <input
                      type="file"
                      id="file-upload"
                      className="hidden"
                      accept="image/*"
                      onChange={handleFileSelect}
                    />
                    <Button variant="secondary" size="md" onClick={() => document.getElementById('file-upload')?.click()}>
                      选择文件
                    </Button>
                  </div>
                )}
              </div>

              {/* Text Prompt Area */}
              <div className="flex flex-col">
                <label className="block text-base font-medium mb-3">描述你的想法</label>
                <Textarea
                  placeholder="日落时分的宁静山水，色彩鲜艳，照片级真实感..."
                  className="flex-1 min-h-[200px] resize-none text-base"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
                <div className="mt-4 text-sm text-muted-foreground">{prompt.length} / 5000 字符</div>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-12"
                onClick={handleGenerateImage}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    生成中...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-5 w-5" />
                    生成图片
                  </>
                )}
              </Button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mt-6 p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive">
                {error}
              </div>
            )}

            {/* Generated Image */}
            {generatedImage && (
              <div className="mt-8">
                <h3 className="text-xl font-medium mb-3">生成结果</h3>
                <Card className="p-4 flex justify-center">
                  <img 
                    src={generatedImage} 
                    alt="Generated Image" 
                    className="max-w-full max-h-[1024px] object-contain rounded-lg shadow-lg" 
                    onError={(e) => {
                      console.error('Image load error:', e);
                      setError('加载生成的图片失败');
                    }}
                  />
                </Card>
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  )
}
