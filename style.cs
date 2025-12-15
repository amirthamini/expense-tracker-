:root{
  --bg: #f7f7f7;
  --card: #ffffff;
  --text: #222;
  --accent: #6c63ff;
}
*{box-sizing:border-box;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial;}
body{margin:0;background:var(--bg);color:var(--text);display:flex;align-items:flex-start;justify-content:center;padding:24px;}
.container{max-width:720px;width:100%;}
header{text-align:center;margin-bottom:16px;}
.card{background:var(--card);padding:16px;border-radius:8px;margin-bottom:12px;box-shadow:0 1px 4px rgba(0,0,0,0.06);}
.balance{display:flex;align-items:center;justify-content:space-between;}
#balance{font-size:1.6rem;font-weight:700;}
.totals{display:flex;gap:16px;margin-top:12px;justify-content:space-between;}
.totals div{flex:1;text-align:center;}
.form-control{margin-bottom:12px;}
.form-control label{display:block;font-size:0.9rem;margin-bottom:6px;}
.form-row{display:flex;gap:12px;}
.form-row .form-control{flex:1;}
input[type="text"],input[type="number"],input[type="date"]{width:100%;padding:8px;border:1px solid #ddd;border-radius:6px;}
.btn{background:var(--accent);color:#fff;padding:10px 14px;border:none;border-radius:6px;cursor:pointer;}
.btn.small{padding:6px 8px;font-size:0.9rem;}
.list{list-style:none;padding:0;margin:0;}
.list li{display:flex;justify-content:space-between;padding:10px;border-left:6px solid;align-items:center;margin-bottom:8px;border-radius:6px;}
.list li.income{border-color:#2ecc71;background:#f0fff3;}
.list li.expense{border-color:#ff6b6b;background:#fff5f5;}
.list .delete{background:transparent;border:none;color:#888;cursor:pointer;}
.filters{display:flex;gap:8px;align-items:center;}
@media (max-width:560px){.form-row{flex-direction:column}}
