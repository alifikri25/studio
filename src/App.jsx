import { useState } from 'react'
import Welcome from './components/Welcome'
import LayoutSelect from './components/LayoutSelect'
import FrameSelect from './components/FrameSelect'
import Camera from './components/Camera'
import PhotoEditor from './components/PhotoEditor'
import FinalResult from './components/FinalResult'
import './App.css'

// App Steps - NEW ORDER: Layout first, then Frame, then Camera
const STEPS = {
    WELCOME: 'welcome',
    LAYOUT_SELECT: 'layout_select',
    FRAME_SELECT: 'frame_select',
    CAMERA: 'camera',
    EDITOR: 'editor',
    RESULT: 'result'
}

function App() {
    const [currentStep, setCurrentStep] = useState(STEPS.WELCOME)
    const [selectedLayout, setSelectedLayout] = useState(null)
    const [selectedFrame, setSelectedFrame] = useState(null)
    const [capturedPhotos, setCapturedPhotos] = useState([])
    const [editedImage, setEditedImage] = useState(null)
    const [appliedFilters, setAppliedFilters] = useState({
        filter: 'original',
        brightness: 100,
        contrast: 100,
        saturation: 100
    })

    // Navigation handlers
    const goToLayoutSelect = () => setCurrentStep(STEPS.LAYOUT_SELECT)
    const goToFrameSelect = () => setCurrentStep(STEPS.FRAME_SELECT)
    const goToCamera = () => setCurrentStep(STEPS.CAMERA)
    const goToEditor = () => setCurrentStep(STEPS.EDITOR)
    const goToResult = () => setCurrentStep(STEPS.RESULT)
    const goToWelcome = () => {
        // Reset all state
        setCurrentStep(STEPS.WELCOME)
        setSelectedLayout(null)
        setSelectedFrame(null)
        setCapturedPhotos([])
        setEditedImage(null)
        setAppliedFilters({
            filter: 'original',
            brightness: 100,
            contrast: 100,
            saturation: 100
        })
    }

    // Handler for layout selection - NOW FIRST STEP
    const handleLayoutSelect = (layout) => {
        setSelectedLayout(layout)
        goToFrameSelect()
    }

    // Handler for frame selection - NOW SECOND STEP
    const handleFrameSelect = (frame) => {
        setSelectedFrame(frame)
        goToCamera()
    }

    // Handler for photo capture
    const handlePhotoCaptured = (photos) => {
        setCapturedPhotos(photos)
        goToEditor()
    }

    // Handler for editor completion
    const handleEditorComplete = (image, filters) => {
        setEditedImage(image)
        setAppliedFilters(filters)
        goToResult()
    }

    // Render current step
    const renderStep = () => {
        switch (currentStep) {
            case STEPS.WELCOME:
                return <Welcome onStart={goToLayoutSelect} />

            case STEPS.LAYOUT_SELECT:
                return (
                    <LayoutSelect
                        onSelect={handleLayoutSelect}
                        onBack={goToWelcome}
                    />
                )

            case STEPS.FRAME_SELECT:
                return (
                    <FrameSelect
                        layout={selectedLayout}
                        onSelect={handleFrameSelect}
                        onBack={() => setCurrentStep(STEPS.LAYOUT_SELECT)}
                    />
                )

            case STEPS.CAMERA:
                return (
                    <Camera
                        frame={selectedFrame}
                        layout={selectedLayout}
                        onCapture={handlePhotoCaptured}
                        onBack={() => setCurrentStep(STEPS.FRAME_SELECT)}
                    />
                )

            case STEPS.EDITOR:
                return (
                    <PhotoEditor
                        photos={capturedPhotos}
                        layout={selectedLayout}
                        frame={selectedFrame}
                        onComplete={handleEditorComplete}
                        onBack={goToCamera}
                    />
                )

            case STEPS.RESULT:
                return (
                    <FinalResult
                        image={editedImage}
                        filters={appliedFilters}
                        onNewPhoto={goToWelcome}
                        onBack={goToEditor}
                    />
                )

            default:
                return <Welcome onStart={goToLayoutSelect} />
        }
    }

    return (
        <div className="app">
            {renderStep()}
        </div>
    )
}

export default App
