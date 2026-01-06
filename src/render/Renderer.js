export class Renderer {
    constructor() {
        this.canvas = document.getElementById('radar-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.width = 0;
        this.height = 0;
        this.scale = 10; // Pixels per NM
    }

    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }

    clear() {
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.width, this.height);
    }

    worldToScreen(x, y) {
        // Center (0,0) is middle of screen
        const screenX = this.width / 2 + (x * this.scale);
        const screenY = this.height / 2 - (y * this.scale); // Invert Y for screen coords
        return { x: screenX, y: screenY };
    }

    drawRadarScope() {
        const center = this.worldToScreen(0, 0);
        const ranges = [10, 20, 30, 40, 50]; // Range rings in NM

        this.ctx.strokeStyle = '#003300'; // Dark green rings
        this.ctx.lineWidth = 1;

        ranges.forEach(range => {
            const radius = range * this.scale;
            this.ctx.beginPath();
            this.ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);
            this.ctx.stroke();
        });

        // Crosshairs
        this.ctx.beginPath();
        this.ctx.moveTo(center.x, 0);
        this.ctx.lineTo(center.x, this.height);
        this.ctx.moveTo(0, center.y);
        this.ctx.lineTo(this.width, center.y);
        this.ctx.stroke();
    }

    renderEntities(entities) {
        this.ctx.fillStyle = '#0f0'; // Radar Green
        this.ctx.strokeStyle = '#0f0';
        this.ctx.font = '12px monospace';

        entities.forEach(entity => {
            const pos = this.worldToScreen(entity.x, entity.y);

            // Draw Blip
            this.ctx.beginPath();
            this.ctx.arc(pos.x, pos.y, 4, 0, Math.PI * 2);
            this.ctx.fill();

            // Draw Heading Vector (projected 1 minute ahead)
            // Speed (kts) -> NM/min = speed/60
            const nmPerMin = entity.speed / 60;
            const vectorLen = nmPerMin * this.scale;
            const rad = (90 - entity.heading) * (Math.PI / 180);

            const endX = pos.x + Math.cos(rad) * vectorLen;
            const endY = pos.y - Math.sin(rad) * vectorLen; // Y flip

            this.ctx.beginPath();
            this.ctx.moveTo(pos.x, pos.y);
            this.ctx.lineTo(endX, endY);
            this.ctx.stroke();

            // Draw Data Block
            // 20px offset to right
            const textX = pos.x + 12;
            const textY = pos.y - 12;

            this.ctx.fillText(entity.callsign, textX, textY);
            this.ctx.fillText(`${entity.altitude.toString().padStart(3, '0')}  ${Math.floor(entity.speed / 10)}`, textX, textY + 14);
        });
    }
}
