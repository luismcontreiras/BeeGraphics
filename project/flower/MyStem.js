import { CGFobject } from '../../lib/CGF.js';

export class MyStem extends CGFobject {
    constructor(scene, radius, slices, stacks) {
        super(scene);

        this.slices = slices;
        this.stacks = stacks;
        this.radius = radius;

        this.initBuffers();
    }

    initBuffers() {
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

        // Índices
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
}