import { useState, useRef, useEffect, useCallback } from 'react'
import './PhotoEditor.css'

// Filter presets
const FILTERS = [
    { id: 'original', name: 'Original', filter: 'none' },
    { id: 'bw', name: 'B&W', filter: 'grayscale(100%)' },
    { id: 'sepia', name: 'Sepia', filter: 'sepia(80%)' },
    { id: 'vintage', name: 'Vintage', filter: 'sepia(30%) contrast(90%) brightness(95%)' },
    { id: 'warm', name: 'Warm', filter: 'saturate(130%) hue-rotate(-10deg)' },
    { id: 'cool', name: 'Cool', filter: 'saturate(110%) hue-rotate(20deg)' },
    { id: 'dramatic', name: 'Dramatic', filter: 'contrast(130%) saturate(120%)' },
    { id: 'soft', name: 'Soft', filter: 'brightness(105%) contrast(90%) saturate(90%)' }
]

// Tab options
const TABS = [
    { id: 'filters', label: 'Filters', icon: '✨' },
    { id: 'stickers', label: 'Stickers', icon: '🎨' },
    { id: 'color', label: 'Color', icon: '🎚️' },
    { id: 'text', label: 'Text', icon: '✏️' }
]

// Sticker sub-tabs
const STICKER_TABS = [
    { id: 'emoji', label: 'Emoji' },
    { id: 'props', label: 'Props' },
    { id: 'upload', label: '+ Upload' }
]

// Emoji categories & stickers
const STICKER_CATEGORIES = [
    { id: 'popular', emoji: '🔥' },
    { id: 'faces', emoji: '😊' },
    { id: 'love', emoji: '❤️' },
    { id: 'party', emoji: '🎉' },
    { id: 'nature', emoji: '🌸' },
    { id: 'animals', emoji: '🐱' }
]

