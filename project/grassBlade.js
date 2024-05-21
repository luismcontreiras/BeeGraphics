import { CGFappearance, CGFobject, CGFtexture } from '../lib/CGF.js';


export class GrassBlade extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    wind() {
        // Define wind parameters
        const windStrength = Math.random() * 0.04 - 0.02; // Random wind strength between -0.02 and 0.02
        const maxAngle = Math.PI / 12; // Maximum angle of oscillation (about 15 degrees)
    
        // Loop through each segment of the grass blade
        for (let i = 0; i < this.segments; i++) {
            // Calculate the angle of oscillation for this segment
            const angle = windStrength * (i / (this.segments - 1)) * maxAngle;
            
            // Calculate the sine and cosine of the angle
            const sinAngle = Math.sin(angle);
            const cosAngle = Math.cos(angle);
    
            // Define the indices of the vertices for this segment
            const startIndex = i * (this.segments + 1);
            const endIndex = (i + 1) * (this.segments + 1);
    
            // Oscillate each vertex in this segment
            for (let j = startIndex; j < endIndex; j++) {
                // Calculate the original x and z coordinates of the vertex
                const originalX = this.originalVertices[j * 3];
                const originalZ = this.originalVertices[j * 3 + 2];
    
                // Calculate the new x and z coordinates after oscillation
                const newX = originalX + windStrength * originalX * sinAngle;
                const newZ = originalZ + windStrength * originalZ * cosAngle;
    
                // Update the vertex coordinates
                this.vertices[j * 3] = newX;
                this.vertices[j * 3 + 2] = newZ;
            }
        }
    
        this.initBuffers(); // Update the buffers to apply the changes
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
    
        // Define the size of the blade with some randomness
        let height = 1 + Math.random() * 0.5;
        let width = 0.05 + Math.random() * 0.05;
    
        // Define the curvature of the blade
        let curve = Math.random() * 0.05;
    
        // Define the number of segments
        let segments = 5;
    
        // Define the vertices, indices, and normals of the blade
        for (let i = 0; i <= segments; i++) {
            let y = (height / segments) * i;
            let curveOffset = curve * (i / segments);
    
            this.vertices.push(0, y, curveOffset); // Only one x-coordinate for the triangle
        }
    
        // Define the base vertices of the blade
        this.vertices.push(-width / 2, 0, 0);
        this.vertices.push(width / 2, 0, 0);
    
        for (let i = 0; i < segments; i++) {
            let baseIndex = i;
            this.indices.push(baseIndex, baseIndex + 1, segments + 1); // Base left vertex
            this.indices.push(baseIndex + 1, segments + 2, baseIndex); // Base right vertex
    
            this.normals.push(0, 0, 1);
        }
    
        // Define the normals for the base vertices
        this.normals.push(0, 0, 1);
        this.normals.push(0, 0, 1);
    
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}