// YamaMiru 版19：文字の大きさ（MichiMiru の設定「文字の大きさ」walk_font＝1／1.15／1.3 をそのまま使う。MichiMiru は変えない）
// 大きくするのは文字の部分（上の行・山の詳細・一覧・くわしい操作・図鑑・今日・使い方）。山並み（絵）・地図・下のボタンはそのまま
(window.YAMA_FV = window.YAMA_FV || {}).fz = 19;
(function () {
  const FZ_OK = ['1', '1.15', '1.3'];
  function fzApply() {
    let v = '1'; try { v = localStorage.getItem('walk_font') || '1'; } catch (e) {}
    if (!FZ_OK.includes(v)) v = '1';
    document.documentElement.style.setProperty('--fz', v);
  }
  fzApply();
  window.addEventListener('storage', e => { if (!e.key || e.key === 'walk_font') fzApply(); }); // MichiMiru で変えたら、すぐ合わせる（同じアドレスなので届く）
  document.addEventListener('visibilitychange', () => { if (!document.hidden) fzApply(); });
  const st = document.createElement('style');
  st.textContent = '#yTop,#demWarn,#info,#skyList,#hits,#viewBox,#yMore,body>.small,#zk>*,#td>*,#helpBox>*,#intro>*{zoom:var(--fz,1)}';
  document.head.appendChild(st);
  const row = document.getElementById('demRow');
  if (row) { const n = document.createElement('div'); n.id = 'fzNote'; n.style.cssText = 'margin:6px 0;font-size:12px;color:#5b6b61';
    n.textContent = '文字の大きさは、MichiMiru の設定（設定 →「画面の明るさ・文字の大きさ」）に合わせています'; row.after(n); }
})();
