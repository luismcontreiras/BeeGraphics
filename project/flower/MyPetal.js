import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';
import { MyTriangle } from './MyTriangle.js';

export class MyPetal extends CGFobject {
    constructor(scene, height, angle, color) {
        super(scene);
        this.angle = angle;
        this.height = height / 2;
        this.triangle1 = new MyTriangle(this.scene, this.height);
        this.triangle2 = new MyTriangle(this.scene, this.height);
        this.PetalMaterial = new CGFappearance(this.scene);
        this.PetalTexture = new CGFtexture(this.scene, "./images/flower.jpg");
        this.PetalMaterial.setTexture(this.PetalTexture);
        this.PetalMaterial.setTextureWrap('REPEAT', 'REPEAT');
        this.PetalMaterial.setAmbient(0.3, 0.3, 0.3, 1);
        this.PetalMaterial.setDiffuse(color[0], color[1], color[2], 1);
        this.PetalMaterial.setSpecular(0.5, 0.5, 0.5, 1);
        this.PetalMaterial.setShininess(10.0);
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