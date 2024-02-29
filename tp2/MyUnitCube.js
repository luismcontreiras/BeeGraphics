
import { CGFobject } from '../lib/CGF.js';
/**
 * MyUnitCube
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCube extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [
            -0.5, 0.5, 0.5,    //0 - Top Front Left
            0.5, 0.5, 0.5,     //1 - Top Front Right
            -0.5, 0.5, -0.5,   //2 - Top Back Left
            0.5, 0.5, -0.5,    //3 - Top Back Right
            -0.5, -0.5, 0.5,   //4 - Bottom Front Left
            0.5, -0.5, 0.5,    //5 - Bottom Front Right
            -0.5, -0.5, -0.5,  //6 - Bottom Back Left
            0.5, -0.5, -0.5    //7 - Bottom Back Right
        ];

        this.indices = [
            0, 1, 2, // Top
            3, 2, 1, //

            6, 5, 4, // Bottom
            5, 6, 7, //

            1, 5, 3, // Right
            7, 3, 5, //

            2, 4, 0, // Left
            2, 6, 4, //

            5, 0, 4, // Front
            5, 1, 0, //

            7, 6, 2, // Back
            2, 3, 7, //
        ];

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }
}

