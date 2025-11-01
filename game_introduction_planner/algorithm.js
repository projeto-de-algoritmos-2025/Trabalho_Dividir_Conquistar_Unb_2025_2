// Closest Pair of Points Algorithm using Divide and Conquer
class ClosestPairAlgorithm {
    constructor(onStepCallback) {
        this.steps = [];
        this.onStepCallback = onStepCallback;
        this.stepDelay = 100;
    }

    addStep(description) {
        this.steps.push(description);
        if (this.onStepCallback) {
            this.onStepCallback(description);
        }
    }

    // Calculate Euclidean distance between two points
    distance(p1, p2) {
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    // Brute force approach for small arrays (base case)
    bruteForce(points, start, end) {
        let minDist = Infinity;
        let pair = null;

        this.addStep(`🔍 Brute force: checking ${end - start} points (indices ${start} to ${end - 1})`);

        for (let i = start; i < end; i++) {
            for (let j = i + 1; j < end; j++) {
                const dist = this.distance(points[i], points[j]);
                if (dist < minDist) {
                    minDist = dist;
                    pair = [points[i], points[j]];
                }
            }
        }

        if (pair) {
            this.addStep(`✓ Found pair with distance ${minDist.toFixed(2)}`);
        }

        return { distance: minDist, pair: pair };
    }

    // Find closest points in strip
    stripClosest(strip, d) {
        let minDist = d;
        let pair = null;

        this.addStep(`📏 Checking strip with ${strip.length} points (within distance ${d.toFixed(2)} of dividing line)`);

        // Sort strip by y-coordinate
        strip.sort((a, b) => a.y - b.y);

        for (let i = 0; i < strip.length; i++) {
            for (let j = i + 1; j < strip.length && (strip[j].y - strip[i].y) < minDist; j++) {
                const dist = this.distance(strip[i], strip[j]);
                if (dist < minDist) {
                    minDist = dist;
                    pair = [strip[i], strip[j]];
                    this.addStep(`✨ Strip: Found closer pair with distance ${minDist.toFixed(2)}`);
                }
            }
        }

        return { distance: minDist, pair: pair };
    }

    // Recursive divide and conquer function
    closestPairRecursive(pointsX, pointsY, start, end, level = 0) {
        const n = end - start;
        const indent = '  '.repeat(level);

        // Base case: use brute force for small arrays
        if (n <= 3) {
            return this.bruteForce(pointsX, start, end);
        }

        // Divide
        const mid = Math.floor((start + end) / 2);
        const midPoint = pointsX[mid];

        this.addStep(`${indent}📂 Divide: Splitting ${n} points at x=${midPoint.x.toFixed(2)} (level ${level})`);

        // Create pointsY arrays for left and right
        const pointsYLeft = [];
        const pointsYRight = [];

        for (let i = 0; i < pointsY.length; i++) {
            if (pointsY[i].x <= midPoint.x && pointsYLeft.length < mid - start) {
                pointsYLeft.push(pointsY[i]);
            } else {
                pointsYRight.push(pointsY[i]);
            }
        }

        // Conquer
        this.addStep(`${indent}⬅️ Processing left half (${mid - start} points)`);
        const leftResult = this.closestPairRecursive(pointsX, pointsYLeft, start, mid, level + 1);

        this.addStep(`${indent}➡️ Processing right half (${end - mid} points)`);
        const rightResult = this.closestPairRecursive(pointsX, pointsYRight, mid, end, level + 1);

        // Find minimum of left and right
        let minResult = leftResult.distance < rightResult.distance ? leftResult : rightResult;
        this.addStep(`${indent}⚖️ Comparing: left=${leftResult.distance.toFixed(2)}, right=${rightResult.distance.toFixed(2)}, min=${minResult.distance.toFixed(2)}`);

        // Build strip array
        const strip = [];
        for (let i = 0; i < pointsY.length; i++) {
            if (Math.abs(pointsY[i].x - midPoint.x) < minResult.distance) {
                strip.push(pointsY[i]);
            }
        }

        // Find closest pair in strip
        if (strip.length > 0) {
            const stripResult = this.stripClosest(strip, minResult.distance);
            if (stripResult.pair && stripResult.distance < minResult.distance) {
                minResult = stripResult;
            }
        }

        this.addStep(`${indent}🔼 Merge complete at level ${level}: min distance = ${minResult.distance.toFixed(2)}`);

        return minResult;
    }

    // Main function to find closest pair
    findClosestPair(points) {
        this.steps = [];

        if (points.length < 2) {
            this.addStep('❌ Need at least 2 points to find closest pair');
            return null;
        }

        this.addStep(`🚀 Starting algorithm with ${points.length} points`);

        // Sort points by x and y coordinates
        this.addStep('📊 Sorting points by x-coordinate');
        const pointsX = [...points].sort((a, b) => a.x - b.x);

        this.addStep('📊 Sorting points by y-coordinate');
        const pointsY = [...points].sort((a, b) => a.y - b.y);

        this.addStep('🔄 Beginning divide and conquer recursion');

        const result = this.closestPairRecursive(pointsX, pointsY, 0, points.length);

        if (result.pair) {
            this.addStep(`🎉 Algorithm complete! Closest pair found with distance: ${result.distance.toFixed(2)}`);
        }

        return result;
    }

    getSteps() {
        return this.steps;
    }
}
