// Median of Medians Algorithm for finding k-th smallest element
class MedianOfMedians {
    constructor(onStepCallback) {
        this.steps = [];
        this.onStepCallback = onStepCallback;
    }

    addStep(description) {
        this.steps.push(description);
        if (this.onStepCallback) {
            this.onStepCallback(description);
        }
    }

    // Partition array around pivot
    partition(arr, left, right, pivotIndex) {
        const pivotValue = arr[pivotIndex];

        // Move pivot to end
        [arr[pivotIndex], arr[right]] = [arr[right], arr[pivotIndex]];

        let storeIndex = left;
        for (let i = left; i < right; i++) {
            if (arr[i] < pivotValue) {
                [arr[i], arr[storeIndex]] = [arr[storeIndex], arr[i]];
                storeIndex++;
            }
        }

        // Move pivot to its final place
        [arr[storeIndex], arr[right]] = [arr[right], arr[storeIndex]];

        return storeIndex;
    }

    // Find median of small array (5 or fewer elements)
    findMedianOfSmallArray(arr, left, right) {
        const size = right - left + 1;
        const subarray = arr.slice(left, right + 1).sort((a, b) => a - b);
        return subarray[Math.floor(size / 2)];
    }

    // Main median of medians algorithm
    medianOfMedians(arr, left, right, k, level = 0) {
        const indent = '  '.repeat(level);

        if (left === right) {
            this.addStep(`${indent}✓ Base case: single element at index ${left}`);
            return arr[left];
        }

        // Divide array into groups of 5
        const numGroups = Math.ceil((right - left + 1) / 5);
        this.addStep(`${indent}📊 Dividing ${right - left + 1} elements into ${numGroups} groups of ~5`);

        const medians = [];
        for (let i = 0; i < numGroups; i++) {
            const groupLeft = left + i * 5;
            const groupRight = Math.min(groupLeft + 4, right);
            const median = this.findMedianOfSmallArray(arr, groupLeft, groupRight);
            medians.push(median);
        }

        this.addStep(`${indent}📈 Found ${medians.length} group medians`);

        // Find median of medians recursively
        let medianOfMedians;
        if (medians.length <= 5) {
            medianOfMedians = medians.sort((a, b) => a - b)[Math.floor(medians.length / 2)];
            this.addStep(`${indent}🎯 Median of medians (small group): ${medianOfMedians.toFixed(2)}`);
        } else {
            this.addStep(`${indent}🔄 Recursively finding median of ${medians.length} medians`);
            medianOfMedians = this.medianOfMedians(medians, 0, medians.length - 1, Math.floor(medians.length / 2), level + 1);
        }

        // Find pivot index in original array
        let pivotIndex = left;
        for (let i = left; i <= right; i++) {
            if (arr[i] === medianOfMedians) {
                pivotIndex = i;
                break;
            }
        }

        // Partition around median of medians
        pivotIndex = this.partition(arr, left, right, pivotIndex);
        this.addStep(`${indent}⚖️ Partitioned around pivot (index ${pivotIndex})`);

        // Recursively find k-th element
        if (k === pivotIndex) {
            this.addStep(`${indent}🎉 Found k-th element at index ${k}`);
            return arr[k];
        } else if (k < pivotIndex) {
            this.addStep(`${indent}⬅️ Searching left partition`);
            return this.medianOfMedians(arr, left, pivotIndex - 1, k, level + 1);
        } else {
            this.addStep(`${indent}➡️ Searching right partition`);
            return this.medianOfMedians(arr, pivotIndex + 1, right, k, level + 1);
        }
    }

    // Find median value
    findMedian(arr) {
        if (arr.length === 0) return null;

        const copy = [...arr];
        const k = Math.floor(copy.length / 2);

        this.addStep(`🚀 Starting Median of Medians algorithm for ${arr.length} elements`);
        this.addStep(`🎯 Looking for element at position ${k} (median)`);

        const result = this.medianOfMedians(copy, 0, copy.length - 1, k);

        this.addStep(`✨ Median found: ${result.toFixed(2)}`);
        return result;
    }

    getSteps() {
        return this.steps;
    }
}

// Density Analysis using Median of Medians
class DensityAnalyzer {
    constructor(onStepCallback) {
        this.steps = [];
        this.onStepCallback = onStepCallback;
    }

    addStep(description) {
        this.steps.push(description);
        if (this.onStepCallback) {
            this.onStepCallback(description);
        }
    }

    // Find densest section using median of medians
    findDensestSection(quests, canvasWidth, canvasHeight) {
        this.steps = [];

        if (quests.length < 2) {
            this.addStep('❌ Need at least 2 quests to analyze density');
            return null;
        }

        this.addStep(`🚀 Starting density analysis for ${quests.length} quests`);

        // Extract x and y coordinates
        const xCoords = quests.map(q => q.x);
        const yCoords = quests.map(q => q.y);

        // Find medians using median of medians algorithm
        this.addStep('📊 Finding X-coordinate median using Median of Medians');
        const medianXAlgo = new MedianOfMedians((step) => this.addStep(`  X: ${step}`));
        const medianX = medianXAlgo.findMedian(xCoords);

        this.addStep('📊 Finding Y-coordinate median using Median of Medians');
        const medianYAlgo = new MedianOfMedians((step) => this.addStep(`  Y: ${step}`));
        const medianY = medianYAlgo.findMedian(yCoords);

        this.addStep(`🎯 Medians found: X=${medianX.toFixed(2)}, Y=${medianY.toFixed(2)}`);

        // Divide map into 4 quadrants based on medians
        this.addStep('📐 Dividing map into 4 quadrants using medians as dividing lines');

        const quadrants = [
            { name: 'Top-Left', xRange: [0, medianX], yRange: [0, medianY], quests: [], color: 'rgba(255, 99, 132, 0.3)' },
            { name: 'Top-Right', xRange: [medianX, canvasWidth], yRange: [0, medianY], quests: [], color: 'rgba(54, 162, 235, 0.3)' },
            { name: 'Bottom-Left', xRange: [0, medianX], yRange: [medianY, canvasHeight], quests: [], color: 'rgba(255, 206, 86, 0.3)' },
            { name: 'Bottom-Right', xRange: [medianX, canvasWidth], yRange: [medianY, canvasHeight], quests: [], color: 'rgba(75, 192, 192, 0.3)' }
        ];

        // Count quests in each quadrant
        quests.forEach(quest => {
            quadrants.forEach(quadrant => {
                const inXRange = quest.x >= quadrant.xRange[0] && quest.x < quadrant.xRange[1];
                const inYRange = quest.y >= quadrant.yRange[0] && quest.y < quadrant.yRange[1];

                if (inXRange && inYRange) {
                    quadrant.quests.push(quest);
                }
            });
        });

        // Log quest counts
        quadrants.forEach(q => {
            this.addStep(`📍 ${q.name}: ${q.quests.length} quests`);
        });

        // Find densest quadrant
        const densestQuadrant = quadrants.reduce((max, q) =>
            q.quests.length > max.quests.length ? q : max
        );

        this.addStep(`🏆 Densest section: ${densestQuadrant.name} with ${densestQuadrant.quests.length} quests`);

        // Calculate percentage
        const percentage = ((densestQuadrant.quests.length / quests.length) * 100).toFixed(1);
        this.addStep(`📊 Contains ${percentage}% of all quests`);

        return {
            medianX,
            medianY,
            quadrants,
            densestQuadrant,
            percentage
        };
    }

    getSteps() {
        return this.steps;
    }
}
