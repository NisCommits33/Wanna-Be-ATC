export class Aircraft {
    constructor(callsign, x, y, heading, speed, altitude) {
        this.callsign = callsign;
        this.x = x; // World coordinates (nautical miles from center)
        this.y = y;
        this.heading = heading; // Degrees (0-360)
        this.speed = speed; // Knots
        this.altitude = altitude; // Flight Level (FL)
    }

    update(dt) {
        // Convert heading to radians (0 degrees is North/Up in standard math? No, usually 0 is East)
        // In aviation: 0 is North, 90 is East.
        // Math: 0 is East, 90 is North.
        // We will stick to aviation standard for inputs, then convert for math.
        // Aviation 0 (North) -> Math PI/2
        // Aviation 90 (East) -> Math 0
        // Aviation 180 (South) -> Math -PI/2
        // Aviation 270 (West) -> Math PI

        // Formula: mathAngle = (90 - aviationHeading) * (PI / 180)
        const rad = (90 - this.heading) * (Math.PI / 180);

        // Distance = speed * time
        // Note: Speed is knots (NM/hour). dt is seconds.
        // Need to scale appropriately. Let's assume World Unit 1.0 = 1 NM.
        // Speed in NM/sec = speed / 3600

        const dist = (this.speed / 3600) * dt * 10; // * 10 Time acceleration for game feel? 
        // Actually, let's keep it 1:1 first, maybe speed up later. 
        // If speed is 200kts, that's ~0.05 NM/sec. At 60fps, it's tiny.
        // Let's use a "TimeScale" constant later. For now, we'll try a factor of 20 for visibility.
        const TIME_SCALE = 20;
        const moveDist = (this.speed / 3600) * dt * TIME_SCALE;

        this.x += Math.cos(rad) * moveDist;
        this.y -= Math.sin(rad) * moveDist; // Canvas Y is inverted (down is positive)
        // Wait, standard math Y is Up. Canvas Y is Down.
        // If 0 heading is up (negative Y), 
        // Cos(90) = 0, Sin(90) = 1. Y -= 1 (Up). Correct.
    }
}
