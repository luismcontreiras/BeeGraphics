import { CGFappearance, CGFobject, CGFtexture } from '../lib/CGF.js';


export class GrassBlade extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    wind() {

        const windStrength = Math.random() * 0.04 - 0.02;
        const maxAngle = Math.PI / 12;

        for (let i = 0; i < this.segments; i++) {
            const angle = windStrength * (i / (this.segments - 1)) * maxAngle;

            const sinAngle = Math.sin(angle);
            const cosAngle = Math.cos(angle);

            const startIndex = i * (this.segments + 1);
            const endIndex = (i + 1) * (this.segments + 1);

            for (let j = startIndex; j < endIndex; j++) {
                const originalX = this.originalVertices[j * 3];
                const originalZ = this.originalVertices[j * 3 + 2];

                const newX = originalX + windStrength * originalX * sinAngle;
                const newZ = originalZ + windStrength * originalZ * cosAngle;

                this.vertices[j * 3] = newX;
                this.vertices[j * 3 + 2] = newZ;
            }
        }

        this.initBuffers();
    }

    takePollen() {
        let minDist = Infinity;
        let closestI = null;
        let closestJ = null;

        if (this.y < 35 && this.y > 2 && this.velocityVert == 0) {
            for (let i = 0; i < this.pollens.length; i++) {
                for (let j = 0; j < this.pollens[i].length; j++) {
                    let dx = this.x - this.pollens[i][j].x;
                    let dy = this.y - this.pollens[i][j].y;
                    let dz = this.z - this.pollens[i][j].z;
                    let dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                    if (dist < minDist) {
                        minDist = dist;
                        closestI = i;
                        closestJ = j;
                    }
                }
            }
            if (closestI !== null && closestJ !== null) {
                this.pollens[closestI].splice(closestJ, 1);
                console.log(this.pollens);
            }

        }
    }


    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];

        let height = 1 + Math.random() * 0.5;
        let width = 0.05 + Math.random() * 0.05;

        let curve = Math.random() * 0.05;

        let segments = 5;

        for (let i = 0; i <= segments; i++) {
            let y = (height / segments) * i;
            let curveOffset = curve * (i / segments);

            this.vertices.push(0, y, curveOffset);
        }

        this.vertices.push(-width / 2, 0, 0);
        this.vertices.push(width / 2, 0, 0);

        for (let i = 0; i < segments; i++) {
            let baseIndex = i;
            this.indices.push(baseIndex, baseIndex + 1, segments + 1);
            this.indices.push(baseIndex + 1, segments + 2, baseIndex);

            this.normals.push(0, 0, 1);
        }

        this.normals.push(0, 0, 1);
        this.normals.push(0, 0, 1);

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}