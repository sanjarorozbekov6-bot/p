
<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Меню</title>
<link rel="stylesheet" href="styles.css">
</head>
<body>
<header class="top">
  <div class="brand"><span class="sun" aria-hidden="true"></span><b id="title"></b></div>
  <div class="top-r">
    <span id="tableBadge" class="badge"></span>
    <div class="lang" role="group" aria-label="Language">
      <button data-lang="ru">RU</button><button data-lang="ky">KY</button>
    </div>
  </div>
</header>

<main id="guestView">
  <input id="search" type="search" autocomplete="off">
  <nav id="cats" class="cats"></nav>
  <section id="menu" class="menu"></section>
</main>

<main id="waiterView" hidden>
  <nav id="wTabs" class="cats"></nav>
  <section id="orders" class="orders"></section>
</main>

<button id="cartBar" class="cart-bar" hidden></button>

<div id="drawer" class="drawer" hidden>
  <div class="sheet" role="dialog" aria-modal="true">
    <div class="sheet-h"><b id="cartTitle"></b><button id="closeCart" class="x" aria-label="Close">×</button></div>
    <div id="cartList"></div>
    <label class="f" id="tableField"><span id="tableLbl"></span><input id="tableInput" type="number" min="1" inputmode="numeric"></label>
    <label class="f"><span id="noteLbl"></span><input id="note" type="text" maxlength="120"></label>
    <div class="total"><span id="totalLbl"></span><b id="total"></b></div>
    <button id="placeOrder" class="primary"></button>
  </div>
</div>

<div id="toast" class="toast" hidden></div>
<script src="app.js"></script>
</body>
</html>