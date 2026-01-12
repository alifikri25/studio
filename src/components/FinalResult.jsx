import { useState } from 'react'
import './FinalResult.css'

const FinalResult = ({ image, filters, onNewPhoto, onBack }) => {
    const [isDownloading, setIsDownloading] = useState(false)
    const [showShareMenu, setShowShareMenu] = useState(false)
    const [copied, setCopied] = useState(false)

    // Download image
    const handleDownload = async () => {
        if (!image) return

        setIsDownloading(true)

        try {
            // Create download link
            const link = document.createElement('a')
            link.href = image
            link.download = `photobooth-${Date.now()}.jpg`
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
        } catch (err) {
            console.error('Download error:', err)
            alert('Failed to download image. Please try again.')
        } finally {
            setIsDownloading(false)
        }
    }

    // Print image
    const handlePrint = () => {
        if (!image) return

        const printWindow = window.open('', '_blank')
        printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Print Photo</title>
          <style>
            body {
              margin: 0;
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 100vh;
              background: white;
            }
            img {
              max-width: 100%;
              max-height: 100vh;
              object-fit: contain;
            }
            @media print {
              body { margin: 0; padding: 0; }
              img { max-width: 100%; height: auto; }
            }
          </style>
        </head>
        <body>
          <img src="${image}" alt="Photo" onload="window.print(); window.close();" />
        </body>
      </html>
    `)
        printWindow.document.close()
    }

    // Share functionality
    const handleShare = async () => {
        if (!image) return

        // Check if Web Share API is available
        if (navigator.share && navigator.canShare) {
            try {
                // Convert base64 to blob
                const response = await fetch(image)
                const blob = await response.blob()
                const file = new File([blob], 'photobooth.jpg', { type: 'image/jpeg' })

                if (navigator.canShare({ files: [file] })) {
                    await navigator.share({
                        files: [file],
                        title: 'My Photobooth Photo',
                        text: 'Check out my photo from the photobooth!'
                    })
                    return
                }
            } catch (err) {
                if (err.name !== 'AbortError') {
                    console.error('Share error:', err)
                }
            }
        }

        // Fallback to share menu
        setShowShareMenu(true)
    }

    // Copy image to clipboard
    const copyToClipboard = async () => {
        if (!image) return

        try {
            const response = await fetch(image)
            const blob = await response.blob()
            await navigator.clipboard.write([
                new ClipboardItem({ 'image/png': blob })
            ])
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch (err) {
            console.error('Copy error:', err)
            // Fallback - copy data URL
            try {
                await navigator.clipboard.writeText(image)
                setCopied(true)
                setTimeout(() => setCopied(false), 2000)
            } catch (e) {
                alert('Failed to copy to clipboard')
            }
        }
    }

    return (
        <div className="result-page">
            {/* Header */}
            <header className="result-header">
                <button className="back-btn" onClick={onBack}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                </button>
                <h1 className="header-title">Final Result</h1>
                <button className="home-btn" onClick={onNewPhoto}>
                    Home
                </button>
            </header>

            {/* Success Banner */}
            <div className="success-banner">
                <span className="success-icon">🎉</span>
                <div className="success-text">
                    <h2>Your photo is ready!</h2>
                    <p>Here's a preview of your masterpiece.</p>
                </div>
            </div>

            {/* Image Preview */}
            <div className="result-preview-container">
                <div className="result-preview">
                    {image ? (
                        <img src={image} alt="Your photo" className="result-image" />
                    ) : (
                        <div className="no-image">
                            <span>📷</span>
                            <p>No image generated</p>
                        </div>
                    )}
                </div>

                {/* Filter info */}
                {filters && filters.filter !== 'original' && (
                    <div className="filter-badge">
                        ✨ {filters.filter} filter applied
                    </div>
                )}
            </div>

            {/* Action Buttons */}
            <div className="result-actions">
                <button
                    className="action-btn primary download-btn"
                    onClick={handleDownload}
                    disabled={isDownloading || !image}
                >
                    {isDownloading ? (
                        <>
                            <div className="btn-loader" />
                            <span>Downloading...</span>
                        </>
                    ) : (
                        <>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            <span>Download JPG</span>
                        </>
                    )}
                </button>

                <div className="secondary-actions">
                    <button className="action-btn secondary" onClick={handlePrint}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="6 9 6 2 18 2 18 9" />
                            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                            <rect x="6" y="14" width="12" height="8" />
                        </svg>
                        <span>Print Photo</span>
                    </button>

                    <button className="action-btn secondary" onClick={handleShare}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="18" cy="5" r="3" />
                            <circle cx="6" cy="12" r="3" />
                            <circle cx="18" cy="19" r="3" />
                            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                        </svg>
                        <span>Share</span>
                    </button>
                </div>

                <button className="action-btn new-photo-btn" onClick={onNewPhoto}>
                    <span className="new-icon">↻</span>
                    <span>Make another one</span>
                </button>
            </div>

            {/* Share Menu Modal */}
            {showShareMenu && (
                <>
                    <div className="overlay" onClick={() => setShowShareMenu(false)} />
                    <div className="share-menu">
                        <div className="share-menu-header">
                            <h3>Share Your Photo</h3>
                            <button className="close-menu" onClick={() => setShowShareMenu(false)}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M18 6L6 18M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <div className="share-options">
                            <button className="share-option" onClick={copyToClipboard}>
                                <span className="share-icon">📋</span>
                                <span>{copied ? 'Copied!' : 'Copy to Clipboard'}</span>
                            </button>
                            <button className="share-option" onClick={handleDownload}>
                                <span className="share-icon">💾</span>
                                <span>Save to Device</span>
                            </button>
                            <a
                                className="share-option"
                                href={`https://twitter.com/intent/tweet?text=Check out my photo from the photobooth!`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <span className="share-icon">🐦</span>
                                <span>Share on Twitter</span>
                            </a>
                            <a
                                className="share-option"
                                href={`https://www.facebook.com/sharer/sharer.php`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <span className="share-icon">📘</span>
                                <span>Share on Facebook</span>
                            </a>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export default FinalResult
