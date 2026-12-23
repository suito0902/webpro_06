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
        age:34,
        throwbat:"右投右打"
    },
    {
        id:2,
        name:"坂本勇人",
        team:"読売ジャイアンツ",
        position:"内野手",
        number:6,
        age:38,
        throwbat:"右投右打"
    },
    {
        id:3,
        name:"近藤健介",
        team:"福岡ソフトバンクホークス",
        position:"外野手",
        number:3,
        age:33,
        throwbat:"右投左打"
    },
    {
        id:4,
        name:"森友哉",
        team:"オリックス・バファローズ",
        position:"捕手",
        number:4,
        age:31,
        throwbat:"右投左打"
    },
    {
        id:5,
        name:"牧秀悟",
        team:"横浜DeNAベイスターズ",
        position:"内野手",
        number:2,
        age:28,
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
    let max = 0;
    for (let row of players) {
        if (max < row.id) {
            max = row.id;
        }
    }
    const id = max + 1;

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

    if (!detail) {
        return res.status(404).send("選手のデータが見つかりません");
    }

    res.render('baseball_detail', { id: number, data: detail });
});

// 編集画面
app.get("/baseball/edit/:number", (req, res) => {
    const number = Number(req.params.number);
    const detail = players[number];

    if (!detail) {
        return res.status(404).send("選手のデータが見つかりません");
    }

    res.render('baseball_edit', { id: number, data: detail });
});

