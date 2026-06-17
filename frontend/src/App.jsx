import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import ExecutiveDashboard from "./pages/ExecutiveDashboard";
import InsideSalesDashboard from "./pages/InsideSalesDashboard";
import OutsideSalesDashboard from "./pages/OutsideSalesDashboard";
import LoginPage from "./pages/LoginPage";
import AdminDashboard from "./pages/AdminDashboard";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #f7f5f0;
    --surface: #ffffff;
    --surface2: #f0ede8;
    --border: #e5e0d8;
    --accent: #c96c2a;
    --accent-light: #fdf0e8;
    --accent2: #2a7c6f;
    --accent2-light: #e8f5f3;
    --text: #1a1714;
    --text2: #4a453f;
    --muted: #9a928a;
    --danger: #d94040;
    --danger-light: #fdf0f0;
    --success: #2a7c4a;
    --success-light: #e8f5ee;
    --warning: #c98a2a;
    --warning-light: #fdf6e8;
    --sidebar-w: 240px;
    --radius: 14px;
    --radius-sm: 8px;
    --shadow: 0 2px 12px rgba(30,20,10,0.08);
    --shadow-md: 0 4px 24px rgba(30,20,10,0.12);
  }

  body { font-family: 'Inter', sans-serif; background: var(--bg); color: var(--text); overflow-x: hidden; }


  .modal-overlay{
    position:fixed;
    inset:0;
    background:rgba(0,0,0,.5);
    display:flex;
    align-items:center;
    justify-content:center;
    z-index:9999;
  }

  .modal-box{
    width:450px;
    background:#fff;
    padding:25px;
    border-radius:16px;
    box-shadow:0 10px 30px rgba(0,0,0,.2);
  }

  .app { display: flex; min-height: 100vh; }

  /* ── Sidebar ── */
  .sidebar {
    width: var(--sidebar-w);
    background: var(--surface);
    border-right: 1px solid var(--border);
    display: flex; flex-direction: column;
    position: fixed; top: 0; left: 0; height: 100vh;
    z-index: 100; box-shadow: 2px 0 16px rgba(30,20,10,0.05);
  }

  .settings-grid{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
  gap:20px;
}

.setting-card{
  background:#fff;
  border-radius:18px;
  padding:25px;
  box-shadow:0 10px 30px rgba(0,0,0,.08);
  cursor:pointer;
  transition:.3s;
}

.setting-card:hover{
  transform:translateY(-5px);
}

.setting-card span{
  font-size:40px;
}

.setting-card h3{
  margin-top:12px;
  margin-bottom:6px;
}

