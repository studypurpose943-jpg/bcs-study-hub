:root {
  --bg: #0b1120;
  --surface: #111827;
  --surface-2: #172033;
  --surface-hover: #1e293b;
  --text: #f1f5f9;
  --muted: #94a3b8;
  --primary: #1d6ce0;
  --primary-hover: #1558bd;
  --border: #243044;
  --success: #10b981;
  --warning-bg: rgba(234, 179, 8, 0.12);
  --warning-border: rgba(234, 179, 8, 0.35);
  --warning-text: #facc15;
  --info-bg: rgba(16, 185, 129, 0.12);
  --info-border: rgba(16, 185, 129, 0.35);
  --info-text: #34d399;
  --danger: #ef4444;
  --radius: 12px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: "Segoe UI", Arial, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.5;
  min-height: 100vh;
}

/* Topbar & 3-Line Menu */
.topbar {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 12px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 30;
}

.brand-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand h1 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 0.2px;
}

.menu-wrapper {
  position: relative;
}

.hamburger-btn {
  background: var(--surface-2);
  border: 1px solid var(--border);
  color: var(--text);
  width: 42px;
  height: 40px;
  border-radius: 8px;
  font-size: 1.3rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hamburger-btn:hover {
  background: var(--surface-hover);
}

.menu-dropdown {
  position: absolute;
  right: 0;
  top: 48px;
  width: 260px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 14px;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.45);
  display: none;
  flex-direction: column;
  gap: 10px;
  z-index: 50;
}

.menu-dropdown.open {
  display: flex;
}

.status-badge {
  font-size: 0.85rem;
  padding: 8px 12px;
  border-radius: 8px;
  background: var(--surface-2);
  color: var(--muted);
  text-align: center;
  border: 1px solid var(--border);
}

.status-badge.connected {
  background: rgba(16, 185, 129, 0.14);
  border-color: rgba(16, 185, 129, 0.4);
  color: #34d399;
  font-weight: 600;
}

/* Main Wide Container (slightly narrower than full laptop screen) */
.container {
  max-width: 1120px;
  margin: 26px auto;
  padding: 0 20px 90px;
}

/* Buttons */
.btn {
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.92rem;
  font-weight: 600;
  transition: 0.15s ease;
}

.btn:hover {
  background: var(--surface-hover);
}

.btn-primary {
  background: var(--primary);
  border-color: var(--primary);
  color: #ffffff;
}

.btn-primary:hover {
  background: var(--primary-hover);
}

.btn-full {
  width: 100%;
  text-align: center;
}

/* Home Subject Grid */
.subject-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}

.subject-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 22px 20px;
  cursor: pointer;
  transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease;
  display: flex;
  align-items: center;
  gap: 14px;
}

.subject-card:hover {
  transform: translateY(-2px);
  border-color: var(--primary);
  background: var(--surface-2);
}

.subject-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: rgba(29, 108, 224, 0.16);
  color: #60a5fa;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.05rem;
  flex-shrink: 0;
}

.subject-title {
  font-size: 1.02rem;
  font-weight: 600;
  color: #f8fafc;
}

/* Subject Workspace Header & 3 Option Tabs */
.workspace-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}

.tab-bar {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 20px;
  background: var(--surface);
  padding: 8px;
  border-radius: 12px;
  border: 1px solid var(--border);
}

.tab-btn {
  padding: 11px 14px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--muted);
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
}

.tab-btn.active {
  background: var(--primary);
  color: #ffffff;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  margin-bottom: 18px;
}

.card h2, .card h3 {
  margin-bottom: 14px;
  color: #ffffff;
}

.form-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 14px;
  align-items: center;
}

input[type="date"],
input[type="text"],
input[type="password"],
input[type="number"],
input[type="file"],
select {
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface-2);
  color: var(--text);
  font-size: 0.92rem;
  font-family: inherit;
}

/* Topic Multi-Select Pills */
.topic-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.topic-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 20px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  font-size: 0.88rem;
  cursor: pointer;
  user-select: none;
}

.topic-chip input {
  accent-color: var(--primary);
}

