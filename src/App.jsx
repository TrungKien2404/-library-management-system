
import { useState, useEffect, useCallback } from "react";

// ============================================================
// DATA STORE (In-memory, simulates a backend)
// ============================================================
const initialData = {
  users: [
    { id: "U001", username: "admin", password: "admin123", role: "admin", hoTen: "Nguyễn Quản Trị", email: "admin@library.edu.vn", active: true },
    { id: "U002", username: "thuhu1", password: "thuhu123", role: "librarian", hoTen: "Trần Thị Thủ Thư", email: "thuhu1@library.edu.vn", active: true },
  ],
  chuyenNganh: [
    { maCN: "CN001", tenCN: "Công nghệ thông tin", moTa: "Sách về CNTT, lập trình, AI" },
    { maCN: "CN002", tenCN: "Kinh tế", moTa: "Sách về kinh tế, tài chính, quản trị" },
    { maCN: "CN003", tenCN: "Kỹ thuật", moTa: "Sách kỹ thuật, cơ khí, điện tử" },
  ],
  dauSach: [
    { maDau: "DS001", tenSach: "Lập trình Python cơ bản", nxb: "NXB Giáo Dục", soTrang: 350, kichThuoc: "16x24cm", tacGia: "Nguyễn Văn A", soLuong: 5, maCN: "CN001" },
    { maDau: "DS002", tenSach: "Kinh tế vi mô", nxb: "NXB ĐH Kinh Tế", soTrang: 420, kichThuoc: "19x27cm", tacGia: "Trần Thị B", soLuong: 3, maCN: "CN002" },
    { maDau: "DS003", tenSach: "Cơ sở dữ liệu", nxb: "NXB KHKT", soTrang: 280, kichThuoc: "16x24cm", tacGia: "Lê Văn C", soLuong: 4, maCN: "CN001" },
  ],
  banSao: [
    { maDau: "DS001", maSach: "S001", tinhTrang: "Có sẵn", ngayNhap: "2024-01-10" },
    { maDau: "DS001", maSach: "S002", tinhTrang: "Có sẵn", ngayNhap: "2024-01-10" },
    { maDau: "DS001", maSach: "S003", tinhTrang: "Có sẵn", ngayNhap: "2024-01-10" },
    { maDau: "DS001", maSach: "S004", tinhTrang: "Có sẵn", ngayNhap: "2024-02-01" },
    { maDau: "DS001", maSach: "S005", tinhTrang: "Có sẵn", ngayNhap: "2024-02-01" },
    { maDau: "DS002", maSach: "S006", tinhTrang: "Có sẵn", ngayNhap: "2024-01-15" },
    { maDau: "DS002", maSach: "S007", tinhTrang: "Có sẵn", ngayNhap: "2024-01-15" },
    { maDau: "DS002", maSach: "S008", tinhTrang: "Có sẵn", ngayNhap: "2024-03-01" },
    { maDau: "DS003", maSach: "S009", tinhTrang: "Có sẵn", ngayNhap: "2024-02-20" },
    { maDau: "DS003", maSach: "S010", tinhTrang: "Có sẵn", ngayNhap: "2024-02-20" },
    { maDau: "DS003", maSach: "S011", tinhTrang: "Có sẵn", ngayNhap: "2024-02-20" },
    { maDau: "DS003", maSach: "S012", tinhTrang: "Có sẵn", ngayNhap: "2024-03-05" },
  ],
  docGia: [
    { maDG: "DG001", hoTen: "Phạm Minh Khoa", lop: "CNTT-K22A", ngaySinh: "2003-05-15", gioiTinh: "Nam" },
    { maDG: "DG002", hoTen: "Lê Thị Hoa", lop: "KT-K22B", ngaySinh: "2003-08-20", gioiTinh: "Nữ" },
    { maDG: "DG003", hoTen: "Trần Văn Nam", lop: "KT-K22A", ngaySinh: "2003-03-10", gioiTinh: "Nam" },
  ],
  phieuMuon: [
    { maPhieu: "PM001", maSach: "S006", maDG: "DG002", maThuthu: "U002", ngayMuon: "2025-03-01", tinhTrang: "Đang mượn" },
  ],
};

