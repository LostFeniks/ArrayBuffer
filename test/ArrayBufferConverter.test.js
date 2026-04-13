import ArrayBufferConverter from '../src/js/ArrayBufferConverter';
import getBuffer from '../src/js/getBuffer';

describe('ArrayBufferConverter', () => {
  let converter;
  let buffer;

  beforeEach(() => {
    converter = new ArrayBufferConverter();
    buffer = getBuffer();
  });

  describe('load method', () => {
    test('should load valid ArrayBuffer', () => {
      expect(() => converter.load(buffer)).not.toThrow();
      expect(converter.buffer).toBe(buffer);
    });

    test('should throw error when loading non-ArrayBuffer', () => {
      expect(() => converter.load({})).toThrow('Invalid buffer: expected ArrayBuffer');
      expect(() => converter.load(null)).toThrow('Invalid buffer: expected ArrayBuffer');
      expect(() => converter.load(123)).toThrow('Invalid buffer: expected ArrayBuffer');
      expect(() => converter.load('string')).toThrow('Invalid buffer: expected ArrayBuffer');
      expect(() => converter.load(undefined)).toThrow('Invalid buffer: expected ArrayBuffer');
    });

    test('should throw error when loading empty value', () => {
      expect(() => converter.load()).toThrow('Invalid buffer: expected ArrayBuffer');
    });
  });

  describe('toString method', () => {
    test('should convert ArrayBuffer to string correctly', () => {
      converter.load(buffer);
      const result = converter.toString();
      const expected = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';
      expect(result).toBe(expected);
    });

    test('should throw error when no buffer loaded', () => {
      expect(() => converter.toString()).toThrow('No buffer loaded');
    });

    test('should handle empty buffer', () => {
      const emptyBuffer = new ArrayBuffer(0);
      converter.load(emptyBuffer);
      const result = converter.toString();
      expect(result).toBe('');
    });

    test('should convert buffer with single character', () => {
      const data = 'A';
      const singleBuffer = new ArrayBuffer(data.length * 2);
      const bufferView = new Uint16Array(singleBuffer);
      bufferView[0] = data.charCodeAt(0);
      
      converter.load(singleBuffer);
      const result = converter.toString();
      expect(result).toBe('A');
    });
  });

  describe('Integration test', () => {
    test('should work with getBuffer function', () => {
      const testBuffer = getBuffer();
      converter.load(testBuffer);
      const result = converter.toString();
      
      expect(typeof result).toBe('string');
      expect(() => JSON.parse(result)).not.toThrow();
      
      const parsed = JSON.parse(result);
      expect(parsed).toHaveProperty('data');
      expect(parsed.data).toHaveProperty('user');
      expect(parsed.data.user).toEqual({
        id: 1,
        name: 'Hitman',
        level: 10
      });
    });

    test('should handle multiple conversions', () => {
      converter.load(buffer);
      const result1 = converter.toString();
      const result2 = converter.toString();
      
      expect(result1).toBe(result2);
      
      const newBuffer = getBuffer();
      converter.load(newBuffer);
      const result3 = converter.toString();
      
      expect(result3).toBe(result1);
    });
  });
});