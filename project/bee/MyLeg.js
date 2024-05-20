import { CGFobject } from '../../lib/CGF.js';
import { MyEllipsoid } from './MyEllipsoid.js';

export class MyLeg extends CGFobject {
    constructor(scene, segmentCount) {
        super(scene);

        this.segmentCount = segmentCount || 10; // Number of segments for the leg
        this.segmentHeight = 0.2; // Height of each leg segment
        this.segmentRadius = 0.05; // Radius of each leg segment

        this.initLeg();
    }

    initLeg() {
        this.segments = [];

        // Create the leg segments
        for (let i = 0; i < this.segmentCount; i++) {
            const legHeight = i * this.segmentHeight;
            const legRadius = this.segmentRadius * (1 - i / this.segmentCount); // Decreasing radius

            // Create an ellipsoid for each leg segment
            const legSegment = new MyEllipsoid(this.scene, legRadius, this.segmentRadius, legHeight, 20, 20);

            this.segments.push(legSegment);
        }
    }

    display() {
        // Display each leg segment
        this.segments.forEach((segment, index) => {
            this.scene.pushMatrix();
            this.scene.translate(0, 0, index * this.segmentHeight); // Translate along z-axis
            
            segment.display();
            this.scene.popMatrix();
        });
    }
}
