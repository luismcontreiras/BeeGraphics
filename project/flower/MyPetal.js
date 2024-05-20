import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';
import { MyTriangle } from './MyTriangle.js';

export class MyPetal extends CGFobject {
    constructor(scene, height, angle, PetalMaterial) {
        super(scene);
        this.angle = angle;
        this.height = height / 2;
        this.PetalMaterial = PetalMaterial;
        this.triangle1 = new MyTriangle(this.scene, this.height);
        this.triangle2 = new MyTriangle(this.scene, this.height);
        this.initBuffers();
    }

    display() {
        this.PetalMaterial.apply();
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.triangle1.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.rotate(-this.angle, 1, 0, 0);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.triangle2.display();
        this.scene.popMatrix();
    }
}