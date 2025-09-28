// Advanced animation utilities

class AnimationManager {
    constructor() {
        this.animations = new Map();
        this.animationId = 0;
    }

    createAnimation(element, keyframes, options) {
        const animation = element.animate(keyframes, options);
        const id = this.animationId++;
        this.animations.set(id, animation);
        return id;
    }

    cancelAnimation(id) {
        const animation = this.animations.get(id);
        if (animation) {
            animation.cancel();
            this.animations.delete(id);
        }
    }

    pauseAnimation(id) {
        const animation = this.animations.get(id);
        if (animation) {
            animation.pause();
        }
    }

    resumeAnimation(id) {
        const animation = this.animations.get(id);
        if (animation) {
            animation.play();
        }
    }
}

// Global animation manager
const animationManager = new AnimationManager();

// Predefined animations for DSA concepts
const DSAAnimations = {
    // Stack animations
    stackPush: (element) => {
        return animationManager.createAnimation(element, [
            { transform: 'translateY(-100px)', opacity: 0 },
            { transform: 'translateY(0)', opacity: 1 }
        ], {
            duration: 500,
            easing: 'ease-out'
        });
    },

    stackPop: (element) => {
        return animationManager.createAnimation(element, [
            { transform: 'translateY(0)', opacity: 1 },
            { transform: 'translateY(-100px)', opacity: 0 }
        ], {
            duration: 500,
            easing: 'ease-out'
        });
    },

    // Queue animations
    queueEnqueue: (element) => {
        return animationManager.createAnimation(element, [
            { transform: 'translateX(100px)', opacity: 0 },
            { transform: 'translateX(0)', opacity: 1 }
        ], {
            duration: 500,
            easing: 'ease-out'
        });
    },

    queueDequeue: (element) => {
        return animationManager.createAnimation(element, [
            { transform: 'translateX(0)', opacity: 1 },
            { transform: 'translateX(-100px)', opacity: 0 }
        ], {
            duration: 500,
            easing: 'ease-out'
        });
    },

    // Linked List animations
    linkedListInsert: (element) => {
        return animationManager.createAnimation(element, [
            { transform: 'scale(0)', opacity: 0 },
            { transform: 'scale(1.2)', opacity: 1 },
            { transform: 'scale(1)', opacity: 1 }
        ], {
            duration: 600,
            easing: 'ease-out'
        });
    },

    // Sorting animations
    sortingCompare: (elements) => {
        const animations = [];
        elements.forEach(element => {
            const id = animationManager.createAnimation(element, [
                { backgroundColor: '#3498db' },
                { backgroundColor: '#e74c3c' },
                { backgroundColor: '#3498db' }
            ], {
                duration: 1000,
                easing: 'ease-in-out'
            });
            animations.push(id);
        });
        return animations;
    },

    sortingSwap: (element1, element2) => {
        const rect1 = element1.getBoundingClientRect();
        const rect2 = element2.getBoundingClientRect();
        
        const deltaX = rect2.left - rect1.left;
        const deltaY = rect2.top - rect1.top;

        const animation1 = animationManager.createAnimation(element1, [
            { transform: 'translate(0, 0)' },
            { transform: `translate(${deltaX}px, ${deltaY}px)` }
        ], {
            duration: 500,
            easing: 'ease-in-out'
        });

        const animation2 = animationManager.createAnimation(element2, [
            { transform: 'translate(0, 0)' },
            { transform: `translate(${-deltaX}px, ${-deltaY}px)` }
        ], {
            duration: 500,
            easing: 'ease-in-out'
        });

        return [animation1, animation2];
    },

    // Hash Table animations
    hashTableInsert: (element) => {
        return animationManager.createAnimation(element, [
            { transform: 'scale(0)', opacity: 0 },
            { transform: 'scale(1.2)', opacity: 1 },
            { transform: 'scale(1)', opacity: 1 }
        ], {
            duration: 600,
            easing: 'ease-out'
        });
    },

    hashTableSearch: (element) => {
        return animationManager.createAnimation(element, [
            { backgroundColor: '#3498db' },
            { backgroundColor: '#e74c3c', transform: 'scale(1.1)' },
            { backgroundColor: '#3498db', transform: 'scale(1)' }
        ], {
            duration: 800,
            easing: 'ease-in-out'
        });
    },

    // Tree animations
    treeTraverse: (element) => {
        return animationManager.createAnimation(element, [
            { backgroundColor: '#9b59b6' },
            { backgroundColor: '#e74c3c', transform: 'scale(1.3)' },
            { backgroundColor: '#9b59b6', transform: 'scale(1)' }
        ], {
            duration: 1000,
            easing: 'ease-in-out'
        });
    },

    treeInsert: (element) => {
        return animationManager.createAnimation(element, [
            { transform: 'scale(0)', opacity: 0 },
            { transform: 'scale(1.2)', opacity: 1 },
            { transform: 'scale(1)', opacity: 1 }
        ], {
            duration: 700,
            easing: 'ease-out'
        });
    },

    // Circular Queue animations
    circularQueueRotate: (element) => {
        return animationManager.createAnimation(element, [
            { transform: 'rotate(0deg)' },
            { transform: 'rotate(360deg)' }
        ], {
            duration: 2000,
            easing: 'linear',
            iterations: Infinity
        });
    },

    circularEnqueue: (element) => {
        return animationManager.createAnimation(element, [
            { transform: 'scale(0)', opacity: 0 },
            { transform: 'scale(1.1)', opacity: 1 },
            { transform: 'scale(1)', opacity: 1 }
        ], {
            duration: 500,
            easing: 'ease-out'
        });
    },

    circularDequeue: (element) => {
        return animationManager.createAnimation(element, [
            { transform: 'scale(1)', opacity: 1 },
            { transform: 'scale(0)', opacity: 0 }
        ], {
            duration: 500,
            easing: 'ease-in'
        });
    },

    // Graph animations
    graphBFS: (element) => {
        return animationManager.createAnimation(element, [
            { backgroundColor: '#3498db', transform: 'scale(1)' },
            { backgroundColor: '#e74c3c', transform: 'scale(1.5)' },
            { backgroundColor: '#3498db', transform: 'scale(1)' }
        ], {
            duration: 1000,
            easing: 'ease-in-out'
        });
    },

    graphAddVertex: (element) => {
        return animationManager.createAnimation(element, [
            { transform: 'scale(0)', opacity: 0 },
            { transform: 'scale(1.3)', opacity: 1 },
            { transform: 'scale(1)', opacity: 1 }
        ], {
            duration: 600,
            easing: 'ease-out'
        });
    },

    graphAddEdge: (element) => {
        return animationManager.createAnimation(element, [
            { width: '0px', opacity: 0 },
            { width: element.style.width, opacity: 1 }
        ], {
            duration: 800,
            easing: 'ease-out'
        });
    },

    // Heap animations
    heapBubble: (element) => {
        return animationManager.createAnimation(element, [
            { transform: 'translateY(0)' },
            { transform: 'translateY(-10px)' },
            { transform: 'translateY(0)' }
        ], {
            duration: 500,
            easing: 'ease-in-out',
            iterations: 2
        });
    },

    heapSwap: (element1, element2) => {
        const animation1 = animationManager.createAnimation(element1, [
            { transform: 'translateY(0)' },
            { transform: 'translateY(-20px)' },
            { transform: 'translateY(0)' }
        ], {
            duration: 600,
            easing: 'ease-in-out'
        });

        const animation2 = animationManager.createAnimation(element2, [
            { transform: 'translateY(0)' },
            { transform: 'translateY(20px)' },
            { transform: 'translateY(0)' }
        ], {
            duration: 600,
            easing: 'ease-in-out'
        });

        return [animation1, animation2];
    },

    heapInsert: (element) => {
        return animationManager.createAnimation(element, [
            { transform: 'scale(0)', opacity: 0 },
            { transform: 'scale(1.2)', opacity: 1 },
            { transform: 'scale(1)', opacity: 1 }
        ], {
            duration: 600,
            easing: 'ease-out'
        });
    }
};