// 更新処理
app.post("/baseball/update/:number", (req, res) => {
    const number = Number(req.params.number);

    if (!players[number]) {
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

    if (!detail) {
        return res.status(404).send("選手のデータが見つかりません");
    }

    res.render('baseball_delete', { id: number, data: detail });
});

// 削除処理
app.post("/baseball/delete/:number", (req, res) => {
    const number = Number(req.params.number);

    if (!players[number]) {
        return res.status(404).send("選手のデータが見つかりません");
    }

    players.splice(number, 1);

    res.redirect('/baseball');
});

// プロ野球球場データ
let stadiums = [
    {
        id:1,
        name:"東京ドーム",
        location:"東京都文京区",
        team:"読売ジャイアンツ",
        capacity:43500,
        year:1988,
        ground:"人工芝"
    },
    {
        id:2,
        name:"阪神甲子園球場",
        location:"兵庫県西宮市",
        team:"阪神タイガース",
        capacity:47359,
        year:1924,
        ground:"天然芝・土"
    },
    {
        id:3,
        name:"横浜スタジアム",
        location:"神奈川県横浜市",
        team:"横浜DeNAベイスターズ",
        capacity:34031,
        year:1978,
        ground:"人工芝"
    },
    {
        id:4,
        name:"ZOZOマリンスタジアム",
        location:"千葉県千葉市",
        team:"千葉ロッテマリーンズ",
        capacity:29645,
        year:1990,
        ground:"人工芝"
    },
    {
        id:5,
        name:"エスコンフィールドHOKKAIDO",
        location:"北海道北広島市",
        team:"北海道日本ハムファイターズ",
        capacity:35000,
        year:2023,
        ground:"天然芝"
    }
];
// プロ野球球場の一覧表示
app.get("/stadium", (req, res) => {
    res.render('stadium', { data: stadiums });
});

// 新規登録画面
app.get("/stadium/create", (req, res) => {
    res.redirect('/public/stadium_new.html');
});

// 新規登録処理
app.post("/stadium", (req, res) => {
    let max = 0;
    for (let row of stadiums) {
        if (max < row.id) {
            max = row.id;
        }
    }
    const id = max + 1;

    const newdata = {
        id: id,
        name: req.body.name,
        location: req.body.location,
        team: req.body.team,
        capacity: Number(req.body.capacity),
        year: Number(req.body.year),
        ground: req.body.ground
    };

    stadiums.push(newdata);

    res.redirect('/stadium');
});

// 詳細表示
app.get("/stadium/:number", (req, res) => {
    const number = Number(req.params.number);
    const detail = stadiums[number];

    if (!detail) {
        return res.status(404).send("球場のデータが見つかりません");
    }

    res.render('stadium_detail', { id: number, data: detail });
});

// 編集画面
app.get("/stadium/edit/:number", (req, res) => {
    const number = Number(req.params.number);
    const detail = stadiums[number];

    if (!detail) {
        return res.status(404).send("球場のデータが見つかりません");
    }

    res.render('stadium_edit', { id: number, data: detail });
});

// 更新処理
app.post("/stadium/update/:number", (req, res) => {
    const number = Number(req.params.number);

    if (!stadiums[number]) {
        return res.status(404).send("球場のデータが見つかりません");
    }

    stadiums[number].name = req.body.name;
    stadiums[number].location = req.body.location;
    stadiums[number].team = req.body.team;
    stadiums[number].capacity = Number(req.body.capacity);
    stadiums[number].year = Number(req.body.year);
    stadiums[number].ground = req.body.ground;

    res.redirect('/stadium');
});

// 削除確認画面
app.get("/stadium/delete/:number", (req, res) => {
    const number = Number(req.params.number);
    const detail = stadiums[number];

    if (!detail) {
        return res.status(404).send("球場のデータが見つかりません");
    }

    res.render('stadium_delete', { id: number, data: detail });
});

// 削除処理
app.post("/stadium/delete/:number", (req, res) => {
    const number = Number(req.params.number);

    if (!stadiums[number]) {
        return res.status(404).send("球場のデータが見つかりません");
    }

    stadiums.splice(number, 1);

    res.redirect('/stadium');
});

// プロ野球球団データ
let teams = [
    {
        id:1,
        name:"読売ジャイアンツ",
        league:"セ・リーグ",
        stadium:"東京ドーム",
        manager:"松井秀喜",
        year:1934,
        championships:22
    },
    {
        id:2,
        name:"阪神タイガース",
        league:"セ・リーグ",
        stadium:"阪神甲子園球場",
        manager:"藤川球児",
        year:1935,
        championships:2
    },
    {
        id:3,
        name:"横浜DeNAベイスターズ",
        league:"セ・リーグ",
        stadium:"横浜スタジアム",
        manager:"相川亮二",
        year:1949,
        championships:3
    },
    {
        id:4,
        name:"千葉ロッテマリーンズ",
        league:"パ・リーグ",
        stadium:"ZOZOマリンスタジアム",
        manager:"サブロー",
        year:1949,
        championships:4
    },
    {
        id:5,
        name:"北海道日本ハムファイターズ",
        league:"パ・リーグ",
        stadium:"エスコンフィールドHOKKAIDO",
        manager:"新庄剛志",
        year:1945,
        championships:3
    }
];
// プロ野球球団の一覧表示
app.get("/team", (req, res) => {
    res.render('team', { data: teams });
});

// 新規登録画面
app.get("/team/create", (req, res) => {
    res.redirect('/public/team_new.html');
});

// 新規登録処理
app.post("/team", (req, res) => {
    let max = 0;
    for (let row of teams) {
        if (max < row.id) {
            max = row.id;
        }
    }
    const id = max + 1;
    const newdata = {
        id: id,
        name: req.body.name,
        league: req.body.league,
        stadium: req.body.stadium,
        manager: req.body.manager,
        year: Number(req.body.year),
        championships: Number(req.body.championships)
    };

    teams.push(newdata);

    res.redirect('/team');
});

// 詳細表示
app.get("/team/:number", (req, res) => {
    const number = Number(req.params.number);
    const detail = teams[number];

    if (!detail) {
        return res.status(404).send("球団のデータが見つかりません");
    }

    res.render('team_detail', { id: number, data: detail });
});

// 編集画面
app.get("/team/edit/:number", (req, res) => {
    const number = Number(req.params.number);
    const detail = teams[number];

    if (!detail) {
        return res.status(404).send("球団のデータが見つかりません");
    }

    res.render('team_edit', { id: number, data: detail });
});

// 更新処理
app.post("/team/update/:number", (req, res) => {
    const number = Number(req.params.number);

    if (!teams[number]) {
        return res.status(404).send("球団のデータが見つかりません");
    }

    teams[number].name = req.body.name;
    teams[number].league = req.body.league;
    teams[number].stadium = req.body.stadium;
    teams[number].manager = req.body.manager;
    teams[number].year = Number(req.body.year);
    teams[number].championships = Number(req.body.championships);

    res.redirect('/team');
});

// 削除確認画面
app.get("/team/delete/:number", (req, res) => {
    const number = Number(req.params.number);
    const detail = teams[number];

    if (!detail) {
        return res.status(404).send("球団のデータが見つかりません");
    }

    res.render('team_delete', { id: number, data: detail });
});

// 削除処理
app.post("/team/delete/:number", (req, res) => {
    const number = Number(req.params.number);

    if (!teams[number]) {
        return res.status(404).send("球団のデータが見つかりません");
    }

    teams.splice(number, 1);

    res.redirect('/team');
});

app.listen(8080, () => {
    console.log("Server started on port 8080");
});