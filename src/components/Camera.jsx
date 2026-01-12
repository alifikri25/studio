import { useState, useRef, useEffect, useCallback } from 'react'
import './Camera.css'

const Camera = ({ frame, layout, onCapture, onBack }) => {
    const videoRef = useRef(null)
    const canvasRef = useRef(null)
    const [stream, setStream] = useState(null)
    const [isReady, setIsReady] = useState(false)
    const [countdown, setCountdown] = useState(null)
    const [capturedPhotos, setCapturedPhotos] = useState([])
    const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)
    const [isCapturing, setIsCapturing] = useState(false)
    const [flashActive, setFlashActive] = useState(false)
    const [cameraFacing, setCameraFacing] = useState('user')
    const [error, setError] = useState(null)

    // NEW: Preview modal state
    const [previewPhoto, setPreviewPhoto] = useState(null)
    const [previewIndex, setPreviewIndex] = useState(null)

    const totalPhotos = layout?.photosNeeded || 4

    // Start camera
    const startCamera = useCallback(async () => {
        try {
            if (stream) {
                stream.getTracks().forEach(track => track.stop())
            }

            const constraints = {
                video: {
                    facingMode: cameraFacing,
                    width: { ideal: 1280 },
                    height: { ideal: 720 }
                },
                audio: false
            }

            const newStream = await navigator.mediaDevices.getUserMedia(constraints)
            setStream(newStream)

            if (videoRef.current) {
                videoRef.current.srcObject = newStream
                videoRef.current.onloadedmetadata = () => {
                    videoRef.current.play()
                    setIsReady(true)
                    setError(null)
                }
            }
        } catch (err) {
            console.error('Camera error:', err)
            setError('Unable to access camera. Please allow camera permissions.')
            setIsReady(false)
        }
    }, [cameraFacing, stream])

    useEffect(() => {
        startCamera()
        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop())
            }
        }
    }, [])

    useEffect(() => {
        if (isReady) {
            startCamera()
        }
    }, [cameraFacing])

    const switchCamera = () => {
        setCameraFacing(prev => prev === 'user' ? 'environment' : 'user')
    }

    // Capture photo
    const capturePhoto = useCallback(() => {
        if (!videoRef.current || !canvasRef.current) return null

        const video = videoRef.current
        const canvas = canvasRef.current
        const context = canvas.getContext('2d')

        canvas.width = video.videoWidth
        canvas.height = video.videoHeight

        if (cameraFacing === 'user') {
            context.translate(canvas.width, 0)
            context.scale(-1, 1)
        }

        context.drawImage(video, 0, 0, canvas.width, canvas.height)

        if (cameraFacing === 'user') {
            context.setTransform(1, 0, 0, 1, 0, 0)
        }

        return canvas.toDataURL('image/jpeg', 0.9)
    }, [cameraFacing])

    // Start capture sequence
    const startCapture = () => {
        if (isCapturing || !isReady) return
        setIsCapturing(true)
        runCountdown()
    }

    // Countdown and capture
    const runCountdown = () => {
        let count = 3
        setCountdown(count)

        const countdownInterval = setInterval(() => {
            count--
            if (count > 0) {
                setCountdown(count)
            } else {
                clearInterval(countdownInterval)
                setCountdown(null)

                setFlashActive(true)
                setTimeout(() => setFlashActive(false), 150)

                const photo = capturePhoto()
                if (photo) {
                    const newPhotos = [...capturedPhotos, photo]
                    setCapturedPhotos(newPhotos)
                    setCurrentPhotoIndex(newPhotos.length)

                    if (newPhotos.length >= totalPhotos) {
                        setTimeout(() => {
                            onCapture(newPhotos)
                        }, 500)
                    } else {
                        setTimeout(() => {
                            setIsCapturing(false)
                        }, 1000)
                    }
                }
            }
        }, 1000)
    }

    // NEW: Open preview modal
    const openPreview = (photo, index) => {
        setPreviewPhoto(photo)
        setPreviewIndex(index)
    }

    // NEW: Close preview modal
    const closePreview = () => {
        setPreviewPhoto(null)
        setPreviewIndex(null)
    }

    // NEW: Retake specific photo
    const retakePhoto = (index) => {
        // Remove photo at index
        const newPhotos = capturedPhotos.filter((_, i) => i !== index)
        setCapturedPhotos(newPhotos)
        setCurrentPhotoIndex(newPhotos.length)
        closePreview()
    }

    // Delete last photo
    const deleteLastPhoto = () => {
        if (capturedPhotos.length > 0) {
            setCapturedPhotos(prev => prev.slice(0, -1))
            setCurrentPhotoIndex(prev => prev - 1)
        }
    }

    // Reset all photos
    const resetPhotos = () => {
        setCapturedPhotos([])
        setCurrentPhotoIndex(0)
        setIsCapturing(false)
    }

    // Continue to next step
    const handleContinue = () => {
        if (capturedPhotos.length >= totalPhotos) {
            onCapture(capturedPhotos)
        }
    }

    return (
        <div className="camera-page">
            {/* Header */}
            <header className="camera-header">
                <div className="header-left">
                    <span className="brand-name">FBAK STUDIO</span>
                </div>
                <div className="header-center">
                    <span className="step-indicator">Step {Math.min(currentPhotoIndex + 1, totalPhotos)} of {totalPhotos}</span>
                </div>
                <div className="header-right">
                    <button className="header-btn" onClick={onBack}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </header>

            {/* Camera View */}
            <div className="camera-container">
                <div className="video-wrapper">
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className={`camera-video ${cameraFacing === 'user' ? 'mirror' : ''}`}
                    />

                    {frame && (
                        <div
                            className="frame-overlay"
                            style={{
                                background: `linear-gradient(145deg, ${frame.colors[0]}33 0%, ${frame.colors[1]}33 100%)`,
                                borderColor: frame.colors[0]
                            }}
                        >
                            {frame.decorations.slice(0, 2).map((deco, i) => (
                                <span key={i} className={`overlay-decoration od-${i + 1}`}>{deco}</span>
                            ))}
                        </div>
                    )}

                    {countdown !== null && (
                        <div className="countdown-overlay">
                            <span className="countdown-number">{countdown}</span>
                        </div>
                    )}

                    {flashActive && <div className="flash-overlay" />}

                    {error && (
                        <div className="error-overlay">
                            <div className="error-content">
                                <span className="error-icon">📷</span>
                                <p>{error}</p>
                                <button className="btn btn-primary" onClick={startCamera}>
                                    Try Again
                                </button>
                            </div>
                        </div>
                    )}

                    {!isReady && !error && (
                        <div className="loading-overlay">
                            <div className="loader" />
                            <p>Starting camera...</p>
                        </div>
                    )}
                </div>

                <canvas ref={canvasRef} style={{ display: 'none' }} />

                {/* Captured Photos Preview - CLICKABLE */}
                <div className="captured-preview">
                    {Array.from({ length: totalPhotos }).map((_, index) => (
                        <div
                            key={index}
                            className={`preview-thumb ${capturedPhotos[index] ? 'has-photo' : 'empty'}`}
                            onClick={() => capturedPhotos[index] && openPreview(capturedPhotos[index], index)}
                        >
                            {capturedPhotos[index] ? (
                                <>
                                    <img src={capturedPhotos[index]} alt={`Photo ${index + 1}`} />
                                    <span className="thumb-number">{index + 1}</span>
                                    <div className="thumb-view-hint">👁️</div>
                                </>
                            ) : (
                                <span className="thumb-number empty-number">{index + 1}</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Controls */}
            <div className="camera-controls">
                <div className="controls-row">
                    <button
                        className="control-btn secondary"
                        onClick={switchCamera}
                        disabled={isCapturing}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" />
                            <path d="M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5" />
                            <circle cx="12" cy="12" r="3" />
                            <path d="m18 22-3-3 3-3" />
                            <path d="m6 2 3 3-3 3" />
                        </svg>
                    </button>

                    {capturedPhotos.length >= totalPhotos ? (
                        <button className="capture-btn done" onClick={handleContinue}>
                            <span className="capture-btn-inner done-inner">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                    <path d="M5 12l5 5L20 7" />
                                </svg>
                            </span>
                        </button>
                    ) : (
                        <button
                            className="capture-btn"
                            onClick={startCapture}
                            disabled={!isReady || isCapturing}
                        >
                            <span className="capture-btn-inner">
                                {isCapturing && countdown !== null ? (
                                    <span className="capture-countdown">{countdown}</span>
                                ) : (
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                        <circle cx="12" cy="12" r="10" />
                                    </svg>
                                )}
                            </span>
                        </button>
                    )}

                    <button
                        className="control-btn secondary"
                        onClick={resetPhotos}
                        disabled={capturedPhotos.length === 0 || isCapturing}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                    </button>
                </div>

                <p className="capture-hint">
                    {capturedPhotos.length >= totalPhotos
                        ? '✨ All photos captured! Tap ✓ to continue'
                        : isCapturing
                            ? 'Hold still...'
                            : `Tap to capture photo ${capturedPhotos.length + 1} of ${totalPhotos}`
                    }
                </p>

                {capturedPhotos.length > 0 && capturedPhotos.length < totalPhotos && (
                    <p className="preview-tip">💡 Tap any photo thumbnail to preview & retake</p>
                )}
            </div>

            {/* Photo Preview Modal */}
            {previewPhoto && (
                <>
                    <div className="preview-modal-overlay" onClick={closePreview} />
                    <div className="preview-modal">
                        <div className="preview-modal-header">
                            <h3>Photo {previewIndex + 1}</h3>
                            <button className="close-preview-btn" onClick={closePreview}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M18 6L6 18M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <div className="preview-modal-image">
                            <img src={previewPhoto} alt={`Preview ${previewIndex + 1}`} />
                        </div>
                        <div className="preview-modal-actions">
                            <button className="btn btn-secondary" onClick={() => retakePhoto(previewIndex)}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M1 4v6h6M23 20v-6h-6" />
                                    <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
                                </svg>
                                Retake This Photo
                            </button>
                            <button className="btn btn-primary" onClick={closePreview}>
                                Keep Photo
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export default Camera
