// DSA Visualization Engine

class DSAVisualizer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.currentVisualization = null;
        this.stepIndex = 0;
        this.steps = [];
    }

    visualizeOperation(operationData) {
        this.clearCanvas();
        this.stepIndex = 0;
        this.steps = this.generateSteps(operationData);
        
        const visualizationType = operationData.visualization_data.type;
        
        switch (visualizationType) {
            case 'stack':
                this.visualizeStack(operationData);
                break;
            case 'queue':
                this.visualizeQueue(operationData);
                break;
            case 'linked_list':
                this.visualizeLinkedList(operationData);
                break;
            case 'sorting':
                this.visualizeSorting(operationData);
                break;
            case 'hash_table':
                this.visualizeHashTable(operationData);
                break;
            case 'tree':
                this.visualizeTree(operationData);
                break;
            case 'circular_queue':
                this.visualizeCircularQueue(operationData);
                break;
            case 'graph':
                this.visualizeGraph(operationData);
                break;
            case 'heap':
                this.visualizeHeap(operationData);
                break;    
            default:
                console.error('Unknown visualization type:', visualizationType);
        }
    }

    generateSteps(operationData) {
        // Generate steps for the animation
        const steps = [];
        const vizData = operationData.visualization_data;
        
        switch (vizData.type) {
            case 'stack':
                steps.push({
                    type: 'initial',
                    elements: vizData.elements
                });
                steps.push({
                    type: 'operation',
                    operation: vizData.operation,
                    value: vizData.value
                });
                steps.push({
                    type: 'result',
                    elements: vizData.result
                });
                break;
            // Add other data structure steps...
        }
        
        return steps;
    }

    visualizeStack(operationData) {
        const vizData = operationData.visualization_data;
        
        // Create stack container
        const stackContainer = document.createElement('div');
        stackContainer.className = 'stack-container';
        stackContainer.style.display = 'flex';
        stackContainer.style.flexDirection = 'column-reverse';
        stackContainer.style.alignItems = 'center';
        stackContainer.style.gap = '5px';
        
        // Create stack elements
        vizData.elements.forEach((element, index) => {
            const stackElement = document.createElement('div');
            stackElement.className = 'stack-element';
            stackElement.textContent = element;
            stackElement.style.height = '40px';
            stackContainer.appendChild(stackElement);
        });
        
        this.canvas.appendChild(stackContainer);
        
        // Animate based on operation
        setTimeout(() => {
            this.animateStackOperation(vizData);
        }, 500);
    }

    animateStackOperation(vizData) {
        const stackElements = this.canvas.querySelectorAll('.stack-element');
        
        if (vizData.operation === 'push') {
            // Create new element for push
            const newElement = document.createElement('div');
            newElement.className = 'stack-element push-animation';
            newElement.textContent = vizData.value;
            newElement.style.height = '40px';
            newElement.style.opacity = '0';
            
            this.canvas.querySelector('.stack-container').appendChild(newElement);
            
            // Trigger animation
            setTimeout(() => {
                newElement.style.opacity = '1';
            }, 100);
            
        } else if (vizData.operation === 'pop') {
            // Animate pop
            const lastElement = stackElements[stackElements.length - 1];
            if (lastElement) {
                lastElement.classList.add('pop-animation');
                
                setTimeout(() => {
                    lastElement.remove();
                }, 500);
            }
        }
    }

    visualizeQueue(operationData) {
        const vizData = operationData.visualization_data;
        
        // Create queue container
        const queueContainer = document.createElement('div');
        queueContainer.className = 'queue-container';
        queueContainer.style.display = 'flex';
        queueContainer.style.alignItems = 'center';
        queueContainer.style.gap = '5px';
        
        // Create queue elements
        vizData.elements.forEach((element, index) => {
            const queueElement = document.createElement('div');
            queueElement.className = 'queue-element';
            queueElement.textContent = element;
            queueElement.style.height = '60px';
            queueContainer.appendChild(queueElement);
        });
        
        this.canvas.appendChild(queueContainer);
        
        // Animate based on operation
        setTimeout(() => {
            this.animateQueueOperation(vizData);
        }, 500);
    }

    animateQueueOperation(vizData) {
        const queueElements = this.canvas.querySelectorAll('.queue-element');
        
        if (vizData.operation === 'enqueue') {
            // Create new element for enqueue
            const newElement = document.createElement('div');
            newElement.className = 'queue-element enqueue-animation';
            newElement.textContent = vizData.value;
            newElement.style.height = '60px';
            newElement.style.opacity = '0';
            
            this.canvas.querySelector('.queue-container').appendChild(newElement);
            
            // Trigger animation
            setTimeout(() => {
                newElement.style.opacity = '1';
            }, 100);
            
        } else if (vizData.operation === 'dequeue') {
            // Animate dequeue
            const firstElement = queueElements[0];
            if (firstElement) {
                firstElement.classList.add('dequeue-animation');
                
                setTimeout(() => {
                    firstElement.remove();
                }, 500);
            }
        }
    }

    visualizeLinkedList(operationData) {
        const vizData = operationData.visualization_data;
        
        // Create linked list container
        const listContainer = document.createElement('div');
        listContainer.className = 'linked-list-container';
        
        // Create nodes
        vizData.elements.forEach((element, index) => {
            const node = document.createElement('div');
            node.className = 'node';
            node.textContent = element;
            listContainer.appendChild(node);
        });
        
        this.canvas.appendChild(listContainer);
        
        // Animate based on operation
        setTimeout(() => {
            this.animateLinkedListOperation(vizData);
        }, 500);
    }

    animateLinkedListOperation(vizData) {
        if (vizData.operation === 'insert_start') {
            // Create new node for insertion at start
            const newNode = document.createElement('div');
            newNode.className = 'node new-node';
            newNode.textContent = vizData.value;
            newNode.style.opacity = '0';
            
            const listContainer = this.canvas.querySelector('.linked-list-container');
            listContainer.insertBefore(newNode, listContainer.firstChild);
            
            // Trigger animation
            setTimeout(() => {
                newNode.style.opacity = '1';
            }, 100);
        }
    }

    visualizeSorting(operationData) {
        const vizData = operationData.visualization_data;
        
        // Create sorting container
        const sortingContainer = document.createElement('div');
        sortingContainer.className = 'sorting-container';
        
        // Create bars
        vizData.elements.forEach((element, index) => {
            const bar = document.createElement('div');
            bar.className = 'sorting-bar';
            bar.style.height = `${element * 2}px`;
            bar.setAttribute('data-value', element);
            sortingContainer.appendChild(bar);
        });
        
        this.canvas.appendChild(sortingContainer);
        
        // Animate based on algorithm
        setTimeout(() => {
            this.animateSortingOperation(vizData);
        }, 500);
    }

    animateSortingOperation(vizData) {
        const bars = this.canvas.querySelectorAll('.sorting-bar');
        
        if (vizData.algorithm === 'bubble_sort') {
            // Highlight comparing elements
            if (vizData.comparison) {
                const [i, j] = vizData.comparison;
                if (bars[i]) bars[i].classList.add('comparing');
                if (bars[j]) bars[j].classList.add('comparing');
                
                // Show swap if needed
                if (vizData.swapped) {
                    setTimeout(() => {
                        bars[i].classList.add('swapping');
                        bars[j].classList.add('swapping');
                        
                        // Swap heights
                        setTimeout(() => {
                            const tempHeight = bars[i].style.height;
                            bars[i].style.height = bars[j].style.height;
                            bars[j].style.height = tempHeight;
                            
                            // Remove animation classes
                            setTimeout(() => {
                                bars[i].classList.remove('comparing', 'swapping');
                                bars[j].classList.remove('comparing', 'swapping');
                            }, 300);
                        }, 300);
                    }, 1000);
                } else {
                    // Remove comparison highlight
                    setTimeout(() => {
                        bars[i].classList.remove('comparing');
                        bars[j].classList.remove('comparing');
                    }, 1000);
                }
            }
        }
    }

    // Hash Table Visualization
    visualizeHashTable(operationData) {
        const vizData = operationData.visualization_data;
        
        const hashContainer = document.createElement('div');
        hashContainer.className = 'hash-table-container';
        hashContainer.innerHTML = '<h4>Hash Table Visualization</h4>';
        
        // Create hash function display
        const hashFunctionDiv = document.createElement('div');
        hashFunctionDiv.className = 'hash-function';
        hashFunctionDiv.innerHTML = `<strong>Hash Function:</strong> ${vizData.hash_function}`;
        hashContainer.appendChild(hashFunctionDiv);
        
        // Create buckets container
        const bucketsContainer = document.createElement('div');
        bucketsContainer.className = 'buckets-container';
        
        // Create buckets
        for (let i = 0; i < vizData.buckets; i++) {
            const bucketDiv = document.createElement('div');
            bucketDiv.className = 'bucket';
            bucketDiv.innerHTML = `<div class="bucket-header">Bucket ${i}</div>`;
            
            const chainDiv = document.createElement('div');
            chainDiv.className = 'bucket-chain';
            
            // Add existing key-value pairs to this bucket
            vizData.pairs.forEach(pair => {
                const hashIndex = this.simpleHash(pair[0], vizData.buckets);
                if (hashIndex === i) {
                    const kvPair = document.createElement('div');
                    kvPair.className = 'key-value-pair';
                    kvPair.innerHTML = `<span class="key">${pair[0]}</span>: <span class="value">${pair[1]}</span>`;
                    chainDiv.appendChild(kvPair);
                }
            });
            
            bucketDiv.appendChild(chainDiv);
            bucketsContainer.appendChild(bucketDiv);
        }
        
        hashContainer.appendChild(bucketsContainer);
        this.canvas.appendChild(hashContainer);
        
        setTimeout(() => {
            this.animateHashTableOperation(vizData);
        }, 500);
    }

    animateHashTableOperation(vizData) {
        const buckets = this.canvas.querySelectorAll('.bucket');
        
        if (vizData.operation === 'insert') {
            const hashIndex = this.simpleHash(vizData.key, vizData.buckets);
            const targetBucket = buckets[hashIndex];
            
            if (targetBucket) {
                const chainContainer = targetBucket.querySelector('.bucket-chain');
                const newPair = document.createElement('div');
                newPair.className = 'key-value-pair new-entry';
                newPair.innerHTML = `<span class="key">${vizData.key}</span>: <span class="value">${vizData.value}</span>`;
                chainContainer.appendChild(newPair);
                
                // Highlight the new entry
                setTimeout(() => {
                    newPair.classList.add('highlight');
                }, 100);
            }
        } else if (vizData.operation === 'search') {
            const hashIndex = this.simpleHash(vizData.key, vizData.buckets);
            const targetBucket = buckets[hashIndex];
            
            if (targetBucket) {
                // Highlight the bucket
                targetBucket.classList.add('searching');
                
                const pairs = targetBucket.querySelectorAll('.key-value-pair');
                pairs.forEach(pair => {
                    const keyElement = pair.querySelector('.key');
                    if (keyElement && keyElement.textContent === vizData.key) {
                        pair.classList.add('found');
                    }
                });
            }
        } else if (vizData.operation === 'delete') {
            const hashIndex = this.simpleHash(vizData.key, vizData.buckets);
            const targetBucket = buckets[hashIndex];
            
            if (targetBucket) {
                const pairs = targetBucket.querySelectorAll('.key-value-pair');
                pairs.forEach(pair => {
                    const keyElement = pair.querySelector('.key');
                    if (keyElement && keyElement.textContent === vizData.key) {
                        pair.classList.add('deleting');
                        setTimeout(() => {
                            pair.remove();
                        }, 1000);
                    }
                });
            }
        }
    }

    simpleHash(key, size) {
        let hash = 0;
        for (let i = 0; i < key.length; i++) {
            hash += key.charCodeAt(i);
        }
        return hash % size;
    }

    // Tree Visualization
    visualizeTree(operationData) {
        const vizData = operationData.visualization_data;
        
        const treeContainer = document.createElement('div');
        treeContainer.className = 'tree-visualization';
        treeContainer.innerHTML = '<h4>Binary Search Tree</h4>';
        
        const treeCanvas = document.createElement('div');
        treeCanvas.className = 'tree-canvas';
        
        // Build and render the tree
        const treeRoot = this.buildTreeFromArray(vizData.nodes);
        this.renderTree(treeRoot, treeCanvas, 400, 50, 200, 80);
        
        treeContainer.appendChild(treeCanvas);
        this.canvas.appendChild(treeContainer);
        
        setTimeout(() => {
            this.animateTreeOperation(vizData, treeRoot);
        }, 500);
    }

    buildTreeFromArray(nodes) {
        if (nodes.length === 0) return null;
        
        const root = { value: nodes[0], left: null, right: null, x: 0, y: 0 };
        
        for (let i = 1; i < nodes.length; i++) {
            this.insertIntoBST(root, nodes[i]);
        }
        
        return root;
    }

    insertIntoBST(node, value) {
        if (value < node.value) {
            if (node.left === null) {
                node.left = { value: value, left: null, right: null, x: 0, y: 0 };
            } else {
                this.insertIntoBST(node.left, value);
            }
        } else {
            if (node.right === null) {
                node.right = { value: value, left: null, right: null, x: 0, y: 0 };
            } else {
                this.insertIntoBST(node.right, value);
            }
        }
    }

    renderTree(node, container, x, y, xOffset, yOffset) {
        if (!node) return;
        
        node.x = x;
        node.y = y;
        
        const nodeElement = document.createElement('div');
        nodeElement.className = 'tree-node';
        nodeElement.textContent = node.value;
        nodeElement.style.left = `${x}px`;
        nodeElement.style.top = `${y}px`;
        container.appendChild(nodeElement);
        
        if (node.left) {
            this.renderTree(node.left, container, x - xOffset, y + yOffset, xOffset / 1.8, yOffset);
            
            // Draw line to left child
            const line = document.createElement('div');
            line.className = 'tree-connector left';
            line.style.left = `${x - 15}px`;
            line.style.top = `${y + 25}px`;
            line.style.width = `${xOffset - 30}px`;
            line.style.transform = `rotate(-30deg)`;
            container.appendChild(line);
        }
        
        if (node.right) {
            this.renderTree(node.right, container, x + xOffset, y + yOffset, xOffset / 1.8, yOffset);
            
            // Draw line to right child
            const line = document.createElement('div');
            line.className = 'tree-connector right';
            line.style.left = `${x + 15}px`;
            line.style.top = `${y + 25}px`;
            line.style.width = `${xOffset - 30}px`;
            line.style.transform = `rotate(30deg)`;
            container.appendChild(line);
        }
    }

    animateTreeOperation(vizData, treeRoot) {
        const nodes = this.canvas.querySelectorAll('.tree-node');
        
        if (vizData.operation === 'insert') {
            // Find insertion point and animate
            this.animateTreeInsertion(treeRoot, vizData.value, nodes);
        } else if (vizData.operation === 'search') {
            this.animateTreeSearch(treeRoot, vizData.value, nodes);
        } else if (vizData.operation === 'traverse') {
            this.animateTreeTraversal(treeRoot, vizData.traversal_type, nodes);
        }
    }

    animateTreeInsertion(root, value, nodeElements) {
        let current = root;
        const path = [];
        
        while (current) {
            path.push(current.value);
            if (value < current.value) {
                current = current.left;
            } else if (value > current.value) {
                current = current.right;
            } else {
                break;
            }
        }
        
        // Highlight the path
        this.highlightTreePath(path, nodeElements, () => {
            // Add new node animation
            const newNode = document.createElement('div');
            newNode.className = 'tree-node new-node';
            newNode.textContent = value;
            newNode.style.left = '500px';
            newNode.style.top = '300px';
            this.canvas.querySelector('.tree-canvas').appendChild(newNode);
            
            setTimeout(() => {
                newNode.classList.add('visible');
            }, 100);
        });
    }

    animateTreeSearch(root, value, nodeElements) {
        let current = root;
        const path = [];
        
        while (current) {
            path.push(current.value);
            if (value === current.value) {
                break;
            } else if (value < current.value) {
                current = current.left;
            } else {
                current = current.right;
            }
        }
        
        this.highlightTreePath(path, nodeElements);
    }

    animateTreeTraversal(root, traversalType, nodeElements) {
        let traversalOrder = [];
        
        switch (traversalType) {
            case 'inorder':
                this.inorderTraversal(root, traversalOrder);
                break;
            case 'preorder':
                this.preorderTraversal(root, traversalOrder);
                break;
            case 'postorder':
                this.postorderTraversal(root, traversalOrder);
                break;
        }
        
        this.highlightTreePath(traversalOrder, nodeElements);
    }

    inorderTraversal(node, result) {
        if (!node) return;
        this.inorderTraversal(node.left, result);
        result.push(node.value);
        this.inorderTraversal(node.right, result);
    }

    preorderTraversal(node, result) {
        if (!node) return;
        result.push(node.value);
        this.preorderTraversal(node.left, result);
        this.preorderTraversal(node.right, result);
    }

    postorderTraversal(node, result) {
        if (!node) return;
        this.postorderTraversal(node.left, result);
        this.postorderTraversal(node.right, result);
        result.push(node.value);
    }

    // Circular Queue Visualization
    visualizeCircularQueue(operationData) {
        const vizData = operationData.visualization_data;
        
        const queueContainer = document.createElement('div');
        queueContainer.className = 'circular-queue-container';
        queueContainer.innerHTML = '<h4>Circular Queue</h4>';
        
        const circularDisplay = document.createElement('div');
        circularDisplay.className = 'circular-display';
        
        const centerX = 200, centerY = 200, radius = 120;
        const slots = vizData.size;
        
        // Create circular slots
        for (let i = 0; i < slots; i++) {
            const angle = (2 * Math.PI * i) / slots - Math.PI / 2;
            const x = centerX + radius * Math.cos(angle);
            const y = centerY + radius * Math.sin(angle);
            
            const slot = document.createElement('div');
            slot.className = 'queue-slot';
            slot.textContent = vizData.elements[i] || '';
            slot.style.left = `${x - 25}px`;
            slot.style.top = `${y - 25}px`;
            
            if (vizData.elements[i]) {
                slot.classList.add('filled');
            }
            if (i === vizData.front) {
                slot.classList.add('front');
            }
            if (i === vizData.rear) {
                slot.classList.add('rear');
            }
            
            circularDisplay.appendChild(slot);
        }
        
        // Add pointers
        const frontPointer = this.createQueuePointer('Front', vizData.front, slots, centerX, centerY, radius, -40);
        const rearPointer = this.createQueuePointer('Rear', vizData.rear, slots, centerX, centerY, radius, 40);
        
        circularDisplay.appendChild(frontPointer);
        circularDisplay.appendChild(rearPointer);
        
        queueContainer.appendChild(circularDisplay);
        this.canvas.appendChild(queueContainer);
        
        setTimeout(() => {
            this.animateCircularQueueOperation(vizData);
        }, 500);
    }

    createQueuePointer(label, index, totalSlots, centerX, centerY, radius, offset) {
        const angle = (2 * Math.PI * index) / totalSlots - Math.PI / 2;
        const x = centerX + (radius + 40) * Math.cos(angle);
        const y = centerY + (radius + 40) * Math.sin(angle) + offset;
        
        const pointer = document.createElement('div');
        pointer.className = 'queue-pointer';
        pointer.textContent = label;
        pointer.style.left = `${x - 25}px`;
        pointer.style.top = `${y - 15}px`;
        
        return pointer;
    }

    animateCircularQueueOperation(vizData) {
        const slots = this.canvas.querySelectorAll('.queue-slot');
        
        if (vizData.operation === 'enqueue') {
            const newRear = vizData.new_rear;
            if (slots[newRear]) {
                slots[newRear].textContent = vizData.value;
                slots[newRear].classList.add('filled', 'enqueuing');
                
                // Update rear pointer
                const oldRear = vizData.rear;
                if (slots[oldRear]) {
                    slots[oldRear].classList.remove('rear');
                }
                slots[newRear].classList.add('rear');
            }
        } else if (vizData.operation === 'dequeue') {
            const oldFront = vizData.front;
            if (slots[oldFront]) {
                slots[oldFront].classList.add('dequeuing');
                setTimeout(() => {
                    slots[oldFront].textContent = '';
                    slots[oldFront].classList.remove('filled', 'front');
                    
                    // Update front pointer
                    const newFront = vizData.new_front;
                    if (slots[newFront]) {
                        slots[newFront].classList.add('front');
                    }
                }, 800);
            }
        } else if (vizData.operation === 'peek') {
            const frontIndex = vizData.front;
            if (slots[frontIndex]) {
                slots[frontIndex].classList.add('peeking');
                setTimeout(() => {
                    slots[frontIndex].classList.remove('peeking');
                }, 1500);
            }
        }
    }

    // Graph Visualization
    visualizeGraph(operationData) {
        const vizData = operationData.visualization_data;
        
        const graphContainer = document.createElement('div');
        graphContainer.className = 'graph-visualization';
        graphContainer.innerHTML = `<h4>${vizData.graph_type.charAt(0).toUpperCase() + vizData.graph_type.slice(1)} Graph</h4>`;
        
        const graphCanvas = document.createElement('div');
        graphCanvas.className = 'graph-canvas';
        
        // Position vertices in a circle
        const centerX = 250, centerY = 200, radius = 150;
        const vertices = vizData.vertices;
        
        // Create vertices
        vertices.forEach((vertex, index) => {
            const angle = (2 * Math.PI * index) / vertices.length;
            const x = centerX + radius * Math.cos(angle);
            const y = centerY + radius * Math.sin(angle);
            
            const vertexElement = document.createElement('div');
            vertexElement.className = 'graph-vertex';
            vertexElement.textContent = vertex;
            vertexElement.style.left = `${x - 20}px`;
            vertexElement.style.top = `${y - 20}px`;
            vertexElement.setAttribute('data-vertex', vertex);
            graphCanvas.appendChild(vertexElement);
        });
        
        // Create edges
        vizData.edges.forEach(edge => {
            this.drawGraphEdge(edge[0], edge[1], vertices, graphCanvas, centerX, centerY, radius);
        });
        
        graphContainer.appendChild(graphCanvas);
        this.canvas.appendChild(graphContainer);
        
        setTimeout(() => {
            this.animateGraphOperation(vizData, graphCanvas);
        }, 500);
    }

    drawGraphEdge(v1, v2, vertices, container, centerX, centerY, radius) {
        const index1 = vertices.indexOf(v1);
        const index2 = vertices.indexOf(v2);
        
        if (index1 === -1 || index2 === -1) return;
        
        const angle1 = (2 * Math.PI * index1) / vertices.length;
        const angle2 = (2 * Math.PI * index2) / vertices.length;
        
        const x1 = centerX + radius * Math.cos(angle1);
        const y1 = centerY + radius * Math.sin(angle1);
        const x2 = centerX + radius * Math.cos(angle2);
        const y2 = centerY + radius * Math.sin(angle2);
        
        const edge = document.createElement('div');
        edge.className = 'graph-edge';
        edge.setAttribute('data-edge', `${v1}-${v2}`);
        
        const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
        const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
        
        edge.style.width = `${length}px`;
        edge.style.left = `${x1}px`;
        edge.style.top = `${y1}px`;
        edge.style.transform = `rotate(${angle}deg)`;
        
        container.appendChild(edge);
    }

    animateGraphOperation(vizData, graphCanvas) {
        if (vizData.operation === 'add_vertex') {
            this.animateAddVertex(vizData.vertex, graphCanvas);
        } else if (vizData.operation === 'add_edge') {
            this.animateAddEdge(vizData.edge, graphCanvas);
        } else if (vizData.operation === 'bfs') {
            this.animateBFSTraversal(vizData.start, vizData.result, graphCanvas);
        }
    }

    animateAddVertex(vertex, graphCanvas) {
        const vertices = graphCanvas.querySelectorAll('.graph-vertex');
        const newAngle = (2 * Math.PI * vertices.length) / (vertices.length + 1);
        const centerX = 250, centerY = 200, radius = 150;
        
        const x = centerX + radius * Math.cos(newAngle);
        const y = centerY + radius * Math.sin(newAngle);
        
        const newVertex = document.createElement('div');
        newVertex.className = 'graph-vertex new-vertex';
        newVertex.textContent = vertex;
        newVertex.style.left = `${x - 20}px`;
        newVertex.style.top = `${y - 20}px`;
        graphCanvas.appendChild(newVertex);
    }

    animateAddEdge(edge, graphCanvas) {
        const [v1, v2] = edge;
        const vertices = Array.from(graphCanvas.querySelectorAll('.graph-vertex')).map(v => v.getAttribute('data-vertex'));
        const centerX = 250, centerY = 200, radius = 150;
        
        this.drawGraphEdge(v1, v2, vertices, graphCanvas, centerX, centerY, radius);
        
        const newEdge = graphCanvas.querySelector('.graph-edge:last-child');
        if (newEdge) {
            newEdge.classList.add('new-edge');
        }
    }

    animateBFSTraversal(start, result, graphCanvas) {
        result.forEach((vertex, index) => {
            setTimeout(() => {
                const vertexElement = graphCanvas.querySelector(`[data-vertex="${vertex}"]`);
                if (vertexElement) {
                    vertexElement.classList.add('highlight');
                    setTimeout(() => {
                        vertexElement.classList.remove('highlight');
                    }, 800);
                }
            }, index * 1000);
        });
    }

    // Heap Visualization
    visualizeHeap(operationData) {
        const vizData = operationData.visualization_data;
        
        const heapContainer = document.createElement('div');
        heapContainer.className = 'heap-visualization';
        heapContainer.innerHTML = `<h4>${vizData.heap_type === 'max_heap' ? 'Max Heap' : 'Min Heap'}</h4>`;
        
        const heapCanvas = document.createElement('div');
        heapCanvas.className = 'heap-canvas';
        
        // Create heap levels
        const levels = this.calculateHeapLevels(vizData.elements.length);
        
        for (let level = 0; level < levels; level++) {
            const levelStart = Math.pow(2, level) - 1;
            const levelEnd = Math.min(Math.pow(2, level + 1) - 1, vizData.elements.length);
            
            const levelContainer = document.createElement('div');
            levelContainer.className = 'heap-level';
            
            for (let i = levelStart; i < levelEnd; i++) {
                const node = document.createElement('div');
                node.className = 'heap-node';
                node.textContent = vizData.elements[i];
                node.setAttribute('data-index', i);
                levelContainer.appendChild(node);
            }
            
            heapCanvas.appendChild(levelContainer);
        }
        
        heapContainer.appendChild(heapCanvas);
        this.canvas.appendChild(heapContainer);
        
        setTimeout(() => {
            this.animateHeapOperation(vizData);
        }, 500);
    }

    calculateHeapLevels(size) {
        return Math.floor(Math.log2(size)) + 1;
    }

    animateHeapOperation(vizData) {
        const nodes = this.canvas.querySelectorAll('.heap-node');
        
        if (vizData.operation === 'insert') {
            this.animateHeapInsertion(vizData.value, nodes);
        } else if (vizData.operation === 'extract_max') {
            this.animateHeapExtraction(nodes);
        } else if (vizData.operation === 'peek') {
            this.animateHeapPeek(nodes);
        }
    }

    animateHeapInsertion(value, nodes) {
        // Add new node
        const lastLevel = this.canvas.querySelector('.heap-level:last-child');
        const newNode = document.createElement('div');
        newNode.className = 'heap-node new-node';
        newNode.textContent = value;
        lastLevel.appendChild(newNode);
        
        // Animate bubble up
        setTimeout(() => {
            newNode.classList.add('bubbling-up');
        }, 300);
    }

    animateHeapExtraction(nodes) {
        if (nodes[0]) {
            nodes[0].classList.add('highlight');
            
            setTimeout(() => {
                nodes[0].classList.remove('highlight');
                nodes[0].classList.add('extracting');
                
                setTimeout(() => {
                    // Remove root and move last element to root
                    if (nodes[0] && nodes[nodes.length - 1]) {
                        nodes[0].textContent = nodes[nodes.length - 1].textContent;
                        nodes[nodes.length - 1].remove();
                    }
                }, 500);
            }, 1000);
        }
    }

    animateHeapPeek(nodes) {
        if (nodes[0]) {
            nodes[0].classList.add('peeking');
            setTimeout(() => {
                nodes[0].classList.remove('peeking');
            }, 1500);
        }
    }

    // Utility function for tree highlighting
    highlightTreePath(path, nodeElements, callback) {
        let index = 0;
        
        function highlightNext() {
            if (index < path.length) {
                const currentValue = path[index];
                nodeElements.forEach(node => {
                    if (parseInt(node.textContent) === currentValue) {
                        node.classList.add('traversing');
                        setTimeout(() => {
                            node.classList.remove('traversing');
                            index++;
                            highlightNext();
                        }, 600);
                    }
                });
            } else if (callback) {
                callback();
            }
        }
        
        highlightNext();
    }

    clearCanvas() {
        this.canvas.innerHTML = '';
    }

    nextStep() {
        if (this.stepIndex < this.steps.length - 1) {
            this.stepIndex++;
            this.renderStep(this.steps[this.stepIndex]);
        }
    }

    prevStep() {
        if (this.stepIndex > 0) {
            this.stepIndex--;
            this.renderStep(this.steps[this.stepIndex]);
        }
    }

    renderStep(step) {
        // Implementation for rendering specific steps
        console.log('Rendering step:', step);
    }

    reset() {
        this.clearCanvas();
        this.stepIndex = 0;
        this.steps = [];
    }
}

// Global visualizer instance
let visualizer;

// Initialize visualizer when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('visualizationCanvas');
    if (canvas) {
        visualizer = new DSAVisualizer('visualizationCanvas');
    }
});

// Global functions for button controls
function runOperation(button) {
    const operationData = JSON.parse(button.getAttribute('data-operation'));
    if (visualizer) {
        visualizer.visualizeOperation(operationData);
    }
}

function resetVisualization() {
    if (visualizer) {
        visualizer.reset();
    }
}

function nextStep() {
    if (visualizer) {
        visualizer.nextStep();
    }
}

function prevStep() {
    if (visualizer) {
        visualizer.prevStep();
    }
}