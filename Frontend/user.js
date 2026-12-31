const form = document.querySelector('#filters');
const results = document.querySelector('#results');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const res = await fetch('/users', {
    method: 'POST',
    body: new URLSearchParams(new FormData(form))
  });

  if (!res.ok) {
    results.textContent = await res.text();
    return;
  }

  const papers = await res.json();

  if (papers.length === 0) {
    results.textContent = 'No papers found';
    return;
  }

  results.innerHTML = '';

  for (const paper of papers) {
    const p = document.createElement('p');
    p.textContent = `${paper.course} ${paper.year} ${paper.type} `;

    const link = document.createElement('a');
    link.href = paper.link;
    link.textContent = 'Download';

    p.append(link);
    results.append(p);
  }
});
let reportSection=document.querySelector("#report")
let reportForm=document.querySelector("#report-form")
reportForm.addEventListener('submit',async(e)=>{
  e.preventDefault();
  let res=await fetch("/report",{
    method: "POST",
    body: new URLSearchParams(new FormData(reportForm))
  })
  if (!res.ok)
  {
     reportSection.textContent=await res.text();
  }
  else
  {
  reportSection.textContent="Report Submitted";
  }
})