const STICKERS = {
    popular: ['🔥', '💯', '✨', '💕', '🎉', '😍', '🥰', '💖', '⭐', '🌟', '💫', '🦋', '🌈', '🎀', '👑', '💎', '🌹', '🍀', '🎂', '🎁', '🎈', '🎊', '🥳', '😎', '🤩', '💪', '👏', '🙌', '❤️‍🔥', '💝'],
    faces: ['😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '🙂', '😉', '😊', '😇', '🥰', '😍', '🤩', '😘', '😗', '😚', '😋', '😛', '😜', '🤪', '😝', '🤗', '🤭', '🤔', '😎', '🤓', '🥳', '😏'],
    love: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '😍', '😘', '🥰', '😻', '💌', '🌹', '💐', '🎀', '💍', '👫', '💑', '💏', '❤️‍🔥', '💋'],
    party: ['🎉', '🎊', '🥳', '🎈', '🎂', '🎁', '🎀', '🎆', '🎇', '✨', '🎖️', '🏆', '🥇', '🎪', '🎭', '🎨', '🎬', '🎤', '🎧', '🎵', '🎶', '🎲', '🎮', '🎰', '🍾', '🥂', '🍻', '🎯', '🪩', '🕺'],
    nature: ['🌸', '🌺', '🌹', '🌷', '🌻', '🌼', '💐', '🌱', '🌲', '🌴', '🌵', '🍀', '🍁', '🍂', '🌈', '☀️', '🌙', '⭐', '🌟', '☁️', '🌧️', '❄️', '🔥', '💧', '🌊', '🦋', '🐝', '🌺', '🍄', '🌿'],
    animals: ['🐱', '🐶', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🙈', '🙉', '🙊', '🐔', '🐧', '🐦', '🦆', '🦅', '🦉', '🦄', '🐝', '🦋', '🐌', '🐞', '🐙']
}

// SVG Props - Original designs
const SVG_PROPS = [
    {
        id: 'glasses-round',
        name: 'Round Glasses',
        svg: `<svg viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="25" cy="20" r="15" stroke="#333" stroke-width="3" fill="rgba(200,200,255,0.3)"/>
      <circle cx="75" cy="20" r="15" stroke="#333" stroke-width="3" fill="rgba(200,200,255,0.3)"/>
      <path d="M40 20 L60 20" stroke="#333" stroke-width="2"/>
      <path d="M10 20 L5 15" stroke="#333" stroke-width="2"/>
      <path d="M90 20 L95 15" stroke="#333" stroke-width="2"/>
    </svg>`
    },
    {
        id: 'glasses-star',
        name: 'Star Glasses',
        svg: `<svg viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="25,5 29,15 40,15 31,22 34,33 25,26 16,33 19,22 10,15 21,15" fill="#FFD700" stroke="#FF6B6B" stroke-width="2"/>
      <polygon points="75,5 79,15 90,15 81,22 84,33 75,26 66,33 69,22 60,15 71,15" fill="#FFD700" stroke="#FF6B6B" stroke-width="2"/>
      <path d="M40 20 L60 20" stroke="#FF6B6B" stroke-width="2"/>
    </svg>`
    },
    {
        id: 'glasses-heart',
        name: 'Heart Glasses',
        svg: `<svg viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M25 30 C10 20 10 5 20 5 C25 5 25 12 25 12 C25 12 25 5 30 5 C40 5 40 20 25 30Z" fill="#FF69B4" stroke="#FF1493" stroke-width="2"/>
      <path d="M75 30 C60 20 60 5 70 5 C75 5 75 12 75 12 C75 12 75 5 80 5 C90 5 90 20 75 30Z" fill="#FF69B4" stroke="#FF1493" stroke-width="2"/>
      <path d="M40 15 L60 15" stroke="#FF1493" stroke-width="2"/>
    </svg>`
    },
    {
        id: 'glasses-thug',
        name: 'Thug Life',
        svg: `<svg viewBox="0 0 100 35" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="8" width="35" height="20" rx="2" fill="#111" stroke="#333" stroke-width="2"/>
      <rect x="60" y="8" width="35" height="20" rx="2" fill="#111" stroke="#333" stroke-width="2"/>
      <path d="M40 18 L60 18" stroke="#333" stroke-width="3"/>
      <line x1="5" y1="18" x2="0" y2="15" stroke="#333" stroke-width="2"/>
      <line x1="95" y1="18" x2="100" y2="15" stroke="#333" stroke-width="2"/>
    </svg>`
    },
    {
        id: 'mustache',
        name: 'Mustache',
        svg: `<svg viewBox="0 0 80 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 25 C30 25 25 15 10 20 C5 22 5 10 15 10 C25 10 30 18 40 15 C50 18 55 10 65 10 C75 10 75 22 70 20 C55 15 50 25 40 25Z" fill="#4A3728" stroke="#3D2B1F" stroke-width="1"/>
    </svg>`
    },
    {
        id: 'mustache-curly',
        name: 'Curly Mustache',
        svg: `<svg viewBox="0 0 90 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M45 20 C35 22 30 10 20 12 C10 14 5 25 10 28 C15 31 25 20 35 18 C40 17 45 20 45 20 C45 20 50 17 55 18 C65 20 75 31 80 28 C85 25 80 14 70 12 C60 10 55 22 45 20Z" fill="#2C1810" stroke="#1A0F0A" stroke-width="1"/>
    </svg>`
    },
    {
        id: 'crown',
        name: 'Crown',
        svg: `<svg viewBox="0 0 80 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 45 L5 20 L20 30 L40 10 L60 30 L75 20 L75 45 Z" fill="#FFD700" stroke="#DAA520" stroke-width="2"/>
      <circle cx="40" cy="15" r="5" fill="#FF0000"/>
      <circle cx="20" cy="25" r="3" fill="#00FF00"/>
      <circle cx="60" cy="25" r="3" fill="#0000FF"/>
      <rect x="5" y="42" width="70" height="5" fill="#DAA520"/>
    </svg>`
    },
    {
        id: 'tiara',
        name: 'Tiara',
        svg: `<svg viewBox="0 0 80 35" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 30 Q20 10 40 5 Q60 10 70 30" stroke="#C0C0C0" stroke-width="3" fill="none"/>
      <circle cx="40" cy="8" r="5" fill="#FF69B4" stroke="#C0C0C0" stroke-width="2"/>
      <circle cx="25" cy="18" r="3" fill="#87CEEB" stroke="#C0C0C0" stroke-width="1"/>
      <circle cx="55" cy="18" r="3" fill="#87CEEB" stroke="#C0C0C0" stroke-width="1"/>
      <path d="M40 13 L40 20" stroke="#C0C0C0" stroke-width="2"/>
    </svg>`
    },
    {
        id: 'cat-ears',
        name: 'Cat Ears',
        svg: `<svg viewBox="0 0 100 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 45 L25 5 L40 35 Z" fill="#FFC0CB" stroke="#FF69B4" stroke-width="2"/>
      <path d="M15 40 L25 15 L35 35 Z" fill="#FFB6C1"/>
      <path d="M60 35 L75 5 L90 45 Z" fill="#FFC0CB" stroke="#FF69B4" stroke-width="2"/>
      <path d="M65 35 L75 15 L85 40 Z" fill="#FFB6C1"/>
    </svg>`
    },
    {
        id: 'bunny-ears',
        name: 'Bunny Ears',
        svg: `<svg viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="20" cy="30" rx="10" ry="28" fill="#FFFFFF" stroke="#FFB6C1" stroke-width="2"/>
      <ellipse cx="20" cy="30" rx="5" ry="20" fill="#FFB6C1"/>
      <ellipse cx="60" cy="30" rx="10" ry="28" fill="#FFFFFF" stroke="#FFB6C1" stroke-width="2"/>
      <ellipse cx="60" cy="30" rx="5" ry="20" fill="#FFB6C1"/>
    </svg>`
    },
    {
        id: 'devil-horns',
        name: 'Devil Horns',
        svg: `<svg viewBox="0 0 80 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 45 Q10 25 5 5 Q20 15 25 40 Z" fill="#FF0000" stroke="#8B0000" stroke-width="2"/>
      <path d="M65 45 Q70 25 75 5 Q60 15 55 40 Z" fill="#FF0000" stroke="#8B0000" stroke-width="2"/>
    </svg>`
    },
    {
        id: 'angel-halo',
        name: 'Angel Halo',
        svg: `<svg viewBox="0 0 80 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="15" rx="30" ry="10" stroke="#FFD700" stroke-width="4" fill="none"/>
      <ellipse cx="40" cy="15" rx="30" ry="10" stroke="#FFEC8B" stroke-width="2" fill="none"/>
    </svg>`
    },
    {
        id: 'bow',
        name: 'Bow',
        svg: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M30 20 Q15 5 5 15 Q15 25 30 20" fill="#FF69B4" stroke="#FF1493" stroke-width="2"/>
      <path d="M30 20 Q45 5 55 15 Q45 25 30 20" fill="#FF69B4" stroke="#FF1493" stroke-width="2"/>
      <circle cx="30" cy="20" r="6" fill="#FF1493"/>
      <path d="M26 26 L24 38" stroke="#FF1493" stroke-width="3"/>
      <path d="M34 26 L36 38" stroke="#FF1493" stroke-width="3"/>
    </svg>`
    },
    {
        id: 'party-hat',
        name: 'Party Hat',
        svg: `<svg viewBox="0 0 60 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M30 5 L50 60 L10 60 Z" fill="#FF6B6B" stroke="#E55555" stroke-width="2"/>
      <circle cx="20" cy="40" r="4" fill="#FFD700"/>
      <circle cx="35" cy="30" r="3" fill="#00CED1"/>
      <circle cx="25" cy="50" r="3" fill="#98FB98"/>
      <circle cx="40" cy="45" r="4" fill="#DDA0DD"/>
      <ellipse cx="30" cy="60" rx="22" ry="5" fill="#4169E1"/>
      <circle cx="30" cy="5" r="5" fill="#FFD700"/>
    </svg>`
    },
    {
        id: 'wizard-hat',
        name: 'Wizard Hat',
        svg: `<svg viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M35 5 L55 55 L15 55 Z" fill="#4B0082" stroke="#2E0854" stroke-width="2"/>
      <ellipse cx="35" cy="55" rx="25" ry="8" fill="#4B0082" stroke="#2E0854" stroke-width="2"/>
      <polygon points="25,35 28,42 35,42 30,47 32,55 25,50 18,55 20,47 15,42 22,42" fill="#FFD700"/>
      <circle cx="42" cy="25" r="3" fill="#FFD700"/>
    </svg>`
    },
    {
        id: 'speech-bubble',
        name: 'Speech Bubble',
        svg: `<svg viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 5 L90 5 Q95 5 95 10 L95 40 Q95 45 90 45 L30 45 L20 55 L25 45 L10 45 Q5 45 5 40 L5 10 Q5 5 10 5Z" fill="white" stroke="#333" stroke-width="2"/>
    </svg>`
    },
    {
        id: 'thought-bubble',
        name: 'Thought Bubble',
        svg: `<svg viewBox="0 0 100 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="25" rx="40" ry="20" fill="white" stroke="#333" stroke-width="2"/>
      <circle cx="25" cy="50" r="6" fill="white" stroke="#333" stroke-width="2"/>
      <circle cx="15" cy="60" r="4" fill="white" stroke="#333" stroke-width="2"/>
    </svg>`
    },
    {
        id: 'lips',
        name: 'Kiss Lips',
        svg: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M30 35 C15 35 5 25 5 18 C5 10 15 8 22 12 C26 14 28 14 30 12 C32 14 34 14 38 12 C45 8 55 10 55 18 C55 25 45 35 30 35Z" fill="#FF1744" stroke="#C62828" stroke-width="2"/>
      <path d="M15 18 Q22 22 30 18 Q38 22 45 18" stroke="#C62828" stroke-width="1" fill="none"/>
    </svg>`
    },
    {
        id: 'sparkle-eyes',
        name: 'Sparkle Eyes',
        svg: `<svg viewBox="0 0 80 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="20,0 22,12 35,15 22,18 20,30 18,18 5,15 18,12" fill="#FFD700"/>
      <polygon points="60,0 62,12 75,15 62,18 60,30 58,18 45,15 58,12" fill="#FFD700"/>
      <circle cx="20" cy="15" r="3" fill="white"/>
      <circle cx="60" cy="15" r="3" fill="white"/>
    </svg>`
    },
    {
        id: 'blush',
        name: 'Blush Cheeks',
        svg: `<svg viewBox="0 0 100 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="20" cy="15" rx="15" ry="10" fill="#FFB6C1" opacity="0.7"/>
      <ellipse cx="80" cy="15" rx="15" ry="10" fill="#FFB6C1" opacity="0.7"/>
    </svg>`
    }
]

const PhotoEditor = ({ photos, layout, frame, onComplete, onBack }) => {
    const canvasRef = useRef(null)
    const previewRef = useRef(null)
    const fileInputRef = useRef(null)
    const [activeTab, setActiveTab] = useState('filters')
    const [stickerTab, setStickerTab] = useState('emoji')
    const [selectedFilter, setSelectedFilter] = useState('original')
    const [showTimestamp, setShowTimestamp] = useState(false)
    const [adjustments, setAdjustments] = useState({
        brightness: 100,
        contrast: 100,
        saturation: 100
    })
    const [customText, setCustomText] = useState('')
    const [renderedImage, setRenderedImage] = useState(null)
    const [previewSize, setPreviewSize] = useState({ width: 260, height: 390 })

    // Sticker state
    const [stickerCategory, setStickerCategory] = useState('popular')
    const [placedStickers, setPlacedStickers] = useState([])
    const [uploadedStickers, setUploadedStickers] = useState([])
    const [draggingSticker, setDraggingSticker] = useState(null)
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })

    const canvasWidth = 400
    const canvasHeight = layout?.id === 'classic-strip' ? 1200 :
        layout?.id === 'trio' ? 900 : 600

    // Add emoji sticker
    const addEmojiSticker = (emoji) => {
        const newSticker = {
            id: Date.now(),
            type: 'emoji',
            content: emoji,
            xPercent: 30 + Math.random() * 40,
            yPercent: 20 + Math.random() * 40,
            size: 40
        }
        setPlacedStickers([...placedStickers, newSticker])
    }

    // Add SVG prop sticker
    const addPropSticker = (prop) => {
        const newSticker = {
            id: Date.now(),
            type: 'svg',
            content: prop.svg,
            name: prop.name,
            xPercent: 30 + Math.random() * 40,
            yPercent: 20 + Math.random() * 40,
            size: 60
        }
        setPlacedStickers([...placedStickers, newSticker])
    }

    // Add uploaded image sticker
    const addUploadedSticker = (imgSrc) => {
        const newSticker = {
            id: Date.now(),
            type: 'image',
            content: imgSrc,
            xPercent: 30 + Math.random() * 40,
            yPercent: 20 + Math.random() * 40,
            size: 60
        }
        setPlacedStickers([...placedStickers, newSticker])
    }

    // Handle file upload
    const handleFileUpload = (e) => {
        const files = e.target.files
        if (!files) return

        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader()
                reader.onload = (event) => {
                    const imgSrc = event.target.result
                    setUploadedStickers(prev => [...prev, { id: Date.now(), src: imgSrc }])
                }
                reader.readAsDataURL(file)
            }
        })
        e.target.value = ''
    }

    // Remove sticker
    const removeSticker = (stickerId) => {
        setPlacedStickers(placedStickers.filter(s => s.id !== stickerId))
    }

    // Update sticker size
    const updateStickerSize = (stickerId, size) => {
        setPlacedStickers(placedStickers.map(s =>
            s.id === stickerId ? { ...s, size: Math.max(20, Math.min(120, size)) } : s
        ))
    }

    // Drag handlers
    const handleDragStart = (e, sticker) => {
        e.preventDefault()
        const clientX = e.touches ? e.touches[0].clientX : e.clientX
        const clientY = e.touches ? e.touches[0].clientY : e.clientY

        const rect = previewRef.current?.getBoundingClientRect()
        if (!rect) return

        const stickerX = (sticker.xPercent / 100) * rect.width
        const stickerY = (sticker.yPercent / 100) * rect.height

        setDragOffset({
            x: clientX - rect.left - stickerX,
            y: clientY - rect.top - stickerY
        })
        setDraggingSticker(sticker.id)
    }

    const handleDragMove = useCallback((e) => {
        if (!draggingSticker) return
        e.preventDefault()

        const clientX = e.touches ? e.touches[0].clientX : e.clientX
        const clientY = e.touches ? e.touches[0].clientY : e.clientY

        const rect = previewRef.current?.getBoundingClientRect()
        if (!rect) return

        let newXPercent = ((clientX - rect.left - dragOffset.x) / rect.width) * 100
        let newYPercent = ((clientY - rect.top - dragOffset.y) / rect.height) * 100

        newXPercent = Math.max(5, Math.min(95, newXPercent))
        newYPercent = Math.max(5, Math.min(95, newYPercent))

        setPlacedStickers(prev => prev.map(s =>
            s.id === draggingSticker
                ? { ...s, xPercent: newXPercent, yPercent: newYPercent }
                : s
        ))
    }, [draggingSticker, dragOffset])

    const handleDragEnd = useCallback(() => {
        setDraggingSticker(null)
    }, [])

    useEffect(() => {
        if (draggingSticker) {
            window.addEventListener('mousemove', handleDragMove)
            window.addEventListener('mouseup', handleDragEnd)
            window.addEventListener('touchmove', handleDragMove, { passive: false })
            window.addEventListener('touchend', handleDragEnd)

            return () => {
                window.removeEventListener('mousemove', handleDragMove)
                window.removeEventListener('mouseup', handleDragEnd)
                window.removeEventListener('touchmove', handleDragMove)
                window.removeEventListener('touchend', handleDragEnd)
            }
        }
    }, [draggingSticker, handleDragMove, handleDragEnd])

    useEffect(() => {
        if (previewRef.current) {
            const rect = previewRef.current.getBoundingClientRect()
            setPreviewSize({ width: rect.width, height: rect.height })
        }
    }, [renderedImage])

    // Render composite
    const renderComposite = useCallback(async () => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        canvas.width = canvasWidth
        canvas.height = canvasHeight

        // Background gradient
        const gradient = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight)
        gradient.addColorStop(0, frame?.colors[0] || '#fdf2f8')
        gradient.addColorStop(0.5, frame?.colors[1] || '#fce7f3')
        gradient.addColorStop(1, frame?.colors[2] || '#f9a8d4')
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, canvasWidth, canvasHeight)

        const padding = 16
        const gap = 8
        const photoPositions = calculatePhotoPositions(layout, canvasWidth, canvasHeight, padding, gap)

        const filterCSS = FILTERS.find(f => f.id === selectedFilter)?.filter || 'none'
        const adjustmentFilter = `brightness(${adjustments.brightness}%) contrast(${adjustments.contrast}%) saturate(${adjustments.saturation}%)`
        const combinedFilter = filterCSS === 'none' ? adjustmentFilter : `${filterCSS} ${adjustmentFilter}`

        // Draw photos
        for (let i = 0; i < photoPositions.length; i++) {
            const pos = photoPositions[i]
            const photoSrc = photos[i % photos.length]

            if (photoSrc) {
                try {
                    const img = await loadImage(photoSrc)
                    const tempCanvas = document.createElement('canvas')
                    tempCanvas.width = pos.width
                    tempCanvas.height = pos.height
                    const tempCtx = tempCanvas.getContext('2d')
                    tempCtx.filter = combinedFilter
                    const scale = Math.max(pos.width / img.width, pos.height / img.height)
                    const scaledWidth = img.width * scale
                    const scaledHeight = img.height * scale
                    const offsetX = (pos.width - scaledWidth) / 2
                    const offsetY = (pos.height - scaledHeight) / 2
                    tempCtx.drawImage(img, offsetX, offsetY, scaledWidth, scaledHeight)
                    ctx.save()
                    roundRect(ctx, pos.x, pos.y, pos.width, pos.height, 8)
                    ctx.clip()
                    ctx.drawImage(tempCanvas, pos.x, pos.y)
                    ctx.restore()
                    ctx.strokeStyle = 'white'
                    ctx.lineWidth = 3
                    roundRect(ctx, pos.x, pos.y, pos.width, pos.height, 8)
                    ctx.stroke()
                } catch (err) {
                    console.error('Error loading image:', err)
                }
            }
        }

        // Draw frame decorations
        if (frame?.decorations && frame.decorations.length > 0) {
            ctx.font = '32px Arial'
            ctx.textAlign = 'center'
            frame.decorations.slice(0, 4).forEach((deco, i) => {
                const positions = [
                    { x: 30, y: 40 },
                    { x: canvasWidth - 30, y: 40 },
                    { x: 30, y: canvasHeight - 20 },
                    { x: canvasWidth - 30, y: canvasHeight - 20 }
                ]
                ctx.fillText(deco, positions[i].x, positions[i].y)
            })
        }

        // Draw stickers
        for (const sticker of placedStickers) {
            const x = (sticker.xPercent / 100) * canvasWidth
            const y = (sticker.yPercent / 100) * canvasHeight
            const scaleFactor = canvasWidth / previewSize.width

            if (sticker.type === 'emoji') {
                const fontSize = sticker.size * scaleFactor
                ctx.font = `${fontSize}px Arial`
                ctx.textAlign = 'center'
                ctx.textBaseline = 'middle'
                ctx.fillText(sticker.content, x, y)
            } else if (sticker.type === 'svg') {
                // Render SVG as image
                const svgSize = sticker.size * scaleFactor
                const svgBlob = new Blob([sticker.content], { type: 'image/svg+xml' })
                const url = URL.createObjectURL(svgBlob)
                try {
                    const img = await loadImage(url)
                    ctx.drawImage(img, x - svgSize / 2, y - svgSize / 2, svgSize, svgSize * 0.6)
                    URL.revokeObjectURL(url)
                } catch (e) {
                    console.error('SVG render error:', e)
                }
            } else if (sticker.type === 'image') {
                const imgSize = sticker.size * scaleFactor
                try {
                    const img = await loadImage(sticker.content)
                    ctx.drawImage(img, x - imgSize / 2, y - imgSize / 2, imgSize, imgSize)
                } catch (e) {
                    console.error('Image render error:', e)
                }
            }
        }

        // Timestamp
        if (showTimestamp) {
            const now = new Date()
            const timestamp = now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
            ctx.font = '12px Arial'
            ctx.fillStyle = 'rgba(0, 0, 0, 0.6)'
            ctx.textAlign = 'center'
            ctx.fillText(timestamp, canvasWidth / 2, canvasHeight - 10)
        }

        // Custom text
        if (customText) {
            ctx.font = 'bold 18px Arial'
            ctx.fillStyle = 'white'
            ctx.textAlign = 'center'
            ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)'
            ctx.lineWidth = 3
            ctx.strokeText(customText, canvasWidth / 2, canvasHeight - 30)
            ctx.fillText(customText, canvasWidth / 2, canvasHeight - 30)
        }

        setRenderedImage(canvas.toDataURL('image/jpeg', 0.95))
    }, [photos, layout, frame, selectedFilter, adjustments, showTimestamp, customText, placedStickers, previewSize.width, canvasWidth, canvasHeight])

    const loadImage = (src) => {
        return new Promise((resolve, reject) => {
            const img = new Image()
            img.crossOrigin = 'anonymous'
            img.onload = () => resolve(img)
            img.onerror = reject
            img.src = src
        })
    }

    const roundRect = (ctx, x, y, width, height, radius) => {
        ctx.beginPath()
        ctx.moveTo(x + radius, y)
        ctx.lineTo(x + width - radius, y)
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
        ctx.lineTo(x + width, y + height - radius)
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
        ctx.lineTo(x + radius, y + height)
        ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
        ctx.lineTo(x, y + radius)
        ctx.quadraticCurveTo(x, y, x + radius, y)
        ctx.closePath()
    }

    const calculatePhotoPositions = (layout, canvasWidth, canvasHeight, padding, gap) => {
        const positions = []
        const contentWidth = canvasWidth - (padding * 2)
        const contentHeight = canvasHeight - (padding * 2) - 40

        if (!layout) {
            positions.push({ x: padding, y: padding, width: contentWidth, height: contentHeight })
            return positions
        }

        switch (layout.id) {
            case 'single':
                positions.push({ x: padding, y: padding, width: contentWidth, height: contentHeight })
                break
            case 'duo':
                const duoWidth = (contentWidth - gap) / 2
                positions.push(
                    { x: padding, y: padding, width: duoWidth, height: contentHeight },
                    { x: padding + duoWidth + gap, y: padding, width: duoWidth, height: contentHeight }
                )
                break
            case 'trio':
                const trioHeight = (contentHeight - (gap * 2)) / 3
                for (let i = 0; i < 3; i++) {
                    positions.push({ x: padding, y: padding + (i * (trioHeight + gap)), width: contentWidth, height: trioHeight })
                }
                break
            case 'classic-strip':
                const stripHeight = (contentHeight - (gap * 3)) / 4
                for (let i = 0; i < 4; i++) {
                    positions.push({ x: padding, y: padding + (i * (stripHeight + gap)), width: contentWidth, height: stripHeight })
                }
                break
            case 'quad':
                const quadSize = (contentWidth - gap) / 2
                const quadHeight = (contentHeight - gap) / 2
                for (let row = 0; row < 2; row++) {
                    for (let col = 0; col < 2; col++) {
                        positions.push({ x: padding + (col * (quadSize + gap)), y: padding + (row * (quadHeight + gap)), width: quadSize, height: quadHeight })
                    }
                }
                break
            case 'collage':
                positions.push({ x: padding, y: padding, width: contentWidth * 0.65, height: contentHeight * 0.65 })
                positions.push({ x: padding + contentWidth * 0.65 + gap, y: padding, width: contentWidth * 0.35 - gap, height: contentHeight * 0.3 })
                positions.push({ x: padding + contentWidth * 0.65 + gap, y: padding + contentHeight * 0.3 + gap, width: contentWidth * 0.35 - gap, height: contentHeight * 0.35 - gap })
                positions.push({ x: padding, y: padding + contentHeight * 0.65 + gap, width: contentWidth, height: contentHeight * 0.35 - gap })
                break
            default:
                positions.push({ x: padding, y: padding, width: contentWidth, height: contentHeight })
        }
        return positions
    }

    useEffect(() => {
        renderComposite()
    }, [renderComposite])

    const handleNext = () => {
        onComplete(renderedImage, { filter: selectedFilter, brightness: adjustments.brightness, contrast: adjustments.contrast, saturation: adjustments.saturation })
    }

    return (
        <div className="editor-page">
            <header className="editor-header">
                <button className="back-btn" onClick={onBack}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                </button>
                <h1 className="header-title">Customize</h1>
                <button className="reset-btn" onClick={() => {
                    setSelectedFilter('original')
                    setAdjustments({ brightness: 100, contrast: 100, saturation: 100 })
                    setShowTimestamp(false)
                    setCustomText('')
                    setPlacedStickers([])
                }}>
                    Reset
                </button>
            </header>

            <div className="editor-preview-container">
                <div className="editor-preview" ref={previewRef}>
                    {renderedImage ? (
                        <img src={renderedImage} alt="Preview" className="preview-image" />
                    ) : (
                        <div className="preview-loading">
                            <div className="loader" />
                            <span>Generating preview...</span>
                        </div>
                    )}

                    {/* Draggable sticker overlay */}
                    <div className="sticker-overlay">
                        {placedStickers.map(sticker => (
                            <div
                                key={sticker.id}
                                className={`draggable-sticker ${draggingSticker === sticker.id ? 'dragging' : ''}`}
                                style={{
                                    left: `${sticker.xPercent}%`,
                                    top: `${sticker.yPercent}%`,
                                    fontSize: sticker.type === 'emoji' ? `${sticker.size}px` : undefined,
                                    width: sticker.type !== 'emoji' ? `${sticker.size}px` : undefined,
                                    height: sticker.type !== 'emoji' ? `${sticker.size * 0.7}px` : undefined,
                                    transform: 'translate(-50%, -50%)'
                                }}
                                onMouseDown={(e) => handleDragStart(e, sticker)}
                                onTouchStart={(e) => handleDragStart(e, sticker)}
                            >
                                {sticker.type === 'emoji' && sticker.content}
                                {sticker.type === 'svg' && (
                                    <div dangerouslySetInnerHTML={{ __html: sticker.content }} style={{ width: '100%', height: '100%' }} />
                                )}
                                {sticker.type === 'image' && (
                                    <img src={sticker.content} alt="sticker" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {placedStickers.length > 0 && (
                    <div className="stickers-badge">
                        🎨 {placedStickers.length} sticker{placedStickers.length > 1 ? 's' : ''} • Drag to move!
                    </div>
                )}
            </div>

            <canvas ref={canvasRef} style={{ display: 'none' }} />
            <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" multiple style={{ display: 'none' }} />

            <div className="editor-panel">
                <div className="editor-tabs">
                    {TABS.map(tab => (
                        <button
                            key={tab.id}
                            className={`editor-tab ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            <span className="tab-icon">{tab.icon}</span>
                            <span className="tab-label">{tab.label}</span>
                        </button>
                    ))}
                </div>

                <div className="editor-content">
                    {activeTab === 'filters' && (
                        <div className="filters-content">
                            <div className="filter-label"><span>Choose Filter</span></div>
                            <div className="filters-grid">
                                {FILTERS.map(filter => (
                                    <button key={filter.id} className={`filter-btn ${selectedFilter === filter.id ? 'active' : ''}`} onClick={() => setSelectedFilter(filter.id)}>
                                        <div className="filter-preview" style={{ backgroundImage: photos[0] ? `url(${photos[0]})` : 'none', filter: filter.filter }} />
                                        <span className="filter-name">{filter.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'stickers' && (
                        <div className="stickers-content">
                            {/* Sticker sub-tabs */}
                            <div className="sticker-subtabs">
                                {STICKER_TABS.map(tab => (
                                    <button key={tab.id} className={`subtab-btn ${stickerTab === tab.id ? 'active' : ''}`} onClick={() => setStickerTab(tab.id)}>
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            {/* Emoji tab */}
                            {stickerTab === 'emoji' && (
                                <>
                                    <div className="sticker-categories">
                                        {STICKER_CATEGORIES.map(cat => (
                                            <button key={cat.id} className={`sticker-cat-btn ${stickerCategory === cat.id ? 'active' : ''}`} onClick={() => setStickerCategory(cat.id)}>
                                                {cat.emoji}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="stickers-grid">
                                        {STICKERS[stickerCategory]?.map((emoji, index) => (
                                            <button key={index} className="sticker-btn" onClick={() => addEmojiSticker(emoji)}>{emoji}</button>
                                        ))}
                                    </div>
                                </>
                            )}

                            {/* Props tab */}
                            {stickerTab === 'props' && (
                                <div className="props-grid">
                                    {SVG_PROPS.map(prop => (
                                        <button key={prop.id} className="prop-btn" onClick={() => addPropSticker(prop)} title={prop.name}>
                                            <div dangerouslySetInnerHTML={{ __html: prop.svg }} />
                                            <span className="prop-name">{prop.name}</span>
                                        </button>
                                    ))}
                                </div>
                            )}

                            {/* Upload tab */}
                            {stickerTab === 'upload' && (
                                <div className="upload-content">
                                    <div className="upload-area" onClick={() => fileInputRef.current?.click()}>
                                        <span className="upload-icon">📁</span>
                                        <span className="upload-text">Tap to upload image</span>
                                        <span className="upload-hint">PNG, JPG, GIF</span>
                                    </div>

                                    {uploadedStickers.length > 0 && (
                                        <div className="uploaded-stickers">
                                            <h4>Your Stickers</h4>
                                            <div className="uploaded-grid">
                                                {uploadedStickers.map(sticker => (
                                                    <button key={sticker.id} className="uploaded-btn" onClick={() => addUploadedSticker(sticker.src)}>
                                                        <img src={sticker.src} alt="uploaded" />
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Placed stickers list */}
                            {placedStickers.length > 0 && (
                                <div className="placed-stickers">
                                    <div className="placed-header">
                                        <span>Added ({placedStickers.length})</span>
                                        <button className="clear-all-btn" onClick={() => setPlacedStickers([])}>Clear All</button>
                                    </div>
                                    <div className="placed-list">
                                        {placedStickers.map(sticker => (
                                            <div key={sticker.id} className="placed-sticker-item">
                                                <span className="placed-emoji">
                                                    {sticker.type === 'emoji' && sticker.content}
                                                    {sticker.type === 'svg' && '🎭'}
                                                    {sticker.type === 'image' && '🖼️'}
                                                </span>
                                                <div className="sticker-controls">
                                                    <button className="size-btn" onClick={() => updateStickerSize(sticker.id, sticker.size - 10)}>➖</button>
                                                    <span className="size-label">{sticker.size}</span>
                                                    <button className="size-btn" onClick={() => updateStickerSize(sticker.id, sticker.size + 10)}>➕</button>
                                                    <button className="remove-btn" onClick={() => removeSticker(sticker.id)}>🗑️</button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'color' && (
                        <div className="color-content">
                            <div className="slider-group">
                                <label><span>Brightness</span><span>{adjustments.brightness}%</span></label>
                                <input type="range" min="50" max="150" value={adjustments.brightness} onChange={(e) => setAdjustments(prev => ({ ...prev, brightness: parseInt(e.target.value) }))} />
                            </div>
                            <div className="slider-group">
                                <label><span>Contrast</span><span>{adjustments.contrast}%</span></label>
                                <input type="range" min="50" max="150" value={adjustments.contrast} onChange={(e) => setAdjustments(prev => ({ ...prev, contrast: parseInt(e.target.value) }))} />
                            </div>
                            <div className="slider-group">
                                <label><span>Saturation</span><span>{adjustments.saturation}%</span></label>
                                <input type="range" min="0" max="200" value={adjustments.saturation} onChange={(e) => setAdjustments(prev => ({ ...prev, saturation: parseInt(e.target.value) }))} />
                            </div>
                        </div>
                    )}

                    {activeTab === 'text' && (
                        <div className="text-content">
                            <div className="toggle-group">
                                <label><span className="toggle-icon">📅</span><span>Timestamp</span></label>
                                <button className={`toggle-switch ${showTimestamp ? 'active' : ''}`} onClick={() => setShowTimestamp(prev => !prev)}>
                                    <span className="toggle-knob" />
                                </button>
                            </div>
                            <div className="text-input-group">
                                <label>Custom Text</label>
                                <input type="text" placeholder="Add your message..." value={customText} onChange={(e) => setCustomText(e.target.value)} maxLength={30} />
                                <span className="char-count">{customText.length}/30</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="editor-footer">
                <button className="btn btn-secondary retake-btn" onClick={onBack}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 4v6h6M23 20v-6h-6" />
                        <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
                    </svg>
                    Retake
                </button>
                <button className="btn btn-primary next-btn" onClick={handleNext}>Done ✨</button>
            </div>
        </div>
    )
}

export default PhotoEditor
