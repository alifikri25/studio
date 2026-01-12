import { useState } from 'react'
import './FrameSelect.css'

// Frame categories - ADDED "Realistic" category
const FRAME_CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'realistic', label: '📷 Realistic' },
    { id: 'trending', label: '🔥 Trending' },
    { id: 'birthday', label: 'Birthday' },
    { id: 'love', label: 'Love' },
    { id: 'party', label: 'Party' },
    { id: 'aesthetic', label: 'Aesthetic' },
    { id: 'minimal', label: 'Minimal' },
    { id: 'seasonal', label: 'Seasonal' }
]

// REALISTIC FRAMES - CSS-based realistic designs
const REALISTIC_FRAMES = [
    {
        id: 'polaroid-classic',
        name: 'Polaroid Classic',
        category: 'realistic',
        colors: ['#ffffff', '#f5f5f5', '#eeeeee'],
        decorations: [],
        borderStyle: 'polaroid',
        frameType: 'polaroid'
    },
    {
        id: 'polaroid-vintage',
        name: 'Vintage Polaroid',
        category: 'realistic',
        colors: ['#faf8f0', '#f5f0e1', '#ebe4d0'],
        decorations: [],
        borderStyle: 'polaroid-vintage',
        frameType: 'polaroid'
    },
    {
        id: 'film-strip',
        name: 'Film Strip',
        category: 'realistic',
        colors: ['#1a1a1a', '#0d0d0d', '#262626'],
        decorations: [],
        borderStyle: 'film',
        frameType: 'film',
        isDark: true
    },
    {
        id: 'wooden-oak',
        name: 'Oak Wood Frame',
        category: 'realistic',
        colors: ['#8B4513', '#A0522D', '#CD853F'],
        decorations: [],
        borderStyle: 'wood',
        frameType: 'wooden'
    },
    {
        id: 'wooden-mahogany',
        name: 'Mahogany Frame',
        category: 'realistic',
        colors: ['#4a0e0e', '#6b1414', '#8b2020'],
        decorations: [],
        borderStyle: 'wood-dark',
        frameType: 'wooden',
        isDark: true
    },
    {
        id: 'gold-ornate',
        name: 'Gold Ornate',
        category: 'realistic',
        colors: ['#FFD700', '#DAA520', '#B8860B'],
        decorations: [],
        borderStyle: 'gold',
        frameType: 'metallic'
    },
    {
        id: 'silver-modern',
        name: 'Silver Modern',
        category: 'realistic',
        colors: ['#C0C0C0', '#A8A8A8', '#909090'],
        decorations: [],
        borderStyle: 'silver',
        frameType: 'metallic'
    },
    {
        id: 'neon-pink',
        name: 'Neon Pink Glow',
        category: 'realistic',
        colors: ['#0a0a0a', '#1a0a1a', '#0d0d0d'],
        decorations: [],
        borderStyle: 'neon-glow',
        frameType: 'neon',
        glowColor: '#ff1493',
        isDark: true
    },
    {
        id: 'neon-blue',
        name: 'Neon Blue Glow',
        category: 'realistic',
        colors: ['#0a0a0a', '#0a0a1a', '#0d0d0d'],
        decorations: [],
        borderStyle: 'neon-glow',
        frameType: 'neon',
        glowColor: '#00bfff',
        isDark: true
    },
    {
        id: 'neon-green',
        name: 'Neon Green Glow',
        category: 'realistic',
        colors: ['#0a0a0a', '#0a1a0a', '#0d0d0d'],
        decorations: [],
        borderStyle: 'neon-glow',
        frameType: 'neon',
        glowColor: '#39ff14',
        isDark: true
    },
    {
        id: 'torn-paper',
        name: 'Torn Paper',
        category: 'realistic',
        colors: ['#fafafa', '#f5f5f5', '#ffffff'],
        decorations: [],
        borderStyle: 'torn',
        frameType: 'paper'
    },
    {
        id: 'postcard',
        name: 'Vintage Postcard',
        category: 'realistic',
        colors: ['#f5f0e1', '#ebe4d0', '#e0d6c0'],
        decorations: [],
        borderStyle: 'postcard',
        frameType: 'paper'
    },
    {
        id: 'magazine',
        name: 'Magazine Cover',
        category: 'realistic',
        colors: ['#ffffff', '#f8f8f8', '#f0f0f0'],
        decorations: [],
        borderStyle: 'magazine',
        frameType: 'magazine'
    },
    {
        id: 'photo-strip',
        name: 'Photo Booth Strip',
        category: 'realistic',
        colors: ['#ffffff', '#fafafa', '#f5f5f5'],
        decorations: [],
        borderStyle: 'strip',
        frameType: 'strip'
    },
    {
        id: 'instant-camera',
        name: 'Instax Mini',
        category: 'realistic',
        colors: ['#ffffff', '#fcfcfc', '#f9f9f9'],
        decorations: [],
        borderStyle: 'instax',
        frameType: 'instax'
    }
]

