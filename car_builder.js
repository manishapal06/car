// car_builder.js

// -------------------------------------
// CAR CLASS (Product)
// -------------------------------------
class Car {
  constructor(brand, engine, color, sunroof, automaticTransmission) {
    this.brand = brand;
    this.engine = engine;
    this.color = color;
    this.sunroof = sunroof;
    this.automaticTransmission = automaticTransmission;
  }

  getDetails() {
    return `
Car Details:
- Brand: ${this.brand}
- Engine: ${this.engine}
- Color: ${this.color}
- Sunroof: ${this.sunroof ? "Yes" : "No"}
- Automatic Transmission: ${this.automaticTransmission ? "Yes" : "No"}
`;
  }
}

// -------------------------------------
// BUILDER CLASS
// -------------------------------------
class CarBuilder {
  constructor() {
    this.brand = "";
    this.engine = "";
    this.color = "";
    this.sunroof = false;
    this.automaticTransmission = false;
  }

  setBrand(brand) {
    this.brand = brand;
    return this;
  }

  setEngine(engine) {
    this.engine = engine;
    return this;
  }

  setColor(color) {
    this.color = color;
    return this;
  }

  addSunroof(isAdded = true) {
    this.sunroof = isAdded;
    return this;
  }

  setAutomaticTransmission(isAutomatic = true) {
    this.automaticTransmission = isAutomatic;
    return this;
  }

  build() {
    return new Car(
      this.brand,
      this.engine,
      this.color,
      this.sunroof,
      this.automaticTransmission
    );
  }
}

// -------------------------------------
// MAIN FUNCTION (DEMO)
// -------------------------------------
function main() {
  const tesla = new CarBuilder()
    .setBrand("Tesla Model S")
    .setEngine("Electric")
    .setColor("Black")
    .addSunroof(true)
    .setAutomaticTransmission(true)
    .build();

  console.log(tesla.getDetails());
}

main();
