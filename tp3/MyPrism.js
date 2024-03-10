import { CGFobject } from '../lib/CGF.js';

export class MyPrism extends CGFobject {
    constructor(scene, slices, stacks) {
        super(scene);

        this.slices = slices;
        this.stacks = stacks;

        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];

        var ang = 0;
        var alpha = (2 * Math.PI) / this.slices;

        // Vertices
        for (var i = 0; i < this.slices; i++) {
            var x = Math.cos(ang);
            var y = Math.sin(ang);

            // Vertices da base
            this.vertices.push(x, y, 0);

            // Vertices do topo
            this.vertices.push(x, y, 1);

            ang += alpha;
        }

        // Índices
        for (var i = 0; i < this.slices * 2; i += 2) {
            this.indices.push((i + 2) % (this.slices * 2), (i + 1) % (this.slices * 2), i);
            this.indices.push((i + 2) % (this.slices * 2), (i + 3) % (this.slices * 2), i+1);

            this.indices.push(i, (i + 1) % (this.slices * 2), (i + 2) % (this.slices * 2));
            this.indices.push(i + 1, (i + 3) % (this.slices * 2), (i + 2) % (this.slices * 2));
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
    }