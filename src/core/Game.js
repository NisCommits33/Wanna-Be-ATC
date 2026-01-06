import { Simulation } from '../simulation/Simulation.js';
import { Renderer } from '../render/Renderer.js';

export class Game {
    constructor() {
        this.simulation = new Simulation();
        this.renderer = new Renderer();
        this.lastTime = 0;
        this.isRunning = false;

        // Bind logic to instance
        this.loop = this.loop.bind(this);
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.simulation.initialize(); // Spawn initial test aircraft
        this.renderer.resize(); // Initial resize
        
        // Handle window resize
        window.addEventListener('resize', () => {
             this.renderer.resize();
        });

        requestAnimationFrame((timestamp) => {
            this.lastTime = timestamp;
            this.loop(timestamp);
        });
    }

    loop(timestamp) {
        if (!this.isRunning) return;

        // Calculate delta time in seconds
        const dt = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;

        // Cap dt to prevent huge jumps if tab is inactive
        const safeDt = Math.min(dt, 0.1);

        this.update(safeDt);
        this.render();

        requestAnimationFrame(this.loop);
    }

    update(dt) {
        this.simulation.update(dt);
    }

    render() {
        this.renderer.clear();
        this.renderer.drawRadarScope();
        
        // Pass all entities to renderer
        const entities = this.simulation.getEntities();
        this.renderer.renderEntities(entities);
    }
}
