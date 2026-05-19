const prostokat = {
    szerokosc: 0,
    wysokosc: 0,

    get pole() {
        return this.szerokosc * this.wysokosc;
    },

    get obwod() {
        return 2 * (this.szerokosc + this.wysokosc);
    }
};

prostokat.szerokosc = 5;
prostokat.wysokosc = 10;
console.log("Szerokość: " + prostokat.szerokosc + " Wysokość: " + prostokat.wysokosc);
console.log("Pole: " + prostokat.pole);
console.log("Obwod: " + prostokat.obwod);

