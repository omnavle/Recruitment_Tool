const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const DB_FILE = path.join(__dirname, 'db.sqlite');

const db = new sqlite3.Database(DB_FILE);

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Simple health
app.get('/api/health', (req, res) => res.json({status: 'ok'}));

// Candidates CRUD
app.get('/api/candidates', (req, res) => {
  db.all('SELECT * FROM candidates ORDER BY created_at DESC', [], (err, rows) => {
    if(err) return res.status(500).json({error: err.message});
    res.json(rows);
  });
});

app.post('/api/candidates', (req, res) => {
  const {name, email, phone, source, resume_text} = req.body;
  const created_at = new Date().toISOString();
  db.run(
    'INSERT INTO candidates (name,email,phone,source,resume_text,created_at) VALUES (?,?,?,?,?,?)',
    [name,email,phone,source,resume_text,created_at],
    function(err){
      if(err) return res.status(500).json({error: err.message});
      db.get('SELECT * FROM candidates WHERE id=?',[this.lastID], (e,row)=>{
        res.json(row);
      });
    }
  );
});

// Jobs
app.get('/api/jobs', (req, res) => {
  db.all('SELECT * FROM jobs ORDER BY created_at DESC', [], (err, rows) => {
    if(err) return res.status(500).json({error: err.message});
    res.json(rows);
  });
});

app.post('/api/jobs', (req, res) => {
  const {title,department,description} = req.body;
  const created_at = new Date().toISOString();
  db.run(
    'INSERT INTO jobs (title,department,description,created_at) VALUES (?,?,?,?)',
    [title,department,description,created_at],
    function(err){
      if(err) return res.status(500).json({error: err.message});
      db.get('SELECT * FROM jobs WHERE id=?',[this.lastID], (e,row)=>{
        res.json(row);
      });
    }
  );
});

// Applications
app.post('/api/applications', (req,res) => {
  const {candidate_id,job_id,status,notes} = req.body;
  const created_at = new Date().toISOString();
  db.run(
    'INSERT INTO applications (candidate_id,job_id,status,notes,created_at) VALUES (?,?,?,?,?)',
    [candidate_id,job_id,status,notes,created_at],
    function(err){
      if(err) return res.status(500).json({error: err.message});
      db.get('SELECT * FROM applications WHERE id=?',[this.lastID], (e,row)=>{
        res.json(row);
      });
    }
  );
});

app.get('/api/applications', (req,res)=>{
  db.all('SELECT a.*, c.name as candidate_name, j.title as job_title FROM applications a JOIN candidates c ON a.candidate_id=c.id JOIN jobs j ON a.job_id=j.id ORDER BY a.created_at DESC', [], (err, rows)=>{
    if(err) return res.status(500).json({error: err.message});
    res.json(rows);
  });
});

// Interviews (simple scheduling stored as UTC ISO)
app.post('/api/interviews', (req,res)=>{
  const {application_id, interview_time, interviewer, mode, notes} = req.body;
  db.run(
    'INSERT INTO interviews (application_id,interview_time,interviewer,mode,notes,created_at) VALUES (?,?,?,?,?,?)',
    [application_id,interview_time,interviewer,mode,notes,new Date().toISOString()],
    function(err){
      if(err) return res.status(500).json({error: err.message});
      db.get('SELECT * FROM interviews WHERE id=?',[this.lastID], (e,row)=>res.json(row));
    }
  );
});

app.get('/api/interviews', (req,res)=>{
  db.all('SELECT i.*, c.name as candidate_name, j.title as job_title FROM interviews i JOIN applications a ON i.application_id=a.id JOIN candidates c ON a.candidate_id=c.id JOIN jobs j ON a.job_id=j.id ORDER BY i.interview_time DESC', [], (err, rows)=>{
    if(err) return res.status(500).json({error: err.message});
    res.json(rows);
  });
});

// Onboarding checklist (basic)
app.post('/api/onboardings', (req,res)=>{
  const {candidate_id, items_json} = req.body;
  db.run('INSERT INTO onboardings (candidate_id, items_json, created_at) VALUES (?,?,?)', [candidate_id, items_json, new Date().toISOString()], function(err){
    if(err) return res.status(500).json({error: err.message});
    db.get('SELECT * FROM onboardings WHERE id=?',[this.lastID], (e,row)=>res.json(row));
  });
});

app.get('/api/onboardings', (req,res)=>{
  db.all('SELECT o.*, c.name as candidate_name FROM onboardings o JOIN candidates c ON o.candidate_id=c.id ORDER BY o.created_at DESC', [], (err,rows)=>{
    if(err) return res.status(500).json({error: err.message});
    res.json(rows);
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=>console.log('Server running on port', PORT));