// Utility function to create smooth transitions
function smoothTransition(element, properties, duration = 300) {
    element.style.transition = `all ${duration}ms ease-in-out`;
    
    Object.keys(properties).forEach(property => {
        element.style[property] = properties[property];
    });
    
    // Remove transition after completion
    setTimeout(() => {
        element.style.transition = '';
    }, duration);
}

// Enhanced animation functions for complex operations
function animateHashTableOperation(bucket, keyValuePair, operation) {
    if (operation === 'insert') {
        DSAAnimations.hashTableInsert(keyValuePair);
    } else if (operation === 'search') {
        DSAAnimations.hashTableSearch(keyValuePair);
        DSAAnimations.hashTableSearch(bucket);
    }
}

function animateTreeTraversal(nodes, traversalOrder) {
    traversalOrder.forEach((nodeIndex, stepIndex) => {
        setTimeout(() => {
            if (nodes[nodeIndex]) {
                DSAAnimations.treeTraverse(nodes[nodeIndex]);
            }
        }, stepIndex * 1200);
    });
}

function animateCircularQueueOperation(slots, frontIndex, rearIndex, operation) {
    if (operation === 'enqueue') {
        if (slots[rearIndex]) {
            DSAAnimations.circularEnqueue(slots[rearIndex]);
        }
    } else if (operation === 'dequeue') {
        if (slots[frontIndex]) {
            DSAAnimations.circularDequeue(slots[frontIndex]);
        }
    }
}

function animateGraphBFS(vertices, traversalOrder) {
    traversalOrder.forEach((vertexIndex, stepIndex) => {
        setTimeout(() => {
            if (vertices[vertexIndex]) {
                DSAAnimations.graphBFS(vertices[vertexIndex]);
            }
        }, stepIndex * 1000);
    });
}

function animateHeapOperation(nodes, operation, indices = []) {
    if (operation === 'insert') {
        if (nodes[nodes.length - 1]) {
            DSAAnimations.heapInsert(nodes[nodes.length - 1]);
        }
    } else if (operation === 'swap' && indices.length === 2) {
        const [i, j] = indices;
        if (nodes[i] && nodes[j]) {
            DSAAnimations.heapSwap(nodes[i], nodes[j]);
        }
    } else if (operation === 'bubble') {
        indices.forEach(index => {
            if (nodes[index]) {
                DSAAnimations.heapBubble(nodes[index]);
            }
        });
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        AnimationManager, 
        DSAAnimations, 
        smoothTransition,
        animateHashTableOperation,
        animateTreeTraversal,
        animateCircularQueueOperation,
        animateGraphBFS,
        animateHeapOperation
    };
}