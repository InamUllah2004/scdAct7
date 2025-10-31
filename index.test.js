const utils = require('./index');  // same folder

describe('Utils functions', () => {
  // ✅ Success tests
  test('add(2, 3) should return 5', () => {
    expect(utils.add(2, 3)).toBe(5);
  });

  test('divide(6, 3) should return 2', () => {
    expect(utils.divide(6, 3)).toBe(2);
  });

  // ❌ Failure tests
  test('add("2", 3) should throw error', () => {
    expect(() => utils.add("2", 3)).toThrow('Invalid input');
  });

  test('divide(6, 0) should throw error', () => {
    expect(() => utils.divide(6, 0)).toThrow('Division by zero');
  });

  // ❌ Additional fail tests
  test('add(5, "5") should throw error', () => {
    expect(() => utils.add(5, "5")).toThrow('Invalid input');
  });

  test('divide("10", 2) should throw error', () => {
    expect(() => utils.divide("10", 2)).toThrow('Invalid input');
  });

  test('divide(10, "2") should throw error', () => {
    expect(() => utils.divide(10, "2")).toThrow('Invalid input');
  });
});
