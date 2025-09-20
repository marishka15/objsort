const obj = { name: 'мечник', health: 10, level: 2, attack: 80, defence: 40 };
const order = ['name', 'level'];

export function orderByProps(obj, order) {
  const result = [];
  const remaining = [];

  // Добавляем сначала свойства из order (только собственные)
  for (let i = 0; i < order.length; i += 1) {
    const key = order[i];
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      result.push({ key: key, value: obj[key] });
    }
  }

  // Собираем остальные собственные свойства
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      if (!order.includes(key)) {
        remaining.push({ key: key, value: obj[key] });
      }
    }
  }

  // Сортируем оставшиеся по ключу в алфавитном порядке
  remaining.sort((a, b) => a.key.localeCompare(b.key));

  // Добавляем отсортированные остатки в результат
  result.push(...remaining);

  return result;
}

console.log(orderByProps(obj, order));
