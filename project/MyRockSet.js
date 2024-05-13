import { MyRock } from './MyRock.js';

export class MyRockSet {
    constructor(scene, rockCount, minRadius, maxRadius, minDisplacement, maxDisplacement, minScale, maxScale, minSeparation, maxSeparation) {
        this.scene = scene;
        this.rockCount = rockCount;
        this.minRadius = minRadius;
        this.maxRadius = maxRadius;
        this.minDisplacement = minDisplacement;
        this.maxDisplacement = maxDisplacement;
        this.minScale = minScale;
        this.maxScale = maxScale;
        this.minSeparation = minSeparation;
        this.maxSeparation = maxSeparation;
        this.rocks = [];

        this.generateRocks();
    }

    generateRocks() {
        for (let i = 0; i < this.rockCount; i++) {
            let radius = this.minRadius + Math.random() * (this.maxRadius - this.minRadius);
            let displacementFactor = this.minDisplacement + Math.random() * (this.maxDisplacement - this.minDisplacement);
            let scale = this.minScale + Math.random() * (this.maxScale - this.minScale); // Random scale factor
            let x, z;

            // Generate random position with separation
            do {
                x = Math.random() * 50 - 25; // Random x position within a range
                z = Math.random() * 50 - 25; // Random z position within a range
            } while (this.isOverlapping(x, z));

            let rock = new MyRock(this.scene, radius * scale, 20, 20, displacementFactor);

            rock.position = [x, 0, z];
            rock.scaleFactor = scale;

            // Store the rock in the array
            this.rocks.push(rock);
        }
    }

    isOverlapping(x, z) {
        // Check if new rock position overlaps with existing rocks
        for (let rock of this.rocks) {
            let dx = x - rock.position[0];
            let dz = z - rock.position[2];
            let distanceSquared = dx * dx + dz * dz;
            let minSeparationSquared = (this.minSeparation + rock.radius) ** 2;

            if (distanceSquared < minSeparationSquared) {
                return true; // Overlapping
            }
        }
        return false; // Not overlapping
    }

    display() {
        for (let rock of this.rocks) {
            // Save the current transformation matrix
            this.scene.pushMatrix();

            // Translate to the rock's position
            this.scene.translate(rock.position[0], rock.position[1], rock.position[2]);
            this.scene.scale(rock.scaleFactor, rock.scaleFactor, rock.scaleFactor); // Scale the rock

            // Display the rock
            rock.display();

            // Restore the transformation matrix
            this.scene.popMatrix();
        }
    }
}
