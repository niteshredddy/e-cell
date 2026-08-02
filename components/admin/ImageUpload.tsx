'use client'

import { useState, useRef, DragEvent, ChangeEvent } from 'react'
import { createClient } from '@/lib/supabase/client'

interface ImageUploadProps {
  bucket: string
  currentUrl?: string | null
  onUpload: (url: string) => void
}

export default function ImageUpload({ bucket, currentUrl, onUpload }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState<string | null>(currentUrl || null)
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  async function uploadFile(file: File) {
    setUploading(true)
    const supabase = createClient()

    const fileExt = file.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`

    const { error } = await supabase.storage
      .from(bucket)
      .upload(fileName, file, { cacheControl: '3600', upsert: false })

    if (error) {
      alert('Upload failed: ' + error.message)
      setUploading(false)
      return
    }

    const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(fileName)

    setPreview(publicUrl)
    onUpload(publicUrl)
    setUploading(false)
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) uploadFile(file)
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) uploadFile(file)
  }

  return (
    <div
      className={`image-upload ${dragging ? 'dragging' : ''}`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
      {uploading ? (
        <p>Uploading...</p>
      ) : preview ? (
        <>
          <img src={preview} alt="Preview" className="image-upload-preview" />
          <p>Click or drag to replace</p>
        </>
      ) : (
        <>
          <div style={{ fontSize: 32, opacity: 0.4 }}>📷</div>
          <p>Click or drag image to upload</p>
        </>
      )}
    </div>
  )
}
