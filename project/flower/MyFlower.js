import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';
import { MyPetal } from './MyPetal.js';
import { MyReceptacle } from './MyReceptacle.js';
import { MyStem } from './MyStem.js';

export class MyFlower extends CGFobject {
    constructor(scene, outer_radius, petal_count, petal_color, receptacle_radius, receptacle_color, stem_stacks, stem_total, stem_radius, stem_color) {
        super(scene);
        this.outer_radius = outer_radius;
        this.petal_count = petal_count;
        this.petal_color = petal_color;
        this.receptacle_radius = receptacle_radius;
        this.receptacle_color = receptacle_color;
        this.stem_stacks = stem_stacks;
        this.stem_radius = stem_radius;
        this.stem_color = stem_color;
        this.petal_height = outer_radius - receptacle_radius;
        this.stem_total = stem_total;

        this.CylinderMaterial = new CGFappearance(this.scene);
        this.CylinderTexture = new CGFtexture(this.scene, "./images/stem.jpg");
        this.CylinderMaterial.setTexture(this.CylinderTexture);
        this.CylinderMaterial.setTextureWrap('REPEAT', 'REPEAT');
        this.CylinderMaterial.setAmbient(0.3, 0.3, 0.3, 1);
        this.CylinderMaterial.setDiffuse(stem_color[0], stem_color[1], stem_color[2], 1);
        this.CylinderMaterial.setSpecular(0.5, 0.5, 0.5, 1);
        this.CylinderMaterial.setShininess(10.0);

        this.LeafMaterial = new CGFappearance(this.scene);
        this.LeafTexture = new CGFtexture(this.scene, "./images/leaf.jpg");
        this.LeafMaterial.setTexture(this.LeafTexture);
        this.LeafMaterial.setTextureWrap('REPEAT', 'REPEAT');
        this.LeafMaterial.setAmbient(0.3, 0.3, 0.3, 1);
        this.LeafMaterial.setDiffuse(stem_color[0], stem_color[1], stem_color[2], 1);
        this.LeafMaterial.setSpecular(0.5, 0.5, 0.5, 1);
        this.LeafMaterial.setShininess(10.0);

        this.PetalMaterial = new CGFappearance(this.scene);
        this.PetalTexture = new CGFtexture(this.scene, "./images/flower.jpg");
        this.PetalMaterial.setTexture(this.PetalTexture);
        this.PetalMaterial.setTextureWrap('REPEAT', 'REPEAT');
        this.PetalMaterial.setAmbient(0.3, 0.3, 0.3, 1);
        this.PetalMaterial.setDiffuse(petal_color[0], petal_color[1], petal_color[2], 1);
        this.PetalMaterial.setSpecular(0.5, 0.5, 0.5, 1);
        this.PetalMaterial.setShininess(10.0);

        this.ReceptacleMaterial = new CGFappearance(this.scene);
        this.ReceptacleTexture = new CGFtexture(this.scene, "./images/stem.jpg");
        this.ReceptacleMaterial.setTexture(this.ReceptacleTexture);
        this.ReceptacleMaterial.setTextureWrap('REPEAT', 'REPEAT');
        this.ReceptacleMaterial.setAmbient(0.3, 0.3, 0.3, 1);
        this.ReceptacleMaterial.setDiffuse(receptacle_color[0], receptacle_color[1], receptacle_color[2], 1);
        this.ReceptacleMaterial.setSpecular(1.0, 1.0, 1.0, 1.0);
        this.ReceptacleMaterial.setShininess(10.0);

        this.petals = [];
        for (let i = 0; i < petal_count; i++) {
            let minAngle = 20 * Math.PI / 180;
            let maxAngle = 60 * Math.PI / 180;
            let petal_angle = Math.random() * (maxAngle - minAngle) + minAngle;
            this.petals.push(new MyPetal(this.scene, this.petal_height, petal_angle, this.PetalMaterial));
        }

        this.receptacle = new MyReceptacle(this.scene, receptacle_radius, this.ReceptacleMaterial);
        this.stem = new MyStem(this.scene, stem_stacks, stem_radius, this.CylinderMaterial, this.LeafMaterial);
    }

    display() {
        this.scene.pushMatrix();
        this.stem.display();
        this.scene.popMatrix();


        // Display the receptacle
        this.scene.pushMatrix();
        this.receptacle.display();
        this.scene.popMatrix();

        for (let i = 0; i < this.petals.length; i++) {
            this.scene.pushMatrix();
            if (this.petals.length % 2 == 0) {
                this.scene.rotate(i * 2 * Math.PI / this.petals.length + Math.PI / 6, 0, 1, 0);
            }
            else {
                this.scene.rotate(i * 2 * Math.PI / this.petals.length + Math.PI / 6, 0, 1, 0);
            }
            this.scene.rotate(5 * Math.PI / 180, 1, 0, 0);
            this.scene.translate(0, 0, this.receptacle_radius + this.petal_height / 2);
            this.petals[i].display();
            this.scene.popMatrix();
        }

    }
}