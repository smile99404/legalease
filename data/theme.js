/* LegalEase 外观设置 · 由管理后台生成，请勿手工编辑 */
(function(){
  var t = window.LEGALTHEME = {"preset": "default", "green": "#1f473c", "green2": "#2c5f51", "navy": "#16222e", "paper": "#fbfaf7", "warm": "#f4f1ea", "fontSize": 14, "serifBody": false};
  var r = document.documentElement.style;
  r.setProperty('--green', t.green);
  r.setProperty('--green-2', t.green2);
  r.setProperty('--navy', t.navy);
  r.setProperty('--paper', t.paper);
  r.setProperty('--warm', t.warm);
  document.addEventListener('DOMContentLoaded', function(){
    document.body.style.fontSize = t.fontSize + 'px';
    if (t.serifBody) document.body.style.fontFamily = '"Songti SC","STSong",SimSun,Georgia,serif';
  });
})();
