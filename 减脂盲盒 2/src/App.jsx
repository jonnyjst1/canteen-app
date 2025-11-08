import React, { useEffect, useMemo, useState } from 'react'

// 菜单（周一~周五）
const MENU = {
  Mon: [
    { name: '冬瓜排骨', tag: 'protein', oil: 'mid' },
    { name: '孜然肉柳', tag: 'protein', oil: 'mid' },
    { name: '咖喱鸡', tag: 'protein', oil: 'mid' },
    { name: '酱鸭腿', tag: 'protein', oil: 'mid' },
    { name: '剁椒鱼块', tag: 'protein', oil: 'mid' },
    { name: '面筋包塞肉', tag: 'protein', oil: 'mid' },
    { name: '宫保鸡丁', tag: 'protein', oil: 'mid' },
    { name: '茭白炒肉丝', tag: 'protein', oil: 'mid' },
    { name: '肉末粉丝', tag: 'protein', oil: 'mid' },
    { name: '芹菜肉丝', tag: 'protein', oil: 'mid' },
    { name: '青椒香干肉丝', tag: 'protein', oil: 'mid' },
    { name: '千锅花菜肉片', tag: 'veg', oil: 'mid' },
    { name: '地三鲜', tag: 'veg', oil: 'mid' },
    { name: '莴笋炒蛋', tag: 'veg', oil: 'low' },
    { name: '鸭血豆腐', tag: 'veg', oil: 'low' },
    { name: '黄豆芽炒粉丝', tag: 'veg', oil: 'low' },
    { name: '青椒炒面筋', tag: 'veg', oil: 'low' },
    { name: '蚝油生菜', tag: 'veg', oil: 'low' },
    { name: '炒冬瓜', tag: 'veg', oil: 'low' },
    { name: '清炒白菜', tag: 'veg', oil: 'low' },
  ],
  Tue: [
    { name: '干锅大虾', tag: 'protein', oil: 'mid' },
    { name: '百叶结烧肉', tag: 'protein', oil: 'mid' },
    { name: '糯米鸡块', tag: 'protein', oil: 'mid' },
    { name: '咕咾肉', tag: 'protein', oil: 'high' },
    { name: '红烧鸡腿', tag: 'protein', oil: 'mid' },
    { name: '辣子鸡', tag: 'protein', oil: 'mid' },
    { name: '鱼香肉丝', tag: 'protein', oil: 'mid' },
    { name: '红烧肉圆', tag: 'protein', oil: 'mid' },
    { name: '千页豆腐', tag: 'protein', oil: 'low' },
    { name: '青椒炒蛋', tag: 'veg', oil: 'low' },
    { name: '黄瓜炒霞糕', tag: 'veg', oil: 'mid' },
    { name: '番茄炒蛋', tag: 'veg', oil: 'low' },
    { name: '干锅包菜', tag: 'veg', oil: 'mid' },
    { name: '干锅土豆条', tag: 'veg', oil: 'mid' },
    { name: '豆皮青菜', tag: 'veg', oil: 'low' },
    { name: '麻辣豆腐', tag: 'veg', oil: 'mid' },
    { name: '红枣蒸南瓜', tag: 'veg', oil: 'low' },
    { name: '雪菜粉皮', tag: 'veg', oil: 'low' },
    { name: '清炒绿豆芽', tag: 'veg', oil: 'low' },
    { name: '清炒包菜', tag: 'veg', oil: 'low' },
  ],
  Wed: [
    { name: '金汤鱼片', tag: 'protein', oil: 'mid' },
    { name: '大盘鸡', tag: 'protein', oil: 'mid' },
    { name: '椒盐小酥肉', tag: 'protein', oil: 'high' },
    { name: '三鲜皮肚', tag: 'protein', oil: 'mid' },
    { name: '锅包肉', tag: 'protein', oil: 'high' },
    { name: '干锅丸子', tag: 'protein', oil: 'mid' },
    { name: '酱爆鸡丁', tag: 'protein', oil: 'mid' },
    { name: '肉沫茄子', tag: 'veg', oil: 'mid' },
    { name: '五彩玉米粒', tag: 'veg', oil: 'low' },
    { name: '生瓜炒蛋', tag: 'veg', oil: 'low' },
    { name: '呛海带丝', tag: 'veg', oil: 'low' },
    { name: '毛豆米炒藕片', tag: 'veg', oil: 'low' },
    { name: '香菇鸡蛋', tag: 'veg', oil: 'low' },
    { name: '农家小炒', tag: 'veg', oil: 'mid' },
    { name: '芹菜香干', tag: 'veg', oil: 'low' },
    { name: '蚝油生菜', tag: 'veg', oil: 'low' },
    { name: '青椒土豆丝', tag: 'veg', oil: 'low' },
    { name: '三鲜豆腐', tag: 'veg', oil: 'low' },
    { name: '红烧冬瓜', tag: 'veg', oil: 'low' },
    { name: '呛炒绿豆芽', tag: 'veg', oil: 'low' },
  ],
  Thu: [
    { name: '鹌鹑蛋烧肉', tag: 'protein', oil: 'mid' },
    { name: '葱爆蒜香虾', tag: 'protein', oil: 'mid' },
    { name: '香炸鸡腿', tag: 'protein', oil: 'high' },
    { name: '叉烧肉', tag: 'protein', oil: 'mid' },
    { name: '黑椒肉粒', tag: 'protein', oil: 'mid' },
    { name: '口水鸡', tag: 'protein', oil: 'mid' },
    { name: '蒜香西兰花', tag: 'veg', oil: 'low' },
    { name: '鱼香茄子', tag: 'veg', oil: 'mid' },
    { name: '芹菜炒云丝', tag: 'veg', oil: 'low' },
    { name: '黄瓜炒火腿片', tag: 'veg', oil: 'mid' },
    { name: '虎皮青椒', tag: 'veg', oil: 'mid' },
    { name: '面筋包炒白菜', tag: 'veg', oil: 'low' },
    { name: '蒜泥小白菜', tag: 'veg', oil: 'low' },
    { name: '酸辣土豆丝', tag: 'veg', oil: 'low' },
    { name: '包菜炒粉丝', tag: 'veg', oil: 'mid' },
    { name: '清炒黄豆芽', tag: 'veg', oil: 'low' },
    { name: '清炒冬瓜', tag: 'veg', oil: 'low' },
  ],
  Fri: [
    { name: '椒盐排骨', tag: 'protein', oil: 'high' },
    { name: '可乐鸡翅', tag: 'protein', oil: 'high' },
    { name: '尖椒炒鸡', tag: 'protein', oil: 'mid' },
    { name: '烤鸭', tag: 'protein', oil: 'high' },
    { name: '金汤火锅丸子', tag: 'protein', oil: 'mid' },
    { name: '黄焖鱼块', tag: 'protein', oil: 'mid' },
    { name: '农家小炒肉', tag: 'protein', oil: 'mid' },
    { name: '豇豆肉丝', tag: 'protein', oil: 'mid' },
    { name: '土豆片炒肉片', tag: 'veg', oil: 'mid' },
    { name: '大煮千丝', tag: 'veg', oil: 'low' },
    { name: '青椒榨菜炒肉丝', tag: 'veg', oil: 'mid' },
    { name: '干锅藕条', tag: 'veg', oil: 'mid' },
    { name: '蒜香茄子', tag: 'veg', oil: 'mid' },
    { name: '黄瓜炒蛋', tag: 'veg', oil: 'low' },
    { name: '蒸鸡蛋', tag: 'veg', oil: 'low' },
    { name: '香菇青菜', tag: 'veg', oil: 'low' },
    { name: '蒜泥油麦菜', tag: 'veg', oil: 'low' },
    { name: '红烧豆腐', tag: 'veg', oil: 'low' },
    { name: '清炒白菜', tag: 'veg', oil: 'low' },
    { name: '清炒包菜', tag: 'veg', oil: 'low' },
  ],
};

