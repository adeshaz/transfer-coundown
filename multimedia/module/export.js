export const add =(a, b) => {
  return a + b;
};

export const student =(name, age,school) => {return `my name is ${name}, I am ${age} years old and I study at ${school}`;};
export class Multiply {
    constructor(value1,value2) {
        this.value1 = value1;
        this.value2 = value2;
    }
    multiply() {
        return this.value1 * this.value2;
    }
}
method 2: export default 
