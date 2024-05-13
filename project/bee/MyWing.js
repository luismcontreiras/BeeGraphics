import { CGFobject } from '../../lib/CGF.js';

export class MyWing extends CGFobject {
    constructor(scene, width, height) {
        super(scene);
        this.width = width;
        this.height = height;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [
            -this.width / 2, 0, 0,     // Bottom-left
            this.width / 2, 0, 0,      // Bottom-right
            0, this.height / 2, 0,     // Top-center

            // Second side (flipped normals)
            this.width / 2, 0, 0,      // Bottom-right
            -this.width / 2, 0, 0,     // Bottom-left
            0, this.height / 2, 0      // Top-center
        ];

        this.indices = [
            0, 1, 2, // First triangle (front face)
            3, 4, 5  // Second triangle (back face)
        ];

        this.normals = [
            0, 0, 1, // Bottom-left normal (front face)
            0, 0, 1, // Bottom-right normal (front face)
            0, 0, 1, // Top-center normal (front face)

            0, 0, -1, // Bottom-right normal (back face)
            0, 0, -1, // Bottom-left normal (back face)
            0, 0, -1  // Top-center normal (back face)
        ];

        this.texCoords = [
            0, 0,        // Bottom-left (front face)
            1, 0,        // Bottom-right (front face)
            0.5, 1,      // Top-center (front face)

            1, 0,        // Bottom-right (back face)
            0, 0,        // Bottom-left (back face)
            0.5, 1       // Top-center (back face)
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    display() {
        super.display();
    }
}
