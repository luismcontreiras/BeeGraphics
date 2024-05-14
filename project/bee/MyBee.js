import { CGFobject, CGFappearance } from '../../lib/CGF.js';
import { MySphere } from '../MySphere.js';
import { MyEllipsoid } from '../bee/MyEllipsoid.js';
import { MyLeg } from '../bee/MyLeg.js';
import { MyWing } from '../bee/MyWing.js';
import { MyCylinder } from '../bee/MyCylinder.js';

export class MyBee extends CGFobject {
    constructor(scene) {
        super(scene);

        this.headRadius = 0.4;
        this.eyeRadius = 0.1; 

        this.thoraxRadiusX = 0.4; 
        this.thoraxRadiusY = 0.3; 
        this.thoraxRadiusZ = 0.3;

        this.abdomenRadiusX = 0.4; 
        this.abdomenRadiusY = 0.4;
        this.abdomenRadiusZ = 0.6;

        this.wingWidth = 0.5;
        this.wingHeight = 0.3;

        // Initialize bee parts
        this.initHead();
        this.initEyes();
        this.initThorax();
        this.initAbdomen();
        this.initWings();
        this.initAntennae();
        this.initLegs();
        

        // Enable alpha blending for transparency
        this.scene.gl.blendFunc(this.scene.gl.SRC_ALPHA, this.scene.gl.ONE_MINUS_SRC_ALPHA);
        this.scene.gl.enable(this.scene.gl.BLEND);
    }

    initHead() {
        this.head = new MySphere(this.scene, this.headRadius, 20, 20);


        /* For Texture
        this.headMaterial = new CGFappearance(this.scene);
        this.headMaterial.setAmbient(0.8, 0.8, 0.8, 1.0); // Light gray ambient color
        this.headMaterial.setDiffuse(0.8, 0.8, 0.8, 1.0); // Light gray diffuse color
        this.headMaterial.setSpecular(0.2, 0.2, 0.2, 1.0); // Dark gray specular color
        this.headMaterial.setShininess(10.0); // Shininess level
        */

        // For Yellow
        this.headMaterial = new CGFappearance(this.scene);
        this.headMaterial.setAmbient(1.0, 0.8, 0.0, 1.0); // Orange-yellow ambient color
        this.headMaterial.setDiffuse(1.0, 0.8, 0.0, 1.0); // Orange-yellow diffuse color
        this.headMaterial.setSpecular(0.2, 0.2, 0.2, 1.0); // Dark gray specular color
        this.headMaterial.setShininess(10.0); // Shininess level

        /* For Blue
        this.headMaterial = new CGFappearance(this.scene);
        this.headMaterial.setAmbient(0.0, 0.0, 1.0, 1.0); // Blue ambient color
        this.headMaterial.setDiffuse(0.0, 0.0, 1.0, 1.0); // Blue diffuse color
        this.headMaterial.setSpecular(0.2, 0.2, 0.2, 1.0); // Dark gray specular color
        this.headMaterial.setShininess(10.0); // Shininess level
        */

        this.headPosition = [0, 0, 0];

    }

    initEyes() {
        // Create two smaller spheres for the bee's eyes
        this.leftEye = new MySphere(this.scene, this.eyeRadius, 20, 20);
        this.rightEye = new MySphere(this.scene, this.eyeRadius, 20, 20);

        // Define the material for the eyes (black color)
        this.eyeMaterial = new CGFappearance(this.scene);
        this.eyeMaterial.setAmbient(0.0, 0.0, 0.0, 1.0); // Black ambient color
        this.eyeMaterial.setDiffuse(0.0, 0.0, 0.0, 1.0); // Black diffuse color
        this.eyeMaterial.setSpecular(0.0, 0.0, 0.0, 1.0); // Black specular color (no shininess)

        // Calculate positions for the eyes relative to the head
        const eyeY = this.headRadius - 0.4;
        const eyeXOffset = 0.2; // Horizontal offset between the eyes
        const eyeZOffset = 0.3; // Depth offset of the eyes

        this.leftEyePosition = [this.headPosition[0] - eyeXOffset, this.headPosition[1] + eyeY, this.headPosition[2] + eyeZOffset];
        this.rightEyePosition = [this.headPosition[0] + eyeXOffset, this.headPosition[1] + eyeY,  this.headPosition[2] + eyeZOffset];
    }

