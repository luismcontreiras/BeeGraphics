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
        let layer = 1;
        let count = 0;
        let separation = (this.maxSeparation + this.minSeparation) / 2;

        for (let i = 0; i < this.rockCount; i++) {
            if (count >= (layer + 1) * (layer + 1)) {
                layer++;
                count = 0;
            }
            
            let perRow = layer + 1;
            let row = Math.floor(count / perRow);
            let col = count % perRow;
            
            let x = (col - layer / 2) * separation;
            let z = (row - layer / 2) * separation;
            
            let radius = this.minRadius + Math.random() * (this.maxRadius - this.minRadius);
            let displacementFactor = this.minDisplacement + Math.random() * (this.maxDisplacement - this.minDisplacement);
            let scale = this.minScale + Math.random() * (this.maxScale - this.minScale);
            
            let rock = new MyRock(this.scene, radius * scale, 20, 20, displacementFactor);
            
            let totalLayers = Math.floor(Math.sqrt(this.rockCount)); // Calculate total layers based on rockCount
            rock.position = [x, (totalLayers - layer) * separation, z]; // Subtract layer from totalLayers
            
            rock.scaleFactor = scale;
            
            this.rocks.push(rock);
            
            count++;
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
