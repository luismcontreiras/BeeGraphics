import { CGFobject } from '../../lib/CGF.js';

/**
 * MyTriangle
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTriangle extends CGFobject {
    constructor(scene, height) {
        super(scene);
        this.height = height;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [
            -1.5, 0, 0,	//0
            0, -this.height, 0,	//1
            1.5, 0, 0,	//2
            -1.5, 0, 0,	//3
            0, -this.height, 0,	//4
            1.5, 0, 0,	//5
        ];

        //Counter-clockwise reference of vertices
        this.indices = [
            0, 1, 2, // front face
            5, 4, 3  // back face
        ];

        this.normals = [
            0, 0, 1, // normals for front face
            0, 0, 1,
            0, 0, 1,
            0, 0, -1, // normals for back face
            0, 0, -1,
            0, 0, -1,
        ];

        this.texCoords = [
            0, 0.5,
            0, 1,
            0.5, 1,
            0, 0.5,
            0, 1,
            0.5, 1,
        ];
        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }
}
