class SurpriseModel {
    constructor() {
        this.currentScreen = 1;
        this.isBloomed = false;
        
        this.finalLetterText = "Bu lale buketini sana sevgimi ve iyi dileklerimi iletmesi için gönderiyorum. Yarın sınava girerken sakın unutma: Sen çok değerlisin, çok akıllısın ve her şeyin en güzelini hak ediyorsun. Soruları tek tek çözerken arkanda sana inanan kocaman bir kalp olduğunu unutma. Uykunu güzelce al, sınav salonuna gülümseyerek gir. Sonuç ne olursa olsun benim biricik sevgilimsin. Seni çok ama çok seviyorum! 💕";
        
        this.screenCallbacks = [];
        this.bloomCallbacks = [];
    }

    setCurrentScreen(screenNumber) {
        this.currentScreen = screenNumber;
        this.notifyScreenChange();
    }

    setBloom(state) {
        this.isBloomed = state;
        this.notifyBloomChange();
    }

    bindScreenChange(callback) {
        this.screenCallbacks.push(callback);
    }

    bindBloomChange(callback) {
        this.bloomCallbacks.push(callback);
    }

    notifyScreenChange() {
        this.screenCallbacks.forEach(callback => callback(this.currentScreen));
    }

    notifyBloomChange() {
        this.bloomCallbacks.forEach(callback => callback(this.isBloomed));
    }

    reset() {
        this.isBloomed = false;
        this.currentScreen = 1;
        this.notifyBloomChange();
        this.notifyScreenChange();
    }
}