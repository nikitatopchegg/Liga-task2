const str1 = "one.two.three.four.five";
const str2 = "one.two.three.four.five.six.seven";
const str3 = "";
const str4 = "one.two.three.four.five.six";

function formatter(str) {
  if (!str) {
    console.log("Строка пустая");
    return;
  }
  const arr = str.split(".");
  const result = {};
  let current = result;

  for (let i = 0; i < arr.length; i++) {
    //создаем новое свойство для объекта со значением {}
    current[arr[i]] = {};
    //меняем ссылку на объект
    current = current[arr[i]];
  }

  console.log(result);
}
formatter(str1);
formatter(str2);
formatter(str3);
formatter(str4);
