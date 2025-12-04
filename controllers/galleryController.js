const { ERROR_TYPES, sendError } = require('../utils/errors');

//данные 
let paintings = [
    { id: 1, title: "Звездная ночь", artist: "Винсент Ван Гог", year: 1889 },
    { id: 2, title: "Девочка с персиками", artist: "Валентин Серов", year: 1887 },
    { id: 3, title: "Черный квадрат", artist: "Казимир Малевич", year: 1915 },
    { id: 4, title: "Утро в сосновом лесу", artist: "Иван Шишкин", year: 1889 },
    { id: 5, title: "Купание красного коня", artist: "Кузьма Петров-Водкин", year: 1912 },
    { id: 6, title: "Неравный брак", artist: "Василий Пукирев", year: 1862},
    { id: 7, title: "Богатыри", artist: "Виктор Васнецов", year: 1898 }
];

const galleryInfo = (req, res) => {
    const kolichPaintings = paintings.length;
    res.json({ allpaint: kolichPaintings });
};

module.exports = { galleryInfo };