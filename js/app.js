document.addEventListener('DOMContentLoaded', () => {
    const model = new SurpriseModel();
    const view = new SurpriseView();
    const controller = new SurpriseController(model, view);
    
    controller.init();
});