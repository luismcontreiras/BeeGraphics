import { CGFobject } from '../../lib/CGF.js';

export class MyWing extends CGFobject {
    constructor(scene, width, height) {
        super(scene);
        this.width = width;
        this.height = height;
        this.initBuffers();
    }

    initBuffers() {
        const halfWidth = this.width / 2;
        const halfHeight = this.height / 2;
    
        // Define vertices for an oval-shaped wing
        this.vertices = [
            -halfWidth / 2, 0, 0,            // Bottom-left
            halfWidth / 2, 0, 0,             // Bottom-right
            0, halfHeight, 0,               // Top-center
            -halfWidth / 2, halfHeight * 0.5, 0, // Top-left
            halfWidth / 2, halfHeight * 0.5, 0,  // Top-right
        ];
    
        // Update texture coordinates accordingly
        this.texCoords = [
            0, 0,                            // Bottom-left (front face)
            1, 0,                            // Bottom-right (front face)
            0.5, 1,                          // Top-center (front face)
            0, 0,                            // Top-left (front face)
            1, 0                             // Top-right (front face)
        ];
    
        this.indices = [
            0, 1, 2,     // First triangle (front face)
            3, 4, 2      // Second triangle (front face)
        ];
    
        // The normal vectors remain the same as the wing lies flat in the XY plane
        this.normals = [
            0, 0, 1,  // Bottom-left normal (front face)
            0, 0, 1,  // Bottom-right normal (front face)
            0, 0, 1,  // Top-center normal (front face)
            0, 0, 1,  // Top-left normal (front face)
            0, 0, 1   // Top-right normal (front face)
        ];
    
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
    

    display() {
        super.display();
    }
}
