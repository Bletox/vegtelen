

console.log(10 / 0);
console.log(-10 / 0);
console.log(100 / Infinity)
console.lof(typeof Infinity)
console.log(Number.MAX_VALUE * 2)
console.log(typeof Number('Infinity'))

const array = [3, 8, 9, 5, 2, 1]
const n = array.length;
//Legnagyobb érték?
// var max = array[0];
var max = -Infinity;
for (let i = 0; i < n; i++) {
    if (array[i] > max) {
        max = array[i]
    }
}
console.log('Max: ', max)
const array = [0];
for (let i = 0; i < n; i++) {
    if (array[i] > min) {
        min = array[i]
    }
}
console.log('Min: ', min)


// var min = array[0];
var max = -Infinity;
for (let i = 0; i < n; i++) {
    if (array[i] > max) {
        max = array[i]
    }
}
console.log('Max: ', max)