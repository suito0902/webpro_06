"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

let station = [
    { id:1, code:"JE01", name:"東京駅"},
    { id:2, code:"JE07", name:"舞浜駅"},
    { id:3, code:"JE12", name:"新習志野駅"},
    { id:4, code:"JE13", name:"幕張豊砂駅"},
    { id:5, code:"JE14", name:"海浜幕張駅"},
    { id:6, code:"JE05", name:"新浦安駅"},
];

app.get("/keiyo", (req, res) => {
    res.render('db1', { data: station });
});
app.get("/keiyo_add", (req, res) => {
    let id = req.query.id;
    let code = req.query.code;
    let name = req.query.name;

    let newdata = { id: id, code: code, name: name };

    station.push(newdata);

    res.render('db1', { data: station });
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

let station2 = [
    { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
    { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
    { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
    { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156, distance:12.7 },
    { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
    { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
    { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

// 一覧表示
app.get("/keiyo2", (req, res) => {
    res.render('keiyo2', { data: station2 });
});

// 新規登録画面
app.get("/keiyo2/create", (req, res) => {
    res.redirect('/public/keiyo2_new.html');
});

// 新規登録処理
app.post("/keiyo2", (req, res) => {
    const id = Math.max(0, ...station2.map(row => row.id)) + 1;

    const newdata = {
        id: id,
        code: req.body.code,
        name: req.body.name,
        change: req.body.change,
        passengers: Number(req.body.passengers),
        distance: Number(req.body.distance)
    };

    station2.push(newdata);
    res.redirect('/keiyo2');
});

// 詳細表示
app.get("/keiyo2/:number", (req, res) => {
    const number = Number(req.params.number);
    const detail = station2[number];

    if (detail === undefined) {
        return res.status(404).send("駅のデータが見つかりません");
    }

    res.render('keiyo2_detail', { id: number, data: detail });
});

// 編集画面
app.get("/keiyo2/edit/:number", (req, res) => {
    const number = Number(req.params.number);
    const detail = station2[number];

    if (detail === undefined) {
        return res.status(404).send("駅のデータが見つかりません");
    }

    res.render('keiyo2_edit', { id: number, data: detail });
});

// 更新処理
app.post("/keiyo2/update/:number", (req, res) => {
    const number = Number(req.params.number);

    if (station2[number] === undefined) {
        return res.status(404).send("駅のデータが見つかりません");
    }

    station2[number].code = req.body.code;
    station2[number].name = req.body.name;
    station2[number].change = req.body.change;
    station2[number].passengers = Number(req.body.passengers);
    station2[number].distance = Number(req.body.distance);

    res.redirect('/keiyo2');
});
// 削除確認画面
app.get("/keiyo2/delete/:number", (req, res) => {
    const number = Number(req.params.number);
    const detail = station2[number];

    if (detail === undefined) {
        return res.status(404).send("駅のデータが見つかりません");
    }

    res.render('keiyo2_delete', { id: number, data: detail });
});

// 削除処理
app.post("/keiyo2/delete/:number", (req, res) => {
    const number = Number(req.params.number);

    if (station2[number] === undefined) {
        return res.status(404).send("駅のデータが見つかりません");
    }

    station2.splice(number, 1);

    res.redirect('/keiyo2');
});

// レポート用メニュー画面
app.get("/report", (req, res) => {
    res.render('report_menu');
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
        capacity:47500,
        year:1924,
        ground:"天然芝・土"
    },
    {
        id:3,
        name:"横浜スタジアム",
        location:"神奈川県横浜市",
        team:"横浜DeNAベイスターズ",
        capacity:34000,
        year:1978,
        ground:"人工芝"
    },
    {
        id:4,
        name:"ZOZOマリンスタジアム",
        location:"千葉県千葉市",
        team:"千葉ロッテマリーンズ",
        capacity:30000,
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
    const id = Math.max(0, ...stadiums.map(row => row.id)) + 1;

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

    if (detail === undefined) {
        return res.status(404).send("球場のデータが見つかりません");
    }

    res.render('stadium_detail', { id: number, data: detail });
});

// 編集画面
app.get("/stadium/edit/:number", (req, res) => {
    const number = Number(req.params.number);
    const detail = stadiums[number];

    if (detail === undefined) {
        return res.status(404).send("球場のデータが見つかりません");
    }

    res.render('stadium_edit', { id: number, data: detail });
});

// 更新処理
app.post("/stadium/update/:number", (req, res) => {
    const number = Number(req.params.number);

    if (stadiums[number] === undefined) {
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

    if (detail === undefined) {
        return res.status(404).send("球場のデータが見つかりません");
    }

    res.render('stadium_delete', { id: number, data: detail });
});

// 削除処理
app.post("/stadium/delete/:number", (req, res) => {
    const number = Number(req.params.number);

    if (stadiums[number] === undefined) {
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
        manager:"阿部慎之助",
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
        manager:"三浦大輔",
        year:1949,
        championships:3
    },
    {
        id:4,
        name:"千葉ロッテマリーンズ",
        league:"パ・リーグ",
        stadium:"ZOZOマリンスタジアム",
        manager:"吉井理人",
        year:1949,
        championships:4
    },
    {
        id:5,
        name:"北海道日本ハムファイターズ",
        league:"パ・リーグ",
        stadium:"エスコンフィールドHOKKAIDO",
        manager:"新庄剛志",
        year:1946,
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
    const id = Math.max(0, ...teams.map(row => row.id)) + 1;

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

    if (detail === undefined) {
        return res.status(404).send("球団のデータが見つかりません");
    }

    res.render('team_detail', { id: number, data: detail });
});

// 編集画面
app.get("/team/edit/:number", (req, res) => {
    const number = Number(req.params.number);
    const detail = teams[number];

    if (detail === undefined) {
        return res.status(404).send("球団のデータが見つかりません");
    }

    res.render('team_edit', { id: number, data: detail });
});

// 更新処理
app.post("/team/update/:number", (req, res) => {
    const number = Number(req.params.number);

    if (teams[number] === undefined) {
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

    if (detail === undefined) {
        return res.status(404).send("球団のデータが見つかりません");
    }

    res.render('team_delete', { id: number, data: detail });
});

// 削除処理
app.post("/team/delete/:number", (req, res) => {
    const number = Number(req.params.number);

    if (teams[number] === undefined) {
        return res.status(404).send("球団のデータが見つかりません");
    }

    teams.splice(number, 1);

    res.redirect('/team');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
