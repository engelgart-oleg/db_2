// Функция для получения данных (GET)
const getData = (url, callback) => {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', url);

    xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
            // Превращаем JSON-строку в объект и передаем в callback
            const data = JSON.parse(xhr.responseText);
            callback(null, data);
        } else {
            callback(`Ошибка получения: ${xhr.status}`);
        }
    };

    xhr.onerror = () => callback('Сетевая ошибка при получении данных');
    xhr.send();
};

// Функция для отправки данных (POST)
const sendData = (url, data, callback) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', url);
    
    // Устанавливаем заголовок для JSON
    xhr.setRequestHeader('Content-Type', 'application/json; charset=UTF-8');

    xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
            const response = JSON.parse(xhr.responseText);
            callback(null, response);
        } else {
            callback(`Ошибка отправки: ${xhr.status}`);
        }
    };

    xhr.onerror = () => callback('Сетевая ошибка при отправке данных');
    
    // Превращаем объект обратно в строку перед отправкой
    xhr.send(JSON.stringify(data));
};

// Инициализация процесса
const init = () => {
    const jsonUrl = 'db.json';
    const postUrl = 'https://jsonplaceholder.typicode.com/posts';

    console.log('Начинаем загрузку файла...');

    getData(jsonUrl, (err, data) => {
        if (err) {
            console.error('Ошибка на этапе GET:', err);
            return;
        }

        console.log('Данные получены, отправляем на сервер...', data);

        sendData(postUrl, data, (sendErr, result) => {
            if (sendErr) {
                console.error('Ошибка на этапе POST:', sendErr);
                return;
            }

            console.log('Успех! Ответ сервера:', result);
        });
    });
};

document.addEventListener('DOMContentLoaded', init);