// 热量估算
const KCAL = {
  protein: { low: 260, mid: 330, high: 450 },
  veg: { low: 80, mid: 120, high: 180 },
  rice: { 150: 170, 180: 205, 200: 230 },
};
const oilLabel = { low: '低油', mid: '中油', high: '高油' };

function getWeekdayKey(dateStr) {
  const d = new Date(dateStr);
  return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()] || 'Mon';
}
function pickRandom(arr){ if(!arr.length) return null; return arr[Math.floor(Math.random()*arr.length)] }
function shuffle(arr){ return [...arr].sort(()=>Math.random()-0.5) }
function calcKcal(items, riceGrams){
  const base = items.reduce((s,it)=>s + KCAL[it.tag][it.oil], 0);
  return base + KCAL.rice[riceGrams];
}

export default function App(){
  const todayISO = useMemo(()=> new Date().toISOString().slice(0,10), [])
  const [date, setDate] = useState(todayISO)
  const [rice, setRice] = useState(180)
  const [excludeHighOil, setExcludeHighOil] = useState(true)
  const [plan, setPlan] = useState([
    { id:1, items:[], kcal:0 },
    { id:2, items:[], kcal:0 },
    { id:3, items:[], kcal:0 },
  ])

  const dayKey = getWeekdayKey(date)
  const dayMenu = MENU[dayKey] || []
  const proteinPool = dayMenu.filter(d=> d.tag==='protein' && (!excludeHighOil || d.oil!=='high'))
  const vegPoolRaw = dayMenu.filter(d=> d.tag==='veg' && (!excludeHighOil || d.oil!=='high'))
  const vegPool = vegPoolRaw.filter(v=> !/[肉鸡排翅鸭鱼虾]/.test(v.name))

  function makeOneCombo(){
    const protein = pickRandom(shuffle(proteinPool))
    const vegs = shuffle(vegPool).slice(0,2)
    const items = [protein, ...vegs].filter(Boolean)
    const kcal = calcKcal(items, rice)
    return { items, kcal }
  }
  function regenAll(){
    const combos = [makeOneCombo(), makeOneCombo(), makeOneCombo()]
    setPlan(prev => prev.map((p,i)=> ({...p, items: combos[i].items, kcal: combos[i].kcal })))
  }
  useEffect(()=>{ regenAll() }, [date, rice, excludeHighOil])

  const dayNameMap = { Mon:'周一', Tue:'周二', Wed:'周三', Thu:'周四', Fri:'周五', Sat:'周六', Sun:'周日' }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 p-4 sm:p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-semibold mb-2">🍱 减脂盲盒！</h1>
        <p className="text-sm text-neutral-600 mb-4">一键开盒，随机一荤两素加主食，自律也能很惊喜。</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <label className="flex flex-col gap-2 bg-white rounded-2xl p-3 shadow-sm border">
            <span className="text-sm text-neutral-600">日期</span>
            <input type="date" className="rounded-xl border px-3 py-2" value={date} onChange={e=>setDate(e.target.value)} />
            <div className="text-xs text-neutral-500">当前识别：{dayNameMap[dayKey]||'工作日'}</div>
          </label>

          <label className="flex flex-col gap-2 bg-white rounded-2xl p-3 shadow-sm border">
            <span className="text-sm text-neutral-600">主食（白米饭，克）</span>
            <select className="rounded-xl border px-3 py-2" value={rice} onChange={e=>setRice(Number(e.target.value))}>
              <option value={150}>150g（≈170 kcal）</option>
              <option value={180}>180g（≈205 kcal）</option>
              <option value={200}>200g（≈230 kcal）</option>
            </select>
            <div className="text-xs text-neutral-500">训练日或跑量大可选 200g</div>
          </label>

          <label className="flex items-center gap-3 bg-white rounded-2xl p-3 shadow-sm border">
            <input type="checkbox" checked={excludeHighOil} onChange={e=>setExcludeHighOil(e.target.checked)} />
            <div className="flex flex-col -mt-1">
              <span className="text-sm">排除高油做法</span>
              <span className="text-xs text-neutral-500">炸物 / 锅包 / 小酥肉自动不推荐</span>
            </div>
          </label>
        </div>

        <div className="flex gap-3 mb-6">
          <button onClick={regenAll} className="px-4 py-2 rounded-xl bg-black text-white hover:bg-neutral-800 active:scale-95 transition">
            换一批组合
          </button>
        </div>

        <div className="grid gap-4">
          {plan.map(p => (
            <div key={p.id} className="bg-white rounded-2xl p-4 border shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-medium">方案 {p.id}</h2>
                <span className="text-sm text-neutral-500">估算热量 ≈ {Math.round(p.kcal)} kcal</span>
              </div>
              <ul className="space-y-2">
                {p.items.map((it, idx) => (
                  <li key={idx} className="flex items-center justify-between px-3 py-2 rounded-xl bg-neutral-50 border">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${it.tag === 'protein' ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                        {it.tag === 'protein' ? '荤' : '素'}
                      </span>
                      <span className="font-medium">{it.name}</span>
                    </div>
                    <span className="text-xs text-neutral-500">{oilLabel[it.oil]}</span>
                  </li>
                ))}
                <li className="flex items-center justify-between px-3 py-2 rounded-xl bg-neutral-50 border">
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-sky-100 text-sky-700">主食</span>
                    <span className="font-medium">白米饭 {rice}g</span>
                  </div>
                  <span className="text-xs text-neutral-500">≈ {KCAL.rice[rice]} kcal</span>
                </li>
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 text-xs text-neutral-400">
          估算说明：蛋白单份≈260/330/450 kcal（低/中/高油），素菜单份≈80/120/180 kcal；白米按熟饭克数估算。
        </div>
      </div>
    </div>
  )
}
