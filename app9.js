"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// レポート用メニュー画面
app.get("/report", (req, res) => {
    res.render('report_menu');
});

let players = [
    {
        id:1,
        name:"山田哲人",
        team:"東京ヤクルトスワローズ",
        position:"内野手",
        number:1,
        age:33,
        throwbat:"右投右打"
    },
    {
        id:2,
        name:"坂本勇人",
        team:"読売ジャイアンツ",
        position:"内野手",
        number:6,
        age:37,
        throwbat:"右投右打"
    },
    {
        id:3,
        name:"近藤健介",
        team:"福岡ソフトバンクホークス",
        position:"外野手",
        number:3,
        age:32,
        throwbat:"右投左打"
    },
    {
        id:4,
        name:"森友哉",
        team:"オリックス・バファローズ",
        position:"捕手",
        number:4,
        age:30,
        throwbat:"右投左打"
    },
    {
        id:5,
        name:"牧秀悟",
        team:"横浜DeNAベイスターズ",
        position:"内野手",
        number:2,
        age:27,
        throwbat:"右投右打"
    }
];

// 野球選手の一覧表示
app.get("/baseball", (req, res) => {
    res.render('baseball', { data: players });
});

// 新規登録画面
app.get("/baseball/create", (req, res) => {
    res.redirect('/public/baseball_new.html');
});

// 新規登録処理
app.post("/baseball", (req, res) => {
    const id = Math.max(0, ...players.map(row => row.id)) + 1;

    const newdata = {
        id: id,
        name: req.body.name,
        team: req.body.team,
        position: req.body.position,
        number: Number(req.body.number),
        age: Number(req.body.age),
        throwbat: req.body.throwbat
    };

    players.push(newdata);

    res.redirect('/baseball');
});

// 詳細表示
app.get("/baseball/:number", (req, res) => {
    const number = Number(req.params.number);
    const detail = players[number];

    if (detail === undefined) {
        return res.status(404).send("選手のデータが見つかりません");
    }

    res.render('baseball_detail', { id: number, data: detail });
});

// 編集画面
app.get("/baseball/edit/:number", (req, res) => {
    const number = Number(req.params.number);
    const detail = players[number];

    if (detail === undefined) {
        return res.status(404).send("選手のデータが見つかりません");
    }

    res.render('baseball_edit', { id: number, data: detail });
});

// 更新処理
app.post("/baseball/update/:number", (req, res) => {
    const number = Number(req.params.number);

    if (players[number] === undefined) {
        return res.status(404).send("選手のデータが見つかりません");
    }

    players[number].name = req.body.name;
    players[number].team = req.body.team;
    players[number].position = req.body.position;
    players[number].number = Number(req.body.number);
    players[number].age = Number(req.body.age);
    players[number].throwbat = req.body.throwbat;

    res.redirect('/baseball');
});

// 削除確認画面
app.get("/baseball/delete/:number", (req, res) => {
    const number = Number(req.params.number);
    const detail = players[number];

    if (detail === undefined) {
        return res.status(404).send("選手のデータが見つかりません");
    }

    res.render('baseball_delete', { id: number, data: detail });
});

// 削除処理
app.post("/baseball/delete/:number", (req, res) => {
    const number = Number(req.params.number);

    if (players[number] === undefined) {
        return res.status(404).send("選手のデータが見つかりません");
    }

    players.splice(number, 1);

    res.redirect('/baseball');
});

app.listen(8080, () => {
    console.log("Server started on port 8080");
});