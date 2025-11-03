function curriedSum(...args) {
  //используем rest оператор для сбора аргументов в массив args (накопление)
  //функция для суммирования значений
  const sum = (...values) => values.reduce((a, b) => a + b, 0);

  const curried = (...newArgs) => {
    //используем также rest оператор для сбора аргументов (текущее)
    if (newArgs.length === 0) {
      // если вызвали без аргументов — возвращаем сумму
      return sum(...args);
    }
    //если есть аргументы, то передаем все накопленные аргументы
    return curriedSum(...args, ...newArgs);
  };

  return curried;
}

console.log(curriedSum(1)(2)(3)(4)());
console.log(curriedSum(1)(4)());
console.log(curriedSum(1)(3)(4)());
