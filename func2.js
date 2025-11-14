const str1 = "one.two.three.four.five";
const str2 = "one.two.three.four.five.six.seven";
const str3 = "";
const str4 = "one.two.three.four.five.six";

function formatter(str) {
  if (!str) {
    console.log("Строка пустая");
    return {};
  }
  const arr = str.split(".");
  const result = {};
  let current = result;

  for (const part of arr) {
    //создаем новое свойство для объекта со значением {}
    current[part] = {};
    //меняем ссылку на объект
    current = current[part];
  }

  return result;
}

console.log(formatter(str1));
console.log(formatter(str2));
console.log(formatter(str3));
console.log(formatter(str4));