/* Pic 3 Style: Exam Details Card */
.exam-overview-header {
  text-align: center;
  margin-bottom: 20px;
}

.exam-overview-header .tag {
  font-size: 0.78rem;
  letter-spacing: 1.5px;
  color: #60a5fa;
  font-weight: 700;
  text-transform: uppercase;
}

.exam-overview-header h2 {
  font-size: 1.55rem;
  margin-top: 4px;
}

.details-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
}

@media (max-width: 760px) {
  .details-grid {
    grid-template-columns: 1fr;
  }
}

.detail-box {
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 18px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid var(--border);
  font-size: 0.92rem;
}

.detail-row:last-child {
  border-bottom: none;
}

.action-row-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

@media (max-width: 650px) {
  .action-row-3 {
    grid-template-columns: 1fr;
  }
}

/* Pic 4 Style: Live Exam Arena */
.exam-topbar {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 14px 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.timer-pill {
  background: rgba(29, 108, 224, 0.18);
  border: 1px solid #3b82f6;
  color: #93c5fd;
  padding: 6px 14px;
  border-radius: 20px;
  font-weight: 700;
  font-size: 0.95rem;
}

.notice-banner {
  padding: 11px 16px;
  border-radius: 8px;
  font-size: 0.9rem;
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.notice-warning {
  background: var(--warning-bg);
  border: 1px solid var(--warning-border);
  color: var(--warning-text);
}

.notice-info {
  background: var(--info-bg);
  border: 1px solid var(--info-border);
  color: var(--info-text);
}

.q-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 18px;
  margin-bottom: 14px;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.q-card.flagged {
  border-color: var(--success);
  background: rgba(16, 185, 129, 0.08);
}

.q-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 14px;
}

.q-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--primary);
  color: #fff;
  font-size: 0.85rem;
  font-weight: 700;
  margin-right: 10px;
  flex-shrink: 0;
}

.q-title {
  font-size: 1.02rem;
  font-weight: 600;
  display: flex;
  align-items: center;
}

.flag-btn {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--muted);
  padding: 4px 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.82rem;
}

.q-card.flagged .flag-btn {
  border-color: var(--success);
  color: var(--success);
}

.opt-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface-2);
  margin-bottom: 9px;
  cursor: pointer;
  transition: 0.15s ease;
}

.opt-item:hover {
  border-color: #475569;
  background: var(--surface-hover);
}

.opt-item.selected {
  border-color: var(--primary);
  background: rgba(29, 108, 224, 0.18);
}

.opt-item.correct {
  border-color: var(--success);
  background: rgba(16, 185, 129, 0.18);
}

.opt-item.wrong {
  border-color: var(--danger);
  background: rgba(239, 68, 68, 0.18);
}

.opt-letter {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 1px solid var(--border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--muted);
  flex-shrink: 0;
}

.opt-item.selected .opt-letter {
  background: var(--primary);
  border-color: var(--primary);
  color: #fff;
}

.explanation-box {
  margin-top: 12px;
  padding: 12px;
  border-radius: 8px;
  background: var(--surface-2);
  border-left: 3px solid #60a5fa;
  font-size: 0.9rem;
  color: #cbd5e1;
}

/* Sticky Bottom Submit Bar (Pic 4) */
.exam-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--surface);
  border-top: 1px solid var(--border);
  padding: 12px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 40;
}

.source-list {
  list-style: none;
  margin-top: 12px;
}

.source-item {
  border: 1px solid var(--border);
  background: var(--surface-2);
  border-radius: 8px;
  padding: 10px 14px;
  margin-bottom: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  font-size: 0.9rem;
}

.source-item a {
  color: #60a5fa;
  text-decoration: none;
}

.muted {
  color: var(--muted);
  font-size: 0.88rem;
}

/* Modal for API Key Setup */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  display: none;
  align-items: center;
  justify-content: center;
  z-index: 60;
  padding: 16px;
}

.modal-backdrop.open {
  display: flex;
}

.modal-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 22px;
  width: 100%;
  max-width: 480px;
}