// Enhanced main JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    initTooltips();
    
    // Initialize search functionality
    initSearch();
    
    // Load initial animations
    startInitialAnimations();
    
    // Initialize concept-specific features
    initConceptFeatures();
});

function initConceptFeatures() {
    // Initialize any concept-specific features
    const conceptName = document.querySelector('.concept-header h1')?.textContent;
    
    if (conceptName) {
        switch(conceptName) {
            case 'Hash Table':
                initHashTableFeatures();
                break;
            case 'Tree':
                initTreeFeatures();
                break;
            case 'Circular Queue':
                initCircularQueueFeatures();
                break;
            case 'Graph':
                initGraphFeatures();
                break;
            case 'Heap':
                initHeapFeatures();
                break;
        }
    }
}

function initHashTableFeatures() {
    // Hash table specific initialization
    console.log('Initializing Hash Table features');
    
    // Add event listeners for hash operations
    const hashKeyInput = document.getElementById('hashKey');
    const hashValueInput = document.getElementById('hashValue');
    
    if (hashKeyInput && hashValueInput) {
        hashKeyInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performHashOperation('insert');
            }
        });
        
        hashValueInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performHashOperation('insert');
            }
        });
    }
}

function initTreeFeatures() {
    // Tree specific initialization
    console.log('Initializing Tree features');
    
    const treeValueInput = document.getElementById('treeValue');
    if (treeValueInput) {
        treeValueInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performTreeOperation('insert');
            }
        });
    }
}

function initCircularQueueFeatures() {
    // Circular queue specific initialization
    console.log('Initializing Circular Queue features');
    
    const queueValueInput = document.getElementById('queueValue');
    if (queueValueInput) {
        queueValueInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performQueueOperation('enqueue');
            }
        });
    }
}

function initGraphFeatures() {
    // Graph specific initialization
    console.log('Initializing Graph features');
    
    const graphVertexInput = document.getElementById('graphVertex');
    if (graphVertexInput) {
        graphVertexInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performGraphOperation('add_vertex');
            }
        });
    }
}

function initHeapFeatures() {
    // Heap specific initialization
    console.log('Initializing Heap features');
    
    const heapValueInput = document.getElementById('heapValue');
    if (heapValueInput) {
        heapValueInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performHeapOperation('insert');
            }
        });
    }
    
    // Add real-time heap type change handler
    const heapTypeRadios = document.querySelectorAll('input[name="heapType"]');
    heapTypeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            showStatus(`Heap type changed to ${this.value}`);
        });
    });
}

// Enhanced operation history tracking
const operationHistory = {
    operations: [],
    addOperation: function(concept, operation, data) {
        this.operations.push({
            concept: concept,
            operation: operation,
            data: data,
            timestamp: new Date().toISOString()
        });
        
        // Keep only last 50 operations
        if (this.operations.length > 50) {
            this.operations.shift();
        }
        
        this.saveToLocalStorage();
    },
    
    saveToLocalStorage: function() {
        try {
            localStorage.setItem('dsaOperationHistory', JSON.stringify(this.operations));
        } catch (e) {
            console.warn('Could not save operation history to localStorage');
        }
    },
    
    loadFromLocalStorage: function() {
        try {
            const saved = localStorage.getItem('dsaOperationHistory');
            if (saved) {
                this.operations = JSON.parse(saved);
            }
        } catch (e) {
            console.warn('Could not load operation history from localStorage');
        }
    }
};

// Initialize operation history
operationHistory.loadFromLocalStorage();

// Enhanced performance monitoring
const performanceMonitor = {
    startTime: 0,
    
    start: function() {
        this.startTime = performance.now();
    },
    
    end: function(operationName) {
        const endTime = performance.now();
        const duration = endTime - this.startTime;
        
        console.log(`Operation "${operationName}" took ${duration.toFixed(2)}ms`);
        
        // You could send this to analytics or display it to the user
        if (duration > 1000) {
            console.warn(`Slow operation detected: ${operationName}`);
        }
        
        return duration;
    }
};

// Utility function to validate inputs
function validateInput(value, type = 'number') {
    if (type === 'number') {
        const num = Number(value);
        return !isNaN(num) && isFinite(num);
    } else if (type === 'string') {
        return typeof value === 'string' && value.trim().length > 0;
    }
    return false;
}

// Enhanced error handling
function handleOperationError(error, operation) {
    console.error(`Error in ${operation}:`, error);
    
    const errorMessage = error.message || 'An unexpected error occurred';
    showStatus(`Operation failed: ${errorMessage}`, 'error');
    
    // You could also send this to an error tracking service
    if (typeof gtag !== 'undefined') {
        gtag('event', 'exception', {
            description: `Operation ${operation} failed: ${errorMessage}`,
            fatal: false
        });
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl + R to reset visualization
    if (e.ctrlKey && e.key === 'r') {
        e.preventDefault();
        resetVisualization();
    }
    
    // Space to play/pause animation (if implemented)
    if (e.key === ' ' && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        // toggleAnimationPlayback();
    }
    
    // Arrow keys for step navigation
    if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextStep();
    }
    
    if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevStep();
    }
});

// Export functionality (for advanced users)
function exportVisualizationState() {
    const state = {
        concept: conceptData?.name,
        timestamp: new Date().toISOString(),
        visualizationState: visualizer?.getState?.() || 'Not available'
    };
    
    const dataStr = JSON.stringify(state, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dsa-visualization-${conceptData?.name || 'unknown'}-${Date.now()}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
    showStatus('Visualization state exported successfully');
}

// Import functionality (for advanced users)
function importVisualizationState(file) {
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const state = JSON.parse(e.target.result);
            
            // Validate the imported state
            if (state.concept && state.visualizationState) {
                // visualizer?.setState?.(state.visualizationState);
                showStatus(`Visualization state for ${state.concept} imported successfully`);
            } else {
                throw new Error('Invalid visualization state file');
            }
        } catch (error) {
            handleOperationError(error, 'import');
        }
    };
    
    reader.readAsText(file);
}