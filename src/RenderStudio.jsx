import React, { useEffect, useRef, useState } from 'react'
import { Film, Play, Download, AlertCircle, CheckCircle2, LoaderCircle } from 'lucide-react'

const referenceImages = new Map()
function loadReference(src, onLoad) {
  if (!src || referenceImages.has(src)) return
  const image = new window.Image()
  image.onload = onLoad
  image.src = src
  referenceImages.set(src, image)
}
function rounded(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill()
}
function drawCharacter(ctx, character, x, y, scale, t, index) {
  const color = character?.color || (index ? '#ff759e' : '#55a6ff')
  const reference = character?.referenceImage ? referenceImages.get(character.referenceImage) : null
  const bob = Math.sin(t * 3 + index) * 7
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(scale, scale)
  if (reference?.complete && reference.naturalWidth > 0) {
    ctx.save(); ctx.beginPath(); ctx.roundRect(-64, -88, 128, 176, 14); ctx.clip()
    const ratio = Math.max(128 / reference.naturalWidth, 176 / reference.naturalHeight)
    const rw = reference.naturalWidth * ratio, rh = reference.naturalHeight * ratio
    ctx.drawImage(reference, -rw / 2, -88 + (176 - rh) / 2, rw, rh)
    ctx.restore(); ctx.restore(); return
  }
  ctx.fillStyle = '#20243a'; ctx.beginPath(); ctx.ellipse(0, 88, 34, 9, 0, 0, Math.PI * 2); ctx.fill()
  ctx.strokeStyle = '#26334b'; ctx.lineWidth = 9; ctx.lineCap = 'round'
  ctx.beginPath(); ctx.moveTo(-12, 55); ctx.lineTo(-17 + Math.sin(t * 5) * 5, 82); ctx.moveTo(12, 55); ctx.lineTo(17 - Math.sin(t * 5) * 5, 82); ctx.stroke()
  ctx.fillStyle = color; rounded(ctx, -29, 5, 58, 58, 17)
  ctx.strokeStyle = '#26334b'; ctx.lineWidth = 8
  ctx.beginPath(); ctx.moveTo(-25, 18); ctx.lineTo(-43, 43 + Math.sin(t * 4 + index) * 7); ctx.moveTo(25, 18); ctx.lineTo(43, 40 - Math.sin(t * 4 + index) * 7); ctx.stroke()
  ctx.fillStyle = '#f3c9a8'; ctx.beginPath(); ctx.arc(0, -24, 31, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = '#26334b'; ctx.beginPath(); ctx.arc(-11, -29, 3.5, 0, Math.PI * 2); ctx.arc(11, -29, 3.5, 0, Math.PI * 2); ctx.fill()
  ctx.strokeStyle = '#9b5e58'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, -18, 8, .15, Math.PI - .15); ctx.stroke()
  ctx.fillStyle = '#26334b'; ctx.beginPath(); ctx.arc(0, -43, 28, Math.PI, Math.PI * 2); ctx.fill(); ctx.fillRect(-27, -44, 54, 8)
  ctx.restore()
}
function drawFrame(ctx, width, height, scene, characters, t, sceneIndex, sceneProgress, title) {
  const g = ctx.createLinearGradient(0, 0, 0, height); g.addColorStop(0, '#77a9d5'); g.addColorStop(.66, '#d2e1d8'); g.addColorStop(1, '#f7d6a7')
  ctx.fillStyle = g; ctx.fillRect(0, 0, width, height)
  const background = scene?.backgroundImage ? referenceImages.get(scene.backgroundImage) : null
  if (background?.complete && background.naturalWidth > 0) { const scale = Math.max(width / background.naturalWidth, height / background.naturalHeight); const bw = background.naturalWidth * scale, bh = background.naturalHeight * scale; ctx.drawImage(background, (width - bw) / 2, (height - bh) / 2, bw, bh) }
  ctx.fillStyle = '#ffe8a7'; ctx.beginPath(); ctx.arc(width * .82, height * .2, height * .075, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = '#8bb48b'; ctx.beginPath(); ctx.ellipse(width * .18, height * .91, width * .55, height * .31, 0, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = '#5f9877'; ctx.beginPath(); ctx.ellipse(width * .88, height * .97, width * .6, height * .32, 0, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = '#f3c98f'; ctx.fillRect(0, height * .82, width, height * .18)
  const sceneCharacters = scene?.selectedCharacterIds ? characters.filter(c => scene.selectedCharacterIds.includes(c.id)) : characters
  const visibleCharacters = sceneCharacters.slice(0, 3)
  const count = visibleCharacters.length
  for (let i = 0; i < count; i++) {
    const spread = width * (count === 1 ? .5 : .28 + i * .22)
    const travel = Math.sin(sceneProgress * Math.PI) * width * .055
    drawCharacter(ctx, visibleCharacters[i], spread + (i % 2 ? -travel : travel), height * .61, height / 720, t, i)
  }
  ctx.fillStyle = 'rgba(15,17,30,.76)'; rounded(ctx, width * .055, height * .055, width * .89, height * .105, 18)
  ctx.fillStyle = '#fff'; ctx.font = `600 ${Math.max(17, height * .034)}px Arial`; ctx.fillText(title || 'Cerita Animasi', width * .08, height * .123)
  ctx.fillStyle = 'rgba(13,15,26,.82)'; rounded(ctx, width * .06, height * .78, width * .88, height * .15, 16)
  ctx.fillStyle = '#fff'; ctx.font = `500 ${Math.max(18, height * .031)}px Arial`
  const caption = scene?.dialogue || scene?.description || ''
  const words = caption.split(/\s+/); let line = ''; let lines = []
  for (const word of words) { const test = line ? line + ' ' + word : word; if (ctx.measureText(test).width > width * .81 && line) { lines.push(line); line = word } else line = test }
  if (line) lines.push(line)
  lines.slice(0, 2).forEach((l, i) => ctx.fillText(l, width * .085, height * .835 + i * height * .043))
  ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.font = `600 ${Math.max(12, height * .018)}px Arial`
  ctx.fillText(`ADEGAN ${sceneIndex + 1}`, width * .84, height * .965)
}

export default function RenderStudio({ scenes, characters, ratio, title }) {
 const canvasRef = useRef(null)
 const [status, setStatus] = useState('idle')
 const [progress, setProgress] = useState(0)
 const [message, setMessage] = useState('')
 const [format, setFormat] = useState('')
 const [referenceRevision, setReferenceRevision] = useState(0)
 useEffect(() => { [...characters.map(character => character.referenceImage), ...scenes.map(scene => scene.backgroundImage)].filter(Boolean).forEach(src => loadReference(src, () => setReferenceRevision(v => v + 1))) }, [characters, scenes])
 const total = scenes.reduce((sum, s) => sum + Math.max(1, Number(s.duration) || 5), 0)
 const dimensions = ratio === '9:16' ? [720, 1280] : ratio === '1:1' ? [900, 900] : [1280, 720]
 useEffect(() => {
  const canvas = canvasRef.current
  if (!canvas) return
  canvas.width = dimensions[0]; canvas.height = dimensions[1]
  const ctx = canvas.getContext('2d')
  drawFrame(ctx, canvas.width, canvas.height, scenes[0], characters, 0, 0, 0, title)
 }, [ratio, scenes, characters, title, referenceRevision])
 const start = async () => {
  if (!scenes.length) { setMessage('Buat storyboard terlebih dahulu.'); return }
  const canvas = canvasRef.current
  if (!canvas?.captureStream || !window.MediaRecorder) { setMessage('Browser ini belum mendukung perekaman video. Coba Chrome versi terbaru.'); return }
  const mime = ['video/mp4;codecs=h264','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(type => MediaRecorder.isTypeSupported(type))
  if (!mime) { setMessage('Browser tidak menyediakan format video yang didukung.'); return }
  const ext = mime.includes('mp4') ? 'mp4' : 'webm'
  setFormat(ext.toUpperCase()); setStatus('recording'); setProgress(0); setMessage('Sedang merender animasi di perangkat...')
  const stream = canvas.captureStream(30)
  const chunks = []
  let recorder
  try { recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 5000000 }) }
  catch { stream.getTracks().forEach(track => track.stop()); setStatus('idle'); setMessage('Gagal memulai perekam video pada browser ini.'); return }
  const finished = new Promise(resolve => {
   recorder.ondataavailable = e => { if (e.data?.size) chunks.push(e.data) }
   recorder.onerror = () => resolve(false)
   recorder.onstop = () => resolve(true)
  })
  recorder.start(500)
  const started = performance.now()
  let raf = 0
  const draw = now => {
   const elapsed = (now - started) / 1000
   const bounded = Math.min(elapsed, total)
   let cursor = 0, index = 0, local = 0
   for (let i = 0; i < scenes.length; i++) { const d = Math.max(1, Number(scenes[i].duration) || 5); if (bounded < cursor + d || i === scenes.length - 1) { index = i; local = Math.min(1, (bounded - cursor) / d); break } cursor += d }
   const ctx = canvas.getContext('2d')
   drawFrame(ctx, canvas.width, canvas.height, scenes[index], characters, elapsed, index, local, title)
   setProgress(Math.min(99, Math.round(bounded / total * 100)))
   if (elapsed < total) raf = requestAnimationFrame(draw)
   else { setProgress(100); recorder.stop() }
  }
  raf = requestAnimationFrame(draw)
  const ok = await finished
  cancelAnimationFrame(raf); stream.getTracks().forEach(track => track.stop())
  if (!ok || !chunks.length) { setStatus('error'); setMessage('Proses render tidak berhasil. Coba browser lain atau kurangi durasi video.'); return }
  const blob = new Blob(chunks, { type: mime })
  const url = URL.createObjectURL(blob); const a = document.createElement('a')
  a.href = url; a.download = `${(title || 'story2d').replace(/[^a-z0-9_-]/gi, '-')}-animasi.${ext}`; a.click()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
  setStatus('done'); setMessage(`Video ${ext.toUpperCase()} selesai dibuat dan unduhan dimulai. Format bergantung pada dukungan browser.`)
 }
 return <div className="render-page">
  <div className="render-intro"><div><div className="eyebrow">ANIMATION RENDERER</div><h2>Produksi video animasi</h2><p>Render adegan storyboard menjadi video animasi 2D sederhana langsung di browser.</p></div><div className="render-mark"><Film size={30}/></div></div>
  <div className="render-grid"><section className="panel render-preview"><div className="panel-head"><h2>Pratinjau kanvas</h2><span className="muted">{dimensions[0]} × {dimensions[1]} · {ratio}</span></div><canvas ref={canvasRef} className="render-canvas"/><div className="render-meta"><span>{scenes.length} adegan</span><span>{total} detik</span><span>{characters.length} karakter</span></div></section>
   <section className="panel render-controls"><div className="render-icon"><Film size={24}/></div><h3>Ekspor animasi</h3><p>Setiap adegan dianimasikan dengan gerakan karakter, latar, dan teks dialog. Proses dilakukan di perangkat Anda.</p><div className="render-spec"><div><span>Format</span><b>MP4 jika didukung, selain itu WebM</b></div><div><span>Frame rate</span><b>30 FPS</b></div><div><span>Rasio</span><b>{ratio}</b></div><div><span>Durasi</span><b>{total} detik</b></div></div>
    <button className="primary-button render-button" disabled={status==='recording'||!scenes.length} onClick={start}>{status==='recording'?<><LoaderCircle className="spin" size={17}/> Merender {progress}%</>:<><Play size={17}/> Render & Unduh Video</>}</button>
    {status==='recording'&&<div className="progress-track"><i style={{width:progress+'%'}}/></div>}
    {message&&<div className={status==='error'?'render-message error':'render-message'}>{status==='done'?<CheckCircle2 size={17}/>:status==='error'?<AlertCircle size={17}/>:<Film size={17}/>}<span>{message}</span></div>}
    <small className="render-note">Catatan: ini adalah renderer animasi 2D berbasis bentuk vektor. Belum menggunakan AI generatif untuk membuat ilustrasi atau gerakan sinematik.</small>
   </section></div>
 </div>
}