// Other frames (existing)
const OTHER_FRAMES = [
    // TRENDING
    { id: 'y2k-pink', name: 'Y2K Pink', category: 'trending', colors: ['#ff69b4', '#ff1493', '#ffb6c1'], decorations: ['💖', '✨', '⭐', '🦋'], borderStyle: 'y2k' },
    { id: 'soft-girl', name: 'Soft Girl', category: 'trending', colors: ['#ffc0cb', '#ffe4e1', '#fff0f5'], decorations: ['🌸', '☁️', '💕', '🧸'], borderStyle: 'soft' },
    { id: 'retro-film', name: 'Retro Film', category: 'trending', colors: ['#2d2d2d', '#1a1a1a', '#363636'], decorations: ['📷', '🎞️', '⚡', ''], borderStyle: 'film', isDark: true },
    { id: 'holographic', name: 'Holographic', category: 'trending', colors: ['#e0b0ff', '#87ceeb', '#98fb98'], decorations: ['🌈', '✨', '💎', '🦄'], borderStyle: 'holo' },
    { id: 'neon-nights', name: 'Neon Nights', category: 'trending', colors: ['#0a0a0a', '#1a0a2e', '#16213e'], decorations: ['💜', '⚡', '🌙', '✨'], borderStyle: 'neon', isDark: true },

    // BIRTHDAY
    { id: 'birthday-bash', name: 'Birthday Bash', category: 'birthday', colors: ['#ec4899', '#f472b6', '#fce7f3'], decorations: ['🎂', '🎈', '🎉', '🎁'], borderStyle: 'festive' },
    { id: 'golden-birthday', name: 'Golden Birthday', category: 'birthday', colors: ['#ffd700', '#ffec8b', '#fff8dc'], decorations: ['🎂', '👑', '⭐', '🎊'], borderStyle: 'golden' },
    { id: 'confetti-pop', name: 'Confetti Pop', category: 'birthday', colors: ['#ff6b6b', '#feca57', '#48dbfb'], decorations: ['🎊', '🎉', '🥳', '🎈'], borderStyle: 'confetti' },

    // LOVE
    { id: 'love-hearts', name: 'Love Hearts', category: 'love', colors: ['#ef4444', '#f87171', '#fecaca'], decorations: ['❤️', '💕', '💖', '💗'], borderStyle: 'romantic' },
    { id: 'wedding-bliss', name: 'Wedding Bliss', category: 'love', colors: ['#fdf2f8', '#fce7f3', '#ffffff'], decorations: ['💒', '💍', '🤍', '✨'], borderStyle: 'elegant' },
    { id: 'rose-garden', name: 'Rose Garden', category: 'love', colors: ['#be123c', '#e11d48', '#fecdd3'], decorations: ['🌹', '💐', '🌷', '💝'], borderStyle: 'floral' },
    { id: 'cupid-arrow', name: 'Cupid Arrow', category: 'love', colors: ['#fb7185', '#fda4af', '#fff1f2'], decorations: ['💘', '🏹', '💕', '😍'], borderStyle: 'cupid' },

    // PARTY
    { id: 'party-time', name: 'Party Time', category: 'party', colors: ['#8b5cf6', '#a78bfa', '#ede9fe'], decorations: ['🎊', '🥳', '✨', '🎵'], borderStyle: 'fun' },
    { id: 'disco-fever', name: 'Disco Fever', category: 'party', colors: ['#7c3aed', '#a855f7', '#c084fc'], decorations: ['🪩', '🕺', '💃', '✨'], borderStyle: 'disco' },
    { id: 'summer-vibes', name: 'Summer Vibes', category: 'party', colors: ['#f97316', '#fb923c', '#ffedd5'], decorations: ['☀️', '🌴', '🌊', '🍹'], borderStyle: 'tropical' },

    // AESTHETIC
    { id: 'cottagecore', name: 'Cottagecore', category: 'aesthetic', colors: ['#a3e635', '#bef264', '#ecfccb'], decorations: ['🌻', '🍄', '🦋', '🌾'], borderStyle: 'cottage' },
    { id: 'dark-academia', name: 'Dark Academia', category: 'aesthetic', colors: ['#44403c', '#57534e', '#78716c'], decorations: ['📚', '🕯️', '☕', '🖋️'], borderStyle: 'academia', isDark: true },
    { id: 'pastel-dream', name: 'Pastel Dream', category: 'aesthetic', colors: ['#c4b5fd', '#a5b4fc', '#fecaca'], decorations: ['🌸', '🍰', '🎀', '💜'], borderStyle: 'pastel' },
    { id: 'vaporwave', name: 'Vaporwave', category: 'aesthetic', colors: ['#ff6ad5', '#c774e8', '#ad8cff'], decorations: ['🌴', '🌺', '💜', '✨'], borderStyle: 'vapor' },
    { id: 'dreamy-clouds', name: 'Dreamy Clouds', category: 'aesthetic', colors: ['#e0f2fe', '#bae6fd', '#f0f9ff'], decorations: ['☁️', '🌙', '⭐', '💫'], borderStyle: 'dreamy' },

    // MINIMAL
    { id: 'minimal-white', name: 'Clean White', category: 'minimal', colors: ['#ffffff', '#f5f5f5', '#fafafa'], decorations: [], borderStyle: 'minimal' },
    { id: 'minimal-black', name: 'Classic Black', category: 'minimal', colors: ['#171717', '#262626', '#404040'], decorations: [], borderStyle: 'elegant', isDark: true },
    { id: 'minimal-cream', name: 'Warm Cream', category: 'minimal', colors: ['#fef3c7', '#fde68a', '#fef9c3'], decorations: [], borderStyle: 'warm' },
    { id: 'minimal-sage', name: 'Sage Green', category: 'minimal', colors: ['#d1fae5', '#a7f3d0', '#ecfdf5'], decorations: [], borderStyle: 'nature' },

    // SEASONAL
    { id: 'christmas-joy', name: 'Christmas Joy', category: 'seasonal', colors: ['#dc2626', '#16a34a', '#fef2f2'], decorations: ['🎄', '🎅', '⭐', '🎁'], borderStyle: 'christmas' },
    { id: 'halloween-spooky', name: 'Spooky Night', category: 'seasonal', colors: ['#1a1a1a', '#f97316', '#7c2d12'], decorations: ['🎃', '👻', '🦇', '🕷️'], borderStyle: 'halloween', isDark: true },
    { id: 'spring-bloom', name: 'Spring Bloom', category: 'seasonal', colors: ['#fce7f3', '#fbcfe8', '#f9a8d4'], decorations: ['🌸', '🌷', '🌺', '🦋'], borderStyle: 'spring' },
    { id: 'autumn-leaves', name: 'Autumn Leaves', category: 'seasonal', colors: ['#c2410c', '#ea580c', '#fed7aa'], decorations: ['🍂', '🍁', '🎃', '🌻'], borderStyle: 'autumn' },
    { id: 'new-year', name: 'New Year 2026', category: 'seasonal', colors: ['#0f172a', '#fbbf24', '#fef3c7'], decorations: ['🎆', '🥂', '✨', '🎊'], borderStyle: 'newyear', isDark: true }
]

