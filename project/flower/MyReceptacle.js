import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';

export class MyReceptacle extends CGFobject {
    constructor(scene, radius, color) {
        super(scene);
        this.radius = radius;
        this.ReceptacleMaterial = new CGFappearance(this.scene);
        this.ReceptacleTexture = new CGFtexture(this.scene, "./images/stem.jpg");
        this.ReceptacleMaterial.setTexture(this.ReceptacleTexture);
        this.ReceptacleMaterial.setTextureWrap('REPEAT', 'REPEAT');
        this.ReceptacleMaterial.setAmbient(color[0], color[1], color[2], 1.0);
        this.ReceptacleMaterial.setDiffuse(color[0], color[1], color[2], 1.0);
        this.ReceptacleMaterial.setSpecular(1.0, 1.0, 1.0, 1.0);
        this.ReceptacleMaterial.setShininess(10.0);
        this.initBuffers();
    }

    initBuffers() {
        this.stacks = 50;
        this.slices = 50;
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        // Generate vertices, normals and texture coordinates
        for (let i = 0; i <= this.stacks; i++) {
            let theta = Math.PI * i / this.stacks;
            let sinTheta = Math.sin(theta);
            let cosTheta = Math.cos(theta);

            for (let j = 0; j <= this.slices; j++) {
                let phi = 2 * Math.PI * j / this.slices;
                let sinPhi = Math.sin(phi);
                let cosPhi = Math.cos(phi);

                let x = cosPhi * sinTheta;
                let y = cosTheta;
                let z = sinPhi * sinTheta;

                this.normals.push(x, y, z);
                this.vertices.push(this.radius * x, this.radius * y, this.radius * z);
                this.texCoords.push(j / this.slices, i / this.stacks);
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

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
        //this.enableNormalViz();
    }
    display() {
        this.ReceptacleMaterial.apply();
        super.display();
    }
}