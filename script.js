let records = [];
let recordsContainer = '';
renderRecords();
function recordProcess() {
  const name = document.querySelector('.name-input').value;
  const age = document.querySelector('.age-input').value;
  const program = document.querySelector('#program').value;

  records.push({name, age, program});
  name.value = "";
  age.value = "";
  
  renderRecords();

}

function renderRecords() {
  recordsContainer = '';
  for(let i = 0; i <= records.length - 1; i++) {
    const recordsObject = records[i];
    const {name , age, program} = recordsObject;
    const generatedHtml = `<div class="record-row">
      <div class="result-name">${name}</div>
      <div class="result-age">${age}</div>
      <div class="result-program">${program}</div>
      <button class="delete-btn" onclick="records.splice(${i}, 1); renderRecords();">Delete</button>
    </div>`;
    recordsContainer += generatedHtml;
  }

  document.querySelector('.result').innerHTML = recordsContainer;

  function handlekeyDown(event) {
    if(event.key === 'Enter'){
      recordProcess();
    }
  }
}