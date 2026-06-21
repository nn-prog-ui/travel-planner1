"use client";

import { useState } from "react";

// ── Design tokens ──────────────────────────────────────────────
// Palette: deep ocean navy (#0B1F3A), horizon sky (#E8F4FD),
//          sunset coral (#FF6B4A), sand (#F5EFE6), white
// Type: system serif for display, system-ui for body
// Signature: animated horizon line that fills as cost builds up

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body { font-family: 'Inter', sans-serif; background: #0B1F3A; color: #F5EFE6; min-height: 100vh; }

  .app { min-height: 100vh; background: linear-gradient(160deg, #0B1F3A 0%, #0d2d52 50%, #0B1F3A 100%); }

  /* Hero */
  .hero { text-align: center; padding: 56px 24px 40px; position: relative; overflow: hidden; }
  .hero::before {
    content: '';
    position: absolute; bottom: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, transparent, #FF6B4A 30%, #FFB347 70%, transparent);
  }
  .hero-eyebrow { font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #FF6B4A; margin-bottom: 16px; }
  .hero-title { font-family: 'Playfair Display', Georgia, serif; font-size: clamp(32px, 6vw, 56px); font-weight: 700; line-height: 1.1; color: #fff; margin-bottom: 16px; }
  .hero-title span { color: #FF6B4A; }
  .hero-sub { font-size: 15px; color: #a8c4d8; max-width: 480px; margin: 0 auto; line-height: 1.6; }

  /* Main layout */
  .main { max-width: 960px; margin: 0 auto; padding: 0 20px 80px; }

  /* Tabs */
  .tabs { display: flex; gap: 4px; background: rgba(255,255,255,0.06); border-radius: 12px; padding: 4px; margin-bottom: 32px; }
  .tab { flex: 1; padding: 10px; border: none; border-radius: 9px; font-size: 13px; font-weight: 500; cursor: pointer; transition: all 0.2s; background: transparent; color: #a8c4d8; }
  .tab.active { background: #FF6B4A; color: #fff; }

  /* Card */
  .card { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; padding: 28px; margin-bottom: 20px; backdrop-filter: blur(10px); }
  .card-title { font-family: 'Playfair Display', serif; font-size: 20px; color: #fff; margin-bottom: 20px; display: flex; align-items: center; gap: 10px; }

  /* Form */
  .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
  .field { display: flex; flex-direction: column; gap: 6px; }
  .field label { font-size: 12px; letter-spacing: 0.5px; color: #a8c4d8; text-transform: uppercase; }
  .field input, .field select, .field textarea {
    background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15);
    border-radius: 10px; padding: 10px 14px; color: #fff; font-size: 14px; font-family: 'Inter', sans-serif;
    outline: none; transition: border-color 0.2s;
  }
  .field input:focus, .field select:focus, .field textarea:focus { border-color: #FF6B4A; }
  .field select option { background: #0d2d52; }
  .field textarea { resize: vertical; min-height: 80px; }

  /* Button */
  .btn { padding: 14px 28px; border: none; border-radius: 12px; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; font-family: 'Inter', sans-serif; }
  .btn-primary { background: linear-gradient(135deg, #FF6B4A, #FF8C42); color: #fff; width: 100%; margin-top: 20px; }
  .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(255,107,74,0.4); }
  .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

  /* Cost breakdown */
  .cost-bar { background: rgba(255,255,255,0.05); border-radius: 12px; padding: 20px; }
  .cost-row { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.06); font-size: 14px; }
  .cost-row:last-child { border-bottom: none; }
  .cost-label { color: #a8c4d8; }
  .cost-value { color: #fff; font-weight: 500; }
  .cost-total { display: flex; justify-content: space-between; align-items: center; margin-top: 16px; padding: 16px; background: rgba(255,107,74,0.15); border-radius: 12px; border: 1px solid rgba(255,107,74,0.3); }
  .cost-total-label { font-size: 14px; color: #FF6B4A; font-weight: 600; }
  .cost-total-value { font-family: 'Playfair Display', serif; font-size: 28px; color: #FF6B4A; }

  /* Horizon bar */
  .horizon { height: 6px; background: rgba(255,255,255,0.08); border-radius: 3px; margin: 16px 0; overflow: hidden; }
  .horizon-fill { height: 100%; background: linear-gradient(90deg, #FF6B4A, #FFB347); border-radius: 3px; transition: width 0.8s cubic-bezier(.4,0,.2,1); }

  /* AI Itinerary */
  .itinerary { white-space: pre-wrap; line-height: 1.8; font-size: 14px; color: #d4e8f5; }
  .loading { display: flex; align-items: center; gap: 12px; color: #a8c4d8; font-size: 14px; }
  .dot { width: 8px; height: 8px; border-radius: 50%; background: #FF6B4A; animation: pulse 1.2s ease-in-out infinite; }
  .dot:nth-child(2) { animation-delay: 0.2s; }
  .dot:nth-child(3) { animation-delay: 0.4s; }
  @keyframes pulse { 0%,80%,100%{opacity:0.2} 40%{opacity:1} }

  /* Affiliate section */
  .aff-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }
  .aff-card { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); border-radius: 14px; padding: 16px; text-decoration: none; transition: all 0.2s; display: block; }
  .aff-card:hover { border-color: #FF6B4A; transform: translateY(-2px); background: rgba(255,107,74,0.08); }
  .aff-badge { font-size: 10px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; color: #FF6B4A; margin-bottom: 6px; }
  .aff-name { font-size: 15px; font-weight: 600; color: #fff; margin-bottom: 4px; }
  .aff-desc { font-size: 12px; color: #a8c4d8; line-height: 1.5; }
  .aff-cta { margin-top: 10px; font-size: 12px; color: #FF6B4A; font-weight: 500; }

  /* Tags */
  .tag { display: inline-block; padding: 4px 10px; border-radius: 20px; font-size: 11px; font-weight: 500; }
  .tag-domestic { background: rgba(72,187,120,0.2); color: #68D391; }
  .tag-overseas { background: rgba(99,179,237,0.2); color: #90CDF4; }
`;

// ── Affiliate data ─────────────────────────────────────────────
const AFFILIATES_DOMESTIC = [
  { badge: "ホテル予約", name: "じゃらんnet", desc: "国内最大級の宿泊予約。Pontaポイント還元あり。", url: "https://www.jalan.net/", cta: "宿を探す →" },
  { badge: "交通", name: "楽天トラベル", desc: "新幹線・飛行機パックで一括予約が便利。", url: "https://travel.rakuten.co.jp/", cta: "パックを見る →" },
  { badge: "クレジットカード", name: "楽天カード", desc: "旅行保険付き。楽天市場でポイント3倍。", url: "https://card.rakuten.co.jp/", cta: "詳細を見る →" },
  { badge: "レンタカー", name: "Times Car", desc: "全国主要駅から乗り出し可能。早割で最大50%OFF。", url: "https://timescar-rental.com/", cta: "空き確認 →" },
];
const AFFILIATES_OVERSEAS = [
  { badge: "海外ホテル", name: "Booking.com", desc: "世界230カ国以上、無料キャンセル対応多数。", url: "https://www.booking.com/", cta: "ホテルを探す →" },
  { badge: "旅行保険", name: "エポスカード", desc: "海外旅行保険が自動付帯。年会費無料。", url: "https://www.eposcard.co.jp/", cta: "詳細を見る →" },
  { badge: "航空券", name: "Skyscanner", desc: "最安値航空券を一括比較。アラート設定も可。", url: "https://www.skyscanner.jp/", cta: "比較する →" },
  { badge: "Wi-Fi", name: "グローバルWiFi", desc: "200カ国以上対応。空港受取・返却OK。", url: "https://globalwifi.co.jp/", cta: "料金確認 →" },
];

// ── Cost calculator logic ──────────────────────────────────────
function calcCost({ type, dest, days, people, style }) {
  const d = parseInt(days) || 1;
  const p = parseInt(people) || 1;
  const styleMultiplier = style === "luxury" ? 2.0 : style === "budget" ? 0.6 : 1.0;

  if (type === "domestic") {
    const transport = dest === "hokkaido" || dest === "okinawa" ? 35000 : 15000;
    const hotel = (style === "luxury" ? 20000 : style === "budget" ? 6000 : 10000) * (d - 1 || 1);
    const food = 4000 * d;
    const activity = 3000 * d;
    return {
      transport: transport * p,
      hotel: hotel * p,
      food: food * p,
      activity: activity * p,
      misc: Math.round(transport * p * 0.1),
    };
  } else {
    const flights = { asia: 60000, europe: 150000, hawaii: 100000, us: 130000, oceania: 120000 };
    const hotels = { asia: 8000, europe: 18000, hawaii: 25000, us: 20000, oceania: 15000 };
    const f = flights[dest] || 80000;
    const h = (hotels[dest] || 12000) * d * styleMultiplier;
    const food = 5000 * d * styleMultiplier;
    const activity = 4000 * d;
    return {
      transport: f * p,
      hotel: Math.round(h * p),
      food: Math.round(food * p),
      activity: activity * p,
      misc: Math.round(f * p * 0.1),
    };
  }
}

// ── Main component ─────────────────────────────────────────────
export default function TravelPlanner() {
  const [tab, setTab] = useState("sim");

  // Simulator state
  const [simForm, setSimForm] = useState({ type: "domestic", dest: "tokyo", days: "3", people: "2", style: "standard" });
  const [costs, setCosts] = useState(null);

  // AI planner state
  const [aiForm, setAiForm] = useState({ type: "domestic", dest: "", days: "3", people: "2", style: "standard", wishes: "" });
  const [itinerary, setItinerary] = useState("");
  const [loading, setLoading] = useState(false);

  const totalCost = costs ? Object.values(costs).reduce((a, b) => a + b, 0) : 0;
  const maxBudget = simForm.type === "domestic" ? 300000 : 1000000;
  const fillPct = Math.min((totalCost / maxBudget) * 100, 100);

  function handleSimulate() {
    const result = calcCost(simForm);
    setCosts(result);
  }

  async function handleAI() {
    setLoading(true);
    setItinerary("");
    const prompt = `あなたはプロの旅行プランナーです。以下の条件で旅程を日本語で作成してください。

【条件】
- 旅行タイプ: ${aiForm.type === "domestic" ? "国内" : "海外"}
- 行き先: ${aiForm.dest || "おすすめの場所"}
- 日数: ${aiForm.days}日間
- 人数: ${aiForm.people}人
- 旅行スタイル: ${aiForm.style === "budget" ? "節約" : aiForm.style === "luxury" ? "豪華" : "標準"}
- 希望・こだわり: ${aiForm.wishes || "特になし"}

【出力形式】
各日を「▶ Day 1：タイトル」の形式で始め、午前・午後・夜の3ブロックで構成してください。
各スポットに簡単なコメント（1〜2文）を添えてください。
最後に「💡 旅のポイント」を3つ箇条書きで追加してください。
全体を読みやすく、ワクワクする文体で書いてください。`;

    try {
      const response = await fetch("/api/itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      setItinerary(data.text || data.error || "エラーが発生しました。");
    } catch (e) {
      setItinerary("通信エラーが発生しました。もう一度お試しください。");
    }
    setLoading(false);
  }

  const affList = (simForm.type === "domestic" || aiForm.type === "domestic") ? AFFILIATES_DOMESTIC : AFFILIATES_OVERSEAS;
  const isOverseas = tab === "sim" ? simForm.type === "overseas" : aiForm.type === "overseas";

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">
        <div className="hero">
          <p className="hero-eyebrow">Travel Planning Tool</p>
          <h1 className="hero-title">旅の計画を、<span>もっと自由に。</span></h1>
          <p className="hero-sub">旅費シミュレーターとAI旅程作成で、あなただけの旅をデザインしよう。</p>
        </div>

        <div className="main">
          <div className="tabs">
            <button className={`tab ${tab === "sim" ? "active" : ""}`} onClick={() => setTab("sim")}>💰 旅費シミュレーター</button>
            <button className={`tab ${tab === "ai" ? "active" : ""}`} onClick={() => setTab("ai")}>✨ AI旅程プランナー</button>
            <button className={`tab ${tab === "aff" ? "active" : ""}`} onClick={() => setTab("aff")}>🎁 おすすめサービス</button>
          </div>

          {/* ── Simulator ── */}
          {tab === "sim" && (
            <>
              <div className="card">
                <h2 className="card-title">🗺️ 旅費を計算する</h2>
                <div className="form-grid">
                  <div className="field">
                    <label>旅行タイプ</label>
                    <select value={simForm.type} onChange={e => { setSimForm({ ...simForm, type: e.target.value, dest: e.target.value === "domestic" ? "tokyo" : "asia" }); setCosts(null); }}>
                      <option value="domestic">🇯🇵 国内旅行</option>
                      <option value="overseas">✈️ 海外旅行</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>行き先</label>
                    <select value={simForm.dest} onChange={e => setSimForm({ ...simForm, dest: e.target.value })}>
                      {simForm.type === "domestic" ? (
                        <>
                          <option value="tokyo">東京・関東</option>
                          <option value="osaka">大阪・関西</option>
                          <option value="kyoto">京都</option>
                          <option value="hokkaido">北海道</option>
                          <option value="okinawa">沖縄</option>
                          <option value="other">その他</option>
                        </>
                      ) : (
                        <>
                          <option value="asia">アジア</option>
                          <option value="hawaii">ハワイ</option>
                          <option value="us">アメリカ本土</option>
                          <option value="europe">ヨーロッパ</option>
                          <option value="oceania">オセアニア</option>
                        </>
                      )}
                    </select>
                  </div>
                  <div className="field">
                    <label>日数</label>
                    <input type="number" min="1" max="30" value={simForm.days} onChange={e => setSimForm({ ...simForm, days: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>人数</label>
                    <input type="number" min="1" max="20" value={simForm.people} onChange={e => setSimForm({ ...simForm, people: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>旅行スタイル</label>
                    <select value={simForm.style} onChange={e => setSimForm({ ...simForm, style: e.target.value })}>
                      <option value="budget">🪙 節約重視</option>
                      <option value="standard">⚖️ 標準</option>
                      <option value="luxury">✨ 豪華</option>
                    </select>
                  </div>
                </div>
                <button className="btn btn-primary" onClick={handleSimulate}>旅費を計算する</button>
              </div>

              {costs && (
                <div className="card">
                  <h2 className="card-title">📊 費用内訳</h2>
                  <div className="cost-bar">
                    <div className="cost-row"><span className="cost-label">🚄 交通費</span><span className="cost-value">¥{costs.transport.toLocaleString()}</span></div>
                    <div className="cost-row"><span className="cost-label">🏨 宿泊費</span><span className="cost-value">¥{costs.hotel.toLocaleString()}</span></div>
                    <div className="cost-row"><span className="cost-label">🍽️ 食費</span><span className="cost-value">¥{costs.food.toLocaleString()}</span></div>
                    <div className="cost-row"><span className="cost-label">🎭 アクティビティ</span><span className="cost-value">¥{costs.activity.toLocaleString()}</span></div>
                    <div className="cost-row"><span className="cost-label">🛍️ その他</span><span className="cost-value">¥{costs.misc.toLocaleString()}</span></div>
                  </div>
                  <div className="horizon"><div className="horizon-fill" style={{ width: `${fillPct}%` }}></div></div>
                  <div className="cost-total">
                    <span className="cost-total-label">合計（{simForm.people}人）</span>
                    <span className="cost-total-value">¥{totalCost.toLocaleString()}</span>
                  </div>
                  <p style={{ fontSize: 12, color: "#a8c4d8", marginTop: 12, lineHeight: 1.6 }}>
                    ※ 概算です。時期・予約方法により変動します。クレジットカードやポイントを活用すると節約できます。
                  </p>
                  <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => setTab("aff")}>
                    💳 お得な予約サービスを見る →
                  </button>
                </div>
              )}
            </>
          )}

          {/* ── AI Planner ── */}
          {tab === "ai" && (
            <>
              <div className="card">
                <h2 className="card-title">✨ AIが旅程を自動作成</h2>
                <div className="form-grid">
                  <div className="field">
                    <label>旅行タイプ</label>
                    <select value={aiForm.type} onChange={e => setAiForm({ ...aiForm, type: e.target.value })}>
                      <option value="domestic">🇯🇵 国内旅行</option>
                      <option value="overseas">✈️ 海外旅行</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>行き先（自由入力）</label>
                    <input placeholder="例：京都、バリ島、パリ…" value={aiForm.dest} onChange={e => setAiForm({ ...aiForm, dest: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>日数</label>
                    <input type="number" min="1" max="14" value={aiForm.days} onChange={e => setAiForm({ ...aiForm, days: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>人数</label>
                    <input type="number" min="1" max="10" value={aiForm.people} onChange={e => setAiForm({ ...aiForm, people: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>旅行スタイル</label>
                    <select value={aiForm.style} onChange={e => setAiForm({ ...aiForm, style: e.target.value })}>
                      <option value="budget">🪙 節約重視</option>
                      <option value="standard">⚖️ 標準</option>
                      <option value="luxury">✨ 豪華</option>
                    </select>
                  </div>
                </div>
                <div className="field" style={{ marginTop: 16 }}>
                  <label>希望・こだわり（任意）</label>
                  <textarea placeholder="例：グルメ重視、子連れ、歴史スポット好き、温泉に入りたい…" value={aiForm.wishes} onChange={e => setAiForm({ ...aiForm, wishes: e.target.value })} />
                </div>
                <button className="btn btn-primary" onClick={handleAI} disabled={loading}>
                  {loading ? "旅程を作成中..." : "✨ AIで旅程を作成する"}
                </button>
              </div>

              {(loading || itinerary) && (
                <div className="card">
                  <h2 className="card-title">📋 あなたの旅程</h2>
                  {loading ? (
                    <div className="loading">
                      <div className="dot"></div><div className="dot"></div><div className="dot"></div>
                      <span>AIが最高の旅程を考えています…</span>
                    </div>
                  ) : (
                    <>
                      <div className="itinerary">{itinerary}</div>
                      <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => setTab("aff")}>
                        🎁 旅に役立つサービスを見る →
                      </button>
                    </>
                  )}
                </div>
              )}
            </>
          )}

          {/* ── Affiliates ── */}
          {tab === "aff" && (
            <div className="card">
              <h2 className="card-title">
                🎁 旅をもっとお得に
                <span className={`tag ${isOverseas ? "tag-overseas" : "tag-domestic"}`}>
                  {isOverseas ? "海外旅行向け" : "国内旅行向け"}
                </span>
              </h2>
              <p style={{ fontSize: 13, color: "#a8c4d8", marginBottom: 20, lineHeight: 1.6 }}>
                シミュレーター結果をもとに、旅費を節約できるサービスをご紹介します。
              </p>
              <div className="aff-grid">
                {affList.map((a, i) => (
                  <a key={i} className="aff-card" href={a.url} target="_blank" rel="noopener noreferrer">
                    <div className="aff-badge">{a.badge}</div>
                    <div className="aff-name">{a.name}</div>
                    <div className="aff-desc">{a.desc}</div>
                    <div className="aff-cta">{a.cta}</div>
                  </a>
                ))}
              </div>
              <p style={{ fontSize: 11, color: "rgba(168,196,216,0.5)", marginTop: 20, lineHeight: 1.6 }}>
                ※ 上記リンクはアフィリエイトリンクを含む場合があります。
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
