class SurpriseModel {
    constructor() {
        this.currentScreen = 1;
        this.isBloomed = false;
        
        this.finalLetterText = "Bu buketi senin için sevgimi ve başarı dileklerimi göndermesi için hazırladım. Bugünkü sınavında başarılar diliyorum, aşkım benim. Sonuç ne olursa olsun seni çok seviyorum ve her şey çooook güzel olacak, bebeğim. Sana olan inancım ve güvenim sonsuz, bitanem. Sen benim biricik sevgilimsin ve benim için hep değerli olacaksın. Sınavının üstesinden geleceğini biliyorum; her koşulda seni destekliyor ve sana inanıyorum. Seni çok ama çok seviyorum, hatunum benim.";
        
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
