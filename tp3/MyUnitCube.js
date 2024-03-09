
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
            0.5, -0.5, -0.5,   //7 - Bottom Back Right
            - 0.5, 0.5, 0.5,    //8 - Top Front Left
            0.5, 0.5, 0.5,     //9 - Top Front Right
            -0.5, 0.5, -0.5,   //10 - Top Back Left
            0.5, 0.5, -0.5,    //11 - Top Back Right
            -0.5, -0.5, 0.5,   //12 - Bottom Front Left
            0.5, -0.5, 0.5,    //13 - Bottom Front Right
            -0.5, -0.5, -0.5,  //14 - Bottom Back Left
            0.5, -0.5, -0.5,    //15 - Bottom Back Right
            - 0.5, 0.5, 0.5,    //16 - Top Front Left
            0.5, 0.5, 0.5,     //17 - Top Front Right
            -0.5, 0.5, -0.5,   //18 - Top Back Left
            0.5, 0.5, -0.5,    //19 - Top Back Right
            -0.5, -0.5, 0.5,   //20 - Bottom Front Left
            0.5, -0.5, 0.5,    //21 - Bottom Front Right
            -0.5, -0.5, -0.5,  //22 - Bottom Back Left
            0.5, -0.5, -0.5    //23 - Bottom Back Right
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

        this.normals = [
            //X Axis Normals
            -1, 0, 0, //0
            1, 0, 0, //1
            -1, 0, 0, //2
            1, 0, 0, //3
            -1, 0, 0, //4
            1, 0, 0, //5
            -1, 0, 0, //6
            1, 0, 0, //7
            //Y Axis Normals
            0, 1, 0, //8
            0, 1, 0, //9
            0, 1, 0, //10
            0, 1, 0, //11
            0, -1, 0, //12
            0, -1, 0, //13
            0, -1, 0, //14
            0, -1, 0, //15
            //Z Axis Normals
            0, 0, 1, //16
            0, 0, 1, //17
            0, 0, -1, //18
            0, 0, -1, //19
            0, 0, 1, //20
            0, 0, 1, //21
            0, 0, -1, //22
            0, 0, -1, //23
        ]
        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }
}

