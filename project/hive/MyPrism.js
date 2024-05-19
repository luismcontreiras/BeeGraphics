import { CGFobject } from '../../lib/CGF.js';

/**
 * MyTrapezoidPrism
 * @constructor
 * @param {MyScene} scene - Reference to MyScene object
 */
export class MyPrism extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [
            // Bottom vertices
            -0.5, -0.5, 0,
            0.5, -0.5, 0,
            0.3, 0.5, 0,
            -0.3, 0.5, 0,
            // Top vertices
            -0.5, -0.5, 1,
            0.5, -0.5, 1,
            0.3, 0.5, 1,
            -0.3, 0.5, 1
        ];

        this.indices = [
            // Bottom face
            2, 1, 0,
            3, 2, 0,
            // Top face
            5, 6, 4,
            6, 7, 4,
            // Side faces
            5, 4, 0,
            5, 0, 1,
            6, 5, 1,
            6, 1, 2,
            7, 6, 2,
            7, 2, 3,
            4, 7, 3,
            4, 3, 0
        ];

        this.texCoords = [
            // Bottom vertices
            0, 1,
            1, 1,
            1, 0,
            0, 0,
            // Top vertices
            0, 1,
            1, 1,
            1, 0,
            0, 0
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}
