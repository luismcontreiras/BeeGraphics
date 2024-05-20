import { CGFobject, CGFappearance } from '../../lib/CGF.js';

export class MyRock extends CGFobject {
    constructor(scene, radius, slices, stacks, displacementFactor = 0.4, sizeFactor = 1.0) {
        super(scene);
        this.radius = radius;
        this.slices = slices;
        this.stacks = stacks;
        this.displacementFactor = displacementFactor;
        this.sizeFactor = sizeFactor; // Size scaling factor

        this.material = new CGFappearance(scene);
        this.material.setAmbient(0.5, 0.5, 0.5, 1.0); // Set ambient component to gray
        this.material.setDiffuse(0.5, 0.5, 0.5, 1.0); // Set diffuse component to gray
        this.material.setSpecular(0.5, 0.5, 0.5, 1.0); // Set specular component to gray
        this.material.setShininess(10.0);

        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        for (let i = 0; i <= this.stacks; i++) {
            let theta = Math.PI * i / this.stacks;
            let sinTheta = Math.sin(theta);
            let cosTheta = Math.cos(theta);

            for (let j = 0; j <= this.slices; j++) {
                let phi = 2 * Math.PI * j / this.slices;
                let sinPhi = Math.sin(phi);
                let cosPhi = Math.cos(phi);

                // Calculate vertex coordinates on the unit sphere
                let x = cosPhi * sinTheta;
                let y = cosTheta;
                let z = sinPhi * sinTheta;

                // Scale the coordinates by the radius and size factor
                x *= this.radius * this.sizeFactor;
                y *= this.radius * this.sizeFactor;
                z *= this.radius * this.sizeFactor;

                // Displace vertex along its normal with random factor
                let displacement = this.displacementFactor * (Math.random() - 0.5);
                x += displacement * x;
                y += displacement * y;
                z += displacement * z;

                this.normals.push(x, y, z);
                this.vertices.push(x, y, z);
                this.texCoords.push(1 - j / this.slices, i / this.stacks);
            }
        }

        // Generate indices for triangles
        for (let i = 0; i < this.stacks; i++) {
            for (let j = 0; j < this.slices + 1; j++) {
                let first = (i * (this.slices + 1)) + j;
                let second = first + this.slices + 1;

                this.indices.push(first, first + 1, second);
                this.indices.push(second, first + 1, second + 1);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    display() {
        this.scene.pushMatrix();
        this.material.apply();
        super.display();
        this.scene.popMatrix();
    }
}
