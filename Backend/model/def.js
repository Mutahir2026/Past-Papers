let db=require('./db')

async function SearchPapers(course,year,type) {
  const [rows]=await db.execute("SELECT *FROM papers WHERE course=? AND year=? AND type=?",[course,year,type]);
  return rows;
}
async function InsertReports(title,email,description) {
  await db.execute("INSERT INTO reports(email,title,description) VALUES(?,?,?)",[email,title,description]);
}

module.exports={SearchPapers,InsertReports};

