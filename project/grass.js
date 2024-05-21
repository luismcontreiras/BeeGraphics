import { CGFappearance, CGFobject, CGFtexture } from '../lib/CGF.js';
import { GrassBlade } from './grassBlade.js';


export class grass extends CGFobject {
    constructor(scene, numBlades) {
        super(scene);
        this.blades = [];
        this.positions = [];
        this.grassAppearance = new CGFappearance(scene);
        this.grassAppearance.setAmbient(0.3, 0.7, 0.3, 1);
        this.grassAppearance.setDiffuse(0.3, 0.7, 0.3, 1);
        this.grassAppearance.setSpecular(0.1, 0.1, 0.1, 1);
        this.grassAppearance.setShininess(10.0);
        for (let i = 0; i < numBlades; i++) {
            let blade = new GrassBlade(scene);
            this.blades.push(blade);
            let x = Math.random() * 50 - 25; // Random x position between -25 and 25
            let z = Math.random() * 50 - 25; // Random z position between -25 and 25
            this.positions.push({x: x, z: z});
        }
    }

    display() {
        this.grassAppearance.apply();
        for (let i = 0; i < this.blades.length; i++) {
            this.scene.pushMatrix();
            let pos = this.positions[i];
            this.scene.translate(pos.x, 0, pos.z);
            this.blades[i].wind(); // Apply wind effect to blade
            this.blades[i].display();
            this.scene.popMatrix();
        }
    }
}