.setting-card p{
  color:#777;
}

  .sidebar-logo {
    padding: 28px 22px 22px;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 12px;
  }
  .logo-icon {
    width: 42px; height: 42px;
    background: linear-gradient(135deg, var(--accent), #e8853a);
    border-radius: 12px; display: flex; align-items: center; justify-content: center;
    font-size: 20px; box-shadow: 0 4px 12px rgba(201,108,42,0.35);
  }
  .logo-text { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 17px; color: var(--text); line-height: 1.1; }
  .logo-sub { font-size: 11px; color: var(--muted); letter-spacing: 0.06em; text-transform: uppercase; margin-top: 1px; font-weight: 500; }

  .sidebar-nav { flex: 1; padding: 18px 10px; overflow-y: auto; }
  .nav-section { padding: 10px 12px 5px; font-size: 10px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.12em; font-weight: 600; }
  .nav-item {
    display: flex; align-items: center; gap: 11px;
    padding: 10px 14px; cursor: pointer; border-radius: var(--radius-sm);
    font-size: 14px; color: var(--text2); transition: all 0.16s;
    margin-bottom: 2px; font-weight: 500;
  }
  .nav-item:hover { color: var(--accent); background: var(--accent-light); }
  .nav-item.active { color: var(--accent); background: var(--accent-light); font-weight: 600; }
  .nav-icon { font-size: 17px; width: 22px; text-align: center; }

  .sidebar-footer { padding: 14px; border-top: 1px solid var(--border); }
  .user-card {
    display: flex; align-items: center; gap: 10px; padding: 10px 12px;
    background: var(--surface2); border-radius: var(--radius); cursor: pointer;
    transition: background 0.15s;
  }
  .user-card:hover { background: var(--accent-light); }
  .user-avatar {
    width: 34px; height: 34px;
    background: linear-gradient(135deg, var(--accent), #e8853a);
    border-radius: 50%; display: flex; align-items: center; justify-content: center;
    font-size: 13px; font-weight: 700; color: white; flex-shrink: 0;
  }
  .user-name { font-size: 13px; font-weight: 600; color: var(--text); }
  .user-role { font-size: 11px; color: var(--muted); margin-top: 1px; }

  /* ── Main ── */
  .main { margin-left: var(--sidebar-w); flex: 1; display: flex; flex-direction: column; background: var(--bg); }

  /* ── Topbar ── */
  .topbar {
    height: 64px; background: var(--surface); border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 32px; position: sticky; top: 0; z-index: 50;
    box-shadow: 0 1px 8px rgba(30,20,10,0.06);
  }
  .topbar-title { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 18px; color: var(--text); }
  .topbar-actions { display: flex; align-items: center; gap: 10px; }

  .btn {
    padding: 8px 18px; border-radius: var(--radius-sm); border: none; cursor: pointer;
    font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 600;
    transition: all 0.16s; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap;
  }
  .btn-primary { background: var(--accent); color: white; box-shadow: 0 2px 8px rgba(201,108,42,0.3); }
  .btn-primary:hover { background: #b55e20; transform: translateY(-1px); box-shadow: 0 4px 16px rgba(201,108,42,0.4); }
  .btn-ghost { background: transparent; color: var(--text2); border: 1.5px solid var(--border); }
  .btn-ghost:hover { border-color: var(--accent); color: var(--accent); background: var(--accent-light); }
  .btn-sm { padding: 6px 13px; font-size: 12px; }
  .btn-danger { background: var(--danger-light); color: var(--danger); border: 1px solid #f3c5c5; }
  .btn-danger:hover { background: #fce0e0; }
  .btn-success { background: var(--success-light); color: var(--success); border: 1px solid #b8dfc8; }
  .btn-success:hover { background: #d0eedd; }
  .btn-warning { background: var(--warning-light); color: var(--warning); border: 1px solid #f0d9a0; }

  .topbar-icon {
    width: 36px; height: 36px; border-radius: var(--radius-sm); border: 1.5px solid var(--border);
    background: transparent; cursor: pointer; display: flex; align-items: center; justify-content: center;
    color: var(--text2); font-size: 16px; transition: all 0.15s; position: relative;
  }
  .topbar-icon:hover { border-color: var(--accent); color: var(--accent); background: var(--accent-light); }
  .notif-dot { width: 7px; height: 7px; background: var(--danger); border-radius: 50%; position: absolute; top: 5px; right: 5px; border: 1.5px solid white; }

  /* ── Content ── */
  .content { flex: 1; padding: 32px; }

  .page-header { margin-bottom: 28px; }
  .page-title { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 26px; color: var(--text); }
  .page-subtitle { color: var(--muted); font-size: 14px; margin-top: 4px; }

  /* ── Stat Cards ── */
  .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; margin-bottom: 32px; }
  .stat-card {
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: var(--radius); padding: 22px 20px;
    display: flex; flex-direction: column; gap: 10px;
    transition: all 0.2s; cursor: default;
    box-shadow: var(--shadow);
  }
  .stat-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); border-color: var(--accent); }
  .stat-icon-wrap {
    width: 44px; height: 44px; border-radius: 12px;
    display: flex; align-items: center; justify-content: center; font-size: 20px;
  }
  .stat-icon-wrap.orange { background: var(--accent-light); }
  .stat-icon-wrap.teal   { background: var(--accent2-light); }
  .stat-icon-wrap.amber  { background: var(--warning-light); }
  .stat-icon-wrap.purple { background: #f0eeff; }
  .stat-value { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 30px; font-weight: 800; color: var(--text); line-height: 1; }
  .stat-label { font-size: 12px; color: var(--muted); font-weight: 500; text-transform: uppercase; letter-spacing: 0.06em; }
  .stat-trend { font-size: 11px; color: var(--success); font-weight: 600; }

  /* ── Card ── */
  .card {
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: var(--radius); overflow: hidden; box-shadow: var(--shadow);
  }
  .card-header {
    padding: 18px 22px; border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
  }
  .card-title { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 15px; color: var(--text); }
  .card-body { padding: 0; }

  /* ── Content grid ── */
  .content-grid { display: grid; grid-template-columns: 1fr 340px; gap: 22px; }

  /* ── Table ── */
  .table { width: 100%; border-collapse: collapse; }
  .table th {
    padding: 12px 18px; text-align: left; font-size: 11px;
    color: var(--muted); text-transform: uppercase; letter-spacing: 0.08em;
    border-bottom: 1.5px solid var(--border); font-weight: 600;
    background: var(--surface2);
  }
  .table td { padding: 14px 18px; border-bottom: 1px solid var(--border); font-size: 13px; color: var(--text2); }
  .table tr:last-child td { border-bottom: none; }
  .table tr:hover td { background: var(--accent-light); }

  /* ── Badge ── */
  .badge {
    display: inline-flex; align-items: center; padding: 4px 10px;
    border-radius: 20px; font-size: 11px; font-weight: 600; letter-spacing: 0.02em;
  }
  .badge-green  { background: var(--success-light); color: var(--success); }
  .badge-red    { background: var(--danger-light); color: var(--danger); }
  .badge-yellow { background: var(--warning-light); color: var(--warning); }
  .badge-blue   { background: #e8f0ff; color: #3060c0; }
  .badge-gray   { background: var(--surface2); color: var(--muted); }

  /* ── Search ── */
  .search-box { position: relative; display: flex; align-items: center; }
  .search-box input {
    background: var(--surface2); border: 1.5px solid var(--border);
    border-radius: var(--radius-sm); padding: 8px 14px 8px 36px;
    color: var(--text); font-size: 13px; font-family: 'Inter', sans-serif;
    outline: none; transition: border-color 0.16s; width: 230px;
  }
  .search-box input:focus { border-color: var(--accent); background: white; }
  .search-box input::placeholder { color: var(--muted); }
  .search-icon { position: absolute; left: 11px; color: var(--muted); font-size: 14px; }

  /* ── Employee row ── */
  .emp-row {
    display: flex; align-items: center; padding: 14px 22px;
    border-bottom: 1px solid var(--border); transition: background 0.14s; gap: 14px;
  }
  .emp-row:last-child { border-bottom: none; }
  .emp-row:hover { background: var(--accent-light); }
  .emp-avatar {
    width: 38px; height: 38px; border-radius: 50%;
    background: linear-gradient(135deg, var(--accent), #e8853a);
    display: flex; align-items: center; justify-content: center;
    font-size: 14px; font-weight: 700; color: white; flex-shrink: 0;
    box-shadow: 0 2px 8px rgba(201,108,42,0.25);
  }
  .emp-info { flex: 1; }
  .emp-name { font-size: 14px; font-weight: 600; color: var(--text); }
  .emp-detail { font-size: 12px; color: var(--muted); margin-top: 2px; }
  .emp-actions { display: flex; gap: 6px; }
  .icon-btn {
    width: 30px; height: 30px; border-radius: 7px; border: 1.5px solid var(--border);
    background: var(--surface2); cursor: pointer; display: flex; align-items: center; justify-content: center;
    font-size: 13px; color: var(--text2); transition: all 0.14s;
  }
  .icon-btn:hover { border-color: var(--accent); color: var(--accent); background: var(--accent-light); }
  .icon-btn.danger:hover { border-color: var(--danger); color: var(--danger); background: var(--danger-light); }

  /* ── Login ── */
  .login-wrap {
    min-height: 100vh; display: flex;
    background: linear-gradient(135deg, #fdf8f2 0%, #f7f0e6 50%, #f0ebe0 100%);
  }
  .login-left {
    flex: 1; display: flex; align-items: center; justify-content: center;
    background: linear-gradient(145deg, var(--accent) 0%, #b55e20 60%, #8a4010 100%);
    padding: 60px; position: relative; overflow: hidden;
  }
  .login-left::before {
    content: ''; position: absolute; inset: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  }
  .login-left-content { position: relative; z-index: 1; color: white; max-width: 380px; }
  .login-left-icon { font-size: 56px; margin-bottom: 28px; }
  .login-brand { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 36px; line-height: 1.1; margin-bottom: 14px; }
  .login-tagline { font-size: 16px; opacity: 0.8; line-height: 1.6; }
  .login-stats { display: flex; gap: 32px; margin-top: 40px; }
  .login-stat-num { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 24px; }
  .login-stat-label { font-size: 11px; opacity: 0.7; text-transform: uppercase; letter-spacing: 0.08em; margin-top: 2px; }

  .login-right { flex: 1; display: flex; align-items: center; justify-content: center; padding: 48px; }
  .login-form-wrap { width: 100%; max-width: 400px; }
  .login-form-title { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 28px; color: var(--text); margin-bottom: 6px; }
  .login-form-sub { color: var(--muted); font-size: 14px; margin-bottom: 32px; }

  .form-group { margin-bottom: 20px; }
  .form-label { display: block; font-size: 13px; color: var(--text2); margin-bottom: 7px; font-weight: 600; }
  .form-input {
    width: 100%; background: white; border: 1.5px solid var(--border);
    border-radius: 10px; padding: 12px 16px; color: var(--text);
    font-size: 14px; font-family: 'Inter', sans-serif;
    outline: none; transition: border-color 0.16s; box-shadow: 0 1px 4px rgba(30,20,10,0.06);
  }
  .form-input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(201,108,42,0.12); }
  .form-input::placeholder { color: var(--muted); }
  .btn-login {
    width: 100%; padding: 14px; border-radius: 10px; border: none;
    background: linear-gradient(135deg, var(--accent), #e8853a);
    color: white; font-size: 15px; font-weight: 700; font-family: 'Inter', sans-serif;
    cursor: pointer; transition: all 0.2s; margin-top: 6px;
    box-shadow: 0 4px 16px rgba(201,108,42,0.35);
  }
  .btn-login:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(201,108,42,0.45); }

  /* ── Role selector ── */
  .role-selector { display: flex; gap: 8px; margin-bottom: 22px; flex-wrap: wrap; }
  .role-chip {
    padding: 7px 16px; border-radius: 20px; border: 1.5px solid var(--border);
    cursor: pointer; font-size: 12px; color: var(--text2); transition: all 0.16s;
    font-weight: 500; background: white;
  }
  .role-chip:hover { border-color: var(--accent); color: var(--accent); }
  .role-chip.active { background: var(--accent); border-color: var(--accent); color: white; box-shadow: 0 2px 8px rgba(201,108,42,0.3); }

  /* ── Tabs ── */
  .tabs { display: inline-flex; gap: 3px; padding: 4px; background: var(--surface2); border-radius: 10px; }
  .tab { padding: 6px 16px; border-radius: 7px; cursor: pointer; font-size: 13px; color: var(--muted); transition: all 0.16s; font-weight: 500; }
  .tab.active { background: var(--accent); color: white; font-weight: 600; box-shadow: 0 2px 8px rgba(201,108,42,0.25); }
  .tab:not(.active):hover { color: var(--text); background: white; }

  /* ── Mini Calendar ── */
  .mini-cal { padding: 20px; }
  .cal-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
  .cal-title { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 14px; color: var(--text); }
  .cal-nav { width: 26px; height: 26px; border-radius: 7px; border: 1.5px solid var(--border); background: var(--surface2); color: var(--text2); cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 12px; transition: all 0.14s; }
  .cal-nav:hover { border-color: var(--accent); color: var(--accent); background: var(--accent-light); }
  .cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 3px; }
  .cal-day-label { text-align: center; font-size: 10px; color: var(--muted); padding: 4px 0; font-weight: 600; letter-spacing: 0.05em; }
  .cal-day { text-align: center; padding: 6px 2px; font-size: 12px; border-radius: 7px; cursor: pointer; transition: background 0.14s; color: var(--text2); font-weight: 500; }
  .cal-day:hover { background: var(--accent-light); color: var(--accent); }
  .cal-day.today { background: var(--accent); color: white; font-weight: 700; box-shadow: 0 2px 8px rgba(201,108,42,0.35); }
  .cal-day.other-month { color: var(--border); }

  /* ── Attendance ── */
  .attend-card { background: var(--surface); border: 1.5px solid var(--border); border-radius: var(--radius); padding: 20px; margin-bottom: 14px; box-shadow: var(--shadow); }
  .attend-emp { font-size: 14px; font-weight: 700; color: var(--text); margin-bottom: 3px; }
  .attend-id { font-size: 11px; color: var(--muted); margin-bottom: 12px; font-family: monospace; }
  .log-entry { display: flex; gap: 14px; padding: 7px 0; border-bottom: 1px solid var(--border); font-size: 12px; }
  .log-entry:last-child { border-bottom: none; }
  .log-time { color: var(--accent); font-family: monospace; width: 65px; font-weight: 600; }
  .log-status { color: var(--muted); }

  /* ── Call cards ── */
  .call-card { display: flex; align-items: center; padding: 16px 20px; border-bottom: 1px solid var(--border); gap: 14px; transition: background 0.14s; }
  .call-card:last-child { border-bottom: none; }
  .call-card:hover { background: var(--accent-light); }
  .call-avatar { width: 42px; height: 42px; border-radius: 50%; background: var(--surface2); border: 1.5px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 17px; flex-shrink: 0; }
  .call-info { flex: 1; }
  .call-name { font-size: 14px; font-weight: 600; color: var(--text); }
  .call-phone { font-size: 12px; color: var(--muted); margin-top: 1px; }
  .call-time { font-size: 11px; color: var(--muted); margin-top: 3px; }
  .call-actions { display: flex; gap: 6px; }

  /* ── Scrollbar ── */
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 10px; }

/* 🔳 Background overlay */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

/* 📦 Modal box */
.modal-box {
  background: #fff;
  padding: 25px;
  border-radius: 12px;
  width: 350px;
  max-width: 90%;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
  animation: pop 0.25s ease-in-out;
}

/* ✨ animation */
@keyframes pop {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

/* 📝 inputs */
.modal-box input {
  width: 100%;
  padding: 10px;
  margin-top: 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
  outline: none;
}

.modal-box input:focus {
  border-color: #4f46e5;
}

/* 🔘 buttons */
.btn {
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
}

.btn-primary {
  background: #4f46e5;
  color: white;
}

.btn-primary:hover {
  background: #4338ca;
}

.notif-dot {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 8px;
  height: 8px;
  background: red;
  border-radius: 50%;
}

.form-input{
  width:100%;
  padding:12px 14px;
  margin-bottom:12px;
  border:1px solid #e5e7eb;
  border-radius:12px;
  outline:none;
  font-size:14px;
  background:#fff;
  box-sizing:border-box;
}

.form-input:focus{
  border-color:#ff8c42;
  box-shadow:0 0 0 3px rgba(255,140,66,.15);
}
  .dashboard-card{
  padding:22px;
  border-radius:18px;
  text-align:center;
  cursor:pointer;
  transition:.3s;
  box-shadow:0 8px 20px rgba(0,0,0,.12);
}

.dashboard-card:hover{
  transform:translateY(-6px);
  box-shadow:0 15px 30px rgba(0,0,0,.18);
}

.action-btn{
  border:none;
  padding:16px;
  border-radius:14px;
  background:linear-gradient(
    135deg,
    #ff7b54,
    #ff5722
  );
  color:white;
  font-weight:600;
  cursor:pointer;
  transition:.3s;
}

.action-btn:hover{
  transform:scale(1.05);
  box-shadow:0 8px 20px rgba(255,87,34,.35);
}

.input{
  width:100%;
  padding:12px;
  border:1px solid #ddd;
  border-radius:10px;
  margin-top:10px;
}

.btn-danger{
  background:#ef4444;
  color:white;
}
 body.dark-mode{
  background:#0f172a;
  color:#f8fafc;
}

body.dark-mode .sidebar{
  background:#020617;
  border-right:1px solid #1e293b;
}

body.dark-mode .main{
  background:#0f172a;
}

body.dark-mode .card{
  background:#1e293b;
  color:white;
  border:1px solid #334155;
  box-shadow:none;
}

body.dark-mode .page-title{
  color:white;
}

body.dark-mode .page-subtitle{
  color:#94a3b8;
}

body.dark-mode .topbar{
  background:#0f172a;
  border-bottom:1px solid #334155;
}

body.dark-mode .nav-item{
  color:#cbd5e1;
}

body.dark-mode .nav-item.active{
  background:#2563eb;
  color:white;
}

body.dark-mode input,
body.dark-mode select,
body.dark-mode textarea{
  background:#0f172a;
  color:white;
  border:1px solid #334155;
}

body.dark-mode table{
  color:white;
}

body.dark-mode th{
  background:#1e293b;
}

body.dark-mode td{
  border-color:#334155;
}

body.dark-mode .emp-row{
  border-bottom:1px solid #334155;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}
.modal-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  width: 400px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}
.modal-box {
  background: white;
  padding: 20px;
  border-radius: 12px;
  width: 350px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}
.badge {
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 12px;
  color: white;
}

.badge.converted {
  background: green;
}

.badge.pending {
  background: orange;
}

.badge.not-interested {
  background: red;
}
  @media (max-width: 1100px) { .stats-grid { grid-template-columns: repeat(2,1fr); } }
  @media (max-width: 800px) { .content-grid { grid-template-columns: 1fr; } .login-left { display: none; } }
`;


// ── Root ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("login");

  const handleLogin = (role) => {
    if (role === "admin") setPage("admin");
    else if (role === "executive") setPage("executive");
    else if (role === "inside_sales") setPage("inside");
    else setPage("outside");
  };

  return (
    <>
      <style>{CSS}</style>
      {page === "login" && <LoginPage onLogin={handleLogin} />}
      {page === "admin" && <AdminDashboard />}
      {page === "executive" && <ExecutiveDashboard />}
      {page === "inside" && <InsideSalesDashboard />}
      {page === "outside" && <OutsideSalesDashboard />}
    </>
  );
}