    initThorax() {
        // Create an ellipsoid for the thorax
        this.thorax = new MyEllipsoid(this.scene, this.thoraxRadiusX, this.thoraxRadiusY, this.thoraxRadiusZ, 20, 20);

        // Define the material for the thorax (yellow color)
        this.thoraxMaterial = new CGFappearance(this.scene);
        this.thoraxMaterial.setAmbient(1.0, 0.8, 0.0, 1.0); // Orange-yellow ambient color
        this.thoraxMaterial.setDiffuse(1.0, 0.8, 0.0, 1.0); // Orange-yellow diffuse color
        this.thoraxMaterial.setSpecular(0.2, 0.2, 0.2, 1.0); // Dark gray specular color
        this.thoraxMaterial.setShininess(10.0); // Shininess level

        // Calculate position for the thorax relative to the head
        const thoraxOffset = 0.3; // Vertical offset of the thorax from the head's center
        const thoraxOffsetz = 0; // Depth offset of the thorax from the head's center
        const thoraxY = this.headRadius - thoraxOffset; // Position the thorax below the head
        const thoraxZ = -this.headRadius - thoraxOffsetz; 

        this.thoraxPosition = [0, this.headPosition[1] + thoraxY, this.headPosition[2] + thoraxZ];
    }

    initAbdomen() {
        // Create an ellipsoid for the abdomen
        this.abdomen = new MyEllipsoid(this.scene, this.abdomenRadiusX, this.abdomenRadiusY, this.abdomenRadiusZ, 20, 20);

        // Define the material for the abdomen (blue color)
        this.abdomenMaterial = new CGFappearance(this.scene);
        this.abdomenMaterial.setAmbient(1.0, 0.8, 0.0, 1.0); // Orange-yellow ambient color
        this.abdomenMaterial.setDiffuse(1.0, 0.8, 0.0, 1.0); // Orange-yellow diffuse color
        this.abdomenMaterial.setSpecular(0.2, 0.2, 0.2, 1.0); // Dark gray specular color
        this.abdomenMaterial.setShininess(10.0); // Shininess level

        const abdomenOffset = 0.2;

        // Position the abdomen relative to the thorax
        const abdomenY = this.thoraxPosition[1]  // Position the abdomen below the thorax
        const abdomenZ = this.thoraxPosition[2] - this.thoraxRadiusZ - abdomenOffset // Position the abdomen below the thorax
        this.abdomenPosition = [0, abdomenY, abdomenZ]; // Center position of the abdomen
    }

    initWings() {
        // Create wings
        this.leftWing = new MyEllipsoid(this.scene, 0.4, 0.2, 0,4, 20, 20);
        this.rightWing = new MyEllipsoid(this.scene, 0.4, 0.2, 0,4, 20, 20);

        this.wingMaterial = new CGFappearance(this.scene);
        this.wingMaterial.setAmbient(0.2, 0.2, 0.2, 0.2); // Light blue ambient color with alpha (semi-transparent)
        this.wingMaterial.setDiffuse(0.4, 0.4, 0.4, 0.4); // Light blue diffuse color with alpha (semi-transparent)
        this.wingMaterial.setSpecular(0.6, 0.6, 0.6, 0.6); // Dark gray specular color
        this.wingMaterial.setShininess(40.0); // Shininess level
        this.wingMaterial.setEmission(0,0,0,0); 

        

        // Position wings relative to the bee's body
        this.leftWingPosition = [this.thoraxPosition[0] - 0.7, this.thoraxPosition[1], this.thoraxPosition[2]]; // Left wing position
        this.rightWingPosition = [this.thoraxPosition[0] + 0.7, this.thoraxPosition[1], this.thoraxPosition[2]];
    }

    initAntennae() {
        this.antennae = new MyEllipsoid(this.scene, 0.05, 0.05, 0.2, 20, 20);


        const antennaeY = this.headRadius - 0.1; // Adjust vertical position
        const antennaeX = this.headRadius * 0.5; // Adjust depth position

        this.antennaePositionLeft = [this.headPosition[0] + antennaeX, this.headPosition[1] + antennaeY, this.headPosition[2] + this.headRadius];
        this.antennaePositionRight = [this.headPosition[0] - antennaeX, this.headPosition[1] + antennaeY, this.headPosition[2] + this.headRadius];

    }

