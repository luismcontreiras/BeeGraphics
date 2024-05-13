import { CGFobject } from '../../lib/CGF.js';

export class MyEllipsoid extends CGFobject {
    constructor(scene, radiusX, radiusY, radiusZ, slices, stacks, invert = false) {
        super(scene);
        this.radiusX = radiusX;
        this.radiusY = radiusY;
        this.radiusZ = radiusZ;
        this.slices = slices;
        this.stacks = stacks;
        this.invert = invert;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        // Generate vertices, normals, and texture coordinates for the ellipsoid
        for (let i = 0; i <= this.stacks; i++) {
            let theta = Math.PI * i / this.stacks;
            let sinTheta = Math.sin(theta);
            let cosTheta = Math.cos(theta);

            for (let j = 0; j <= this.slices; j++) {
                let phi = 2 * Math.PI * j / this.slices;
                let sinPhi = Math.sin(phi);
                let cosPhi = Math.cos(phi);

                let x = this.radiusX * cosPhi * sinTheta;
                let y = this.radiusY * cosTheta;
                let z = this.radiusZ * sinPhi * sinTheta;

                this.normals.push(x / this.radiusX, y / this.radiusY, z / this.radiusZ);
                this.vertices.push(x, y, z);
                this.texCoords.push(1 - j / this.slices, i / this.stacks);
            }
        }

        // Generate indices
        for (let i = 0; i < this.stacks; i++) {
            for (let j = 0; j < this.slices; j++) {
                let first = (i * (this.slices + 1)) + j;
                let second = first + this.slices + 1;

                this.indices.push(first, first + 1, second);
                this.indices.push(second, first + 1, second + 1);
            }
        }

        if (this.invert) {
            this.indices.reverse();
            this.normals = this.normals.map(n => -n);
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}
