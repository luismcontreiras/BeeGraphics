import { CGFobject, CGFappearance } from '../../lib/CGF.js';
import { MySphere } from '../MySphere.js';
import { MyEllipsoid } from '../bee/MyEllipsoid.js';
import { MyLeg } from '../bee/MyLeg.js';
import { MyWing } from '../bee/MyWing.js';

export class MyBee extends CGFobject {
    constructor(scene) {
        super(scene);

        this.headRadius = 0.4;
        this.eyeRadius = 0.1; 
        this.eyeOffset = 0.25;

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
        this.headMaterial.setAmbient(1.0, 1.0, 0.0, 1.0); // Yellow ambient color
        this.headMaterial.setDiffuse(1.0, 1.0, 0.0, 1.0); // Yellow diffuse color
        this.headMaterial.setSpecular(0.2, 0.2, 0.2, 1.0); // Dark gray specular color
        this.headMaterial.setShininess(10.0); // Shininess level

        /* For Blue
        this.headMaterial = new CGFappearance(this.scene);
        this.headMaterial.setAmbient(0.0, 0.0, 1.0, 1.0); // Blue ambient color
        this.headMaterial.setDiffuse(0.0, 0.0, 1.0, 1.0); // Blue diffuse color
        this.headMaterial.setSpecular(0.2, 0.2, 0.2, 1.0); // Dark gray specular color
        this.headMaterial.setShininess(10.0); // Shininess level
        */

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
        const eyeY = this.headRadius - this.eyeOffset;
        const eyeXOffset = 0.2; // Horizontal offset between the eyes
        const eyeZOffset = 0.3; // Depth offset of the eyes

        this.leftEyePosition = [-eyeXOffset, eyeY, eyeZOffset];
        this.rightEyePosition = [eyeXOffset, eyeY, eyeZOffset];
    }

    initThorax() {
        // Create an ellipsoid for the thorax
        this.thorax = new MyEllipsoid(this.scene, this.thoraxRadiusX, this.thoraxRadiusY, this.thoraxRadiusZ, 20, 20);

        // Define the material for the thorax (yellow color)
        this.thoraxMaterial = new CGFappearance(this.scene);
        this.thoraxMaterial.setAmbient(1.0, 1.0, 0.0, 1.0); // Yellow ambient color
        this.thoraxMaterial.setDiffuse(1.0, 1.0, 0.0, 1.0); // Yellow diffuse color
        this.thoraxMaterial.setSpecular(0.2, 0.2, 0.2, 1.0); // Dark gray specular color
        this.thoraxMaterial.setShininess(10.0); // Shininess level

        // Calculate position for the thorax relative to the head
        const thoraxOffset = 0.3; // Vertical offset of the thorax from the head's center
        const thoraxOffsetz = 0; // Depth offset of the thorax from the head's center
        const thoraxY = this.headRadius - thoraxOffset; // Position the thorax below the head
        const thoraxZ = -this.headRadius - thoraxOffsetz; 

        this.thoraxPosition = [0, thoraxY, thoraxZ];
    }

    initAbdomen() {
        // Create an ellipsoid for the abdomen
        this.abdomen = new MyEllipsoid(this.scene, this.abdomenRadiusX, this.abdomenRadiusY, this.abdomenRadiusZ, 20, 20);

        // Define the material for the abdomen (blue color)
        this.abdomenMaterial = new CGFappearance(this.scene);
        this.abdomenMaterial.setAmbient(1.0, 1.0, 0.0, 1.0); // Yellow ambient color
        this.abdomenMaterial.setDiffuse(1.0, 1.0, 0.0, 1.0); // Yellow diffuse color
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
        this.leftWing = new MyWing(this.scene, this.wingWidth, this.wingHeight);
        this.rightWing = new MyWing(this.scene, this.wingWidth, this.wingHeight);

        // Position wings relative to the bee's body
        this.leftWingPosition = [this.thoraxPosition[0] - 0.5, this.thoraxPosition[1], this.thoraxPosition[2]]; // Left wing position
        this.rightWingPosition = [this.thoraxPosition[0] + 0.5, this.thoraxPosition[1], this.thoraxPosition[2]];
    }

    initAntennae() {
        // Define antennae (e.g., thin cylinders)
        // Apply material and texture
        // Use appropriate scaling and positioning
    }

    initLegs() {
        // Initialize two pairs of legs for the bee
        this.frontLegs = new MyLeg(this.scene, 5);
        this.rearLegs = new MyLeg(this.scene, 4);

        // Set positions for the legs relative to the body
        this.frontLegPosition = [-0.3, -0.5, 0]; // Front legs position
        this.rearLegPosition = [0.3, -0.5, 0]; // Rear legs position
    }

    display() {
        

        // Display the head
        this.scene.pushMatrix();
        this.headMaterial.apply();
        this.scene.pushMatrix();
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
        this.scene.pushMatrix();
        this.scene.translate(...this.frontLegPosition);
        this.frontLegs.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(...this.rearLegPosition);
        this.rearLegs.display();
        this.scene.popMatrix();

        // Display the wings
        this.scene.pushMatrix();
        this.scene.translate(...this.leftWingPosition);
        this.leftWing.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(...this.rightWingPosition);
        this.rightWing.display();
        this.scene.popMatrix();
    }
}
