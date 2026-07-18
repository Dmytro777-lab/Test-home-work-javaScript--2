// Находим HTML-элементы и сохраняем ссылки на них.
const refs = {
  // Находим форму по классу feedback-form.
  form: document.querySelector('.feedback-form'),
};

// Создаём объект для хранения актуальных данных формы.
const formData = {
  email: '',
  message: '',
};

// Слушаем событие отправки формы.
refs.form.addEventListener('submit', event => {
  // Отменяем стандартную отправку формы и перезагрузку страницы.
  event.preventDefault();

  // Получаем значения полей и удаляем пробелы по краям.
  // Записываем очищенные значения в объект formData.
  formData.email = refs.form.elements.email.value.trim();
  formData.message = refs.form.elements.message.value.trim();

  // Получаем массив значений объекта formData.
  // Например: ['user@mail.com', 'Привет'].
  const formDataValues = Object.values(formData);

  // Проверяем, есть ли среди значений пустая строка.
  if (formDataValues.includes('')) {
    // Если хотя бы одно поле пустое, показываем предупреждение.
    window.alert('Fill please all fields');
  } else {
    // Если оба поля заполнены, выводим актуальные данные в консоль.
    console.log(formData);

    // Очищаем свойства объекта после успешной отправки.
    // Это не позволяет старым данным вернуться при следующем вводе.
    formData.email = '';
    formData.message = '';

    // Удаляем сохранённые данные из локального хранилища.
    localStorage.removeItem('feedback-form-state');

    // Очищаем видимые поля формы.
    refs.form.reset();
  }
});

// Слушаем ввод данных на всей форме.
// Обработчик запускается при изменении email или message.
refs.form.addEventListener('input', event => {
  // event.target указывает на поле, которое изменяет пользователь.
  // event.target.name содержит имя поля: email или message.
  // event.target.value содержит текущее значение поля.
  // trim() удаляет пробелы и переносы строк по краям.
  // Квадратные скобки позволяют обновить нужное свойство formData.
  formData[event.target.name] = event.target.value.trim();

  // Превращаем объект formData в JSON-строку.
  // Сохраняем строку в localStorage под указанным ключом.
  localStorage.setItem('feedback-form-state', JSON.stringify(formData));
});

// Получаем сохранённую JSON-строку из локального хранилища.
// Если сохранённых данных нет, getItem() вернёт null.
const getDataFromLocalStorage = localStorage.getItem('feedback-form-state');

// Проверяем, существуют ли сохранённые данные.
if (getDataFromLocalStorage !== null) {
  // Превращаем сохранённую JSON-строку обратно в объект.
  const jsonParse = JSON.parse(getDataFromLocalStorage);

  // Восстанавливаем значения в объекте formData.
  formData.email = jsonParse.email;
  formData.message = jsonParse.message;

  // Подставляем восстановленные значения в видимые поля формы.
  refs.form.elements.email.value = formData.email;
  refs.form.elements.message.value = formData.message;
}
