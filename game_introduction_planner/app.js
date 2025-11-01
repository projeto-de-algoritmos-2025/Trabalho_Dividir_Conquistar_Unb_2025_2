// Main application logic
class QuestPlanner {
    constructor() {
        this.canvas = document.getElementById('questMap');
        this.ctx = this.canvas.getContext('2d');
        this.quests = [];
        this.closestPairs = [];
        this.nextQuestId = 1;
        this.visualizationLines = [];
        this.densityData = null;

        this.setupEventListeners();
        this.draw();
    }

    setupEventListeners() {
        this.canvas.addEventListener('click', (e) => this.addQuest(e));
        document.getElementById('findClosestBtn').addEventListener('click', () => this.findClosestPairs());
        document.getElementById('findDensestBtn').addEventListener('click', () => this.findDensestSection());
        document.getElementById('clearBtn').addEventListener('click', () => this.clearMap());
        document.getElementById('resetBtn').addEventListener('click', () => this.resetVisualization());
    }

    getCanvasCoordinates(e) {
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;

        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY
        };
    }

    addQuest(e) {
        const coords = this.getCanvasCoordinates(e);

        this.quests.push({
            id: this.nextQuestId++,
            x: coords.x,
            y: coords.y
        });

        this.updateStats();
        this.draw();
    }

    clearMap() {
        this.quests = [];
        this.closestPairs = [];
        this.visualizationLines = [];
        this.densityData = null;
        this.nextQuestId = 1;

        this.updateStats();
        this.clearSteps();
        this.clearResults();
        this.clearDensityResults();
        this.draw();
    }

    resetVisualization() {
        this.closestPairs = [];
        this.visualizationLines = [];
        this.densityData = null;

        this.clearSteps();
        this.clearResults();
        this.clearDensityResults();
        this.updateStats();
        this.draw();
    }

    findClosestPairs() {
        if (this.quests.length < 2) {
            alert('Please place at least 2 quests on the map!');
            return;
        }

        this.clearSteps();
        this.clearResults();
        this.closestPairs = [];
        this.visualizationLines = [];

        // Run the algorithm with step callback
        const algorithm = new ClosestPairAlgorithm((step) => {
            this.addStepToUI(step);
        });

        const result = algorithm.findClosestPair(this.quests);

        if (result && result.pair) {
            this.closestPairs = [result.pair];
            this.visualizationLines.push({
                from: result.pair[0],
                to: result.pair[1],
                distance: result.distance
            });

            this.displayResults(result);
        }

        this.updateStats();
        this.draw();
    }

    addStepToUI(step) {
        const stepsContainer = document.getElementById('algorithmSteps');

        // Remove placeholder
        if (stepsContainer.querySelector('.placeholder')) {
            stepsContainer.innerHTML = '';
        }

        const stepElement = document.createElement('div');
        stepElement.className = 'step-item';
        stepElement.textContent = step;
        stepsContainer.appendChild(stepElement);

        // Auto-scroll to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
    }

    displayResults(result) {
        const pairsContainer = document.getElementById('closestPairs');
        pairsContainer.innerHTML = '';

        const pairElement = document.createElement('div');
        pairElement.className = 'pair-item';
        pairElement.innerHTML = `
            <strong>Closest Pair:</strong><br>
            Quest ${result.pair[0].id} (${result.pair[0].x.toFixed(1)}, ${result.pair[0].y.toFixed(1)})
            ↔️
            Quest ${result.pair[1].id} (${result.pair[1].x.toFixed(1)}, ${result.pair[1].y.toFixed(1)})<br>
            <strong>Distance:</strong> ${result.distance.toFixed(2)} units
        `;
        pairsContainer.appendChild(pairElement);
    }

    clearSteps() {
        const stepsContainer = document.getElementById('algorithmSteps');
        stepsContainer.innerHTML = '<p class="placeholder">Click "Find Closest Pairs" to see the algorithm in action!</p>';
    }

    clearResults() {
        const pairsContainer = document.getElementById('closestPairs');
        pairsContainer.innerHTML = '<p class="placeholder">Results will appear here...</p>';
        document.getElementById('closestDistance').textContent = '-';
    }

    clearDensityResults() {
        const densityContainer = document.getElementById('densityResults');
        densityContainer.innerHTML = '<p class="placeholder">Click "Find Densest Section" to analyze quest distribution!</p>';
    }

    findDensestSection() {
        if (this.quests.length < 2) {
            alert('Please place at least 2 quests on the map!');
            return;
        }

        this.clearSteps();
        this.clearDensityResults();

        // Run the density analyzer with step callback
        const analyzer = new DensityAnalyzer((step) => {
            this.addStepToUI(step);
        });

        this.densityData = analyzer.findDensestSection(
            this.quests,
            this.canvas.width,
            this.canvas.height
        );

        if (this.densityData) {
            this.displayDensityResults(this.densityData);
        }

        this.draw();
    }

    displayDensityResults(data) {
        const densityContainer = document.getElementById('densityResults');
        densityContainer.innerHTML = '';

        // Densest section info
        const densestElement = document.createElement('div');
        densestElement.className = 'density-item';
        densestElement.innerHTML = `
            <strong>🏆 Densest Section:</strong> ${data.densestQuadrant.name}<br>
            <strong>📍 Quest Count:</strong> ${data.densestQuadrant.quests.length} quests<br>
            <strong>📊 Percentage:</strong> ${data.percentage}% of all quests<br>
            <strong>🎯 Median X:</strong> ${data.medianX.toFixed(2)}<br>
            <strong>🎯 Median Y:</strong> ${data.medianY.toFixed(2)}
        `;
        densityContainer.appendChild(densestElement);

        // Show all quadrants
        const allQuadrantsElement = document.createElement('div');
        allQuadrantsElement.className = 'density-item';
        allQuadrantsElement.innerHTML = `
            <strong>📐 All Quadrants:</strong><br>
            ${data.quadrants.map(q => `• ${q.name}: ${q.quests.length} quests`).join('<br>')}
        `;
        densityContainer.appendChild(allQuadrantsElement);
    }

    updateStats() {
        document.getElementById('questCount').textContent = this.quests.length;

        if (this.visualizationLines.length > 0) {
            const minDistance = Math.min(...this.visualizationLines.map(line => line.distance));
            document.getElementById('closestDistance').textContent = minDistance.toFixed(2);
        } else {
            document.getElementById('closestDistance').textContent = '-';
        }
    }

    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw grid
        this.drawGrid();

        // Draw density visualization (quadrants)
        this.drawDensityVisualization();

        // Draw visualization lines (closest pairs)
        this.drawVisualizationLines();

        // Draw quests
        this.drawQuests();
    }

    drawGrid() {
        this.ctx.strokeStyle = '#cbd5e0';
        this.ctx.lineWidth = 1;

        // Vertical lines
        for (let x = 0; x <= this.canvas.width; x += 50) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();
        }

        // Horizontal lines
        for (let y = 0; y <= this.canvas.height; y += 50) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }
    }

    drawDensityVisualization() {
        if (!this.densityData) return;

        const data = this.densityData;

        // Draw quadrants with colors
        data.quadrants.forEach(quadrant => {
            this.ctx.fillStyle = quadrant.color;
            this.ctx.fillRect(
                quadrant.xRange[0],
                quadrant.yRange[0],
                quadrant.xRange[1] - quadrant.xRange[0],
                quadrant.yRange[1] - quadrant.yRange[0]
            );
        });

        // Highlight densest quadrant with border and glow
        const densest = data.densestQuadrant;
        this.ctx.strokeStyle = '#10b981';
        this.ctx.lineWidth = 5;
        this.ctx.setLineDash([]);
        this.ctx.shadowColor = '#10b981';
        this.ctx.shadowBlur = 20;
        this.ctx.strokeRect(
            densest.xRange[0],
            densest.yRange[0],
            densest.xRange[1] - densest.xRange[0],
            densest.yRange[1] - densest.yRange[0]
        );
        this.ctx.shadowBlur = 0;

        // Draw median lines
        this.ctx.strokeStyle = '#e53e3e';
        this.ctx.lineWidth = 3;
        this.ctx.setLineDash([10, 5]);

        // Vertical median line
        this.ctx.beginPath();
        this.ctx.moveTo(data.medianX, 0);
        this.ctx.lineTo(data.medianX, this.canvas.height);
        this.ctx.stroke();

        // Horizontal median line
        this.ctx.beginPath();
        this.ctx.moveTo(0, data.medianY);
        this.ctx.lineTo(this.canvas.width, data.medianY);
        this.ctx.stroke();

        this.ctx.setLineDash([]);

        // Draw quadrant labels with quest counts
        data.quadrants.forEach(quadrant => {
            const centerX = (quadrant.xRange[0] + quadrant.xRange[1]) / 2;
            const centerY = (quadrant.yRange[0] + quadrant.yRange[1]) / 2;

            // Background for label
            const text = `${quadrant.name}\n${quadrant.quests.length} quests`;
            const lines = text.split('\n');

            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
            this.ctx.strokeStyle = '#2d3748';
            this.ctx.lineWidth = 2;

            const rectWidth = 120;
            const rectHeight = 50;
            const rectX = centerX - rectWidth / 2;
            const rectY = centerY - rectHeight / 2;

            this.ctx.fillRect(rectX, rectY, rectWidth, rectHeight);
            this.ctx.strokeRect(rectX, rectY, rectWidth, rectHeight);

            // Draw text
            this.ctx.fillStyle = quadrant === densest ? '#10b981' : '#2d3748';
            this.ctx.font = 'bold 14px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';

            lines.forEach((line, i) => {
                this.ctx.fillText(line, centerX, centerY - 10 + i * 20);
            });
        });

        // Draw legend for median lines
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        this.ctx.fillRect(10, 10, 180, 60);
        this.ctx.strokeStyle = '#2d3748';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(10, 10, 180, 60);

        this.ctx.fillStyle = '#e53e3e';
        this.ctx.font = 'bold 12px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('Median Lines (Dividers)', 20, 30);

        this.ctx.font = '11px Arial';
        this.ctx.fillStyle = '#4a5568';
        this.ctx.fillText(`X: ${data.medianX.toFixed(2)}`, 20, 48);
        this.ctx.fillText(`Y: ${data.medianY.toFixed(2)}, `, 20, 62);
    }

    drawVisualizationLines() {
        this.visualizationLines.forEach(line => {
            const dx = line.to.x - line.from.x;
            const dy = line.to.y - line.from.y;
            const angle = Math.atan2(dy, dx);

            // Calculate offset perpendicular to the line for better visibility
            const offsetDistance = 15;
            const offsetX = Math.cos(angle + Math.PI / 2) * offsetDistance;
            const offsetY = Math.sin(angle + Math.PI / 2) * offsetDistance;

            // Draw line with slight offset if distance is very small
            this.ctx.strokeStyle = '#f59e0b';
            this.ctx.lineWidth = 4;
            this.ctx.setLineDash([8, 4]);
            this.ctx.shadowColor = '#f59e0b';
            this.ctx.shadowBlur = 10;
            this.ctx.beginPath();
            this.ctx.moveTo(line.from.x, line.from.y);
            this.ctx.lineTo(line.to.x, line.to.y);
            this.ctx.stroke();
            this.ctx.setLineDash([]);
            this.ctx.shadowBlur = 0;

            // Draw distance label with better positioning for close points
            let midX = (line.from.x + line.to.x) / 2;
            let midY = (line.from.y + line.to.y) / 2;

            // If points are very close, offset the label
            if (line.distance < 50) {
                midX += offsetX;
                midY += offsetY;
            }

            this.ctx.fillStyle = '#fff';
            this.ctx.strokeStyle = '#f59e0b';
            this.ctx.lineWidth = 3;

            const text = line.distance.toFixed(2);
            this.ctx.font = 'bold 16px Arial';
            const metrics = this.ctx.measureText(text);
            const padding = 8;

            this.ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
            this.ctx.shadowBlur = 5;
            this.ctx.fillRect(
                midX - metrics.width / 2 - padding,
                midY - 12 - padding,
                metrics.width + padding * 2,
                24 + padding * 2
            );
            this.ctx.shadowBlur = 0;

            this.ctx.strokeRect(
                midX - metrics.width / 2 - padding,
                midY - 12 - padding,
                metrics.width + padding * 2,
                24 + padding * 2
            );

            this.ctx.fillStyle = '#f59e0b';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(text, midX, midY);
        });
    }

    drawQuests() {
        this.quests.forEach((quest, index) => {
            const isPartOfPair = this.closestPairs.some(pair =>
                pair.includes(quest)
            );

            // Draw quest marker
            this.ctx.fillStyle = isPartOfPair ? '#10b981' : '#667eea';
            this.ctx.strokeStyle = '#2d3748';
            this.ctx.lineWidth = 2;

            this.ctx.beginPath();
            this.ctx.arc(quest.x, quest.y, 12, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.stroke();

            // Draw quest ID
            this.ctx.fillStyle = '#fff';
            this.ctx.font = 'bold 12px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(quest.id, quest.x, quest.y);

            // Draw coordinates label
            this.ctx.fillStyle = '#2d3748';
            this.ctx.font = '10px Arial';
            this.ctx.fillText(
                `(${quest.x.toFixed(0)}, ${quest.y.toFixed(0)})`,
                quest.x,
                quest.y + 25
            );
        });
    }
}

// Initialize application when page loads
document.addEventListener('DOMContentLoaded', () => {
    new QuestPlanner();
});
