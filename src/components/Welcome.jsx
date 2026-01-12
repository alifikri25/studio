import './Welcome.css'

const Welcome = ({ onStart }) => {
    return (
        <div className="welcome-page">
            {/* Hero Section */}
            <div className="welcome-hero">
                {/* Logo */}
                <div className="welcome-logo">
                    <img src="/logo.png" alt="FBAK Studio" className="logo-image" />
                </div>

                <div className="welcome-badge">
                    <span className="badge-icon">📸</span>
                    <span>FBAK STUDIO</span>
                </div>

                <h1 className="welcome-title">
                    Capture Your
                    <span className="title-highlight"> Best</span>
                    <span className="title-main"> Moment</span>
                </h1>

                <p className="welcome-subtitle">
                    Take fun photos with amazing frames, filters & stickers. No app needed!
                </p>

                {/* CTA Button */}
                <button className="btn btn-primary btn-lg start-btn" onClick={onStart}>
                    <span className="btn-icon-left">📷</span>
                    Start Photobooth
                </button>
            </div>

            {/* Features Section */}
            <div className="welcome-features">
                <h3 className="features-title">Everything you need</h3>
                <p className="features-subtitle">Fun features right in your browser</p>

                <div className="features-list">
                    <div className="feature-item">
                        <div className="feature-icon">
                            <span>👁️</span>
                        </div>
                        <div className="feature-content">
                            <h4>Live Preview</h4>
                            <p>See yourself before you snap</p>
                        </div>
                    </div>

                    <div className="feature-item">
                        <div className="feature-icon">
                            <span>🖼️</span>
                        </div>
                        <div className="feature-content">
                            <h4>Custom Frames</h4>
                            <p>Polaroid, neon, vintage & more</p>
                        </div>
                    </div>

                    <div className="feature-item">
                        <div className="feature-icon">
                            <span>🎨</span>
                        </div>
                        <div className="feature-content">
                            <h4>Fun Stickers</h4>
                            <p>500+ emoji & custom uploads</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="welcome-footer">
                <p>✨ Snap, Edit, Share! Have fun! 🎉</p>
            </div>
        </div>
    )
}

export default Welcome
