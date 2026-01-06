import { Aircraft } from './Aircraft.js';

export class Simulation {
    constructor() {
        this.aircraft = [];
    }

    initialize() {
        // Spawn 3 test aircraft
        this.spawnAircraft(100, 100, 90); // Top-left, heading East
        this.spawnAircraft(-100, 50, 180); // Top-rightish, heading South
        this.spawnAircraft(0, 0, 45); // Center, heading North-East
    }

    spawnAircraft(x, y, heading) {
        const id = this.aircraft.length + 1;
        // Random callsign
        const callsign = `TEST${id.toString().padStart(2, '0')}`;
        const speed = 150 + Math.random() * 50; // Random speed 150-200
        const altitude = 100 + Math.floor(Math.random() * 200); // Random FL 100-300

        const ac = new Aircraft(callsign, x, y, heading, speed, altitude);
        this.aircraft.push(ac);
    }

    update(dt) {
        this.aircraft.forEach(ac => ac.update(dt));
    }

    getEntities() {
        return this.aircraft;
    }
}
