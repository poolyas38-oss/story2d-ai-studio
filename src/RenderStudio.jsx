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
function drawCharacter(ctx, character, x, y, scale, t, index, style, mouthShape = 'closed', motion = 'idle') {
  const color = character?.color || (index ? '#b85f79' : '#477da8')
  const reference = character?.referenceImage ? referenceImages.get(character.referenceImage) : null
  const speed = motion === 'run' ? 8 : motion === 'walk' ? 3.4 : motion === 'wave' ? 2.4 : 1.8
  const swing = Math.sin(t * speed + index)
  const bob = Math.sin(t * (motion === 'run' ? 8 : 2.4) + index) * (motion === 'run' ? 7 : motion === 'walk' ? 4 : 2)
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(scale, scale); ctx.rotate(Math.sin(t * 0.65 + index) * 0.015)
  if (reference?.complete && reference.naturalWidth > 0) {
    ctx.save(); ctx.beginPath(); ctx.roundRect(-66, -94, 132, 188, 13); ctx.clip()
    const ratio = Math.max(132 / reference.naturalWidth, 188 / reference.naturalHeight)
    const rw = reference.naturalWidth * ratio, rh = reference.naturalHeight * ratio
    ctx.drawImage(reference, -rw / 2, -94 + (188 - rh) / 2, rw, rh)
    ctx.restore(); ctx.restore(); return
  }
  const realistic = style === 'Semi-realistis 2D'
  const skin = character?.skinTone || '#c98f70'
  const hair = character?.hairColor || '#30251f'
  const shirt = color
  const shade = (hex, amount) => {
    const n = parseInt(hex.replace('#',''),16), r=(n>>16)&255, g=(n>>8)&255, b=n&255
    return '#' + [r,g,b].map(v=>Math.max(0,Math.min(255,v+amount)).toString(16).padStart(2,'0')).join('')
  }
  ctx.fillStyle = 'rgba(17,24,39,.24)'; ctx.beginPath(); ctx.ellipse(0, 91, 38, 8, 0, 0, Math.PI*2); ctx.fill()
  // Legs, shoes and natural stance
  ctx.lineCap='round'; ctx.strokeStyle=realistic?'#39465a':'#26334b'; ctx.lineWidth=realistic?13:10
  const stride = motion === 'run' ? 12 : motion === 'walk' ? 7 : 1.5
  ctx.beginPath(); ctx.moveTo(-13,48); ctx.lineTo(-17+swing*stride,78); ctx.moveTo(13,48); ctx.lineTo(17-swing*stride,78); ctx.stroke()
  ctx.strokeStyle='#202638'; ctx.lineWidth=9
  ctx.beginPath(); ctx.moveTo(-17,79); ctx.lineTo(-28,82); ctx.moveTo(17,79); ctx.lineTo(28,82); ctx.stroke()
  // Neck and torso with soft fabric shading
  const shirtGrad=ctx.createLinearGradient(-32,0,32,55); shirtGrad.addColorStop(0,shade(shirt,28)); shirtGrad.addColorStop(.52,shirt); shirtGrad.addColorStop(1,shade(shirt,-35))
  ctx.fillStyle=skin; rounded(ctx,-9,-4,18,22,6)
  ctx.fillStyle=shirtGrad; ctx.beginPath(); ctx.moveTo(-15,2); ctx.quadraticCurveTo(-31,4,-32,20); ctx.lineTo(-27,57); ctx.quadraticCurveTo(0,66,27,57); ctx.lineTo(32,20); ctx.quadraticCurveTo(31,4,15,2); ctx.closePath(); ctx.fill()
  ctx.strokeStyle='rgba(255,255,255,.22)'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(-8,12); ctx.quadraticCurveTo(-2,25,-5,48); ctx.stroke()
  // Arms, hands and subtle sleeve seams
  ctx.strokeStyle=shade(shirt,-18); ctx.lineWidth=12; ctx.lineCap='round'
  ctx.beginPath(); ctx.moveTo(-25,14); ctx.lineTo(motion === 'wave' ? -39 : motion === 'point' ? -48 : -39+swing*(motion === 'run' ? 12 : motion === 'walk' ? 7 : 2), motion === 'wave' ? -25+Math.sin(t*5)*7 : motion === 'point' ? 5 : 42-swing*(motion === 'run' ? 10 : motion === 'walk' ? 6 : 2)); ctx.moveTo(25,14); ctx.lineTo(motion === 'wave' ? 39 : motion === 'point' ? 48 : 39-swing*(motion === 'run' ? 12 : motion === 'walk' ? 7 : 2), motion === 'wave' ? 42 : motion === 'point' ? 5 : 42+swing*(motion === 'run' ? 10 : motion === 'walk' ? 6 : 2)); ctx.stroke()
  ctx.strokeStyle=skin; ctx.lineWidth=9; ctx.beginPath(); ctx.moveTo(-39,42); ctx.lineTo(-40,53); ctx.moveTo(39,42); ctx.lineTo(40,53); ctx.stroke()
  // Ears and face with dimensional skin shading
  ctx.fillStyle=shade(skin,-12); ctx.beginPath(); ctx.ellipse(-25,-35,7,10,-.12,0,Math.PI*2); ctx.ellipse(25,-35,7,10,.12,0,Math.PI*2); ctx.fill()
  const face=ctx.createRadialGradient(-10,-53,4,0,-34,42); face.addColorStop(0,shade(skin,20)); face.addColorStop(.72,skin); face.addColorStop(1,shade(skin,-20))
  ctx.fillStyle=face; ctx.beginPath(); ctx.ellipse(0,-37,27,34,0,0,Math.PI*2); ctx.fill()
  // Hair silhouette and individual locks
  ctx.fillStyle=hair; ctx.beginPath(); ctx.moveTo(-27,-43); ctx.quadraticCurveTo(-32,-75,-7,-75); ctx.quadraticCurveTo(18,-82,29,-54); ctx.lineTo(25,-43); ctx.quadraticCurveTo(8,-58,-2,-52); ctx.quadraticCurveTo(-15,-45,-27,-43); ctx.fill()
  ctx.strokeStyle=shade(hair,24); ctx.lineWidth=2.2; ctx.lineCap='round'
  ctx.beginPath(); ctx.moveTo(-18,-60); ctx.quadraticCurveTo(-7,-72,2,-70); ctx.moveTo(1,-59); ctx.quadraticCurveTo(13,-69,20,-58); ctx.stroke()
  // Eyes, brows, nose and mouth
  const blink = Math.abs(Math.sin(t * 0.7 + index * 1.7)) > .985 ? .18 : 1
  ctx.fillStyle='#fff'; ctx.beginPath(); ctx.ellipse(-10,-37,5.5,4*blink,0,0,Math.PI*2); ctx.ellipse(10,-37,5.5,4*blink,0,0,Math.PI*2); ctx.fill()
  ctx.fillStyle='#302a29'; ctx.beginPath(); ctx.ellipse(-9,-37,2.2,3.1*blink,0,0,Math.PI*2); ctx.ellipse(11,-37,2.2,3.1*blink,0,0,Math.PI*2); ctx.fill()
  ctx.strokeStyle=hair; ctx.lineWidth=2.4; ctx.beginPath(); const browTilt = character?.expression === 'angry' ? 5 : character?.expression === 'sad' ? -4 : 0; ctx.moveTo(-16,-45+browTilt); ctx.lineTo(-5,-46-browTilt*.35); ctx.moveTo(5,-46-browTilt*.35); ctx.lineTo(16,-44+browTilt); ctx.stroke()
  ctx.strokeStyle=shade(skin,-35); ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(1,-33); ctx.lineTo(-1,-25); ctx.lineTo(3,-24); ctx.stroke()
  // Five viseme shapes: A wide, I narrow, U pursed, E mid, O round.
  const mouth = { A: [-7, 5.2, 8.5], I: [-15, 2.1, 6.5], U: [-12, 4.0, 4.8], E: [-13, 3.1, 7.2], O: [-10, 5.1, 5.5] }[mouthShape]
  if (mouth) {
    ctx.fillStyle = '#6f3438'
    ctx.beginPath(); ctx.ellipse(0, mouth[0], mouth[2], mouth[1], 0, 0, Math.PI * 2); ctx.fill()
    if (mouthShape === 'A' || mouthShape === 'E') {
      ctx.fillStyle = 'rgba(255,255,255,.88)'
      ctx.fillRect(-mouth[2] * .62, mouth[0] - mouth[1] * .72, mouth[2] * 1.24, 1.4)
    }
    ctx.strokeStyle = '#8b514d'; ctx.lineWidth = 1.2
    ctx.beginPath(); ctx.ellipse(0, mouth[0], mouth[2], mouth[1], 0, 0, Math.PI * 2); ctx.stroke()
  } else {
    ctx.strokeStyle='#8b514d'; ctx.lineWidth=2; ctx.beginPath(); if (character?.expression === 'surprised') { ctx.fillStyle='#6f3438'; ctx.ellipse(0,-14,4.5,6,0,0,Math.PI*2); ctx.fill() } else { ctx.moveTo(-7,-15); ctx.quadraticCurveTo(0,character?.expression === 'happy' ? -8 : character?.expression === 'sad' ? -19 : -13,7,-15); ctx.stroke() }
  }
  if (realistic) {
    ctx.strokeStyle='rgba(255,255,255,.18)'; ctx.lineWidth=1
    ctx.beginPath(); ctx.arc(-9,-49,4,-2.8,-1.4); ctx.stroke()
    ctx.fillStyle='rgba(195,105,95,.16)'; ctx.beginPath(); ctx.ellipse(-17,-25,5,2,0,0,Math.PI*2); ctx.ellipse(17,-25,5,2,0,0,Math.PI*2); ctx.fill()
  }
  ctx.restore()
}
function dialogueViseme(dialogue, progress, duration) {
  const source = Array.from(String(dialogue || '').normalize('NFC').toLocaleUpperCase())
  if (!source.length) return 'closed'
  const vowels = new Set(['A', 'I', 'U', 'E', 'O'])
  const events = source.map(char => {
    if (vowels.has(char)) return { shape: char, weight: char === 'A' || char === 'O' ? 1.15 : 0.9 }
    if (/[.!?,;:…]/.test(char)) return { shape: 'closed', weight: 2.1 }
    if (/\s/.test(char)) return { shape: 'closed', weight: 0.7 }
    return { shape: 'closed', weight: 0.48 }
  })
  const totalWeight = events.reduce((sum, event) => sum + event.weight, 0)
  const elapsed = Math.min(0.999999, Math.max(0, Number(progress) || 0)) * Math.max(1, Number(duration) || 5)
  let cursor = 0
  const position = elapsed / Math.max(1, Number(duration) || 5) * totalWeight
  for (const event of events) {
    cursor += event.weight
    if (position < cursor) return event.shape
  }
  return 'closed'
}
function dialogueSchedule(scene) {
 const lines = (scene?.dialogueLines?.length ? scene.dialogueLines : [{ speakerCharacterId: scene?.speakerCharacterId, text: scene?.dialogue || '' }]).filter(line => line.text?.trim())
 const weights = lines.map(line => Number(line.duration) > 0 ? Math.min(60, Math.max(0.5, Number(line.duration))) : Math.max(1.2, line.text.trim().split(/\s+/).length * 0.42))
 const total = weights.reduce((sum, value) => sum + value, 0) || 1
 const sceneDuration = Math.max(1, Number(scene?.duration) || 5)
 const scale = lines.some(line => Number(line.duration) > 0) ? Math.min(1, sceneDuration / total) : sceneDuration / total
 let cursor = 0
 return lines.map((line, index) => { const duration = weights[index] * scale; const start = cursor; cursor += duration; return { ...line, start, duration } })
}
function activeDialogue(scene, sceneProgress) {
 const schedule = dialogueSchedule(scene)
 if (!schedule.length) return null
 const elapsed = Math.min(0.999999, Math.max(0, sceneProgress)) * Math.max(1, Number(scene?.duration) || 5)
 const line = schedule.find(item => elapsed >= item.start && elapsed < item.start + item.duration)
 if (!line) return null
 return { ...line, progress: Math.min(1, Math.max(0, (elapsed - line.start) / line.duration)) }
}
function drawFrame(ctx, width, height, scene, characters, t, sceneIndex, sceneProgress, title, style) {
  const g = ctx.createLinearGradient(0, 0, 0, height); g.addColorStop(0, '#77a9d5'); g.addColorStop(.66, '#d2e1d8'); g.addColorStop(1, '#f7d6a7')
  ctx.fillStyle = g; ctx.fillRect(0, 0, width, height)
  const background = scene?.backgroundImage ? referenceImages.get(scene.backgroundImage) : null
  if (background?.complete && background.naturalWidth > 0) { const scale = Math.max(width / background.naturalWidth, height / background.naturalHeight); const bw = background.naturalWidth * scale, bh = background.naturalHeight * scale; ctx.drawImage(background, (width - bw) / 2, (height - bh) / 2, bw, bh) }
  ctx.fillStyle = '#ffe8a7'; ctx.beginPath(); ctx.arc(width * .82, height * .2, height * .075, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = '#8bb48b'; ctx.beginPath(); ctx.ellipse(width * .18, height * .91, width * .55, height * .31, 0, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = '#5f9877'; ctx.beginPath(); ctx.ellipse(width * .88, height * .97, width * .6, height * .32, 0, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = '#f3c98f'; ctx.fillRect(0, height * .82, width, height * .18)
  const sceneCharacters = scene?.selectedCharacterIds ? characters.filter(c => scene.selectedCharacterIds.includes(c.id)) : characters
  const activeLine = activeDialogue(scene, sceneProgress)
  const activeSpeakerId = activeLine?.speakerCharacterId || scene?.speakerCharacterId || ''
  const orderedCharacters = activeSpeakerId ? [...sceneCharacters].sort((a, b) => Number(b.id === activeSpeakerId) - Number(a.id === activeSpeakerId)) : sceneCharacters
  const visibleCharacters = orderedCharacters.slice(0, 3)
  const count = visibleCharacters.length
  for (let i = 0; i < count; i++) {
    const spread = width * (count === 1 ? .5 : .28 + i * .22)
    const travel = Math.sin(sceneProgress * Math.PI) * width * .055
    const speaking = Boolean(activeLine?.text?.trim()) && visibleCharacters[i].id === activeSpeakerId
    const viseme = speaking ? dialogueViseme(activeLine.text, activeLine.progress, activeLine.duration) : 'closed'
    drawCharacter(ctx, visibleCharacters[i], spread + (i % 2 ? -travel : travel), height * .61, height / 720, t, i, style, viseme, scene?.motion || 'idle')
  }
  ctx.fillStyle = 'rgba(15,17,30,.76)'; rounded(ctx, width * .055, height * .055, width * .89, height * .105, 18)
  ctx.fillStyle = '#fff'; ctx.font = `600 ${Math.max(17, height * .034)}px Arial`; ctx.fillText(title || 'Cerita Animasi', width * .08, height * .123)
  ctx.fillStyle = 'rgba(13,15,26,.82)'; rounded(ctx, width * .06, height * .78, width * .88, height * .15, 16)
  ctx.fillStyle = '#fff'; ctx.font = `500 ${Math.max(18, height * .031)}px Arial`
  const caption = activeLine?.text || scene?.description || ''
  const words = caption.split(/\s+/); let line = ''; let lines = []
  for (const word of words) { const test = line ? line + ' ' + word : word; if (ctx.measureText(test).width > width * .81 && line) { lines.push(line); line = word } else line = test }
  if (line) lines.push(line)
  lines.slice(0, 2).forEach((l, i) => ctx.fillText(l, width * .085, height * .835 + i * height * .043))
  ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.font = `600 ${Math.max(12, height * .018)}px Arial`
  ctx.fillText(`ADEGAN ${sceneIndex + 1}`, width * .84, height * .965)
  if (scene?.transition !== 'cut' && sceneProgress < .12) { ctx.fillStyle = `rgba(0,0,0,${Math.max(0, 1 - sceneProgress / .12)})`; ctx.fillRect(0, 0, width, height) }
}

export default function RenderStudio({ scenes, characters, ratio, title, style, musicTrack, onMusicTrackChange, onMusicUpload }) {
 const canvasRef = useRef(null)
 const cancelRef = useRef(false)
 const lastPreviewUpdateRef = useRef(0)
 const [status, setStatus] = useState('idle')
 const [progress, setProgress] = useState(0)
 const [message, setMessage] = useState('')
 const [format, setFormat] = useState('')
 const [resolution, setResolution] = useState('720p')
 const [frameRate, setFrameRate] = useState(30)
 const [referenceRevision, setReferenceRevision] = useState(0)
 const [previewPlaying, setPreviewPlaying] = useState(false)
 const [previewTime, setPreviewTime] = useState(0)
 const [previewReviewed, setPreviewReviewed] = useState(false)
 const previewCanvasRef = canvasRef
 useEffect(() => { [...characters.map(character => character.referenceImage), ...scenes.map(scene => scene.backgroundImage)].filter(Boolean).forEach(src => loadReference(src, () => setReferenceRevision(v => v + 1))) }, [characters, scenes])
 const total = scenes.reduce((sum, s) => sum + Math.max(1, Number(s.duration) || 5), 0)
 const dialogueLineCount = scenes.reduce((count, scene) => count + dialogueSchedule(scene).length, 0)
 const dialogueAudioCount = scenes.reduce((count, scene) => count + dialogueSchedule(scene).filter(line => line.audioData).length, 0)
 const missingSceneDescriptions = scenes.filter(scene => !String(scene.description || '').trim()).length
 const preflightItems = [
  { label: 'Storyboard', detail: scenes.length ? `${scenes.length} adegan tersedia` : 'Belum ada adegan. Buat storyboard terlebih dahulu.', ok: scenes.length > 0, severity: 'error' },
  { label: 'Karakter', detail: characters.length ? `${characters.length} karakter tersedia` : 'Belum ada karakter. Tambahkan karakter agar adegan memiliki pemeran.', ok: characters.length > 0, severity: 'warning' },
  { label: 'Deskripsi adegan', detail: missingSceneDescriptions ? `${missingSceneDescriptions} adegan belum memiliki deskripsi visual` : 'Semua adegan memiliki deskripsi visual', ok: missingSceneDescriptions === 0, severity: 'warning' },
  { label: 'Audio dialog', detail: dialogueLineCount ? `${dialogueAudioCount} dari ${dialogueLineCount} baris dialog memiliki audio untuk video final` : 'Belum ada dialog yang perlu diekspor', ok: dialogueLineCount === 0 || dialogueAudioCount === dialogueLineCount, severity: 'warning' }
 ]
 const baseSize = resolution === '1080p' ? 1080 : 720
 const dimensions = ratio === '9:16' ? [baseSize, Math.round(baseSize * 16 / 9)] : ratio === '1:1' ? [baseSize, baseSize] : [Math.round(baseSize * 16 / 9), baseSize]
 const sceneAtTime = (time) => { let cursor = 0; for (let i = 0; i < scenes.length; i++) { const duration = Math.max(1, Number(scenes[i].duration) || 5); if (time < cursor + duration || i === scenes.length - 1) return { scene: scenes[i], index: i, progress: Math.max(0, Math.min(1, (time - cursor) / duration)) }; cursor += duration } return { scene: scenes[0], index: 0, progress: 0 } }
 useEffect(() => { setPreviewPlaying(false); setPreviewTime(0); setPreviewReviewed(false) }, [scenes, characters, ratio, title, style, musicTrack])
 useEffect(() => {
  const canvas = canvasRef.current
  if (!canvas) return
  if (canvas.width !== dimensions[0]) canvas.width = dimensions[0]
  if (canvas.height !== dimensions[1]) canvas.height = dimensions[1]
  if (previewPlaying || !scenes.length) return
  const ctx = canvas.getContext('2d')
  const point = sceneAtTime(previewTime)
  drawFrame(ctx, canvas.width, canvas.height, point.scene, characters, previewTime, point.index, point.progress, title, style)
 }, [ratio, resolution, scenes, characters, title, style, referenceRevision, previewTime, previewPlaying])
 useEffect(() => {
  if (!previewPlaying) return
  const canvas = previewCanvasRef.current
  if (!canvas) return
  let raf = 0
  let started = performance.now() - previewTime * 1000
  const tick = now => {
   const elapsed = Math.min(total, Math.max(0, (now - started) / 1000))
   const point = sceneAtTime(elapsed)
   const ctx = canvas.getContext('2d')
   drawFrame(ctx, canvas.width, canvas.height, point.scene, characters, elapsed, point.index, point.progress, title, style)
   if (elapsed - lastPreviewUpdateRef.current >= 0.1 || elapsed >= total) { lastPreviewUpdateRef.current = elapsed; setPreviewTime(elapsed) }
   if (elapsed >= total) { setPreviewPlaying(false); setPreviewReviewed(true); return }
   raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(raf)
 }, [previewPlaying, total, scenes, characters, title, style])
 const startPreview = () => { if (!scenes.length) { setMessage('Buat storyboard terlebih dahulu.'); return } const startAt = previewTime >= total ? 0 : previewTime; lastPreviewUpdateRef.current = startAt; if (previewTime >= total) setPreviewTime(0); setPreviewReviewed(false); setPreviewPlaying(true) }
 const currentPreview = sceneAtTime(previewTime)
 // Preview schedules each dialogue line on the scene timeline.
 useEffect(() => {
  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null
  synth?.cancel()
  if (!previewPlaying) return () => synth?.cancel()
  const lines = dialogueSchedule(currentPreview.scene)
  if (!lines.length) return () => synth?.cancel()
  const aliases = { no: ['no','nb','nn'], fil: ['fil','tl'] }
  const timers = []
  const audioElements = []
  let cancelled = false
  const sceneElapsed = currentPreview.progress * Math.max(1, Number(currentPreview.scene?.duration) || 5)
  lines.forEach(line => {
   const delay = Math.max(0, (line.start - sceneElapsed) * 1000)
   const skipped = Math.max(0, sceneElapsed - line.start)
   const timer = window.setTimeout(() => {
    if (cancelled) return
    synth?.cancel()
    if (line.audioData) {
     const audio = new Audio(line.audioData)
     audioElements.push(audio)
     audio.preload = 'auto'
     let stopped = false
     let playRequested = true
     const playAudio = () => { if (!playRequested || stopped || audio.readyState < 2 || skipped >= line.duration) return; audio.currentTime = skipped; audio.play().catch(() => { if (!cancelled) setMessage('Audio dialog tidak dapat diputar. Periksa format file.') }) }
     audio.addEventListener('canplay', playAudio)
     playAudio()
     const stopTimer = window.setTimeout(() => { stopped = true; audio.pause() }, Math.max(0, (line.duration - skipped) * 1000))
     timers.push(stopTimer)
     return
    }
    const speaker = characters.find(c => c.id === line.speakerCharacterId) || characters[0]
    if (!speaker || !synth) return
    const lang = speaker.voiceLang || 'id'
    const accepted = [lang, ...(aliases[lang] || [])]
    const matching = synth.getVoices().filter(v => accepted.includes((v.lang || '').toLowerCase().split('-')[0]))
    const voice = speaker.voiceURI ? matching.find(v => v.voiceURI === speaker.voiceURI) : matching.find(v => (v.lang || '').toLowerCase() === (speaker.voice || '').toLowerCase()) || matching[0]
    if (!voice) { setMessage('Suara untuk salah satu pembicara tidak tersedia pada perangkat.'); return }
    const utterance = new SpeechSynthesisUtterance(line.text)
    utterance.voice = voice; utterance.lang = voice.lang
    utterance.pitch = Math.min(2, Math.max(0.5, Number(speaker.voicePitch ?? 1)))
    utterance.rate = Math.min(2, Math.max(0.5, Number(speaker.voiceRate ?? 1)))
    synth.speak(utterance)
   }, delay)
   timers.push(timer)
  })
  return () => { cancelled = true; timers.forEach(timer => window.clearTimeout(timer)); audioElements.forEach(audio => { audio.pause(); audio.src = '' }); synth?.cancel() }
 }, [previewPlaying, currentPreview.index, scenes, characters])
 useEffect(() => {
  if (!previewPlaying || !musicTrack?.audioData) return
  const music = new Audio(musicTrack.audioData)
  music.loop = true
  music.volume = Math.min(1, Math.max(0, Number(musicTrack.volume ?? 0.28)))
  music.preload = 'auto'
  const startMusic = () => { if (previewTime > 0 && Number.isFinite(music.duration)) music.currentTime = Math.min(previewTime, Math.max(0, music.duration - 0.05)); music.play().catch(() => setMessage('Musik latar tidak dapat diputar di browser ini.')) }
  if (music.readyState >= 1) startMusic()
  else music.addEventListener('loadedmetadata', startMusic, { once: true })
  return () => { music.pause(); music.src = '' }
 }, [previewPlaying, currentPreview.index, musicTrack])
 useEffect(() => {
  const effectData = currentPreview.scene?.soundEffect?.audioData
  if (!previewPlaying || !effectData) return
  const effectAudio = new Audio(effectData)
  effectAudio.play().catch(() => setMessage('Efek suara adegan tidak dapat diputar.'))
  return () => { effectAudio.pause(); effectAudio.src = '' }
 }, [previewPlaying, currentPreview.index, scenes])
 const timeLabel = value => `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, '0')}`
 const start = async () => {
  cancelRef.current = false
  if (!scenes.length) { setMessage('Buat storyboard terlebih dahulu.'); return }
  const canvas = canvasRef.current
  if (!canvas?.captureStream || !window.MediaRecorder) { setMessage('Browser ini belum mendukung perekaman video. Coba Chrome versi terbaru.'); return }
  const mime = ['video/mp4;codecs=h264','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(type => MediaRecorder.isTypeSupported(type))
  if (!mime) { setMessage('Browser tidak menyediakan format video yang didukung.'); return }
  const audioItems = []
  let sceneOffset = 0
  scenes.forEach(scene => { dialogueSchedule(scene).forEach(line => { if (line.audioData) audioItems.push({ ...line, at: sceneOffset + line.start, loop: false }) }); if (scene.soundEffect?.audioData) audioItems.push({ audioData: scene.soundEffect.audioData, at: sceneOffset, duration: Math.max(1, Number(scene.duration) || 5), loop: false, isEffect: true }); sceneOffset += Math.max(1, Number(scene.duration) || 5) })
  if (musicTrack?.audioData) audioItems.push({ audioData: musicTrack.audioData, at: 0, duration: total, loop: true, isMusic: true })
  const missingAudio = scenes.reduce((count, scene) => count + dialogueSchedule(scene).filter(line => !line.audioData).length, 0)
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (audioItems.length && !AudioContextClass) { setMessage('Browser tidak mendukung pencampuran audio. Gunakan Chrome atau Edge versi terbaru.'); return }
  const ext = mime.includes('mp4') ? 'mp4' : 'webm'
  setFormat(ext.toUpperCase()); setStatus('recording'); setProgress(0); setMessage(audioItems.length ? 'Merender video dan mencampur track audio...' : 'Merender video tanpa audio dialog...')
  let audioContext = null
  let destination = null
  let compressor = null
  const audioElements = []
  const audioTimers = []
  const canvasStream = canvas.captureStream(frameRate)
  let stream = canvasStream
  try {
   if (audioItems.length) {
    audioContext = new AudioContextClass()
    await audioContext.resume()
    destination = audioContext.createMediaStreamDestination()
    compressor = audioContext.createDynamicsCompressor()
    compressor.threshold.value = -16; compressor.knee.value = 18; compressor.ratio.value = 4; compressor.attack.value = 0.003; compressor.release.value = 0.25
    compressor.connect(destination)
    stream = new MediaStream([...canvasStream.getVideoTracks(), ...destination.stream.getAudioTracks()])
   }
  } catch {
   canvasStream.getTracks().forEach(track => track.stop())
   await audioContext?.close?.()
   setStatus('error'); setMessage('Audio tidak dapat disiapkan. Periksa dukungan audio browser dan coba lagi.'); return
  }
  const chunks = []
  let recorder
  try { recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: resolution === '1080p' ? 9000000 : 5000000 }) }
  catch { stream.getTracks().forEach(track => track.stop()); await audioContext?.close?.(); setStatus('idle'); setMessage('Gagal memulai perekam video pada browser ini.'); return }
  const finished = new Promise(resolve => {
   recorder.ondataavailable = e => { if (e.data?.size) chunks.push(e.data) }
   recorder.onerror = () => resolve(false)
   recorder.onstop = () => resolve(true)
  })
  recorder.start(500)
  const started = performance.now()
  try {
   if (audioContext && destination) {
    for (const item of audioItems) {
     const audio = new Audio(item.audioData)
     audio.preload = 'auto'
     audio.loop = Boolean(item.loop)
     audio.volume = item.isMusic ? Math.min(1, Math.max(0, Number(musicTrack?.volume ?? 0.28))) : item.isEffect ? 0.8 : 1
     const source = audioContext.createMediaElementSource(audio)
     source.connect(compressor || destination)
     audioElements.push(audio)
     let playRequested = false
     const playScheduled = () => { if (!playRequested || audio.readyState < 2) return; const elapsed = Math.max(0, (performance.now() - started) / 1000 - item.at); const slot = Number(item.duration) || 0; if (slot && elapsed >= slot) return; audio.currentTime = elapsed; audio.play().catch(() => setMessage('Salah satu berkas audio gagal diputar saat ekspor. Periksa format audio.')) }
     audio.addEventListener('canplay', playScheduled)
     const timer = window.setTimeout(() => { playRequested = true; playScheduled() }, Math.max(0, item.at * 1000))
     audioTimers.push(timer)
     const stopTimer = window.setTimeout(() => { audio.pause(); audio.currentTime = 0 }, Math.max(0, (item.at + (Number(item.duration) || 0)) * 1000))
     audioTimers.push(stopTimer)
    }
   }
  } catch {
   try { recorder.stop() } catch {}
   await finished
   audioTimers.forEach(timer => window.clearTimeout(timer)); audioElements.forEach(audio => { audio.pause(); audio.src = '' }); stream.getTracks().forEach(track => track.stop()); await audioContext?.close?.()
   setStatus('error'); setMessage('Gagal menyiapkan salah satu berkas audio. Periksa format audio dan coba kembali.'); return
  }
  let raf = 0
  const draw = now => {
   if (cancelRef.current) { try { recorder.stop() } catch {}; return }
   const elapsed = (now - started) / 1000
   const bounded = Math.min(elapsed, total)
   let cursor = 0, index = 0, local = 0
   for (let i = 0; i < scenes.length; i++) { const d = Math.max(1, Number(scenes[i].duration) || 5); if (bounded < cursor + d || i === scenes.length - 1) { index = i; local = Math.min(1, (bounded - cursor) / d); break } cursor += d }
   const ctx = canvas.getContext('2d')
   drawFrame(ctx, canvas.width, canvas.height, scenes[index], characters, elapsed, index, local, title, style)
   setProgress(Math.min(99, Math.round(bounded / total * 100)))
   if (elapsed < total) raf = requestAnimationFrame(draw)
   else { setProgress(100); recorder.stop() }
  }
  raf = requestAnimationFrame(draw)
  const ok = await finished
  cancelAnimationFrame(raf)
  audioTimers.forEach(timer => window.clearTimeout(timer))
  audioElements.forEach(audio => { audio.pause(); audio.src = '' })
  stream.getTracks().forEach(track => track.stop())
  await audioContext?.close?.()
  if (cancelRef.current) { setProgress(0); setStatus('idle'); setMessage('Render dibatalkan.'); return }
  if (!ok || !chunks.length) { setStatus('error'); setMessage('Proses render tidak berhasil. Coba browser lain atau kurangi durasi video.'); return }
  const blob = new Blob(chunks, { type: mime })
  const url = URL.createObjectURL(blob); const a = document.createElement('a')
  a.href = url; a.download = `${(title || 'story2d').replace(/[^a-z0-9_-]/gi, '-')}-animasi.${ext}`; a.click()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
  setStatus('done')
  setMessage(`Video ${ext.toUpperCase()} selesai. ${dialogueAudioCount} baris dialog, ${scenes.filter(scene => scene.soundEffect?.audioData).length} efek suara, dan ${musicTrack?.audioData ? 1 : 0} musik latar disertakan. ${missingAudio} baris dialog belum memiliki berkas audio.`)
 }
 return <div className="render-page">
  <div className="render-intro"><div><div className="eyebrow">ANIMATION RENDERER</div><h2>Produksi video animasi</h2><p>Render adegan storyboard menjadi video animasi 2D sederhana langsung di browser.</p></div><div className="render-mark"><Film size={30}/></div></div>
  <div className="render-grid"><section className="panel render-preview"><div className="panel-head"><h2>Pratinjau kanvas</h2><span className="muted">{dimensions[0]} × {dimensions[1]} · {ratio}</span></div><canvas ref={canvasRef} className="render-canvas"/><div className="render-meta"><span>{scenes.length} adegan</span><span>{total} detik</span><span>{characters.length} karakter</span></div><div className="preview-player-controls"><div className="preview-player-actions"><button className="primary-button" onClick={startPreview} disabled={!scenes.length || previewPlaying}><Play size={16}/> {previewTime > 0 && previewTime < total ? 'Lanjutkan Preview' : 'Putar Preview'}</button><button className="secondary-button" onClick={()=>{setPreviewPlaying(false);setPreviewTime(0);setPreviewReviewed(false)}} disabled={!scenes.length}>Ulangi</button><button className="secondary-button" onClick={()=>setPreviewPlaying(false)} disabled={!previewPlaying}>Jeda</button><span className="muted">Adegan {scenes.length ? currentPreview.index + 1 : 0}/{scenes.length}</span></div><input className="preview-timeline" aria-label="Posisi pratinjau video" type="range" min="0" max={Math.max(1,total)} step="0.1" value={Math.min(previewTime,total)} onChange={e=>{setPreviewPlaying(false);setPreviewTime(Number(e.target.value));setPreviewReviewed(false)}} disabled={!scenes.length}/><div className="preview-time-labels"><span>{timeLabel(previewTime)}</span><span>{timeLabel(total)}</span></div><small className="muted">{previewReviewed ? 'Preview selesai. Proyek siap dirender.' : 'Tinjau seluruh adegan sebelum mengekspor video.'}</small></div></section>
   <section className="panel render-controls"><div className="render-icon"><Film size={24}/></div><h3>Ekspor animasi</h3><p>Setelah seluruh adegan selesai ditinjau melalui Preview, Anda dapat merender video final.</p><div className="render-quality-controls"><label>Resolusi render<select value={resolution} onChange={e=>setResolution(e.target.value)}><option value="720p">HD 720p</option><option value="1080p">Full HD 1080p</option></select></label><label>Frame rate<select value={frameRate} onChange={e=>setFrameRate(Number(e.target.value))}><option value="24">24 FPS</option><option value="30">30 FPS</option><option value="60">60 FPS</option></select></label></div><div className="render-spec"><div><span>Format</span><b>MP4 jika didukung, selain itu WebM</b></div><div><span>Frame rate</span><b>{frameRate} FPS</b></div><div><span>Resolusi</span><b>{resolution}</b></div><div><span>Rasio</span><b>{ratio}</b></div><div><span>Durasi</span><b>{total} detik</b></div><div><span>Audio dialog</span><b>{dialogueAudioCount}/{dialogueLineCount} baris</b></div><div><span>Musik latar</span><b>{musicTrack?.audioName || "Belum dipilih"}</b></div></div>
    <div className="render-checklist"><div className="render-checklist-head"><b>Pemeriksaan sebelum render</b><span>{preflightItems.filter(item => item.ok).length}/{preflightItems.length} siap</span></div>{preflightItems.map(item => <div className={"render-check " + (item.ok ? "ok" : item.severity)} key={item.label}><span className="render-check-icon">{item.ok ? <CheckCircle2 size={15}/> : <AlertCircle size={15}/>}</span><span className="render-check-copy"><b>{item.label}</b><small>{item.detail}</small></span></div>)}</div>
    <div className="music-track-tools"><label className="reference-upload"><Film size={14}/>{musicTrack?.audioName ? "Ganti musik latar" : "Tambah musik latar"}<input type="file" accept="audio/*" onChange={e=>{onMusicUpload?.(e.target.files?.[0]);e.target.value=""}}/></label>{musicTrack?.audioName && <button className="remove-reference" onClick={()=>onMusicTrackChange?.(null)}>Hapus musik</button>}{musicTrack?.audioData && <label className="music-volume">Volume musik <input type="range" min="0" max="1" step="0.05" value={musicTrack.volume ?? 0.28} onChange={e=>onMusicTrackChange?.({...musicTrack,volume:Number(e.target.value)})}/><b>{Math.round((musicTrack.volume ?? 0.28)*100)}%</b></label>}<small className="render-note">Audio dialog yang diunggah dan musik latar akan dicampur ke video. Dialog tanpa berkas audio hanya terdengar sebagai TTS di preview.</small></div><button className="primary-button render-button" disabled={status==='recording'||!scenes.length||!previewReviewed} onClick={start}>{status==='recording'?<><LoaderCircle className="spin" size={17}/> Merender {progress}%</>:<><Play size={17}/> Render & Unduh Video</>}</button>
    {status==='recording' && <button className="secondary-button cancel-render-button" onClick={()=>{cancelRef.current=true}}>Batalkan render</button>}{!previewReviewed && <small className="render-note">Tombol render akan aktif setelah Anda memutar preview sampai selesai. Jika mengubah adegan, preview perlu ditinjau ulang.</small>}{status==='recording'&&<div className="progress-track"><i style={{width:progress+'%'}}/></div>}
    {message&&<div className={status==='error'?'render-message error':'render-message'}>{status==='done'?<CheckCircle2 size={17}/>:status==='error'?<AlertCircle size={17}/>:<Film size={17}/>}<span>{message}</span></div>}
    <small className="render-note">Catatan: ini adalah renderer animasi 2D berbasis bentuk vektor. Belum menggunakan AI generatif untuk membuat ilustrasi atau gerakan sinematik.</small>
   </section></div>
 </div>
}
