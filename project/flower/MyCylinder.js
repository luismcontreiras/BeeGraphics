import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';

export class MyCylinder extends CGFobject {
    constructor(scene, stacks, radius, color) {
        super(scene);
        this.stacks = stacks;
        this.radius = radius;
        this.CylinderMaterial = new CGFappearance(this.scene);
        this.CylinderTexture = new CGFtexture(this.scene, "./images/stem.jpg");
        this.CylinderMaterial.setTexture(this.CylinderTexture);
        this.CylinderMaterial.setTextureWrap('REPEAT', 'REPEAT');
        this.CylinderMaterial.setAmbient(0.3, 0.3, 0.3, 1);
        this.CylinderMaterial.setDiffuse(color[0], color[1], color[2], 1);
        this.CylinderMaterial.setSpecular(0.5, 0.5, 0.5, 1);
        this.CylinderMaterial.setShininess(10.0);

        this.initBuffers();
    }
    initBuffers() {
        this.slices = 50;
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        var ang = 0;
        var alpha = (2 * Math.PI) / this.slices;

        // Vertices
        for (var j = 0; j <= this.stacks; j++) {
            var radius = this.radius;

            for (var i = 0; i < this.slices; i++) {
                var x = radius * Math.cos(ang);
                var y = radius * Math.sin(ang);
                this.vertices.push(x, y, j);

                this.normals.push(x, y, 0);

                this.texCoords.push(i / this.slices, j / this.stacks);

                ang += alpha;
            }
        }

        // Indices
        for (var j = 0; j < this.stacks; j++) {
            for (var i = 0; i < this.slices; i++) {
                var base = j * this.slices + i;
                var next = base + this.slices;

                this.indices.push(base, next, (base + 1) % this.slices + j * this.slices);
                this.indices.push(next, (next + 1) % this.slices + (j + 1) * this.slices, (base + 1) % this.slices + j * this.slices);

                this.indices.push((base + 1) % this.slices + j * this.slices, next, base);
                this.indices.push((base + 1) % this.slices + j * this.slices, (next + 1) % this.slices + (j + 1) * this.slices, next);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
    display() {
        this.CylinderMaterial.apply();
        super.display();
    }
}