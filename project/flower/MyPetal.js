import { CGFobject } from '../../lib/CGF.js';
import { MyTriangle } from './MyTriangle.js';

export class MyPetal extends CGFobject {
    constructor(scene) {
        super(scene);
        this.triangle1 = new MyTriangle(this.scene);
        this.triangle2 = new MyTriangle(this.scene);
    }

    display() {
        this.scene.pushMatrix();
        this.triangle1.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.scale(-1, -1, 1);
        this.triangle2.display();
        this.scene.popMatrix();
    }
}