const getData = (url) => {
    return fetch(url)
        .then((res) => res.json())
        .then((data) => {
            console.log(data);
            return data;
        })
        .catch((err) => {
            console.log(err);
            throw err;
        });
};

const sendData = (url, data) => {
    return fetch(url, {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-type": "application/json; charset=UTF-8",
        },
    })
        .then((res) => res.json())
        .then((data) => {
            console.log(data);
            return data;
        })
        .catch((err) => {
            console.log(err);
            throw err;
        });
};

getData("db.json")
    .then((data) => {
        console.log("Данные получены", data);
        return sendData("https://jsonplaceholder.typicode.com/posts", data);
    })
    .then((res) => console.log("Отправка файлов", res))
    .catch((err) => console.log("Ошибка", err));
