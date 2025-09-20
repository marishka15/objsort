import {orderByProps} from '/src/properties.js';

describe('orderByProps', () => {
  test('основной случай: приоритет + алфавит', () => {
    const obj = { name: 'мечник', health: 10, level: 2, attack: 80, defence: 40 };
    const order = ['name', 'level'];
    expect(orderByProps(obj, order)).toEqual([
      { key: 'name', value: 'мечник' },
      { key: 'level', value: 2 },
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
    ]);
  });

  test('порядок содержит ключи, которых нет в объекте', () => {
    const obj = { name: 'test' };
    const order = ['missing', 'name', 'another'];
    expect(orderByProps(obj, order)).toEqual([
      { key: 'name', value: 'test' },
    ]);
  });

  test('пустой order', () => {
    const obj = { a: 1, c: 3, b: 2 };
    expect(orderByProps(obj, [])).toEqual([
      { key: 'a', value: 1 },
      { key: 'b', value: 2 },
      { key: 'c', value: 3 },
    ]);
  });

  test('пустой объект', () => {
    expect(orderByProps({}, ['a'])).toEqual([]);
  });

  test('пустой объект и пустой order', () => {
    expect(orderByProps({}, [])).toEqual([]);
  });

  test('унаследованные свойства не должны попадать', () => {
    const parent = { inherited: 'yes' };
    const obj = Object.create(parent);
    obj.a = 1;
    obj.b = 2;
    expect(orderByProps(obj, ['a', 'inherited'])).toEqual([
      { key: 'a', value: 1 },
      { key: 'b', value: 2 },
    ]);
  });

  test('сортировка в обратном порядке активирует все ветки сравнения', () => {
    const obj = { c: 3, b: 2, a: 1 };
    const result = orderByProps(obj, []);
    expect(result).toEqual([
        { key: 'a', value: 1 },
        { key: 'b', value: 2 },
        { key: 'c', value: 3 },
    ]);
  });

  test('все свойства из order отсутствуют — только алфавит', () => {
    const obj = { x: 1, y: 2 };
    expect(orderByProps(obj, ['a', 'b'])).toEqual([
      { key: 'x', value: 1 },
      { key: 'y', value: 2 },
    ]);
  });
});
