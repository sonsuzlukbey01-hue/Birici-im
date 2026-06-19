class SurpriseController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        this.model.bindScreenChange(screen => this.view.renderScreen(screen));
        this.model.bindBloomChange(isBloomed => this.view.renderBloom(isBloomed));

        this.view.bindStartClick(() => this.handleStart());
        this.view.bindContinueClick(() => this.handleContinue());
        this.view.bindFlowerClick(() => this.handleFlowerClick());
        this.view.bindRestartClick(() => this.handleRestart());
    }

    init() {
        this.view.initTexts(this.model.finalLetterText);
    }

    handleStart() {
        this.model.setCurrentScreen(2);
    }

    handleContinue() {
        this.model.setCurrentScreen(3);
    }

    handleFlowerClick() {
        if (this.model.isBloomed) return;

        this.model.setBloom(true);

        setTimeout(() => {
            this.model.setCurrentScreen(4);
        }, 1800);
    }

    handleRestart() {
        this.model.reset();
    }
}