import { useState } from 'react'
import './LayoutSelect.css'

// Layout options - Added Trio layout
const LAYOUTS = [
    {
        id: 'single',
        name: 'Single',
        description: 'One large photo',
        photosNeeded: 1,
        icon: '1️⃣'
    },
    {
        id: 'duo',
        name: 'Duo',
        description: 'Two photos side by side',
        photosNeeded: 2,
        icon: '2️⃣'
    },
    {
        id: 'trio',
        name: 'Trio Strip',
        description: 'Three photos vertical',
        photosNeeded: 3,
        icon: '3️⃣'
    },
    {
        id: 'classic-strip',
        name: 'Classic Strip',
        description: 'Vertical strip - 4 photos',
        photosNeeded: 4,
        icon: '📜'
    },
    {
        id: 'quad',
        name: 'Quad',
        description: 'Four photos in a grid',
        photosNeeded: 4,
        icon: '4️⃣'
    },
    {
        id: 'collage',
        name: 'Collage',
        description: 'Creative collage layout',
        photosNeeded: 4,
        icon: '🎨'
    }
]

const LayoutSelect = ({ onSelect, onBack }) => {
    const [selectedLayout, setSelectedLayout] = useState(null)

    const handleLayoutClick = (layout) => {
        setSelectedLayout(layout)
    }

    const handleNext = () => {
        if (selectedLayout) {
            onSelect(selectedLayout)
        }
    }

    // Render layout preview grid
    const renderLayoutPreview = (layout) => {
        switch (layout.id) {
            case 'single':
                return (
                    <div className="layout-preview single-preview">
                        <div className="preview-cell full"></div>
                    </div>
                )
            case 'duo':
                return (
                    <div className="layout-preview duo-preview">
                        <div className="preview-cell"></div>
                        <div className="preview-cell"></div>
                    </div>
                )
            case 'trio':
                return (
                    <div className="layout-preview trio-preview">
                        <div className="preview-cell"></div>
                        <div className="preview-cell"></div>
                        <div className="preview-cell"></div>
                    </div>
                )
            case 'classic-strip':
                return (
                    <div className="layout-preview strip-preview">
                        <div className="preview-cell"></div>
                        <div className="preview-cell"></div>
                        <div className="preview-cell"></div>
                        <div className="preview-cell"></div>
                    </div>
                )
            case 'quad':
                return (
                    <div className="layout-preview quad-preview">
                        <div className="preview-cell"></div>
                        <div className="preview-cell"></div>
                        <div className="preview-cell"></div>
                        <div className="preview-cell"></div>
                    </div>
                )
            case 'collage':
                return (
                    <div className="layout-preview collage-preview">
                        <div className="preview-cell c1"></div>
                        <div className="preview-cell c2"></div>
                        <div className="preview-cell c3"></div>
                        <div className="preview-cell c4"></div>
                    </div>
                )
            default:
                return null
        }
    }

    return (
        <div className="layout-select-page">
            {/* Header */}
            <header className="layout-header">
                <button className="back-btn" onClick={onBack}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                </button>
                <h1 className="header-title">Choose Layout</h1>
                <div style={{ width: 40 }} />
            </header>

            {/* Description */}
            <div className="layout-description">
                <p>How many photos do you want to take?</p>
            </div>

            {/* Layout Grid */}
            <div className="layout-grid-container">
                <div className="layout-grid">
                    {LAYOUTS.map(layout => (
                        <div
                            key={layout.id}
                            className={`layout-card ${selectedLayout?.id === layout.id ? 'selected' : ''}`}
                            onClick={() => handleLayoutClick(layout)}
                        >
                            {renderLayoutPreview(layout)}
                            <div className="layout-info">
                                <span className="layout-name">{layout.name}</span>
                                <span className="layout-photos">{layout.photosNeeded} {layout.photosNeeded === 1 ? 'Photo' : 'Photos'}</span>
                            </div>
                            {selectedLayout?.id === layout.id && (
                                <div className="selected-check">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                        <circle cx="12" cy="12" r="10" fill="var(--primary-500)" />
                                        <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer */}
            <div className="layout-footer">
                <button
                    className={`btn btn-primary btn-lg next-btn ${!selectedLayout ? 'disabled' : ''}`}
                    onClick={handleNext}
                    disabled={!selectedLayout}
                >
                    Next: Choose Frame
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </div>
    )
}

export default LayoutSelect
