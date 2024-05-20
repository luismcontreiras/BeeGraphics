import {CGFinterface, dat} from '../lib/CGF.js';

/**
* MyInterface
* @constructor
*/
export class MyInterface extends CGFinterface {
    constructor() {
        super();
    }

    init(application) {
        // call CGFinterface init
        super.init(application);
        
        // init GUI. For more information on the methods, check:
        // https://github.com/dataarts/dat.gui/blob/master/API.md
        this.gui = new dat.GUI();

        //Checkbox element in GUI
        this.gui.add(this.scene, 'displayAxis').name('Display Axis');

        //Slider element in GUI
        this.gui.add(this.scene, 'scaleFactor', 0.1, 5).name('Scale Factor');

        this.gui.add(this.scene.bee, 'scaleFactor', 0.5, 3).name('Scale Factor Bee');
        this.gui.add(this.scene.bee, 'speedFactor', 0.1, 3).name('Speed Factor');

        //return true;

        this.initKeys();
    }

    initKeys() {
        // Create reference from the scene to the GUI
        this.scene.gui = this;

        // Disable the processKeyboard function
        this.processKeyboard = function() {};

        // Create a named array to store which keys are being pressed
        this.activeKeys = {};
        this.lastKeyPressed = null;
    }

    processKeyDown(event) {
        // Called when a key is pressed down
        // Mark it as active in the array
        this.activeKeys[event.code] = true;
    }

    processKeyUp(event) {
        // Called when a key is released, mark it as inactive in the array
        this.activeKeys[event.code] = false;
    }

    isKeyPressed(keyCode) {
        // Returns true if a key is marked as pressed, false otherwise
        return this.activeKeys[keyCode] || false;
    }
}
