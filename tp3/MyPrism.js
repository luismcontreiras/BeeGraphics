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
        for (var j = 0; j < this.stacks; j++) {
            for (var i = 0; i < this.slices; i++) {
                var x = Math.cos(ang);
                var y = Math.sin(ang);
                // Vertices da base
                this.vertices.push(x, y, j);

                // Vertices do topo
                this.vertices.push(x, y, j+1);

                ang += alpha;
            }
        }
        // Índices
        for (var j = 0; j < this.stacks; j++) {
            for (var i = j * this.slices * 2; i < this.slices * 2 * (j + 1); i += 2) {
                this.indices.push(i, (i + 1) % (this.slices * 2) + (j * this.slices * 2), (i + 2) % (this.slices * 2) + (j * this.slices * 2));
                this.indices.push((i + 2) % (this.slices * 2) + (j * this.slices * 2),(i + 1) % (this.slices * 2) + (j * this.slices * 2),i);
                this.indices.push((i + 1) % (this.slices * 2) + (j * this.slices * 2), (i + 3) % (this.slices * 2) + (j * this.slices * 2), (i + 2) % (this.slices * 2) + (j * this.slices * 2));
                this.indices.push((i + 2) % (this.slices * 2) + (j * this.slices * 2),(i + 3) % (this.slices * 2) + (j * this.slices * 2),(i + 1) % (this.slices * 2) + (j * this.slices * 2));
            }
        }

        for (var j = 0; j < this.stacks; j++) {
            for (var i = 0; i < this.slices; i++) {
                var x = Math.cos(ang);
                var y = Math.sin(ang);
                // Vertices da base
                this.vertices.push(x, y, j);

                // Vertices do topo
                this.vertices.push(x, y, j+1);

                ang += alpha;
            }
        }

        for (var j = 0; j < this.stacks; j++) {
            for (var i = 0; i < this.slices; i++) {
                var normalX, normalY;
        
                normalX = Math.cos(alpha * i + alpha / 2);
                normalY = Math.sin(alpha * i + alpha / 2);
                
        
                // Normals da base
                this.normals.push(normalX, normalY, 0);
                // Normals do topo
                this.normals.push(normalX, normalY, 0);
            }
        }

        for (var j = 0; j < this.stacks; j++) {
            for (var i = 0; i < this.slices; i++) {
                var normalX, normalY;
    
                normalX = Math.cos(alpha * i - alpha / 2);
                normalY = Math.sin(alpha * i - alpha / 2);
                
        
                // Normals da base
                this.normals.push(normalX, normalY, 0);
                // Normals do topo
                this.normals.push(normalX, normalY, 0);
            }
        }
            
        

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
    }