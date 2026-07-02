const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./database/db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/dashboard', (req, res) => {
  const stats = {
    totalBooks: db.prepare('SELECT COALESCE(SUM(total_copies), 0) as count FROM books').get().count,
    availableBooks: db.prepare('SELECT COALESCE(SUM(available_copies), 0) as count FROM books').get().count,
    totalMembers: db.prepare("SELECT COUNT(*) as count FROM members WHERE status = 'active'").get().count,
    activeLoans: db.prepare("SELECT COUNT(*) as count FROM transactions WHERE status = 'borrowed'").get().count,
    overdueLoans: db.prepare(
      "SELECT COUNT(*) as count FROM transactions WHERE status = 'borrowed' AND due_date < date('now')"
    ).get().count,
  };

  const recentLoans = db.prepare(`
    SELECT t.*, b.title as book_title, m.name as member_name
    FROM transactions t
    JOIN books b ON t.book_id = b.id
    JOIN members m ON t.member_id = m.id
    WHERE t.status = 'borrowed'
    ORDER BY t.borrow_date DESC
    LIMIT 5
  `).all();

  res.json({ stats, recentLoans });
});

app.use('/api/books', require('./routes/books'));
app.use('/api/members', require('./routes/members'));
app.use('/api/transactions', require('./routes/transactions'));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Library Management System running at http://localhost:${PORT}`);
});