// ============================================================
// THEME & STYLES
// ============================================================
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0f1117;
    --surface: #181c27;
    --surface2: #1e2335;
    --border: #2a3050;
    --accent: #c9a84c;
    --accent2: #e8c97a;
    --text: #e8eaf0;
    --text2: #8a90a8;
    --danger: #e05c5c;
    --success: #4caf81;
    --info: #5b9bd5;
    --warn: #e09a4c;
    --radius: 10px;
    --sidebar: 240px;
  }

  body { background: var(--bg); color: var(--text); font-family: 'DM Sans', sans-serif; min-height: 100vh; }

  .app { display: flex; min-height: 100vh; }

  /* SIDEBAR */
  .sidebar {
    width: var(--sidebar); background: var(--surface); border-right: 1px solid var(--border);
    display: flex; flex-direction: column; position: fixed; top: 0; left: 0; height: 100vh; z-index: 100;
  }
  .sidebar-logo {
    padding: 24px 20px 20px; border-bottom: 1px solid var(--border);
  }
  .sidebar-logo h1 { font-family: 'Playfair Display', serif; font-size: 18px; color: var(--accent); line-height: 1.2; }
  .sidebar-logo p { font-size: 11px; color: var(--text2); margin-top: 4px; }
  .sidebar-nav { flex: 1; overflow-y: auto; padding: 12px 0; }
  .nav-section { padding: 6px 16px 4px; font-size: 10px; color: var(--text2); text-transform: uppercase; letter-spacing: 1.5px; font-weight: 600; }
  .nav-item {
    display: flex; align-items: center; gap: 10px; padding: 9px 20px; cursor: pointer;
    font-size: 13.5px; color: var(--text2); transition: all 0.15s; border-left: 2px solid transparent;
  }
  .nav-item:hover { color: var(--text); background: var(--surface2); }
  .nav-item.active { color: var(--accent); background: rgba(201,168,76,0.08); border-left-color: var(--accent); }
  .nav-item .icon { font-size: 15px; width: 18px; text-align: center; }
  .sidebar-user {
    padding: 14px 20px; border-top: 1px solid var(--border);
    display: flex; align-items: center; gap: 10px;
  }
  .avatar {
    width: 32px; height: 32px; border-radius: 50%; background: var(--accent); 
    display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: #0f1117; flex-shrink: 0;
  }
  .user-info { flex: 1; min-width: 0; }
  .user-name { font-size: 13px; font-weight: 600; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .user-role { font-size: 11px; color: var(--text2); }

  /* MAIN */
  .main { margin-left: var(--sidebar); flex: 1; display: flex; flex-direction: column; min-height: 100vh; }
  .topbar {
    padding: 16px 28px; background: var(--surface); border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; z-index: 50;
  }
  .page-title { font-family: 'Playfair Display', serif; font-size: 22px; color: var(--text); }
  .page-subtitle { font-size: 12px; color: var(--text2); margin-top: 2px; }
  .content { padding: 28px; flex: 1; }

  /* CARDS */
  .card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; }
  .card-header { padding: 16px 20px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
  .card-title { font-size: 14px; font-weight: 600; color: var(--text); }
  .card-body { padding: 20px; }

  /* STAT CARDS */
  .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; margin-bottom: 24px; }
  .stat-card {
    background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
    padding: 20px; display: flex; flex-direction: column; gap: 8px;
  }
  .stat-icon { font-size: 22px; }
  .stat-value { font-family: 'Playfair Display', serif; font-size: 28px; color: var(--accent); }
  .stat-label { font-size: 12px; color: var(--text2); }
  .stat-card.blue { border-top: 2px solid var(--info); }
  .stat-card.gold { border-top: 2px solid var(--accent); }
  .stat-card.green { border-top: 2px solid var(--success); }
  .stat-card.red { border-top: 2px solid var(--danger); }

  /* TABLE */
  .table-wrap { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th { padding: 10px 14px; text-align: left; font-size: 11px; font-weight: 600; color: var(--text2); text-transform: uppercase; letter-spacing: 0.8px; border-bottom: 1px solid var(--border); background: var(--surface2); }
  td { padding: 11px 14px; border-bottom: 1px solid rgba(42,48,80,0.6); color: var(--text); }
  tr:last-child td { border-bottom: none; }
  tr:hover td { background: rgba(255,255,255,0.02); }

  /* BADGE */
  .badge { display: inline-flex; align-items: center; padding: 3px 9px; border-radius: 20px; font-size: 11px; font-weight: 600; }
  .badge-success { background: rgba(76,175,129,0.15); color: var(--success); }
  .badge-danger { background: rgba(224,92,92,0.15); color: var(--danger); }
  .badge-warn { background: rgba(224,154,76,0.15); color: var(--warn); }
  .badge-info { background: rgba(91,155,213,0.15); color: var(--info); }
  .badge-gold { background: rgba(201,168,76,0.15); color: var(--accent2); }

  /* BUTTONS */
  .btn { display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: 7px; font-size: 13px; font-weight: 500; cursor: pointer; border: none; transition: all 0.15s; }
  .btn-primary { background: var(--accent); color: #0f1117; }
  .btn-primary:hover { background: var(--accent2); }
  .btn-outline { background: transparent; color: var(--text2); border: 1px solid var(--border); }
  .btn-outline:hover { border-color: var(--accent); color: var(--accent); }
  .btn-danger { background: rgba(224,92,92,0.15); color: var(--danger); border: 1px solid rgba(224,92,92,0.3); }
  .btn-danger:hover { background: rgba(224,92,92,0.25); }
  .btn-success { background: rgba(76,175,129,0.15); color: var(--success); border: 1px solid rgba(76,175,129,0.3); }
  .btn-success:hover { background: rgba(76,175,129,0.25); }
  .btn-sm { padding: 5px 10px; font-size: 12px; }
  .btn-group { display: flex; gap: 8px; flex-wrap: wrap; }

  /* FORM */
  .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
  .form-group { display: flex; flex-direction: column; gap: 6px; }
  label { font-size: 12px; font-weight: 600; color: var(--text2); }
  input, select, textarea {
    background: var(--bg); border: 1px solid var(--border); color: var(--text);
    padding: 9px 12px; border-radius: 7px; font-size: 13px; font-family: 'DM Sans', sans-serif;
    transition: border-color 0.15s; outline: none; width: 100%;
  }
  input:focus, select:focus, textarea:focus { border-color: var(--accent); }
  select option { background: var(--surface2); }
  textarea { resize: vertical; min-height: 80px; }

  /* MODAL */
  .modal-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 1000;
    display: flex; align-items: center; justify-content: center; padding: 20px;
    animation: fadeIn 0.15s ease;
  }
  .modal {
    background: var(--surface); border: 1px solid var(--border); border-radius: 14px;
    width: 100%; max-width: 580px; max-height: 90vh; display: flex; flex-direction: column;
    animation: slideUp 0.2s ease;
  }
  .modal-header { padding: 20px 24px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
  .modal-title { font-family: 'Playfair Display', serif; font-size: 18px; }
  .modal-body { padding: 24px; overflow-y: auto; flex: 1; }
  .modal-footer { padding: 16px 24px; border-top: 1px solid var(--border); display: flex; gap: 10px; justify-content: flex-end; }
  .close-btn { background: none; border: none; color: var(--text2); cursor: pointer; font-size: 20px; padding: 2px 6px; border-radius: 5px; }
  .close-btn:hover { color: var(--text); background: var(--surface2); }

  /* LOGIN */
  .login-page {
    min-height: 100vh; display: flex; align-items: center; justify-content: center;
    background: var(--bg); position: relative; overflow: hidden;
  }
  .login-bg {
    position: absolute; inset: 0; 
    background: radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.06) 0%, transparent 60%),
                radial-gradient(ellipse at 80% 20%, rgba(91,155,213,0.05) 0%, transparent 50%);
  }
  .login-card {
    position: relative; width: 400px; background: var(--surface); border: 1px solid var(--border);
    border-radius: 18px; padding: 40px; box-shadow: 0 30px 80px rgba(0,0,0,0.5);
  }
  .login-logo { text-align: center; margin-bottom: 32px; }
  .login-logo h1 { font-family: 'Playfair Display', serif; font-size: 26px; color: var(--accent); }
  .login-logo p { font-size: 13px; color: var(--text2); margin-top: 6px; }
  .login-divider { width: 40px; height: 2px; background: var(--accent); margin: 12px auto; border-radius: 2px; }

  /* ALERT */
  .alert { padding: 12px 16px; border-radius: 8px; font-size: 13px; margin-bottom: 16px; display: flex; align-items: center; gap: 8px; }
  .alert-danger { background: rgba(224,92,92,0.1); border: 1px solid rgba(224,92,92,0.3); color: var(--danger); }
  .alert-success { background: rgba(76,175,129,0.1); border: 1px solid rgba(76,175,129,0.3); color: var(--success); }

  /* SEARCH BAR */
  .search-bar { position: relative; }
  .search-bar input { padding-left: 34px; }
  .search-icon { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); color: var(--text2); font-size: 14px; }

  /* TOOLBAR */
  .toolbar { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; flex-wrap: wrap; }
  .toolbar-right { margin-left: auto; }

  /* EMPTY STATE */
  .empty { text-align: center; padding: 48px 20px; color: var(--text2); }
  .empty-icon { font-size: 40px; margin-bottom: 12px; }
  .empty p { font-size: 14px; }

  /* DASHBOARD */
  .dashboard-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  @media (max-width: 900px) { .dashboard-grid { grid-template-columns: 1fr; } }

  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

  /* PRINT CARD */
  .the-tv {
    background: linear-gradient(135deg, #1a2040, #0f1730);
    border: 2px solid var(--accent); border-radius: 12px; padding: 20px; max-width: 320px;
    font-family: 'DM Sans', sans-serif;
  }
  .the-tv-header { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; border-bottom: 1px solid var(--border); padding-bottom: 12px; }
  .the-tv-logo { font-family: 'Playfair Display', serif; font-size: 14px; color: var(--accent); }
  .the-tv-title { font-size: 11px; color: var(--text2); }
  .the-tv-field { display: flex; gap: 8px; margin-bottom: 8px; font-size: 13px; }
  .the-tv-field span:first-child { color: var(--text2); width: 90px; flex-shrink: 0; }
  .the-tv-field span:last-child { color: var(--text); font-weight: 500; }
  .the-tv-maso { font-family: 'Playfair Display', serif; font-size: 22px; color: var(--accent); text-align: center; margin-top: 14px; letter-spacing: 3px; }

  .section-gap { margin-bottom: 24px; }
  .text-muted { color: var(--text2); font-size: 12px; }
  .mt-4 { margin-top: 16px; }
  .gap-sm { gap: 6px; }
  .w-full { width: 100%; }
  .flex { display: flex; }
  .items-center { align-items: center; }
  .justify-between { justify-content: space-between; }
  .flex-col { flex-direction: column; }
  hr.divider { border: none; border-top: 1px solid var(--border); margin: 20px 0; }
`;

// ============================================================
// HELPERS
// ============================================================
const genId = (prefix, list, field) => {
  if (!list.length) return `${prefix}001`;
  const nums = list.map(i => parseInt(i[field].replace(prefix, "")) || 0);
  return `${prefix}${String(Math.max(...nums) + 1).padStart(3, "0")}`;
};
const today = () => new Date().toISOString().split("T")[0];
const fmt = (d) => d ? new Date(d).toLocaleDateString("vi-VN") : "-";

// ============================================================
// COMPONENTS
// ============================================================
function Modal({ title, onClose, children, footer }) {
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">{title}</span>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

function Badge({ status }) {
  const map = {
    "Có sẵn": "badge-success", "Đang mượn": "badge-warn", "Hỏng": "badge-danger",
    "Đang mượn": "badge-warn", "Đã trả": "badge-success", "admin": "badge-gold",
    "librarian": "badge-info", "active": "badge-success", "inactive": "badge-danger",
  };
  return <span className={`badge ${map[status] || "badge-info"}`}>{status}</span>;
}

// ============================================================
// LOGIN PAGE
// ============================================================
function LoginPage({ onLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [err, setErr] = useState("");
  const [users] = useState(initialData.users);

  const handle = () => {
    const u = users.find(u => u.username === form.username && u.password === form.password && u.active);
    if (u) onLogin(u);
    else setErr("Tên đăng nhập hoặc mật khẩu không đúng!");
  };

  return (
    <div className="login-page">
      <div className="login-bg" />
      <div className="login-card">
        <div className="login-logo">
          <h1>📚 LibraryMS</h1>
          <div className="login-divider" />
          <p>Hệ thống quản lý thư viện đại học</p>
        </div>
        {err && <div className="alert alert-danger">⚠ {err}</div>}
        <div className="form-group" style={{ marginBottom: 14 }}>
          <label>TÊN ĐĂNG NHẬP</label>
          <input placeholder="username" value={form.username} onChange={e => { setForm({ ...form, username: e.target.value }); setErr(""); }} onKeyDown={e => e.key === "Enter" && handle()} />
        </div>
        <div className="form-group" style={{ marginBottom: 22 }}>
          <label>MẬT KHẨU</label>
          <input type="password" placeholder="••••••••" value={form.password} onChange={e => { setForm({ ...form, password: e.target.value }); setErr(""); }} onKeyDown={e => e.key === "Enter" && handle()} />
        </div>
        <button className="btn btn-primary w-full" style={{ width: "100%", justifyContent: "center" }} onClick={handle}>Đăng nhập →</button>
        <p className="text-muted mt-4" style={{ textAlign: "center" }}>admin/admin123 · thuhu1/thuhu123</p>
      </div>
    </div>
  );
}

// ============================================================
// DASHBOARD
// ============================================================
function Dashboard({ db }) {
  const tongSach = db.banSao.length;
  const sachChoMuon = db.banSaco ? 0 : db.banSao.filter(b => b.tinhTrang === "Có sẵn").length;
  const danMuon = db.phieuMuon.filter(p => p.tinhTrang === "Đang mượn").length;
  const tongDocGia = db.docGia.length;

  const topSach = db.dauSach.map(ds => ({
    ...ds,
    soLuotMuon: db.phieuMuon.filter(p => {
      const bs = db.banSao.find(b => b.maSach === p.maSach);
      return bs && bs.maDau === ds.maDau;
    }).length
  })).sort((a, b) => b.soLuotMuon - a.soLuotMuon).slice(0, 5);

  const chuaTraList = db.phieuMuon.filter(p => p.tinhTrang === "Đang mượn").map(p => ({
    ...p,
    docGia: db.docGia.find(d => d.maDG === p.maDG),
    banSao: db.banSao.find(b => b.maSach === p.maSach),
  }));

  return (
    <div>
      <div className="stats-grid">
        <div className="stat-card blue"><div className="stat-icon">📖</div><div className="stat-value">{tongSach}</div><div className="stat-label">Tổng bản sao sách</div></div>
        <div className="stat-card gold"><div className="stat-icon">✅</div><div className="stat-value">{db.banSao.filter(b => b.tinhTrang === "Có sẵn").length}</div><div className="stat-label">Sách có sẵn</div></div>
        <div className="stat-card red"><div className="stat-icon">🔖</div><div className="stat-value">{danMuon}</div><div className="stat-label">Đang cho mượn</div></div>
        <div className="stat-card green"><div className="stat-icon">👤</div><div className="stat-value">{tongDocGia}</div><div className="stat-label">Độc giả</div></div>
      </div>
      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header"><span className="card-title">🏆 Đầu sách mượn nhiều nhất</span></div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Tên sách</th><th>Tác giả</th><th>Lượt mượn</th></tr></thead>
              <tbody>
                {topSach.map(s => (
                  <tr key={s.maDau}><td>{s.tenSach}</td><td>{s.tacGia}</td><td><Badge status={s.soLuotMuon > 0 ? "Đang mượn" : "Có sẵn"} />&nbsp;{s.soLuotMuon}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><span className="card-title">⏳ Độc giả chưa trả sách</span></div>
          <div className="table-wrap">
            {chuaTraList.length === 0 ? <div className="empty"><div className="empty-icon">🎉</div><p>Tất cả đã trả sách!</p></div> : (
              <table>
                <thead><tr><th>Độc giả</th><th>Lớp</th><th>Ngày mượn</th></tr></thead>
                <tbody>
                  {chuaTraList.map(p => (
                    <tr key={p.maPhieu}>
                      <td>{p.docGia?.hoTen || p.maDG}</td>
                      <td>{p.docGia?.lop || "-"}</td>
                      <td>{fmt(p.ngayMuon)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// DOC GIA (Readers)
// ============================================================
function DocGiaPage({ db, setDb }) {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [printItem, setPrintItem] = useState(null);

  const list = db.docGia.filter(d =>
    d.hoTen.toLowerCase().includes(search.toLowerCase()) ||
    d.maDG.toLowerCase().includes(search.toLowerCase()) ||
    d.lop.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setForm({ gioiTinh: "Nam" }); setModal("add"); };
  const openEdit = (d) => { setForm({ ...d }); setModal("edit"); };
  const openDel = (d) => { setForm({ ...d }); setModal("del"); };

  const save = () => {
    if (!form.hoTen || !form.lop || !form.ngaySinh) return alert("Vui lòng điền đầy đủ thông tin!");
    if (modal === "add") {
      const maDG = genId("DG", db.docGia, "maDG");
      setDb(d => ({ ...d, docGia: [...d.docGia, { ...form, maDG }] }));
    } else {
      setDb(d => ({ ...d, docGia: d.docGia.map(x => x.maDG === form.maDG ? { ...form } : x) }));
    }
    setModal(null);
  };

  const del = () => {
    setDb(d => ({ ...d, docGia: d.docGia.filter(x => x.maDG !== form.maDG) }));
    setModal(null);
  };

  return (
    <div>
      <div className="toolbar">
        <div className="search-bar"><span className="search-icon">🔍</span><input placeholder="Tìm kiếm độc giả..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 34, width: 240 }} /></div>
        <button className="btn btn-primary" onClick={openAdd}>+ Thêm độc giả</button>
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Mã ĐG</th><th>Họ tên</th><th>Lớp</th><th>Ngày sinh</th><th>Giới tính</th><th>Thao tác</th></tr></thead>
            <tbody>
              {list.length === 0 && <tr><td colSpan={6}><div className="empty"><div className="empty-icon">👤</div><p>Không tìm thấy độc giả</p></div></td></tr>}
              {list.map(d => (
                <tr key={d.maDG}>
                  <td><Badge status="info" />&nbsp;{d.maDG}</td>
                  <td style={{ fontWeight: 500 }}>{d.hoTen}</td>
                  <td>{d.lop}</td>
                  <td>{fmt(d.ngaySinh)}</td>
                  <td>{d.gioiTinh}</td>
                  <td>
                    <div className="btn-group gap-sm">
                      <button className="btn btn-outline btn-sm" onClick={() => setPrintItem(d)}>🖨 Thẻ</button>
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(d)}>✏️</button>
                      <button className="btn btn-danger btn-sm" onClick={() => openDel(d)}>🗑</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {(modal === "add" || modal === "edit") && (
        <Modal title={modal === "add" ? "Thêm thẻ thư viện" : "Sửa thông tin độc giả"} onClose={() => setModal(null)}
          footer={<><button className="btn btn-outline" onClick={() => setModal(null)}>Hủy</button><button className="btn btn-primary" onClick={save}>Lưu</button></>}>
          <div className="form-grid">
            <div className="form-group"><label>HỌ TÊN *</label><input value={form.hoTen || ""} onChange={e => setForm({ ...form, hoTen: e.target.value })} /></div>
            <div className="form-group"><label>LỚP *</label><input value={form.lop || ""} onChange={e => setForm({ ...form, lop: e.target.value })} /></div>
            <div className="form-group"><label>NGÀY SINH *</label><input type="date" value={form.ngaySinh || ""} onChange={e => setForm({ ...form, ngaySinh: e.target.value })} /></div>
            <div className="form-group"><label>GIỚI TÍNH</label>
              <select value={form.gioiTinh || "Nam"} onChange={e => setForm({ ...form, gioiTinh: e.target.value })}>
                <option>Nam</option><option>Nữ</option><option>Khác</option>
              </select>
            </div>
          </div>
        </Modal>
      )}

      {modal === "del" && (
        <Modal title="Xóa thẻ thư viện" onClose={() => setModal(null)}
          footer={<><button className="btn btn-outline" onClick={() => setModal(null)}>Hủy</button><button className="btn btn-danger" onClick={del}>Xóa</button></>}>
          <p>Bạn có chắc muốn xóa thẻ độc giả <strong>{form.hoTen}</strong> ({form.maDG})?</p>
        </Modal>
      )}

      {printItem && (
        <Modal title="In thẻ thư viện" onClose={() => setPrintItem(null)}
          footer={<button className="btn btn-primary" onClick={() => setPrintItem(null)}>Đóng</button>}>
          <div className="the-tv">
            <div className="the-tv-header">
              <div>
                <div className="the-tv-logo">📚 LibraryMS</div>
                <div className="the-tv-title">THẺ THƯ VIỆN ĐẠI HỌC</div>
              </div>
            </div>
            {[["Họ tên", printItem.hoTen], ["Lớp", printItem.lop], ["Ngày sinh", fmt(printItem.ngaySinh)], ["Giới tính", printItem.gioiTinh]].map(([k, v]) => (
              <div key={k} className="the-tv-field"><span>{k}:</span><span>{v}</span></div>
            ))}
            <div className="the-tv-maso">{printItem.maDG}</div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ============================================================
// DAU SACH
// ============================================================
function DauSachPage({ db, setDb }) {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [expandedDau, setExpandedDau] = useState(null);
  const [banSaoModal, setBanSaoModal] = useState(null);
  const [bsForm, setBsForm] = useState({});

  const list = db.dauSach.filter(d =>
    d.tenSach.toLowerCase().includes(search.toLowerCase()) ||
    d.maDau.toLowerCase().includes(search.toLowerCase()) ||
    d.tacGia.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setForm({ soTrang: "", soLuong: "" }); setModal("add"); };
  const openEdit = (d) => { setForm({ ...d }); setModal("edit"); };
  const openDel = (d) => { setForm({ ...d }); setModal("del"); };

  const save = () => {
    if (!form.tenSach || !form.tacGia || !form.nxb || !form.maCN) return alert("Vui lòng điền đầy đủ!");
    if (modal === "add") {
      const maDau = genId("DS", db.dauSach, "maDau");
      setDb(d => ({ ...d, dauSach: [...d.dauSach, { ...form, maDau, soLuong: 0 }] }));
    } else {
      setDb(d => ({ ...d, dauSach: d.dauSach.map(x => x.maDau === form.maDau ? { ...form } : x) }));
    }
    setModal(null);
  };

  const del = () => {
    setDb(d => ({
      ...d,
      dauSach: d.dauSach.filter(x => x.maDau !== form.maDau),
      banSao: d.banSao.filter(b => b.maDau !== form.maDau)
    }));
    setModal(null);
  };

  const addBanSao = () => {
    if (!bsForm.ngayNhap) return alert("Vui lòng chọn ngày nhập!");
    const maSach = genId("S", db.banSao.map(b => ({ maSach: b.maSach })).map(b => ({ id: b.maSach })), "id").replace("S", "S");
    // generate unique S-prefixed ID
    const maxNum = db.banSao.length > 0 ? Math.max(...db.banSao.map(b => parseInt(b.maSach.replace("S", "")) || 0)) : 0;
    const newMaSach = "S" + String(maxNum + 1).padStart(3, "0");
    const newBs = { maDau: banSaoModal.maDau, maSach: newMaSach, tinhTrang: "Có sẵn", ngayNhap: bsForm.ngayNhap };
    setDb(d => ({
      ...d,
      banSao: [...d.banSao, newBs],
      dauSach: d.dauSach.map(x => x.maDau === banSaoModal.maDau ? { ...x, soLuong: x.soLuong + 1 } : x)
    }));
    setBanSaoModal(null);
  };

  const delBanSao = (bs) => {
    if (!window.confirm(`Xóa bản sao ${bs.maSach}?`)) return;
    setDb(d => ({
      ...d,
      banSao: d.banSao.filter(b => b.maSach !== bs.maSach),
      dauSach: d.dauSach.map(x => x.maDau === bs.maDau ? { ...x, soLuong: Math.max(0, x.soLuong - 1) } : x)
    }));
  };

  return (
    <div>
      <div className="toolbar">
        <div className="search-bar"><span className="search-icon">🔍</span><input placeholder="Tìm sách..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 34, width: 240 }} /></div>
        <button className="btn btn-primary" onClick={openAdd}>+ Thêm đầu sách</button>
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Mã</th><th>Tên sách</th><th>Tác giả</th><th>NXB</th><th>Chuyên ngành</th><th>SL bản</th><th>Thao tác</th></tr></thead>
            <tbody>
              {list.length === 0 && <tr><td colSpan={7}><div className="empty"><div className="empty-icon">📚</div><p>Không tìm thấy đầu sách</p></div></td></tr>}
              {list.map(d => {
                const cn = db.chuyenNganh.find(c => c.maCN === d.maCN);
                const banSaos = db.banSao.filter(b => b.maDau === d.maDau);
                const expanded = expandedDau === d.maDau;
                return (
                  <>
                    <tr key={d.maDau}>
                      <td>{d.maDau}</td>
                      <td style={{ fontWeight: 500 }}>{d.tenSach}</td>
                      <td>{d.tacGia}</td>
                      <td>{d.nxb}</td>
                      <td>{cn ? <Badge status="info" /> : null}&nbsp;{cn?.tenCN || d.maCN}</td>
                      <td><span className="badge badge-gold">{banSaos.length}</span></td>
                      <td>
                        <div className="btn-group gap-sm">
                          <button className="btn btn-outline btn-sm" onClick={() => setExpandedDau(expanded ? null : d.maDau)}>{expanded ? "▲" : "▼"} Bản sao</button>
                          <button className="btn btn-outline btn-sm" onClick={() => openEdit(d)}>✏️</button>
                          <button className="btn btn-danger btn-sm" onClick={() => openDel(d)}>🗑</button>
                        </div>
                      </td>
                    </tr>
                    {expanded && (
                      <tr key={`${d.maDau}-detail`}>
                        <td colSpan={7} style={{ background: "rgba(0,0,0,0.2)", padding: "0 0 0 40px" }}>
                          <div style={{ padding: "12px 20px 12px 0" }}>
                            <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
                              <span className="text-muted">Danh sách bản sao</span>
                              <button className="btn btn-success btn-sm" onClick={() => { setBsForm({ ngayNhap: today() }); setBanSaoModal(d); }}>+ Thêm bản sao</button>
                            </div>
                            <table>
                              <thead><tr><th>Mã sách</th><th>Tình trạng</th><th>Ngày nhập</th><th></th></tr></thead>
                              <tbody>
                                {banSaos.map(bs => (
                                  <tr key={bs.maSach}>
                                    <td>{bs.maSach}</td>
                                    <td><Badge status={bs.tinhTrang} /></td>
                                    <td>{fmt(bs.ngayNhap)}</td>
                                    <td><button className="btn btn-danger btn-sm" onClick={() => delBanSao(bs)} disabled={bs.tinhTrang === "Đang mượn"}>🗑</button></td>
                                  </tr>
                                ))}
                                {banSaos.length === 0 && <tr><td colSpan={4} style={{ color: "var(--text2)", textAlign: "center" }}>Chưa có bản sao nào</td></tr>}
                              </tbody>
                            </table>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {(modal === "add" || modal === "edit") && (
        <Modal title={modal === "add" ? "Thêm đầu sách" : "Sửa đầu sách"} onClose={() => setModal(null)}
          footer={<><button className="btn btn-outline" onClick={() => setModal(null)}>Hủy</button><button className="btn btn-primary" onClick={save}>Lưu</button></>}>
          <div className="form-grid">
            <div className="form-group"><label>TÊN SÁCH *</label><input value={form.tenSach || ""} onChange={e => setForm({ ...form, tenSach: e.target.value })} /></div>
            <div className="form-group"><label>TÁC GIẢ *</label><input value={form.tacGia || ""} onChange={e => setForm({ ...form, tacGia: e.target.value })} /></div>
            <div className="form-group"><label>NHÀ XUẤT BẢN *</label><input value={form.nxb || ""} onChange={e => setForm({ ...form, nxb: e.target.value })} /></div>
            <div className="form-group"><label>SỐ TRANG</label><input type="number" value={form.soTrang || ""} onChange={e => setForm({ ...form, soTrang: e.target.value })} /></div>
            <div className="form-group"><label>KÍCH THƯỚC</label><input value={form.kichThuoc || ""} onChange={e => setForm({ ...form, kichThuoc: e.target.value })} /></div>
            <div className="form-group"><label>CHUYÊN NGÀNH *</label>
              <select value={form.maCN || ""} onChange={e => setForm({ ...form, maCN: e.target.value })}>
                <option value="">-- Chọn chuyên ngành --</option>
                {db.chuyenNganh.map(c => <option key={c.maCN} value={c.maCN}>{c.tenCN}</option>)}
              </select>
            </div>
          </div>
        </Modal>
      )}

      {modal === "del" && (
        <Modal title="Xóa đầu sách" onClose={() => setModal(null)}
          footer={<><button className="btn btn-outline" onClick={() => setModal(null)}>Hủy</button><button className="btn btn-danger" onClick={del}>Xóa</button></>}>
          <p>Xóa đầu sách <strong>{form.tenSach}</strong> và tất cả bản sao liên quan?</p>
        </Modal>
      )}

      {banSaoModal && (
        <Modal title={`Thêm bản sao — ${banSaoModal.tenSach}`} onClose={() => setBanSaoModal(null)}
          footer={<><button className="btn btn-outline" onClick={() => setBanSaoModal(null)}>Hủy</button><button className="btn btn-primary" onClick={addBanSao}>Thêm</button></>}>
          <div className="form-group"><label>NGÀY NHẬP *</label><input type="date" value={bsForm.ngayNhap || ""} onChange={e => setBsForm({ ...bsForm, ngayNhap: e.target.value })} /></div>
        </Modal>
      )}
    </div>
  );
}

// ============================================================
// CHUYEN NGANH
// ============================================================
function ChuyenNganhPage({ db, setDb }) {
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});

  const save = () => {
    if (!form.tenCN) return alert("Vui lòng nhập tên chuyên ngành!");
    if (modal === "add") {
      const maCN = genId("CN", db.chuyenNganh, "maCN");
      setDb(d => ({ ...d, chuyenNganh: [...d.chuyenNganh, { ...form, maCN }] }));
    } else {
      setDb(d => ({ ...d, chuyenNganh: d.chuyenNganh.map(x => x.maCN === form.maCN ? { ...form } : x) }));
    }
    setModal(null);
  };

  const del = () => {
    setDb(d => ({ ...d, chuyenNganh: d.chuyenNganh.filter(x => x.maCN !== form.maCN) }));
    setModal(null);
  };

  return (
    <div>
      <div className="toolbar">
        <button className="btn btn-primary" onClick={() => { setForm({}); setModal("add"); }}>+ Thêm chuyên ngành</button>
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Mã CN</th><th>Tên chuyên ngành</th><th>Mô tả</th><th>Số đầu sách</th><th>Thao tác</th></tr></thead>
            <tbody>
              {db.chuyenNganh.map(c => (
                <tr key={c.maCN}>
                  <td>{c.maCN}</td>
                  <td style={{ fontWeight: 500 }}>{c.tenCN}</td>
                  <td style={{ color: "var(--text2)" }}>{c.moTa}</td>
                  <td><span className="badge badge-gold">{db.dauSach.filter(s => s.maCN === c.maCN).length}</span></td>
                  <td>
                    <div className="btn-group gap-sm">
                      <button className="btn btn-outline btn-sm" onClick={() => { setForm({ ...c }); setModal("edit"); }}>✏️</button>
                      <button className="btn btn-danger btn-sm" onClick={() => { setForm({ ...c }); setModal("del"); }}>🗑</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {(modal === "add" || modal === "edit") && (
        <Modal title={modal === "add" ? "Thêm chuyên ngành" : "Sửa chuyên ngành"} onClose={() => setModal(null)}
          footer={<><button className="btn btn-outline" onClick={() => setModal(null)}>Hủy</button><button className="btn btn-primary" onClick={save}>Lưu</button></>}>
          <div className="form-grid">
            <div className="form-group"><label>TÊN CHUYÊN NGÀNH *</label><input value={form.tenCN || ""} onChange={e => setForm({ ...form, tenCN: e.target.value })} /></div>
            <div className="form-group"><label>MÔ TẢ</label><textarea value={form.moTa || ""} onChange={e => setForm({ ...form, moTa: e.target.value })} /></div>
          </div>
        </Modal>
      )}

      {modal === "del" && (
        <Modal title="Xóa chuyên ngành" onClose={() => setModal(null)}
          footer={<><button className="btn btn-outline" onClick={() => setModal(null)}>Hủy</button><button className="btn btn-danger" onClick={del}>Xóa</button></>}>
          <p>Xóa chuyên ngành <strong>{form.tenCN}</strong>?</p>
        </Modal>
      )}
    </div>
  );
}

// ============================================================
// MUON SACH
// ============================================================
function MuonSachPage({ db, setDb, currentUser }) {
  const [tab, setTab] = useState("dang-muon");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [search, setSearch] = useState("");

  const phieuList = db.phieuMuon.map(p => ({
    ...p,
    docGia: db.docGia.find(d => d.maDG === p.maDG),
    banSao: db.banSao.find(b => b.maSach === p.maSach),
    thuThu: db.users.find(u => u.id === p.maThuthu),
  }));

  const filtered = phieuList.filter(p => {
    const matchTab = tab === "tat-ca" ? true : tab === "dang-muon" ? p.tinhTrang === "Đang mượn" : p.tinhTrang === "Đã trả";
    const matchSearch = (p.docGia?.hoTen || "").toLowerCase().includes(search.toLowerCase()) || p.maSach.toLowerCase().includes(search.toLowerCase()) || p.maDG.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const openMuon = () => {
    setForm({ ngayMuon: today(), maThuthu: currentUser.id });
    setModal("muon");
  };

  const handleMuon = () => {
    if (!form.maSach || !form.maDG) return alert("Vui lòng nhập mã sách và mã độc giả!");
    const bs = db.banSao.find(b => b.maSach === form.maSach);
    if (!bs) return alert("Mã sách không tồn tại!");
    if (bs.tinhTrang !== "Có sẵn") return alert("Sách đang được mượn hoặc không khả dụng!");
    const dg = db.docGia.find(d => d.maDG === form.maDG);
    if (!dg) return alert("Mã độc giả không tồn tại!");
    const dangMuon = db.phieuMuon.some(p => p.maDG === form.maDG && p.tinhTrang === "Đang mượn");
    if (dangMuon) return alert("Độc giả này đang mượn sách, phải trả trước khi mượn mới!");

    const maPhieu = genId("PM", db.phieuMuon, "maPhieu");
    setDb(d => ({
      ...d,
      phieuMuon: [...d.phieuMuon, { ...form, maPhieu, tinhTrang: "Đang mượn" }],
      banSao: d.banSao.map(b => b.maSach === form.maSach ? { ...b, tinhTrang: "Đang mượn" } : b)
    }));
    setModal(null);
  };

  const traSach = (p) => {
    if (!window.confirm(`Xác nhận trả sách ${p.maSach} của ${p.docGia?.hoTen}?`)) return;
    setDb(d => ({
      ...d,
      phieuMuon: d.phieuMuon.map(x => x.maPhieu === p.maPhieu ? { ...x, tinhTrang: "Đã trả" } : x),
      banSao: d.banSao.map(b => b.maSach === p.maSach ? { ...b, tinhTrang: "Có sẵn" } : b)
    }));
  };

  return (
    <div>
      <div className="toolbar">
        <div className="btn-group">
          {[["dang-muon", "Đang mượn"], ["da-tra", "Đã trả"], ["tat-ca", "Tất cả"]].map(([key, label]) => (
            <button key={key} className={`btn ${tab === key ? "btn-primary" : "btn-outline"}`} onClick={() => setTab(key)}>{label}</button>
          ))}
        </div>
        <div className="search-bar"><span className="search-icon">🔍</span><input placeholder="Tìm kiếm..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 34, width: 200 }} /></div>
        <button className="btn btn-primary" onClick={openMuon}>+ Tạo phiếu mượn</button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Mã phiếu</th><th>Mã sách</th><th>Độc giả</th><th>Lớp</th><th>Thủ thư</th><th>Ngày mượn</th><th>Tình trạng</th><th>Thao tác</th></tr></thead>
            <tbody>
              {filtered.length === 0 && <tr><td colSpan={8}><div className="empty"><div className="empty-icon">📋</div><p>Không có phiếu mượn</p></div></td></tr>}
              {filtered.map(p => (
                <tr key={p.maPhieu}>
                  <td>{p.maPhieu}</td>
                  <td><strong>{p.maSach}</strong></td>
                  <td>{p.docGia?.hoTen || p.maDG}</td>
                  <td style={{ color: "var(--text2)" }}>{p.docGia?.lop || "-"}</td>
                  <td style={{ color: "var(--text2)" }}>{p.thuThu?.hoTen || p.maThuthu}</td>
                  <td>{fmt(p.ngayMuon)}</td>
                  <td><Badge status={p.tinhTrang} /></td>
                  <td>
                    {p.tinhTrang === "Đang mượn" && (
                      <button className="btn btn-success btn-sm" onClick={() => traSach(p)}>↩ Trả sách</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal === "muon" && (
        <Modal title="Tạo phiếu mượn sách" onClose={() => setModal(null)}
          footer={<><button className="btn btn-outline" onClick={() => setModal(null)}>Hủy</button><button className="btn btn-primary" onClick={handleMuon}>Xác nhận mượn</button></>}>
          <div className="form-grid">
            <div className="form-group">
              <label>MÃ SÁCH *</label>
              <input placeholder="Nhập mã sách (vd: S001)" value={form.maSach || ""} onChange={e => setForm({ ...form, maSach: e.target.value.toUpperCase() })} />
              {form.maSach && (() => {
                const bs = db.banSao.find(b => b.maSach === form.maSach);
                const ds = bs ? db.dauSach.find(d => d.maDau === bs.maDau) : null;
                return bs ? <p style={{ fontSize: 12, marginTop: 4, color: bs.tinhTrang === "Có sẵn" ? "var(--success)" : "var(--danger)" }}>
                  {ds?.tenSach} — <Badge status={bs.tinhTrang} />
                </p> : <p style={{ fontSize: 12, color: "var(--danger)", marginTop: 4 }}>Không tìm thấy mã sách</p>;
              })()}
            </div>
            <div className="form-group">
              <label>MÃ ĐỘC GIẢ *</label>
              <input placeholder="Nhập mã độc giả (vd: DG001)" value={form.maDG || ""} onChange={e => setForm({ ...form, maDG: e.target.value.toUpperCase() })} />
              {form.maDG && (() => {
                const dg = db.docGia.find(d => d.maDG === form.maDG);
                return dg ? <p style={{ fontSize: 12, marginTop: 4, color: "var(--success)" }}>{dg.hoTen} — {dg.lop}</p>
                  : <p style={{ fontSize: 12, color: "var(--danger)", marginTop: 4 }}>Không tìm thấy độc giả</p>;
              })()}
            </div>
            <div className="form-group"><label>NGÀY MƯỢN</label><input type="date" value={form.ngayMuon || ""} onChange={e => setForm({ ...form, ngayMuon: e.target.value })} /></div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ============================================================
// BAO CAO
// ============================================================
function BaoCaoPage({ db }) {
  const topSach = db.dauSach.map(ds => {
    const banSaos = db.banSao.filter(b => b.maDau === ds.maDau).map(b => b.maSach);
    const soLuotMuon = db.phieuMuon.filter(p => banSaos.includes(p.maSach)).length;
    return { ...ds, soLuotMuon };
  }).sort((a, b) => b.soLuotMuon - a.soLuotMuon);

  const chuaTra = db.phieuMuon.filter(p => p.tinhTrang === "Đang mượn").map(p => ({
    ...p,
    docGia: db.docGia.find(d => d.maDG === p.maDG),
    dauSach: (() => { const bs = db.banSao.find(b => b.maSach === p.maSach); return bs ? db.dauSach.find(d => d.maDau === bs.maDau) : null; })(),
    ngayMuonDate: new Date(p.ngayMuon),
    soNgay: Math.floor((new Date() - new Date(p.ngayMuon)) / 86400000)
  }));

  return (
    <div>
      <div className="section-gap">
        <div className="card">
          <div className="card-header"><span className="card-title">📊 Báo cáo: Đầu sách được mượn nhiều nhất</span></div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>#</th><th>Mã đầu sách</th><th>Tên sách</th><th>Tác giả</th><th>NXB</th><th>Số lượt mượn</th></tr></thead>
              <tbody>
                {topSach.map((s, i) => (
                  <tr key={s.maDau}>
                    <td>{i + 1}</td>
                    <td>{s.maDau}</td>
                    <td style={{ fontWeight: 500 }}>{s.tenSach}</td>
                    <td>{s.tacGia}</td>
                    <td>{s.nxb}</td>
                    <td>
                      <span className={`badge ${s.soLuotMuon > 0 ? "badge-gold" : "badge-info"}`}>{s.soLuotMuon} lượt</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><span className="card-title">⚠️ Báo cáo: Độc giả chưa trả sách ({chuaTra.length})</span></div>
        <div className="table-wrap">
          {chuaTra.length === 0
            ? <div className="empty"><div className="empty-icon">🎉</div><p>Tất cả độc giả đã trả sách!</p></div>
            : <table>
              <thead><tr><th>Mã phiếu</th><th>Độc giả</th><th>Lớp</th><th>Mã sách</th><th>Tên sách</th><th>Ngày mượn</th><th>Số ngày</th></tr></thead>
              <tbody>
                {chuaTra.map(p => (
                  <tr key={p.maPhieu}>
                    <td>{p.maPhieu}</td>
                    <td style={{ fontWeight: 500 }}>{p.docGia?.hoTen || p.maDG}</td>
                    <td>{p.docGia?.lop || "-"}</td>
                    <td>{p.maSach}</td>
                    <td>{p.dauSach?.tenSach || "-"}</td>
                    <td>{fmt(p.ngayMuon)}</td>
                    <td><span className={`badge ${p.soNgay > 14 ? "badge-danger" : "badge-warn"}`}>{p.soNgay} ngày</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          }
        </div>
      </div>
    </div>
  );
}

// ============================================================
// QUAN TRI USER
// ============================================================
function QuanTriPage({ db, setDb }) {
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});

  const save = () => {
    if (!form.hoTen || !form.username || !form.password) return alert("Vui lòng điền đầy đủ!");
    if (modal === "add") {
      const id = genId("U", db.users, "id");
      setDb(d => ({ ...d, users: [...d.users, { ...form, id, active: true }] }));
    } else {
      setDb(d => ({ ...d, users: d.users.map(u => u.id === form.id ? { ...form } : u) }));
    }
    setModal(null);
  };

  const toggleActive = (u) => {
    setDb(d => ({ ...d, users: d.users.map(x => x.id === u.id ? { ...x, active: !x.active } : x) }));
  };

  const del = () => {
    setDb(d => ({ ...d, users: d.users.filter(u => u.id !== form.id) }));
    setModal(null);
  };

  return (
    <div>
      <div className="toolbar">
        <button className="btn btn-primary" onClick={() => { setForm({ role: "librarian" }); setModal("add"); }}>+ Thêm nhân viên</button>
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>Họ tên</th><th>Tài khoản</th><th>Email</th><th>Vai trò</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
            <tbody>
              {db.users.map(u => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td style={{ fontWeight: 500 }}>{u.hoTen}</td>
                  <td style={{ fontFamily: "monospace", fontSize: 12 }}>{u.username}</td>
                  <td style={{ color: "var(--text2)" }}>{u.email}</td>
                  <td><Badge status={u.role} /></td>
                  <td><Badge status={u.active ? "active" : "inactive"} /></td>
                  <td>
                    <div className="btn-group gap-sm">
                      <button className="btn btn-outline btn-sm" onClick={() => toggleActive(u)}>{u.active ? "🔒" : "🔓"}</button>
                      <button className="btn btn-outline btn-sm" onClick={() => { setForm({ ...u }); setModal("edit"); }}>✏️</button>
                      <button className="btn btn-danger btn-sm" onClick={() => { setForm({ ...u }); setModal("del"); }} disabled={u.role === "admin"}>🗑</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {(modal === "add" || modal === "edit") && (
        <Modal title={modal === "add" ? "Thêm nhân viên" : "Sửa thông tin nhân viên"} onClose={() => setModal(null)}
          footer={<><button className="btn btn-outline" onClick={() => setModal(null)}>Hủy</button><button className="btn btn-primary" onClick={save}>Lưu</button></>}>
          <div className="form-grid">
            <div className="form-group"><label>HỌ TÊN *</label><input value={form.hoTen || ""} onChange={e => setForm({ ...form, hoTen: e.target.value })} /></div>
            <div className="form-group"><label>TÊN TÀI KHOẢN *</label><input value={form.username || ""} onChange={e => setForm({ ...form, username: e.target.value })} /></div>
            <div className="form-group"><label>MẬT KHẨU *</label><input type="password" value={form.password || ""} onChange={e => setForm({ ...form, password: e.target.value })} /></div>
            <div className="form-group"><label>EMAIL</label><input type="email" value={form.email || ""} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
            <div className="form-group"><label>VAI TRÒ</label>
              <select value={form.role || "librarian"} onChange={e => setForm({ ...form, role: e.target.value })}>
                <option value="librarian">Thủ thư</option>
                <option value="admin">Quản trị viên</option>
              </select>
            </div>
          </div>
        </Modal>
      )}

      {modal === "del" && (
        <Modal title="Xóa nhân viên" onClose={() => setModal(null)}
          footer={<><button className="btn btn-outline" onClick={() => setModal(null)}>Hủy</button><button className="btn btn-danger" onClick={del}>Xóa</button></>}>
          <p>Xóa tài khoản <strong>{form.hoTen}</strong> ({form.username})?</p>
        </Modal>
      )}
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
const NAV = {
  admin: [
    { key: "dashboard", label: "Tổng quan", icon: "📊", section: "TỔNG QUAN" },
    { key: "doc-gia", label: "Quản lý độc giả", icon: "👤", section: "NGHIỆP VỤ" },
    { key: "dau-sach", label: "Quản lý sách", icon: "📚" },
    { key: "chuyen-nganh", label: "Chuyên ngành", icon: "🏷" },
    { key: "muon-tra", label: "Mượn / Trả sách", icon: "🔄" },
    { key: "bao-cao", label: "Báo cáo", icon: "📈" },
    { key: "quan-tri", label: "Quản trị người dùng", icon: "⚙️", section: "HỆ THỐNG" },
  ],
  librarian: [
    { key: "dashboard", label: "Tổng quan", icon: "📊", section: "TỔNG QUAN" },
    { key: "doc-gia", label: "Quản lý độc giả", icon: "👤", section: "NGHIỆP VỤ" },
    { key: "dau-sach", label: "Quản lý sách", icon: "📚" },
    { key: "chuyen-nganh", label: "Chuyên ngành", icon: "🏷" },
    { key: "muon-tra", label: "Mượn / Trả sách", icon: "🔄" },
    { key: "bao-cao", label: "Báo cáo", icon: "📈" },
  ],
};

const PAGE_TITLES = {
  dashboard: ["Tổng quan", "Thống kê hệ thống thư viện"],
  "doc-gia": ["Quản lý độc giả", "Thẻ thư viện & thông tin sinh viên"],
  "dau-sach": ["Quản lý sách", "Đầu sách và bản sao"],
  "chuyen-nganh": ["Chuyên ngành", "Phân loại theo lĩnh vực"],
  "muon-tra": ["Mượn / Trả sách", "Phiếu mượn và giao dịch"],
  "bao-cao": ["Báo cáo thống kê", "Số liệu định kỳ cho lãnh đạo"],
  "quan-tri": ["Quản trị người dùng", "Tài khoản nhân viên thư viện"],
};

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [db, setDb] = useState(initialData);

  const logout = () => { setUser(null); setPage("dashboard"); };

  if (!user) return (
    <>
      <style>{styles}</style>
      <LoginPage onLogin={setUser} />
    </>
  );

  const nav = NAV[user.role] || NAV.librarian;
  const [title, subtitle] = PAGE_TITLES[page] || ["Trang", ""];

  let prevSection = null;
  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <aside className="sidebar">
          <div className="sidebar-logo">
            <h1>📚 LibraryMS</h1>
            <p>Hệ thống quản lý thư viện</p>
          </div>
          <nav className="sidebar-nav">
            {nav.map(item => {
              const showSection = item.section && item.section !== prevSection;
              if (item.section) prevSection = item.section;
              return (
                <div key={item.key}>
                  {showSection && <div className="nav-section">{item.section}</div>}
                  <div className={`nav-item ${page === item.key ? "active" : ""}`} onClick={() => setPage(item.key)}>
                    <span className="icon">{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                </div>
              );
            })}
          </nav>
          <div className="sidebar-user">
            <div className="avatar">{user.hoTen[0]}</div>
            <div className="user-info">
              <div className="user-name">{user.hoTen}</div>
              <div className="user-role">{user.role === "admin" ? "Quản trị viên" : "Thủ thư"}</div>
            </div>
            <button className="close-btn" onClick={logout} title="Đăng xuất">⏏</button>
          </div>
        </aside>

        <main className="main">
          <div className="topbar">
            <div>
              <div className="page-title">{title}</div>
              <div className="page-subtitle">{subtitle}</div>
            </div>
            <div style={{ color: "var(--text2)", fontSize: 13 }}>
              {new Date().toLocaleDateString("vi-VN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </div>
          </div>
          <div className="content">
            {page === "dashboard" && <Dashboard db={db} />}
            {page === "doc-gia" && <DocGiaPage db={db} setDb={setDb} />}
            {page === "dau-sach" && <DauSachPage db={db} setDb={setDb} />}
            {page === "chuyen-nganh" && <ChuyenNganhPage db={db} setDb={setDb} />}
            {page === "muon-tra" && <MuonSachPage db={db} setDb={setDb} currentUser={user} />}
            {page === "bao-cao" && <BaoCaoPage db={db} />}
            {page === "quan-tri" && user.role === "admin" && <QuanTriPage db={db} setDb={setDb} />}
          </div>
        </main>
      </div>
    </>
  );
}
