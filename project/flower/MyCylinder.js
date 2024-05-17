import { CGFobject, CGFappearance } from '../../lib/CGF.js';

export class MyCylinder extends CGFobject {
    constructor(scene, stacks, radius, color) {
        super(scene);
        this.stacks = stacks;
        this.radius = radius;
        this.StemMaterial = new CGFappearance(this.scene);
        this.StemMaterial.setAmbient(0.3, 0.3, 0.3, 1);
        this.StemMaterial.setDiffuse(color[0], color[1], color[2], 1);
        this.StemMaterial.setSpecular(0.5, 0.5, 0.5, 1);
        this.StemMaterial.setShininess(10.0);

        this.initBuffers();
    }
    initBuffers() {
        this.slices = 50;
        this.vertices = [];
        this.indices = [];
        this.normals = [];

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
        this.StemMaterial.apply();
        super.display();
    }
}