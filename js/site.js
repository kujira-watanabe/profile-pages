// 受付フォーム：入力 → 内容の確認 → 送信（送り先が空なら送信ボタンを出さない）
document.querySelectorAll('form[data-route]').forEach((f) => {
  const fields = f.querySelector('.fields');
  const review = f.querySelector('.review');
  const out = f.querySelector('output');
  const send = f.querySelector('.send');
  const status = f.querySelector('.status');
  const endpoint = (window.KUJIRA_FORM || {})[f.dataset.route];
  if (endpoint) {
    send.hidden = false;
  }
  const show = (check) => {
    review.hidden = !check;
    fields.hidden = check;
    status.textContent = '';
    out.textContent = check
      ? [fields.querySelector('b').textContent + '\n' + (fields.querySelector('strong')?.textContent || '')]
          .concat([...fields.querySelectorAll('input,select,textarea')].filter((x) => x.value).map((x) => x.parentElement.firstChild.textContent + '\n' + x.value))
          .join('\n\n') + '\n\n'
      : '';
    f.scrollIntoView();
  };
  f.addEventListener('submit', (e) => { e.preventDefault(); if (!fields.hidden) show(true); });
  f.querySelector('.edit').addEventListener('click', () => show(false));
  f.addEventListener('reset', () => show(false));
  send.addEventListener('click', async () => {
    send.disabled = true;
    status.textContent = '送信しています…';
    try {
      const body = new URLSearchParams(new FormData(f));
      body.set('route', f.dataset.route);
      const res = await fetch(endpoint, { method: 'POST', body });
      if (!(await res.json()).ok) throw new Error('rejected');
      out.textContent = '';
      review.querySelectorAll('h3,button').forEach((x) => { x.hidden = true; });
      status.textContent = '送信しました。受付の確認メールをお送りします。この時点で料金はかかりません。';
    } catch {
      send.disabled = false;
      status.textContent = '送信できませんでした。時間をおいて、もう一度お試しください。';
    }
  });
});

document.querySelectorAll('[data-choice]').forEach(button=>button.onclick=()=>{
 document.querySelectorAll('[data-choice]').forEach(b=>{
 b.setAttribute('aria-pressed',String(b===button))
 document.getElementById(b.getAttribute('aria-controls')).hidden=b!==button
 })
})

const picks=document.querySelectorAll('.pick')
picks.forEach(b=>b.addEventListener('click',()=>{
 picks.forEach(p=>{
 p.setAttribute('aria-pressed',String(p===b))
 document.getElementById(p.getAttribute('aria-controls')).hidden=p!==b
 })
 const info=document.querySelector('#scope')
 if(info.querySelector('.explain:not([hidden]) .btn').getBoundingClientRect().bottom>innerHeight){
 info.focus({preventScroll:true})
 info.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 }
}))

const find=s=>document.querySelector(s)
function filterWorks(k){
document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filter===k)))
document.querySelectorAll('[data-tags]').forEach(x=>x.hidden=k!=='all'&&!x.dataset.tags.includes(k))
}
filterWorks(find('[data-start]')?.dataset.start||'all')
document.querySelectorAll('[data-filter]').forEach(x=>x.onclick=()=>filterWorks(x.dataset.filter))
if(find('[data-business]'))find('[data-business]').onclick=()=>filterWorks('biz')
if(find('#fix'))find('#fix').onclick=()=>{find('#fixed').hidden=!find('#fixed').hidden;find('#fix').textContent=find('#fixed').hidden?'提案と決定を分ける →':'もう一度試す ↻'}
let alt=false
if(find('#swap'))find('#swap').onclick=()=>{alt=!alt;find('#vmemo').textContent=alt?'金曜までに佐藤さんが撮影。配信日は次に決める。':'原稿は田中さん、木曜まで。写真は次回相談。';find('#vout span').textContent=alt?'撮影　佐藤さん・金曜':'原稿作成　田中さん・木曜';find('#vout div:last-child span').textContent=alt?'配信日':'写真の変更'}
