import ArrayBufferConverter from './js/ArrayBufferConverter';
import getBuffer from './js/getBuffer';

const converter = new ArrayBufferConverter();
const buffer = getBuffer();

converter.load(buffer);
const jsonString = converter.toString();

console.log('Converted string:', jsonString);
console.log('Parsed object:', JSON.parse(jsonString));

export { ArrayBufferConverter, getBuffer };