// Combine all frames
const FRAMES = [...REALISTIC_FRAMES, ...OTHER_FRAMES]

const FrameSelect = ({ layout, onSelect, onBack }) => {
    const [activeCategory, setActiveCategory] = useState('all')
    const [selectedFrame, setSelectedFrame] = useState(null)

    const filteredFrames = activeCategory === 'all'
        ? FRAMES
        : FRAMES.filter(frame => frame.category === activeCategory)

    const handleFrameClick = (frame) => {
        setSelectedFrame(frame)
    }

    const handleUseFrame = () => {
        if (selectedFrame) {
            onSelect(selectedFrame)
        }
    }

    // Render frame preview based on type
    const renderFramePreview = (frame) => {
        const isRealistic = frame.category === 'realistic'

        return (
            <div
                className={`frame-preview ${isRealistic ? `realistic-${frame.frameType}` : ''}`}
                style={{
                    background: isRealistic
                        ? getRealisticBg(frame)
                        : `linear-gradient(145deg, ${frame.colors[0]} 0%, ${frame.colors[1]} 50%, ${frame.colors[2]} 100%)`,
                    boxShadow: frame.frameType === 'neon'
                        ? `0 0 20px ${frame.glowColor}, inset 0 0 20px ${frame.glowColor}40`
                        : undefined
                }}
            >
                {/* Realistic frame decorations */}
                {frame.frameType === 'polaroid' && (
                    <div className="polaroid-inner">
                        <div className={`preview-slots slots-${layout?.id || 'quad'}`}>
                            {Array.from({ length: Math.min(layout?.photosNeeded || 4, 4) }).map((_, i) => (
                                <div key={i} className="slot"></div>
                            ))}
                        </div>
                        <div className="polaroid-bottom"></div>
                    </div>
                )}

                {frame.frameType === 'film' && (
                    <div className="film-inner">
                        <div className="film-sprockets left">
                            {[...Array(6)].map((_, i) => <div key={i} className="sprocket"></div>)}
                        </div>
                        <div className={`preview-slots slots-${layout?.id || 'quad'}`}>
                            {Array.from({ length: Math.min(layout?.photosNeeded || 4, 4) }).map((_, i) => (
                                <div key={i} className="slot film-slot"></div>
                            ))}
                        </div>
                        <div className="film-sprockets right">
                            {[...Array(6)].map((_, i) => <div key={i} className="sprocket"></div>)}
                        </div>
                    </div>
                )}

                {frame.frameType === 'wooden' && (
                    <div className="wooden-inner">
                        <div className={`preview-slots slots-${layout?.id || 'quad'}`}>
                            {Array.from({ length: Math.min(layout?.photosNeeded || 4, 4) }).map((_, i) => (
                                <div key={i} className="slot"></div>
                            ))}
                        </div>
                    </div>
                )}

                {frame.frameType === 'metallic' && (
                    <div className="metallic-inner">
                        <div className={`preview-slots slots-${layout?.id || 'quad'}`}>
                            {Array.from({ length: Math.min(layout?.photosNeeded || 4, 4) }).map((_, i) => (
                                <div key={i} className="slot"></div>
                            ))}
                        </div>
                    </div>
                )}

                {frame.frameType === 'neon' && (
                    <div className="neon-inner" style={{ borderColor: frame.glowColor }}>
                        <div className={`preview-slots slots-${layout?.id || 'quad'}`}>
                            {Array.from({ length: Math.min(layout?.photosNeeded || 4, 4) }).map((_, i) => (
                                <div key={i} className="slot dark-slot"></div>
                            ))}
                        </div>
                    </div>
                )}

                {(frame.frameType === 'paper' || frame.frameType === 'magazine' || frame.frameType === 'strip' || frame.frameType === 'instax') && (
                    <div className="paper-inner">
                        <div className={`preview-slots slots-${layout?.id || 'quad'}`}>
                            {Array.from({ length: Math.min(layout?.photosNeeded || 4, 4) }).map((_, i) => (
                                <div key={i} className="slot"></div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Non-realistic frames */}
                {!isRealistic && (
                    <>
                        <div className={`preview-slots slots-${layout?.id || 'quad'}`}>
                            {Array.from({ length: Math.min(layout?.photosNeeded || 4, 4) }).map((_, i) => (
                                <div key={i} className="slot"></div>
                            ))}
                        </div>

                        {frame.decorations?.length > 0 && (
                            <div className="frame-decorations">
                                {frame.decorations.slice(0, 2).map((deco, i) => (
                                    <span key={i} className={`decoration d-${i + 1}`}>{deco}</span>
                                ))}
                            </div>
                        )}
                    </>
                )}

                {selectedFrame?.id === frame.id && (
                    <div className="selected-indicator">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                            <circle cx="12" cy="12" r="10" fill="var(--primary-500)" />
                            <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" fill="none" />
                        </svg>
                    </div>
                )}
            </div>
        )
    }

    const getRealisticBg = (frame) => {
        switch (frame.frameType) {
            case 'polaroid':
                return '#ffffff'
            case 'film':
                return '#1a1a1a'
            case 'wooden':
                return `linear-gradient(135deg, ${frame.colors[0]} 0%, ${frame.colors[1]} 50%, ${frame.colors[2]} 100%)`
            case 'metallic':
                return `linear-gradient(135deg, ${frame.colors[0]} 0%, ${frame.colors[1]} 40%, ${frame.colors[0]} 60%, ${frame.colors[2]} 100%)`
            case 'neon':
                return '#0a0a0a'
            default:
                return `linear-gradient(145deg, ${frame.colors[0]} 0%, ${frame.colors[1]} 50%, ${frame.colors[2]} 100%)`
        }
    }

    return (
        <div className="frame-select-page">
            <header className="frame-header">
                <button className="back-btn" onClick={onBack}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                </button>
                <h1 className="header-title">Select Frame</h1>
                <button className="close-btn" onClick={onBack}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                </button>
            </header>

            <div className="layout-info-banner">
                <span className="layout-badge">{layout?.name}</span>
                <span className="layout-photos">{layout?.photosNeeded} photos will be taken</span>
            </div>

            <div className="category-tabs">
                <div className="tabs-scroll">
                    {FRAME_CATEGORIES.map(category => (
                        <button
                            key={category.id}
                            className={`category-tab ${activeCategory === category.id ? 'active' : ''}`}
                            onClick={() => setActiveCategory(category.id)}
                        >
                            {category.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="frame-grid-container">
                <div className="frame-grid">
                    {filteredFrames.map(frame => (
                        <div
                            key={frame.id}
                            className={`frame-card ${selectedFrame?.id === frame.id ? 'selected' : ''} ${frame.isDark ? 'dark' : ''}`}
                            onClick={() => handleFrameClick(frame)}
                        >
                            {renderFramePreview(frame)}
                            <div className="frame-info">
                                <span className="frame-name">{frame.name}</span>
                                {frame.category === 'realistic' && (
                                    <span className="frame-tag">Realistic</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="frame-footer">
                <button
                    className={`btn btn-primary btn-lg use-frame-btn ${!selectedFrame ? 'disabled' : ''}`}
                    onClick={handleUseFrame}
                    disabled={!selectedFrame}
                >
                    <span className="btn-icon">📷</span>
                    Start Camera
                </button>
            </div>
        </div>
    )
}

export default FrameSelect