    initLegs() {
        // Initialize two pairs of legs for the bee
        this.frontLegs = new MyLeg(this.scene, 3);
        this.rearLegs = new MyLeg(this.scene, 3);

        this.legMaterial = new CGFappearance(this.scene);
        this.legMaterial.setAmbient(0.0, 0.0, 0.0, 1.0); // Black ambient color
        this.legMaterial.setDiffuse(0.0, 0.0, 0.0, 1.0); // Black diffuse color
        this.legMaterial.setSpecular(0.0, 0.0, 0.0, 1.0); // Black specular color (no shininess)
        

        // Set positions for the legs relative to the body
        this.frontLegPosition = [this.thoraxPosition[0] - 0.2, this.thoraxPosition[1] - 0.2, this.thoraxPosition[2]+0.05]; // Front legs position
        this.frontLegPositionLeft = [this.thoraxPosition[0] + 0.2, this.thoraxPosition[1] - 0.2, this.thoraxPosition[2]+0.05]; // Front legs position
        this.rearLegPosition = [this.thoraxPosition[0] - 0.2, this.thoraxPosition[1] - 0.2, this.thoraxPosition[2]-0.1]; // Rear legs position
        this.rearLegPositionLeft = [this.thoraxPosition[0] + 0.2, this.thoraxPosition[1] - 0.2, this.thoraxPosition[2]-0.1]; // Rear legs position

    }

    display() {

        

        // Display the head
        this.scene.pushMatrix();
        this.headMaterial.apply();
        this.scene.translate(...this.headPosition);
        this.head.display();
        this.scene.popMatrix();

        // Display the left eye
        this.scene.pushMatrix();
        this.scene.translate(...this.leftEyePosition);
        this.eyeMaterial.apply();
        this.leftEye.display();
        this.scene.popMatrix();

        // Display the right eye
        this.scene.pushMatrix();
        this.scene.translate(...this.rightEyePosition);
        this.eyeMaterial.apply();
        this.rightEye.display();
        this.scene.popMatrix();

        // Display the antennae
        this.scene.pushMatrix();
        this.scene.translate(...this.antennaePositionLeft);
        this.scene.rotate(-Math.PI * 0.25, 1, 0, 0);
        this.antennae.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(...this.antennaePositionRight);
        this.scene.rotate(-Math.PI * 0.25, 1, 0, 0);
        this.antennae.display();
        this.scene.popMatrix();

        // Display the thorax
        this.scene.pushMatrix();
        this.scene.translate(...this.thoraxPosition);
        this.thoraxMaterial.apply();
        this.thorax.display();
        this.scene.popMatrix();

        // Display the abdomen
        this.scene.pushMatrix();
        this.scene.translate(...this.abdomenPosition);
        this.abdomenMaterial.apply();
        this.abdomen.display();
        this.scene.popMatrix();

        // Display the legs
        // Front Right
        this.scene.pushMatrix();
        this.legMaterial.apply();
        this.scene.translate(...this.frontLegPosition);
        this.scene.rotate(-Math.PI/4, 0,1,0);
        this.scene.rotate(Math.PI * 0.25, 1,0,0);
        this.frontLegs.display();
        this.scene.popMatrix();
        
        // Front Left
        this.scene.pushMatrix();
        this.legMaterial.apply();
        this.scene.translate(...this.frontLegPositionLeft);
        this.scene.rotate(Math.PI/4, 0,1,0);
        this.scene.rotate(Math.PI * 0.25, 1,0,0);
        this.frontLegs.display();
        this.scene.popMatrix();
        
        // Back Right
        this.scene.pushMatrix();
        this.legMaterial.apply();
        this.scene.translate(...this.rearLegPosition);
        this.scene.rotate(-Math.PI, 0,1,0);
        this.scene.rotate(Math.PI * 0.25, 1,0,0);
        this.rearLegs.display();
        this.scene.popMatrix();
        
        // Back Left
        this.scene.pushMatrix();
        this.legMaterial.apply();
        this.scene.translate(...this.rearLegPositionLeft);
        this.scene.rotate(-Math.PI, 0,1,0);
        this.scene.rotate(Math.PI * 0.25, 1,0,0);
        this.rearLegs.display();
        this.scene.popMatrix();

        // Display the wings
        this.scene.pushMatrix();
        this.scene.translate(...this.leftWingPosition);
        this.scene.rotate(-Math.PI/3, 1,0,0);
        this.wingMaterial.apply(); // Apply wing material
        this.leftWing.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(...this.rightWingPosition);
        this.scene.rotate(-Math.PI/3, 1,0,0);
        this.wingMaterial.apply(); // Apply wing material
        this.scene.gl.enable(this.scene.gl.BLEND);
        this.scene.gl.blendFunc(this.scene.gl.SRC_ALPHA, this.scene.gl.ONE_MINUS_SRC_ALPHA);
        this.rightWing.display();
        this.scene.popMatrix();
    }
}
