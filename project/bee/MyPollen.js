import { CGFappearance, CGFobject, CGFtexture } from '../../lib/CGF.js';
import { MyEllipsoid } from './MyEllipsoid.js';

export class MyPollen extends CGFobject {
    constructor(scene, PollenMaterial, x = null, y = null, z = null, fake = false) {
        super(scene);
        this.PollenMaterial = PollenMaterial;
        this.x = x;
        this.y = y;
        this.z = z;
        this.randomAngle = Math.random() * 10 * 2 * Math.PI;
        if (fake) {
            this.ellipsoid = new MyEllipsoid(this.scene, 0, 0, 0, 20, 20, true);
        }
        else {
            this.ellipsoid = new MyEllipsoid(this.scene, 0.4, 0.2, 0.2, 20, 20);
        }
    }

    display() {
        this.scene.pushMatrix();
        this.PollenMaterial.apply();
        //this.scene.rotate(this.randomAngle, 0, 1, 0);
        this.ellipsoid.display();
        this.scene.popMatrix();
    }
}