/**
 * content.js
 *
 * This script is responsible for creating the form sections in the main pane
 * It does this programatically to allow for adaptability and reduce redundancy and complexity
 */

// Get the main pane
let main;
document.addEventListener('DOMContentLoaded', () => {
  main = document.getElementById('main');
  createCommonForms();
});

function addSection(id, name) {
  const section = document.createElement('section');
  section.classList.add('form');
  section.id = id;
  section.innerHTML = `<h5>${name}</h5>`;
  main.appendChild(section);

  const nav = document.getElementById('navlinks');
  const li = document.createElement('li');
  const link = document.createElement('a');
  link.href = `#${id}`;
  link.innerText = id.charAt(0).toUpperCase() + id.replace(/_/g,' ').slice(1);
  li.appendChild(link);
  const lastChild = nav.lastElementChild;
  nav.insertBefore(li, lastChild);
  setNavListener(link);
}

function addAccordion(sectionId) {
  const section = document.getElementById(sectionId);
  const accordion = document.createElement('div');
  accordion.classList.add('accordion_item');
  section.appendChild(accordion);
  return accordion;
}

function addLabel(name, icon, formId, summaryDefault) {
  const label = document.createElement('div');
  label.classList.add('accordion_label');
  label.addEventListener('click', () => openAccordion(label)); // can change to parent
  
  label.innerHTML = `
    <div class="accordion_label_icon_and_heading_container">
      <div class="accordion_label_icon">
        <img src="static/img/icons/${icon}.svg">
      </div>
      <div class="accordion_label_heading">
        <h4>${name}</h4>
        <div class="accordion_label_summary" id="${formId}SummaryLabel">${summaryDefault}</div>
      </div>
    </div>
    <div class="accordion_label_status_container">
      <span class="accordion_label_status">Please complete</span>
      <img src="static/img/icons/circle-chevron-down.svg">
    </div>
  `;
  return label;
}

function addContent(name, icon, formId, summaryDefault) {
  const content = document.createElement('div');
  content.classList.add('accordion_content');
  content.innerHTML = `
    <div class="accordion_content_header">
      <div class="accordion_content_icon_and_heading_container">
        <div class="accordion_content_icon">
          <img src="static/img/icons/${icon}.svg">
        </div>
        <div class="accordion_content_heading">
          <h4>${name}</h4>
          <h1 id="${formId}SummaryContent" ${summaryDefault ? '' : 'style="min-height: 0;"'}>${summaryDefault}</h1>
        </div>
      </div>
      <div class="accordion_content_close" onclick="closeAccordion(this.closest('.accordion_content'))">
        <span>Close</span>
        <img src="static/img/icons/circle-chevron-up-solid.svg">
      </div>
    </div>
    <form class="accordion_content_body" id="${formId}"></form>
    <div class="accordion_submit_container">
      <button class="submit" onclick="closeAccordion(this.closest('.accordion_content'))" disabled>
        <img src="static/img/icons/circle-chevron-right.svg">
        <span class="submit_text">Save and close</span>
      </button>
    </div>
  `;
  return content;
}

function addForm(section, name, icon, formId, summaryLabelDefault, summaryContentDefault = null) {
  const accordion = addAccordion(section);

  const label = addLabel(name, icon, formId, summaryLabelDefault);
  accordion.appendChild(label);

  if(summaryContentDefault === null) summaryContentDefault = summaryLabelDefault;
  const content = addContent(name, icon, formId, summaryContentDefault);
  accordion.appendChild(content);
}

function addQA(formId, question, answerId, answerType, answerHint = '', required = false) {
  const form = document.getElementById(formId);
  const questionRow = document.createElement('div');
  questionRow.classList.add('question_row');
  let innerHTML = '';
  innerHTML = `
    <label class="question_label" for="${answerId}">${question}</label>
    <div class="answer_wrapper">
  `
  if(answerType === 'textinput') {
    innerHTML += `<input type="text" id="${answerId}" class="answer_${answerType}" ${required ? 'required' : ''}>`;
  } else if(answerType === 'phone') {
    innerHTML += `<input type="tel" id="${answerId}" class="answer_${answerType}" ${required ? 'required' : ''}>`;
  } else if(['email', 'number','date', 'month'].includes(answerType)) {
    innerHTML += `<input type="${answerType}" id="${answerId}" class="answer_${answerType}" ${required ? 'required' : ''}>`;
  } else if(answerType === 'select') {
    innerHTML += `
      <div class="answer_select_wrapper">
        <select id="${answerId}" class="answer_${answerType}" ${required ? 'required' : ''}></select>
        <span class="answer_select_arrow">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="%2300a8ea" d="M98.9,184.7l1.8,2.1l136,156.5c4.6,5.3,11.5,8.6,19.2,8.6c7.7,0,14.6-3.4,19.2-8.6L411,187.1l2.3-2.6 c1.7-2.5,2.7-5.5,2.7-8.7c0-8.7-7.4-15.8-16.6-15.8v0H112.6v0c-9.2,0-16.6,7.1-16.6,15.8C96,179.1,97.1,182.2,98.9,184.7z"></path></svg>
        </span>
      </div>
    `
  } else if(answerType === 'checkbox') {
    innerHTML += `<div class="answer_checkbox_wrapper">
    <input type="checkbox" id="${answerId}" class="answer_${answerType}" ${required ? 'required' : ''}>
    </div>`;
  } else if(answerType === 'checklist') {
    innerHTML += `<div class="answer_checklist_wrapper" id="${answerId}_wrapper"></div>`;
  } else if(answerType === 'textarea') {
    innerHTML += `<textarea id="${answerId}" class="answer_${answerType}" ${required ? 'required' : ''}></textarea>`;
  } else if(answerType === 'toggle') {
    innerHTML += `<div class="answer_toggle_wrapper" id="${answerId}_wrapper"></div>`;
  } else if(answerType === 'toggledate') {
    innerHTML += `<div class="answer_toggledate_wrapper">
    <div class="answer_toggle_wrapper" id="${answerId}_wrapper"></div>
    <div class="answer_date_wrapper">${insertDate(answerId)}</div>
    </div>`;
  } else if(answerType === 'modal-select') {
    innerHTML += `<div class="answer_modal_select_wrapper" id="${answerId}_wrapper"></div>`;
  }
  innerHTML += answerHint.length > 0 ? `<small class="answer_hint">${answerHint}</small>` : '';
  innerHTML += `</div>`;
  questionRow.innerHTML = innerHTML;
  form.appendChild(questionRow);
}

function addConditionalQAFromToggle(toggleName, condition, formId, question, answerId, answerType, answerHint = '', required = false) {
  conditionElements = document.querySelectorAll(`input[name="${toggleName}"]`);

  for (const element of conditionElements) {
    element.addEventListener('change', () => {
      if (element.checked === true && element.id == `${toggleName}_${condition}`) {
        addQA(formId, question, answerId, answerType, answerHint, required);
      }
    });
  }
}

function addOptions(answerId, options) {
  const select = document.getElementById(answerId);

  // Add placeholder option
  const option = document.createElement('option');
  option.disabled = true;
  option.selected = true;
  option.value = '';
  option.text = '-- Please Select --';
  select.appendChild(option);

  options.forEach(option => {
    const optionElement = document.createElement('option');
    optionElement.value = option;
    optionElement.text = option;
    select.appendChild(optionElement);
  });
}

function addChecklist(answerId, items) {
  const wrapper = document.getElementById(`${answerId}_wrapper`);

  for (const [k,v] of Object.entries(items)) {

    const column = document.createElement('div');

    const heading = document.createElement('div');
    heading.classList.add('answer_checklist_heading');
    heading.innerHTML = k;
    column.appendChild(heading);

    const values = document.createElement('ul');
    for (const value of v) {
      const liElement = document.createElement('li');
      liElement.classList.add('answer_checklist_item');

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.name = value;
      checkbox.classList.add('answer_checkbox');
      liElement.appendChild(checkbox);

      const label = document.createElement('label');
      label.htmlFor = value;
      label.innerHTML = value;
      liElement.appendChild(label);

      values.appendChild(liElement);
    }
    column.appendChild(values);
    wrapper.appendChild(column);
    // ensure selected values are saved as array (listener)
    // try to get click on labels to tick checkboxes
  }
}

function addToggle(answerId, items, defaultValue) {
  const wrapper = document.getElementById(`${answerId}_wrapper`);

  const values = document.createElement('ol');
  for (const value of items) {
    const liElement = document.createElement('li');
    liElement.classList.add('answer_toggle_item');

    const div = document.createElement('div');
    div.classList.add('answer_toggle_item_wrapper');

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = answerId;
    radio.id = answerId + '_' + value;
    radio.classList.add('answer_radio');
    div.appendChild(radio);

    const label = document.createElement('label');
    label.htmlFor = answerId + '_' + value;
    label.innerHTML = value;
    div.appendChild(label);

    liElement.appendChild(div);
    values.appendChild(liElement);
  }
  wrapper.insertBefore(values, wrapper.firstChild); // put it at the beginning

  const toggles = document.getElementsByName(answerId);
  for (let i = 0; i < toggles.length; i++) {
    const label = document.querySelector('label[for="' + toggles[i].id + '"]');

    // set default value
    if (toggles[i].id === answerId + '_' + defaultValue) {
      toggles[i].checked = true;
      label.classList.add('selected');
    }

    // add listener to change selected class
    toggles[i].addEventListener('input', () => {
      for (let j = 0; j < toggles.length; j++) { // deselect other labels
        if (toggles[j].id !== toggles[i].id) {
          document.querySelector('label[for="' + toggles[j].id + '"]').classList.remove('selected');
        }
      }
      if (toggles[i].checked) label.classList.add('selected');
    });
  }
}

function addFreeText(formId, text) {
  const form = document.getElementById(formId);
  wrapper = document.createElement('div');
  wrapper.classList.add('free_text');
  wrapper.innerHTML = text;
  form.appendChild(wrapper);
}

function addModalButton(formId, modalId, buttonText, iconName) {
  const form = document.getElementById(formId);
  const wrapper = document.createElement('div');
  wrapper.classList.add('modal_button_wrapper');
  wrapper.innerHTML = `
  <button class="modal_button" onclick="openModal('${modalId}'); event.preventDefault();">
    <img src="static/img/icons/${iconName}.svg">
    <span class="modal_button_text">${buttonText}</span>
  </button>`
  form.appendChild(wrapper);
}

function addModalButtonSelect(formId, conditionId, conditionText, conditionModal, iconName) {
  const form = document.getElementById(formId);
  const wrapper = document.createElement('div');
  wrapper.classList.add('modal_button_wrapper');
  const button = document.createElement('button');
  button.classList.add('modal_button');
  wrapper.appendChild(button);
  form.appendChild(wrapper);
  wrapper.style.display = 'none';

  let currentModalId;
  button.addEventListener('click', e => {
    e.preventDefault();
    openModal(currentModalId);
  });

  const conditionElement = document.getElementById(conditionId);
  conditionElement.addEventListener('change', () => {
    const condition = conditionText[document.getElementById(conditionId).value];
    const modalId = conditionModal[document.getElementById(conditionId).value];
    currentModalId = modalId;
    button.innerHTML = `
      <img src="static/img/icons/${iconName}.svg">
      <span class="modal_button_text">${condition}</span>
    `;

    if(!condition) wrapper.style.display = 'none';
    else wrapper.style.display = 'block';
  })
}

function addModalButtonToggle(formId, conditionName, conditionText, conditionModal, iconName) {
  const form = document.getElementById(formId);
  const wrapper = document.createElement('div');
  wrapper.classList.add('modal_button_wrapper');
  const button = document.createElement('button');
  button.classList.add('modal_button');
  wrapper.appendChild(button);
  form.appendChild(wrapper);
  wrapper.style.display = 'none';

  let currentModalId;
  button.addEventListener('click', e => {
    e.preventDefault();
    openModal(currentModalId);
  });

  const conditionElements = document.querySelectorAll(`input[name="${conditionName}"]`);
  conditionElements.forEach(conditionElement => {
    conditionElement.addEventListener('change', () => {
      const condition = conditionText[conditionElement.id.split('_').slice(-1)[0]];
      const modalId = conditionModal[conditionElement.id.split('_').slice(-1)[0]];
      currentModalId = modalId;
      button.innerHTML = `
        <img src="static/img/icons/${iconName}.svg">
        <span class="modal_button_text">${condition}</span>
      `;
      if(!condition) wrapper.style.display = 'none';
      else wrapper.style.display = 'block';
    });
  });
}

function addModal(formId, modalId, modalHeading, closeButton = true) {
  const modal = document.createElement('div');
  modal.classList.add('modal');
  modal.id = `${modalId}_wrapper`;
  modal.innerHTML = `
    <div class="modal_header">
      <h4>${modalHeading}</h4>
      <img src="static/img/icons/circle-x.svg" onclick="closeModal('${modalId}')">
    </div>
    <div class="modal_content" id="${modalId}"></div>
    <div class="modal_submit">
      ${closeButton ? `<button class="submit" onclick="saveModal('${formId}', '${modalId}')">Save and close</button>` : ''}
    </div>
  `;
  document.body.appendChild(modal);
}

function openModal(modalId) {
  const modal = document.getElementById(`${modalId}_wrapper`);
  document.body.classList.add('modal-open'); // prevent scrolling body
  const dimOverlay = document.getElementById('dim_overlay');
  dimOverlay.style.display = 'block';
  modal.style.display = 'block';
}

function openModalLink(fromModalId, toModalId) {
  closeModal(fromModalId);
  openModal(toModalId);
}

function closeModal(modalId) {
  const modal = document.getElementById(`${modalId}_wrapper`);
  document.body.classList.remove('modal-open');
  const dimOverlay = document.getElementById('dim_overlay');
  modal.style.display = 'none';
  dimOverlay.style.display = 'none';
}

function saveModal(formId, modalId) {
  // modal result on form
  closeModal(modalId);
}

function addModalLink(fromModalId, toModalId, linkText) {
  const form = document.getElementById(fromModalId);
  const wrapper = document.createElement('div');
  wrapper.classList.add('modal_link_wrapper');
  wrapper.innerHTML = `
  <button class="modal_link" onclick="openModalLink('${fromModalId}','${toModalId}')">
    <span>${linkText}</span>
  </button>`
  form.appendChild(wrapper);
}

function addModalSelect(answerId, options, multiple) {
  const select = document.getElementById(`${answerId}_wrapper`);
  Object.entries(options).forEach(([name, modalId]) => {
    const optionElement = document.createElement('div');
    optionElement.innerHTML = `
      <button class="modal_select" onclick="openModal('${modalId}'); event.preventDefault();">
        <span>${name}</span>
        <img src="static/img/icons/chevron-right.svg">
      </button>`;
    select.appendChild(optionElement);
  });
}

function addDropdown(formId, dropdownId, name, colour) {
  const form = document.getElementById(formId);
  const wrapper = document.createElement('div');
  wrapper.classList.add('dropdown');
  wrapper.id = dropdownId;
  wrapper.innerHTML = `
    <div class="dropdown_header dropdown_item" onclick="dropdownToggle('${dropdownId}')">
      <div class="dropdown_left">
        <img src="static/img/icons/circle-chevron-down.svg">
        <div class="dropdown_colour" style="background-color: ${colour}"></div>
        <h4>${name}</h4>
      </div>
      <div class="dropdown_amount_wrapper">
        <span class="dropdown_amount" id="dropdown_amountx">$0</span> per month
      </div>
    </div>
  `;
  form.appendChild(wrapper);
}

function addDropdownCatandModal(formId, dropDownId, name, modalId) {
  // Instantiate modal
  addModal(formId, modalId, name, true);
  addQA(modalId, 'Amount', 'answer_exp_amount', 'number', 'How much do you want to budget for while paying off your loan?', true);
  // add period
  addQA(modalId, 'Ownership', 'answer_exp_ownership', 'select', undefined, true);
  addOptions('answer_exp_ownership', ['Yours']); // dynamically add other applicants

  // Create dropdown category
  const dropDown = document.getElementById(dropDownId);
  const item = document.createElement('div');
  item.classList.add('dropdown_item');
  item.classList.add('dropdown_cat_wrapper');
  item.innerHTML = `
    <div class="dropdown_cat" onclick="openModal('${modalId}')">
      <div class="dropdown_left">
        <!-- add icon here -->
        <h4 style="font-weight: 400;">${name}</h4>
      </div>
      <div class="edit_wrapper">
        <img src="static/img/icons/pencil.svg">
      </div>
    </div>
  `;
  dropDown.appendChild(item);
}

function dropdownToggle(dropdownId) {
  const dropdown = document.getElementById(dropdownId);
  const dropdownItems = dropdown.querySelectorAll('.dropdown_item');
  dropdownItems.forEach(item => {
    item.classList.toggle('dropdown_active');
  });

  const icon = dropdown.querySelector('img[src*="chevron"]');
  if (icon.src.includes('down')) icon.src = "static/img/icons/circle-chevron-up.svg";
  else icon.src = "static/img/icons/circle-chevron-down.svg";
}

function addDocModal(formId, modalId, modalHeading) {
  const modal = document.createElement('div');
  modal.classList.add('modal');
  modal.id = `${modalId}_wrapper`;
  modal.innerHTML = `
    <div class="modal_header">
      <h4>${modalHeading}</h4>
      <img src="static/img/icons/circle-x.svg" onclick="closeModal('${modalId}')">
    </div>
    <div class="modal_content" id="${modalId}"></div>
    <div class="modal_submit">
      <button class="submit" onclick="saveModal('${formId}', '${modalId}')">Save and close</button>
    </div>
  `;
  document.body.appendChild(modal);
}

function addUpload(formId, docId, name, icon) {
  const form = document.getElementById(formId);
  const wrapper = document.createElement('div');
  wrapper.classList.add('upload_wrapper');
  wrapper.innerHTML = `
    <div class="upload" id="${docId}_wrapper">
      <input type="file" id="${docId}" accept=".pdf,.jpg,.jpeg,.png">
      <img src="static/img/icons/${icon}.svg"><div class="upload_name">${name}</div>
    </div>
  `;
  form.appendChild(wrapper);
  document.getElementById(`${docId}_wrapper`).addEventListener('click', () => {
    document.getElementById(docId).click();
  });
}

function addDocValidation(formId, docId, docTypeAPI) {
  const form = document.getElementById(formId);
  const output = document.createElement('div');
  output.classList.add('output');
  output.id = `${docId}_output`;
  
  const spinner_wrapper = document.createElement('div');
  spinner_wrapper.classList.add('spinner_wrapper');
  const spinner = document.createElement('div');
  spinner.id = `${docId}_spinner`;
  spinner.classList.add('spinner');
  spinner_wrapper.appendChild(spinner);
  form.appendChild(spinner_wrapper);
  form.appendChild(output);

  const doc = document.getElementById(docId);
  doc.addEventListener('change', () => {
    spinner.style.display = 'inline-block';
    if(doc.files.length == 0) {
      spinner.style.display = 'none';
      output.innerHTML = '';
    } else {
      output.innerHTML = '';
      const formData = new FormData();
      for(let file of doc.files) {
        formData.append('files', file);
      }

      // send all files to function app API
      fetch(`http://localhost:7071/api/${docTypeAPI}`, {
        method: 'POST',
        body: formData
      }).then(response => response.json())
      .then(data => {
        console.log(data);
        if(docTypeAPI=='validate_id') {
          for(table of json2tables(data)) { // change so only one doc at a time, then show saved ids in form
            output.appendChild(table);
          }
        }
        else if(docTypeAPI=='validate_payslip') {
          const tables = data[0][0];
          const fields = data[0][1];
          for(table of json2tables([fields])) {
            output.appendChild(table);
          }
          const div = document.createElement('div');
          div.innerHTML = marked.parse(tables);
          output.appendChild(div);
        }
        else output.innerHTML = marked.parse(data[0]);
        spinner.style.display = 'none';
        addValidationToggle(docId, ['Accept', 'Reject'], 'Accept');
      });
    }
  });
  // if accept then fill in fields based on schema
  // if reject keep the file but don't fill in fields
}

function json2tables(jsonArray) {
  const tables = [];
  for(json of jsonArray) {
    const div = document.createElement('div');
    div.classList.add('validation_table_wrapper');
    const table = document.createElement('table');
    table.classList.add('validation_table');
    Object.entries(json).forEach(([key, value]) => {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.innerHTML = key;
      tr.appendChild(th);
      const td = document.createElement('td');
      td.innerHTML = value;
      tr.appendChild(td);
      table.appendChild(tr);
    });
    div.appendChild(table);
    tables.push(div);
  }
  return tables;
}

function addValidationToggle(docId, items, defaultValue) {
  const output = document.getElementById(`${docId}_output`);

  const wrapper = document.createElement('div');
  wrapper.classList.add('answer_toggle_wrapper');
  const values = document.createElement('ol');
  for (const value of items) {
    const liElement = document.createElement('li');
    liElement.classList.add('answer_toggle_item');

    const div = document.createElement('div');
    div.classList.add('answer_toggle_item_wrapper');

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = docId + '_toggle';
    radio.id = docId + '_' + value;
    radio.classList.add('answer_radio');
    div.appendChild(radio);

    const label = document.createElement('label');
    label.htmlFor = docId + '_' + value;
    label.innerHTML = value;
    div.appendChild(label);

    liElement.appendChild(div);
    values.appendChild(liElement);
  }
  wrapper.appendChild(values);
  output.append(wrapper);

  const toggles = document.getElementsByName(docId + '_toggle');
  for (let i = 0; i < toggles.length; i++) {
    const label = document.querySelector('label[for="' + toggles[i].id + '"]');

    // set default value
    if (toggles[i].id === docId + '_' + defaultValue) {
      toggles[i].checked = true;
      label.classList.add('selected');
    }

    // add listener to change selected class
    toggles[i].addEventListener('input', () => {
      for (let j = 0; j < toggles.length; j++) { // deselect other labels
        if (toggles[j].id !== toggles[i].id) {
          document.querySelector('label[for="' + toggles[j].id + '"]').classList.remove('selected');
        }
      }
      if (toggles[i].checked) label.classList.add('selected');
    });
  }
}

function insertPDF(formId, path) {
  const form = document.getElementById(formId);
  const pdfWrapper = document.createElement('div');
  pdfWrapper.classList.add('pdf_wrapper');
  form.appendChild(pdfWrapper);
  const pdf = document.createElement('embed');
  pdf.classList.add('pdf');
  pdf.src = path;
  pdf.type = 'application/pdf';
  pdfWrapper.appendChild(pdf);
}

function insertDate(answerId) {
  return `<div class="date_selector">
    <input type="date" class="answer_date" id="${answerId}_date">
  </div>`;
}

function createCommonForms() {

  /// Terms section
  addSection('terms', 'Terms and conditions');

  // Terms of engagement
  addForm('terms', 'Terms of engagement', 'policy', 'termsOfEngagement', 'Agree to the terms', '');
  insertPDF('termsOfEngagement', 'static/pdf/termsofengagement.pdf');
  addQA('termsOfEngagement', 'I/We confirm that I/we have read and understood the Terms of Engagement.', 'answer_terms_reviewed', 'checkbox', '', true);
  addFormValidation('termsOfEngagement');
  //// only allow validation if checked

  // Personal disclosure statement
  addForm('terms', 'Personal disclosure statement', 'contract', 'personalDisclosure', 'Agree to the personal disclosure statement', '');
  insertPDF('personalDisclosure', 'static/pdf/personaldisclosurestatement.pdf');
  addQA('personalDisclosure', 'I/We confirm that I/we have read and understood the Personal Disclosure Statement.', 'answer_disclosure_reviewed', 'checkbox', '', true);
  addFormValidation('personalDisclosure');
  //// only allow validation if checked

  // Privacy policy
  addForm('terms', 'Privacy policy', 'lock', 'privacy', 'Agree to the privacy policy', '');
  // insertPDF('privacy', 'static/pdf/privacypolicy.pdf');
  addQA('privacy', 'I/We confirm that I/we have read and understood the Privacy Policy.', 'answer_privacy_reviewed', 'checkbox', '', true);
  addFormValidation('privacy');
  //// only allow validation if checked

  /// Goals section
  addSection('goals', 'Goals');

  // Goals
  addForm('goals', 'Your goals', 'flag', 'yourGoals', 'What are you looking to do?');
  addQA('yourGoals', 'Tell us about your goals. The more we understand, the more we can help.',
    'answer_yourGoals_goals', 'checklist', undefined, true);
  addChecklist('answer_yourGoals_goals', {
    'Purchase':['My First Home', 'My Next Home', 'A New Build', 'An Investment', 'A Holiday Home'],
    'Refinance':['Bridging Finance', 'Top-up', 'Refinancing', 'Restructuring', 'Debt Consolidation', 'Business Finance', 'Asset Finance', 'Car Finance', 'Personal Finance']
  });
  addQA('yourGoals', 'Let us know what you would like to achieve from this loan application.',
    'answer_yourGoals_achieve', 'textarea', 'E.g. you want to buy a new property and refinance at the same time.', false);
  addQA('yourGoals', "Are there any important dates you're working towards?",
    'answer_yourGoals_dates', 'toggle', undefined, false);
  addToggle('answer_yourGoals_dates', ['Yes','No'], 'No');
  addQA('yourGoals', 'Settlement date', 'answer_yourGoals_settlement', 'toggledate', undefined, false) // make conditional
  addToggle('answer_yourGoals_settlement', ['Yes','No'], 'No');
  addQA('yourGoals', 'Finance date', 'answer_yourGoals_finance', 'toggledate', undefined, false) // make conditional
  addToggle('answer_yourGoals_finance', ['Yes','No'], 'No');
  addQA('yourGoals', 'Auction date', 'answer_yourGoals_auction', 'toggledate', undefined, false) // make conditional
  addToggle('answer_yourGoals_auction', ['Yes','No'], 'No');

  addFormValidation('yourGoals');

  /// Applicants section
  addSection('applicants', 'Applicants');

  // Your details
  addForm('applicants', 'Your details', 'id-card', 'primaryApplicant', 'Your contact details');
  addModalButton('primaryApplicant', 'id_modal', 'Upload identification', 'id-card');
  addDocModal('primaryApplicant', 'id_modal', 'Upload identification');
  addFreeText('id_modal', "Please upload your passport and visa if applicable or the front and back of your NZ drivers license.<br><small>One file at a time please.</small>");
  addUpload('id_modal', 'id', 'Upload file', 'id-card');
  addDocValidation('id_modal','id', 'validate_id');

  addQA('primaryApplicant', 'Title', 'answer_primaryApplicant_title', 'select', undefined, true);
  addOptions('answer_primaryApplicant_title', ['Mr', 'Mrs', 'Ms', 'Miss', 'Master', 'Mx', 'Dr']);
  addQA('primaryApplicant', 'First name', 'answer_primaryApplicant_firstName', 'textinput', 'Enter your legal first name', true);
  addQA('primaryApplicant', 'Middle name', 'answer_primaryApplicant_middleName', 'textinput', undefined, false);
  addQA('primaryApplicant', 'Last name', 'answer_primaryApplicant_lastName', 'textinput', 'Enter your legal last name', true);
  addQA('primaryApplicant', 'Email', 'answer_primaryApplicant_email', 'email', 'Use this to login to your profile', true);
  addQA('primaryApplicant', 'Mobile', 'answer_primaryApplicant_mobile', 'phone', 'Use this to login to your profile', true);
  addQA('primaryApplicant', 'Date of birth', 'answer_primaryApplicant_dob', 'date', undefined, true);
  addQA('primaryApplicant', 'Preferred name', 'answer_primaryApplicant_preferredName', 'textinput', 'Leave this blank, or enter a preferred name if you like', false);
  addQA('primaryApplicant', 'Had a previous name? Tell us here:', 'answer_primaryApplicant_previousName', 'textinput', 'Leave this blank, or enter a previous name if you like', false);
  addQA('primaryApplicant', 'Current home address', 'answer_primaryApplicant_homeAddress', 'textinput', undefined, true);
  addQA('primaryApplicant', 'Is mailing address the same as home address?', 'answer_primaryApplicant_mailingSame', 'toggle', undefined, false);
  addToggle('answer_primaryApplicant_mailingSame', ['Yes','No'], 'Yes');
  addQA('primaryApplicant', 'Mailing address', 'answer_primaryApplicant_mailingAddress', 'textinput', undefined, false);  // make conditional
  addQA('primaryApplicant', 'Gender', 'answer_primaryApplicant_gender', 'select', undefined, true);
  addOptions('answer_primaryApplicant_gender', ['Male', 'Female', 'Undisclosed']);
  addQA('primaryApplicant', 'Are you a citizen and permanent resident of New Zealand?', 'answer_primaryApplicant_citizen', 'toggle', undefined, false);
  addToggle('answer_primaryApplicant_citizen', ['Yes','No'], 'No');
  addQA('primaryApplicant', 'Marital status', 'answer_primaryApplicant_marital', 'select', undefined, false);
  addOptions('answer_primaryApplicant_marital', ['Single', 'Married', 'Defacto', 'Separated', 'Divorced', 'Widowed']);
  addFormValidation('primaryApplicant');

  // Your household
  addForm('applicants', 'Your household', 'group', 'household', 'Your household members');
  addQA('household', 'What best describes your current household?', 'answer_household_type', 'select', undefined, true);
  addOptions('answer_household_type', ['Single - no children', 'Single - with dependent children', 'Couple - no children', 'Couple - with dependent children']);
  addModalButtonSelect('household', 'answer_household_type',
    {'Single - no children': null,
     'Single - with dependent children': 'Add your child',
     'Couple - no children': 'Add your partner',
     'Couple - with dependent children': 'Add a family member'},
    {'Single - no children': null,
     'Single - with dependent children': 'modal_child',
     'Couple - no children': 'modal_partner',
     'Couple - with dependent children': 'modal_family_member'},
    'group');

  addModal('household', 'modal_child', 'Add a child');
  addQA('modal_child', 'First name [Optional]', 'answer_child_name', 'textinput', "Enter your child's legal first name", false);
  addQA('modal_child', 'Age', 'answer_child_age', 'number', undefined, true);
  addQA('modal_child', 'Date of birth [Optional]', 'answer_child_dob', 'date', undefined, false);

  addModal('household', 'modal_partner', 'Add a partner');
  addQA('modal_partner', 'Title', 'answer_partner_title', 'select', undefined, true);
  addOptions('answer_partner_title', ['Mr', 'Mrs', 'Ms', 'Miss', 'Master', 'Mx', 'Dr']);
  addQA('modal_partner', 'First name', 'answer_partner_firstName', 'textinput', "Enter your partner's legal first name", true);
  addQA('modal_partner', 'Middle name', 'answer_partner_middleName', 'textinput', undefined, false);
  addQA('modal_partner', 'Last name', 'answer_partner_lastName', 'textinput', "Enter your partner's legal last name", true);
  addQA('modal_partner', 'Email', 'answer_partner_email', 'email', 'Use this to login to your profile', true);
  addQA('modal_partner', 'Mobile', 'answer_partner_mobile', 'phone', 'Use this to login to your profile', true);
  addQA('modal_partner', 'Date of birth', 'answer_partner_dob', 'date', undefined, true);
  addQA('modal_partner', 'Will your partner be a co-applicant for this loan?', 'answer_partner_coapplicant', 'toggle', undefined, true);
  addToggle('answer_partner_coapplicant', ['Yes','No'], 'No');
  addQA('modal_partner', 'What type of Co-Applicant?', 'answer_partner_coapplicantType', 'select', undefined, true);
  addOptions('answer_partner_coapplicantType', ['Borrower', 'Guarantor']);
  addQA('modal_partner', 'Preferred name', 'answer_partner_preferredName', 'textinput', 'Leave this blank, or enter a preferred name if you like', false);
  addQA('modal_partner', 'Had a previous name? Tell us here:', 'answer_partner_previousName', 'textinput', 'Leave this blank, or enter a previous name if you like', false);
  addQA('modal_partner', 'Current home address', 'answer_partner_homeAddress', 'textinput', undefined, true);
  addQA('modal_partner', 'Is mailing address the same as home address?', 'answer_partner_mailingSame', 'toggle', undefined, false);
  addToggle('answer_partner_mailingSame', ['Yes','No'], 'Yes');
  addQA('modal_partner', 'Mailing address', 'answer_partner_mailingAddress', 'textinput', undefined, false);  // make conditional
  addQA('modal_partner', 'Gender', 'answer_partner_gender', 'select', undefined, true);
  addOptions('answer_partner_gender', ['Male', 'Female', 'Undisclosed']);
  addQA('modal_partner', 'Are you a citizen and permanent resident of New Zealand?', 'answer_partner_citizen', 'toggle', undefined, false);
  addToggle('answer_partner_citizen', ['Yes','No'], 'No');
  addQA('modal_partner', 'Marital status', 'answer_partner_marital', 'select', undefined, false);
  addOptions('answer_partner_marital', ['Single', 'Married', 'Defacto', 'Separated', 'Divorced', 'Widowed']);
 
  addModal('household', 'modal_family_member', 'Add a family member', false);
  addFreeText('modal_family_member', "What type of family member?");
  addModalLink('modal_family_member', 'modal_partner', 'Partner');
  addModalLink('modal_family_member', 'modal_child', 'Dependent Child');
  addFormValidation('household');

  // Co-applicants
  addForm('applicants', 'Co-applicants', 'add-user', 'coApplicants', 'Tell us if you have any co-applicants', 'Is there anybody else applying with you?');
  addQA('coApplicants', 'Will there be other people of related parties on the application?', 'answer_coApplicants_YesNo', 'toggle',
    `<div><div>Examples of co-applicants include: </div>
      <ul style="margin-left: 1rem;"><li>Guarantors, e.g. Parents providing security to help you get a loan</li>
      <li>Borrowers, e.g. Friends and family that will be co-owners</li>
      <li>Trusts or other business entities involved in the transaction</li></ul></div>`, false);
  addToggle('answer_coApplicants_YesNo', ['Yes','No'], 'No');
  addModalButtonToggle('coApplicants', 'answer_coApplicants_YesNo',
    {'No': null, 'Yes': 'Add another co-applicant'},
    {'No': null, 'Yes': 'modal_coapplicant'}, 'add-user');
  addModal('coApplicants', 'modal_coapplicant', 'Add a co-applicant', true);

  addModal('coApplicants', 'modal_co_partner', 'Add a co-applicant', true);
  addFreeText('modal_co_partner', "A lot of this can be autofilled so left empty for now");
  
  addModal('coApplicants', 'modal_co_person', 'Add a co-applicant', true);
  addFreeText('modal_co_person', "A lot of this can be autofilled so left empty for now");
  
  addModal('coApplicants', 'modal_co_company', 'Add a co-applicant', true);
  addFreeText('modal_co_company', "A lot of this can be autofilled so left empty for now");

  addFreeText('modal_coapplicant', "What type of Co-Applicant?");
  addModalLink('modal_coapplicant', 'modal_co_partner', 'Partner / Spouse');
  addModalLink('modal_coapplicant', 'modal_co_person', 'Person');
  addModalLink('modal_coapplicant', 'modal_co_company', 'Company / Trust');
  /// Most of the above can be autofilled so left empty for now
  addFormValidation('coApplicants');

  /// Properties section
  addSection('properties', 'Properties');

  // Your home
  addForm('properties', 'Your home', 'house', 'yourHome', "Where do you live today?");
  addFreeText('yourHome', `
    <p>Tell us about your current home. We want to understand where you live now and what your plans are.</p><br>
    <p>Let us know:</p><br>
    <ul style="margin-left: 1rem;"><li>If you own, rent, board, or live with parents</li>
    <li>What you intend to do with this property</li>`);
  addModalButton('yourHome', 'modal_home', "Add your home", 'house')
  addModal('yourHome', 'modal_home', 'Add a property', true);
  addQA('modal_home', 'Ownership', 'answer_home_ownership', 'select', undefined, true);
  addOptions('answer_home_ownership', ['Own', 'Rent', 'Boarding', 'Living with Parents']);
  addQA('modal_home', 'What type of property?', 'answer_home_type', 'select', undefined, true); // make conditional
  addOptions('answer_home_type', ['Industrial', 'Residential', 'Rural', 'Commercial']);
  addQA('modal_home', 'Address', 'answer_home_address', 'textinput', undefined, true);
  addQA('modal_home', 'When did you move in?', 'answer_home_date', 'month', undefined, true);
  addQA('modal_home', 'Estimated value of property', 'answer_home_value', 'number', "NZD", true); // make conditional
  addQA('modal_home', 'Are you paying off a mortgage?', 'answer_home_mortgage', 'toggle', undefined, true); // make conditional
  addToggle('answer_home_mortgage', ['Yes', 'No'], 'No');
  addQA('modal_home', 'Will you be using this property as security?', 'answer_home_security', 'toggle', undefined, true); // make conditional
  addToggle('answer_home_security', ['Yes', 'No'], 'No');
  addFormValidation('yourHome');

  // To purchase
  addForm('properties', 'To purchase', 'gavel', 'toPurchase',
    "Is there a property you want to purchase?", "Are you looking to buy a property?");
  addQA('toPurchase', 'Are you looking to buy a property?', 'answer_purchase_buy', 'toggle',`
    <p>Examples include:</p>
    <ul style="margin-left: 1rem;">
      <li>Home, e.g. A property for residential purpose</li>
      <li>Investment, e.g. A property for investment purpose</li>
    </ul>`, true);
  addToggle('answer_purchase_buy', ['Yes', 'No'], 'No'); // set to default yes
  addModalButtonToggle('toPurchase', 'answer_purchase_buy', 
    {'No': null, 'Yes': 'Add a property'},
    {'No': null, 'Yes': 'modal_purchase'}, 'gavel');
  
  addModal('toPurchase', 'modal_purchase', 'Add a property', true);
  addQA('modal_purchase', 'Property use', 'answer_purchase_use', 'select', undefined, true);
  addOptions('answer_purchase_use', ['Home', 'Investment']);
  addQA('modal_purchase', 'Property owned by', 'answer_purchase_owner', 'select', undefined, true);
  addOptions('answer_purchase_owner', ['You']); // adaptive
  addQA('modal_purchase', 'What kind of property?', 'answer_purchase_kind', 'select', undefined, true);
  addOptions('answer_purchase_kind', ['Newly constructed home', 'To be built', 'An established home', 'Vacant land to build new home']);
  addQA('modal_purchase', 'What type of property?', 'answer_purchase_type', 'select', undefined, true);
  addOptions('answer_purchase_type', ['Industrial', 'Residential', 'Rural', 'Commercial']);
  addQA('modal_purchase', 'What suburb is the property in?', 'answer_purchase_suburb', 'textinput', 'Enter a suburb', true); // lookup
  addQA('modal_purchase', 'How much do you expect the property to cost?', 'answer_purchase_value', 'number', "NZD", true);
  addQA('modal_purchase', 'Will this property generate rental income?', 'answer_purchase_income', 'toggle', undefined, true);
  addToggle('answer_purchase_income', ['Yes', 'No'], 'Yes');
  addQA('modal_purchase', 'Rental income', 'answer_purchase_rentAmount', 'number', 'NZD', false); // make conditional
  // add period, make conditional
  

  addQA('toPurchase', 'Do you have a deposit?', 'answer_purchase_deposit', 'toggle', undefined, true);
  addToggle('answer_purchase_deposit', ['Yes', 'No'], 'No'); // set to default yes
  addModalButtonToggle('toPurchase', 'answer_purchase_deposit', 
    {'No': null, 'Yes': 'Add a deposit'},
    {'No': null, 'Yes': 'modal_deposit'}, 'coins');
  addModal('toPurchase', 'modal_deposit', 'Add available funding', true);
  addQA('modal_deposit', 'Type', 'answer_deposit_type', 'select', undefined, true);
  addOptions('answer_deposit_type', [
    'Deposit Paid', 'First Home Grant', 'Net Proceeds of Sale', 'Cash', 'Savings', 'Gift',
    'KiwiSaver First Home Withdrawal', 'Other', 'Equity in another property own name(s)',
    'Equity in another property other part name(s)', 'Vendor finance or rent-to-buy scenario',
    'Existing Equity', 'Trade-In'
  ]);
  addQA('modal_deposit', 'Amount', 'answer_deposit_amount', 'number', 'NZD', true);
  addFormValidation('toPurchase');

  // Other properties
  addForm('properties', 'Other properties', 'building', 'otherProperties', "Do you own any other properties?");
  addQA('otherProperties', 'Do you own any other properties?', 'answer_otherProperties', 'toggle', `
    <p>Examples include:</p>
    <ul style="margin-left: 1rem;">
      <li>A residential investment property</li>
      <li>A commercial property</li>
      <li>A farm or rural property</li>
    </ul>`, true);
  addToggle('answer_otherProperties', ['Yes', 'No'], 'No');
  addModalButtonToggle('otherProperties', 'answer_otherProperties', 
    {'No': null, 'Yes': 'Add a property'},
    {'No': null, 'Yes': 'modal_property'}, 'building');
  addModal('otherProperties', 'modal_property', 'Add a property', true);
  addQA('modal_property', 'What type of property?', 'answer_property_type', 'select', undefined, true);
  addOptions('answer_property_type', ['Industrial', 'Residential', 'Rural', 'Commercial']);
  // addQA('modal_property', 'Detailed type', 'answer_property_typeDetailed', 'select', undefined, true); // later
  addQA('modal_property', 'Address', 'answer_property_address', 'textinput', undefined, true);
  addQA('modal_property', 'Estimated value of property', 'answer_property_value', 'number', "NZD", true);
  addQA('modal_property', 'Are you paying off a mortgage?', 'answer_property_mortgage', 'toggle', undefined, true);
  addToggle('answer_property_mortgage', ['Yes', 'No'], 'Yes');
  addQA('modal_property', 'Which lender are you with?', 'answer_property_lender', 'select', undefined, false); // make conditional
  addOptions('answer_property_lender', ['ANZ', 'ASB', 'BNZ', 'Westpac', 'AIA', 'asap', 'Avanti Finance', 'Bank of China', 'Basecorp Finance', 'BizCap', 'CFML Loans',
    'China Construction Bank', 'Chubb', 'Cressida Capital', 'DBR', 'Finbase', 'First Mortgage Trust', 'Funding Partners',
    'General Finance', 'Heartland Bank', 'ICBC', 'Kiwibank', 'Liberty', 'Midlands Funds Management', 'Prospa', 'resimac', 'sbs bank',
    'Select', 'Southern Cross Partners', 'The Cooperative Bank', 'TSB', 'Unity', 'Other']);
  addQA('modal_property', 'Current balance owing / outstanding', 'answer_property_balance', 'number', 'NZD', false); // make conditional
  addQA('modal_property', 'Loan limit', 'answer_property_limit', 'number', 'NZD', false); // make conditional
  addQA('modal_property', 'Current interest rate', 'answer_property_rate', 'number', '%', false); // make conditional
  addQA('modal_property', 'Repayment Amount', 'answer_property_repayment', 'number', 'NZD', false); // make conditional
  // add period, make conditional
  addQA('modal_property', 'Are you going to refinance this mortgage?', 'answer_property_refinance', 'toggle', undefined, false);
  addToggle('answer_property_refinance', ['Yes', 'No'], 'Yes');
  addQA('modal_property', 'Is interest tax deductible?', 'answer_property_taxDeduct', 'toggle', undefined, true);
  addToggle('answer_property_taxDeduct', ['Yes', 'No'], 'Yes');
  addQA('modal_property', 'Does this property generate rental income?', 'answer_property_income', 'toggle', undefined, true);
  addToggle('answer_property_income', ['Yes', 'No'], 'Yes');
  addQA('modal_property', 'Rental income', 'answer_property_rentAmount', 'number', 'NZD', false); // make conditional
  // add period, make conditional
  addFormValidation('otherProperties');

  /// History section
  addSection('history', 'History');

  // Address history
  addForm('history', 'Address history', 'mail-box', 'addressHistory', 'Tell us about your address history', 'Where have you lived for the past three years?');
  addFreeText('addressHistory', `
    <p>Lenders tend to view applications with a stable address history favourably.</p><br>
    <p>Let us know</p><br>
    <ul style="margin-left: 1rem;">
      <li>If your current address details are correct</li>
      <li>Where you have lived for the past 3 years</li>
    </ul>`);
  addModalButton('addressHistory', 'modal_address', "Add an address", 'mail-box')
  addModal('addressHistory', 'modal_address', 'Add an address', true);
  addQA('modal_address', 'Address', 'answer_address', 'textinput', undefined, true);
  addQA('modal_address', 'When did you move in?', 'answer_address_dateIn', 'month', undefined, true);
  addQA('modal_address', 'Do you currently live here?', 'answer_address_current', 'toggle', undefined, true);
  addToggle('answer_address_current', ['Yes', 'No'], 'No');
  addQA('modal_address', 'When did you move out?', 'answer_address_dateOut', 'month', undefined, false); // make conditional
  addQA('modal_address', 'Ownership', 'answer_address_ownership', 'select', undefined, false);
  addOptions('answer_address_ownership', ['Own home', 'Own home - mortgage', 'Renting', 'With parents', 'Boarding', 'Caravan', 'To be purchased', 'Other']);
  addFormValidation('addressHistory'); // specific validation here (i.e. dates contiguous, cover 3 years)

  // Employment
  addForm('history', 'Employment', 'employee', 'employment', "Tell us about your employment history",
    "Where have you worked for the past three years?");
  addFreeText('employment', `
    <p>Tell us where you’ve worked for the last three years. Lenders want to see that you have job stability.</p>
    <br/>
    <p>Examples include:</p>
    <ul style="margin-left: 1rem;">
      <li>Marketing Manager - 2 years</li>
      <li>Retail Assistant - 1 year 6 months</li>
    </ul>`);
  addModalButton('employment', 'modal_job', 'Add a job', 'employee');
  addModal('employment', 'modal_job', 'Add a job', true);
  addQA('modal_job', 'Job status', 'answer_job_status', 'select', 'Is this a current or previous employment?', true);
  addOptions('answer_job_status', ['Current Primary Job', 'Current Secondary Job', 'Previous Job']);
  addQA('modal_job', 'Job type', 'answer_job_type', 'select', 'What was the nature of the employment?', true);
  addOptions('answer_job_type', ['PAYE', 'Self Employed', 'Unemployed', 'Retired', 'Home Duties', 'Student']);
  addQA('modal_job', 'Employment Nature', 'answer_job_nature', 'select', undefined, false); // make conditional
  addOptions('answer_job_nature', ['Registered Company', 'Sole Trader']);
  addQA('modal_job', 'NZBN', 'answer_job_nzbn', 'textinput', undefined, false); // make conditional
  addQA('modal_job', 'Job basis', 'answer_job_basis', 'select', undefined, false); // make conditional
  addOptions('answer_job_basis', ['Full Time', 'Part Time', 'Contract', 'Temporary', 'Casual']); // make conditional
  addQA('modal_job', 'Job title', 'answer_job_title', 'textinput', undefined, false); // make conditional
  addQA('modal_job', 'Employer name', 'answer_job_empName', 'textinput', undefined, false); // make conditional
  addQA('modal_job', 'Employer contact first name', 'answer_job_empFirstName', 'textinput', undefined, false); // make conditional
  addQA('modal_job', 'Employer contact last name', 'answer_job_empLastName', 'textinput', undefined, false); // make conditional
  addQA('modal_job', 'Employer address', 'answer_job_empAddress', 'textinput', undefined, false); // make conditional
  addQA('modal_job', 'Employer phone number', 'answer_job_empPhone', 'number', undefined, false); // make conditional
  addQA('modal_job', 'Date started', 'answer_job_dateStart', 'date', undefined, false); // make conditional
  addQA('modal_job', 'Are you currently in a trial period with this employer?', 'answer_job_trial', 'toggle', undefined, false); // make conditional
  addQA('modal_job', 'Date ended', 'answer_job_dateEnd', 'date', undefined, false); // make conditional
  addToggle('answer_job_trial', ['Yes', 'No'], 'No');
  addFormValidation('employment');

  // Credit history
  addForm('history', 'Credit history', 'star', 'creditHistory', 'Your credit history', 'Please tell us about your credit history');
  addQA('creditHistory', 'Have you or any co-applicants had any previous credit issues or bankruptcy?', 'answer_credit_prevIssues', 'toggle',
    "e.g. Trouble paying back a loan, credit card, monies owing to friends/family etc.", true);
  addToggle('answer_credit_prevIssues', ['Yes', 'No'], 'No');
  // addDetails('answer_credit_prevIssues') // add this in future so no new QA line added
  addQA('creditHistory', 'Are you or any co-applicants behind in repaying any current debts or loans?', 'answer_credit_behind', 'toggle', undefined, true);
  addToggle('answer_credit_behind', ['Yes', 'No'], 'No');
  // addDetails('answer_credit_behind')
  addQA('creditHistory', 'Have you or any co-applicants been a director in the past 7 years?', 'answer_credit_director', 'toggle', undefined, true);
  addToggle('answer_credit_director', ['Yes', 'No'], 'No');
  addQA('creditHistory', 'Do you or any co-applicants have good account conduct (e.g. no missed payments, dishonours or unarranged overdrafts)?',
    'answer_credit_conduct', 'toggle', undefined, true);
  addToggle('answer_credit_conduct', ['Yes', 'No'], 'Yes');
  addFormValidation('creditHistory');

  /// Financial position section
  addSection('financial_position', 'Financial position');

  
  // Assets
  addForm('financial_position', 'Assets', 'car', 'assets', "What are your assets?");
  addModalButton('assets', 'bankstatement_modal', 'Upload bank statements', 'bank');
  addDocModal('assets', 'bankstatement_modal', 'Upload bank statement');
  addFreeText('bankstatement_modal', "Please upload your last 3 months bank statements.");
  addUpload('bankstatement_modal', 'bankstatements', 'Upload files', 'bank'); // in future will go through Ilion
  addDocValidation('bankstatement_modal','bankstatements', 'validate_statement');

  addQA('assets', 'Do you have any other assets?', 'answer_assets', 'toggle', `
    <p>Examples of assets include:</p>
    <ul style="margin-left: 1rem;">
      <li>Cars or boats</li>
      <li>Investments like stocks or shares</li>
      <li>Home contents, furniture and appliances</li>
    </ul>`);
  addToggle('answer_assets', ['Yes', 'No'], 'No');
  addFreeText('assets', `<p style="text-align: center; font-style: italic;">Asset visualisation goes here</p>`);
  addModalButtonToggle('assets', 'answer_assets',
    {'No': null, 'Yes': 'Add an asset'},
    {'No': null, 'Yes': 'modal_asset'}, 'car');
  addModal('assets', 'modal_asset', 'Add an asset', true);
  addQA('modal_asset', 'Asset type', 'answer_asset_type', 'select', undefined, true);
  addOptions('answer_asset_type', [
    'Vehicle', 'Investment', 'Saving & Cash', 'Superannuation', 'Contents', 'Business', 'Other'
  ]);
  addQA('modal_asset', 'Vehicle type', 'answer_asset_vehicleType', 'select', undefined, false); // make conditional
  addOptions('answer_asset_vehicleType', ['Motor Vehicle', 'Boat']);
  addQA('modal_asset', 'Make', 'answer_asset_vehicleMake', 'textinput', undefined, false); // make conditional
  addQA('modal_asset', 'Year', 'answer_asset_vehicleYear', 'number', undefined, false); // make conditional
  addQA('modal_asset', 'Savings & Cash type', 'answer_asset_scType', 'select', undefined, false); // make conditional
  addOptions('answer_asset_scType', [
    'Cash', 'Cash Management', 'Cheque Account', 'Pension Account', 'Savings Account',
    'Term Deposit', 'Deposit Paid', 'Other Deposit']);
  addQA('modal_asset', 'Superannuation type', 'answer_asset_superType', 'select', undefined, false); // make conditional
  addOptions('answer_asset_superType', ['Superannuation', 'Kiwisaver']);
  addQA('modal_asset', 'Contents type', 'answer_asset_contentsType', 'select', undefined, false); // make conditional
  addOptions('answer_asset_contentsType', ['Furniture', 'Home Contents']);
  addQA('modal_asset', 'Business type', 'answer_asset_busType', 'select', undefined, false); // make conditional
  addOptions('answer_asset_busType', [
    'Goodwill', 'Equity', 'Receivables', 'Stock and Machinery', 'Tools of Trade'
  ]);
  addQA('modal_asset', 'Other type', 'answer_asset_otherType', 'select', undefined, false); // make conditional
  addOptions('answer_asset_otherType', [
    'Charge Over Cash', 'Collections', 'Gifts', 'Guarantee', 'Life Insurance', 'Time Share', 'Other'
  ]);
  addQA('modal_asset', 'Value', 'answer_asset_value', 'number', 'NZD', true);
  addQA('modal_asset', 'Description [optional]', 'answer_asset_description', 'textinput', undefined, false);
  addFormValidation('assets');

  // Liabilities
  addForm('financial_position', 'Liabilities', 'credit-card', 'liabilities', "What are your liabilities?");
  addQA('liabilities', 'Do you have any liabilities?', 'answer_liabilities', 'toggle', `
    <p>Examples of liabilities include:</p>
    <ul style="margin-left: 1rem;">
      <li>Credit card</li>
      <li>Student loans</li>
      <li>Car or personal loans</li>
    </ul>`, true);
  addToggle('answer_liabilities', ['Yes', 'No'], 'No');
  addFreeText('liabilities', `<p style="text-align: center; font-style: italic;">Liabilities visualisation goes here</p>`);
  addModalButtonToggle('liabilities', 'answer_liabilities',
    {'No': null, 'Yes': 'Add a liability'},
    {'No': null, 'Yes': 'modal_liability'}, 'credit-card');
  addModal('liabilities', 'modal_liability', 'Add a liability', true);
  addQA('modal_liability', 'Liability type', 'answer_liability_type', 'select', undefined, true);
  addOptions('answer_liability_type', [
    'Card', 'Car Loan', 'Personal Loan', 'Student Loan', 'Government / Tax', 'Maintenance', 'Other'
  ]);
  addQA('modal_liability', 'Card type', 'answer_liability_cardType', 'select', undefined, false); // make conditional
  addOptions('answer_liability_cardType', ['Credit Card', 'Charge Card', 'Store Card']);
  addQA('modal_liability', 'Government / Tax type', 'answer_liability_govType', 'select', undefined, false); // make conditional
  addOptions('answer_liability_govType', ['Outstanding Tax']);
  addQA('modal_liability', 'Other type', 'answer_liability_otherType', 'select', undefined, false); // make conditional
  addOptions('answer_liability_otherType', [
    'Commercial Bill', 'Contingent Liability', 'Court Ruled Child Maintenance', 'Court Ruled Other Debt', 'Hire Purchase',
    'Lease', 'Line of Credit', 'Loan as Guarantor', 'Other', 'Loan', 'Overdraft', 'Term loan', 'Buy Now Pay Later'
  ]);
  addQA('modal_liability', 'Creditor', 'answer_liability_creditor', 'textinput', undefined, true); // lookup
  addQA('modal_liability', 'Current balance owing / outstanding', 'answer_liability_balance', 'number', 'NZD', true);
  addQA('modal_liability', 'Total card / Loan limit', 'answer_liability_limit', 'number', 'NZD', false); // make conditional, conditional description
  addQA('modal_liability', 'Repayments', 'answer_liability_repayments', 'number', 'NZD', false); // make conditional
  // add period, make conditional
  addQA('modal_liability', 'Description [optional]', 'answer_liability_description', 'textinput', undefined, false);
  addFormValidation('liabilities');

  // Income
  addForm('financial_position', 'Income', 'coins', 'income', 'What is your income?');
  addQA('income', 'Do you have any income?', 'answer_income', 'toggle', `
    <p>Examples of incomes include:</p>
    <ul style="margin-left: 1rem;">
      <li>Salary / wages</li>
      <li>Regular overtime</li>
      <li>Bonuses</li>
    </ul>`);
  addToggle('answer_income', ['Yes', 'No'], 'No');
  addFreeText('income', `<p style="text-align: center; font-style: italic;">Income visualisation goes here</p>`);
  
  addModalButton('income', 'payslip_modal', 'Upload payslips', 'documents');
  addDocModal('income', 'payslip_modal', 'Upload payslips');
  addFreeText('payslip_modal', "Please upload your last 3 consecutive payslips.");
  addUpload('payslip_modal', 'payslips', 'Upload files', 'documents');
  addDocValidation('payslip_modal', 'payslips', 'validate_payslip');

  addModalButtonToggle('income', 'answer_income',
    {'No': null, 'Yes': 'Add an income'},
    {'No': null, 'Yes': 'modal_income'}, 'coins');
  addModal('income', 'modal_income', 'Add an income', true);
  addQA('modal_income', 'Income category', 'answer_income_category', 'select', undefined, true);
  addOptions('answer_income_category', [
    'Salary / Wages', 'Regular Overtime', 'Bonus / Commission', 'Allowance', 'Superannuation', 'Investment Income',
    'Government Payments', 'Company Profit Before Tax', 'Other'
  ]);
  addQA('modal_income', 'Salary / Wages income type', 'answer_income_salaryType', 'select', undefined, false);
  addOptions('answer_income_salaryType', ['Salary / Wages', 'Foreign Income']); // make conditional
  addQA('modal_income', 'Bonus / Commission type', 'answer_income_bonusType', 'select', undefined, false); // make conditional
  addOptions('answer_income_bonusType', ['Bonus', 'Commission']);
  addQA('modal_income', 'Allowance income type', 'answer_income_allowanceType', 'select', undefined, false); // make conditional
  addOptions('answer_income_allowanceType', ['Car Allowance', 'Company Car', 'Work Allowance', 'Disability Allowance']);
  addQA('modal_income', 'Investment income type', 'answer_income_investType', 'select', undefined, false); // make conditional
  addOptions('answer_income_investType', ['Annuities', 'Dividends', 'Interest']);
  addQA('modal_income', 'Government Allowance type', 'answer_income_govType', 'select', undefined, false); // make conditional
  addOptions('answer_income_govType', ['Family Allowance', 'Unemployed Allowance', 'Widow Allowance', 'Other', 'Child Support']);
  addQA('modal_income', 'Company Profit income type', 'answer_income_profitType', 'select', undefined, false); // make conditional
  addOptions('answer_income_profitType', ['Company Profit Before Tax', 'Addbacks', 'Net Profit Before Tax']);
  addQA('modal_income', 'Other income type', 'answer_income_otherType', 'select', undefined, false); // make conditional
  addOptions('answer_income_otherType', [
    'Other Gross Income', 'Workers Compensation', 'Other Net Income', 'Capital Gains', 'Capital Loss',
    'Non-Recurring Income', 'Business Loan Repayments'
  ]);
  addQA('modal_income', 'Superannuation income type', 'answer_income_superType', 'select', undefined, false); // make conditional
  addOptions('answer_income_superType', ['Private Pension', 'Superannuation']);
  addQA('modal_income', 'Frequency', 'answer_income_freq', 'select', undefined, true);
  addOptions('answer_income_freq', ['Yearly', 'Half Yearly', 'Quarterly', 'Monthly', 'Fornightly', 'Weekly']);
  addQA('modal_income', 'Income', 'answer_income_amount', 'number', 'NZD', true); // add gross / net dropdown
  addQA('modal_income', 'Employer Description [optional]', 'answer_income_empDesc', 'textinput', undefined, false); // make conditional
  addQA('modal_income', 'Details [optional]', 'answer_income_details', 'textinput', undefined, false); // make conditional
  addFormValidation('income');

  // Expenses
  addForm('financial_position', 'Expenses', 'atm', 'expenses', 'What are your expenses?');
  addFreeText('expenses', `
    <p>To help create a living budget we've come up with a set of common expense items that you can play with.
    It's important to be sure you can afford a loan and cover your basic living costs.</p><br/>
    <p>Examples include: Food & Drinks, Gym & Sports, School Fees, Travel & Holidays etc</p>`);
  addFreeText('expenses', `<p style="text-align: center; font-style: italic;">Expenses visualisation goes here</p>`);
  
  addDropdown('expenses', 'exp_childcare', 'Child Care & Support', 'rgb(0, 60, 85)');
  addDropdownCatandModal('expenses', 'exp_childcare', 'Child Care', 'exp_childcare_modal');
  addDropdownCatandModal('expenses', 'exp_childcare', 'Child Support Agreement', 'exp_childsupport_modal');

  addDropdown('expenses', 'exp_education', 'Education', 'rgb(255, 97, 25)');
  addDropdownCatandModal('expenses', 'exp_education', 'Public School Costs', 'exp_publicschool_modal');
  addDropdownCatandModal('expenses', 'exp_education', 'Private School Costs', 'exp_privateschool_modal');
  addDropdownCatandModal('expenses', 'exp_education', 'Higher Education & Vocational Training (excluding HECS/HELP)', 'exp_highered_modal');
  addDropdownCatandModal('expenses', 'exp_education', 'Other', 'exp_edu_other_modal');

  addDropdown('expenses', 'exp_groceries', 'Groceries', 'rgb(245, 136, 44)');
  addDropdownCatandModal('expenses', 'exp_groceries', 'Groceries', 'exp_groceries_modal');
  addDropdownCatandModal('expenses', 'exp_groceries', 'Other', 'exp_groc_other_modal');

  addDropdown('expenses', 'exp_mainhs', 'The main house you live in', 'rgb(241, 168, 57)');
  addDropdownCatandModal('expenses', 'exp_mainhs', 'Electricity & Gas', 'exp_mainhs_elec_modal');
  addDropdownCatandModal('expenses', 'exp_mainhs', 'Council Rates', 'exp_mainhs_council_modal');
  addDropdownCatandModal('expenses', 'exp_mainhs', 'Water & Sewer', 'exp_mainhs_water_modal');
  addDropdownCatandModal('expenses', 'exp_mainhs', 'Body Corporate', 'exp_mainhs_bodyc_modal');
  addDropdownCatandModal('expenses', 'exp_mainhs', 'Home Operation', 'exp_mainhs_oper_modal');
  addDropdownCatandModal('expenses', 'exp_mainhs', 'Home Repairs', 'exp_mainhs_repairs_modal');
  addDropdownCatandModal('expenses', 'exp_mainhs', 'Furnishings & Electrical', 'exp_mainhs_furnish_modal');
  addDropdownCatandModal('expenses', 'exp_mainhs', 'Other', 'exp_mainhs_other_modal'); // other modal should include description and create a new space

  addDropdown('expenses', 'exp_insurance', 'Insurance', 'rgb(239, 199, 71)');
  addDropdownCatandModal('expenses', 'exp_insurance', 'Building Insurance', 'exp_ins_building_modal');
  addDropdownCatandModal('expenses', 'exp_insurance', 'Contents Insurance', 'exp_ins_contents_modal');
  addDropdownCatandModal('expenses', 'exp_insurance', 'Health Insurance', 'exp_ins_health_modal');
  addDropdownCatandModal('expenses', 'exp_insurance', 'Income Protection', 'exp_ins_income_modal');
  addDropdownCatandModal('expenses', 'exp_insurance', 'Life Insurance', 'exp_ins_life_modal');
  addDropdownCatandModal('expenses', 'exp_insurance', 'Vehicle Insurance', 'exp_ins_vehicle_modal');
  addDropdownCatandModal('expenses', 'exp_insurance', 'Other', 'exp_ins_other_modal');

  addDropdown('expenses', 'exp_renths', 'The house you rent out', 'rgb(162, 184, 110)');
  addDropdownCatandModal('expenses', 'exp_renths', 'Electricity & Gas', 'exp_renths_elec_modal');
  addDropdownCatandModal('expenses', 'exp_renths', 'Council Rates', 'exp_renths_council_modal');
  addDropdownCatandModal('expenses', 'exp_renths', 'Water & Sewer', 'exp_renths_water_modal');
  addDropdownCatandModal('expenses', 'exp_renths', 'Body Corporate', 'exp_renths_bodyc_modal');
  addDropdownCatandModal('expenses', 'exp_renths', 'Repairs & Maintenance', 'exp_renths_repairs_modal');
  addDropdownCatandModal('expenses', 'exp_renths', 'Running Costs', 'exp_renths_running_modal');
  addDropdownCatandModal('expenses', 'exp_renths', 'Building Insurance', 'exp_renths_ins_build_modal');
  addDropdownCatandModal('expenses', 'exp_renths', 'Other', 'exp_renths_other_modal');

  addDropdown('expenses', 'exp_livehs', 'The other house you live in', 'rgb(85, 168, 148);');
  addDropdownCatandModal('expenses', 'exp_livehs', 'Electricity & Gas', 'exp_livehs_elec_modal');
  addDropdownCatandModal('expenses', 'exp_livehs', 'Council Rates', 'exp_livehs_council_modal');
  addDropdownCatandModal('expenses', 'exp_livehs', 'Water & Sewer', 'exp_livehs_water_modal');
  addDropdownCatandModal('expenses', 'exp_livehs', 'Body Corporate', 'exp_livehs_bodyc_modal');
  addDropdownCatandModal('expenses', 'exp_livehs', 'Repairs & Maintenance', 'exp_livehs_repairs_modal');
  addDropdownCatandModal('expenses', 'exp_livehs', 'Running Costs', 'exp_livehs_running_modal');
  addDropdownCatandModal('expenses', 'exp_livehs', 'Building Insurance', 'exp_livehs_ins_build_modal');
  addDropdownCatandModal('expenses', 'exp_livehs', 'Contents Insurance', 'exp_livehs_ins_cont_modal');
  addDropdownCatandModal('expenses', 'exp_livehs', 'Other', 'exp_livehs_other_modal');

  addDropdown('expenses', 'exp_medical', 'Medical', 'rgb(96, 125, 139');
  addDropdownCatandModal('expenses', 'exp_medical', 'Medical & Health', 'exp_medical_modal');
  addDropdownCatandModal('expenses', 'exp_medical', 'Natural Therapies', 'exp_natural_modal');
  addDropdownCatandModal('expenses', 'exp_medical', 'Other', 'exp_med_other_modal');

  addDropdown('expenses', 'exp_rent', 'Ongoing Rent', 'rgb(16, 91, 120)');
  addDropdownCatandModal('expenses', 'exp_rent', 'Rent', 'exp_rent_modal');
  addDropdownCatandModal('expenses', 'exp_rent', 'Board', 'exp_board_modal');
  addDropdownCatandModal('expenses', 'exp_rent', 'Other', 'exp_rent_other_modal');

  addDropdown('expenses', 'exp_care', 'Personal Care', 'rgb(13, 59, 85)');
  addDropdownCatandModal('expenses', 'exp_care', 'Clothing & Footwear', 'exp_clothing_modal');
  addDropdownCatandModal('expenses', 'exp_care', 'Cosmetics', 'exp_cosmetics_modal');
  addDropdownCatandModal('expenses', 'exp_care', 'Dry Cleaning', 'exp_dry_modal');
  addDropdownCatandModal('expenses', 'exp_care', 'Personal Care', 'exp_care_modal');
  addDropdownCatandModal('expenses', 'exp_care', 'Other', 'exp_care_other_modal');

  addDropdown('expenses', 'exp_rec', 'Recreational & Entertainment', 'rgb(0, 127, 215)');
  addDropdownCatandModal('expenses', 'exp_rec', 'Pets', 'exp_pets_modal');
  addDropdownCatandModal('expenses', 'exp_rec', 'Alcohol / Tobacco', 'exp_alcohol_modal');
  addDropdownCatandModal('expenses', 'exp_rec', 'Cinema / Concerts / Memberships', 'exp_cinema_modal');
  addDropdownCatandModal('expenses', 'exp_rec', 'Dining Out', 'exp_dining_modal');
  addDropdownCatandModal('expenses', 'exp_rec', 'Gym / Sports', 'exp_gym_modal');
  addDropdownCatandModal('expenses', 'exp_rec', 'Travel & Holidays', 'exp_travel_modal');
  addDropdownCatandModal('expenses', 'exp_rec', 'Gifts & Miscellaneous', 'exp_gifts_modal');
  addDropdownCatandModal('expenses', 'exp_rec', 'Gambling', 'exp_gambling_modal');
  addDropdownCatandModal('expenses', 'exp_rec', 'Other', 'exp_rec_other_modal');

  addDropdown('expenses', 'exp_tel', 'Telephone & Internet', 'rgb(85, 183, 36)');
  addDropdownCatandModal('expenses', 'exp_tel', 'Home / Mobile Phone', 'exp_phone_modal');
  addDropdownCatandModal('expenses', 'exp_tel', 'Internet, Pay TV & Media Streaming Subscriptions', 'exp_tv_modal');
  addDropdownCatandModal('expenses', 'exp_tel', 'Other', 'exp_tel_other_modal');

  addDropdown('expenses', 'exp_transport', 'Transport', 'rgb(0, 60, 85)');
  addDropdownCatandModal('expenses', 'exp_transport', 'Petrol', 'exp_petrol_modal');
  addDropdownCatandModal('expenses', 'exp_transport', 'Registration', 'exp_rego_modal');
  addDropdownCatandModal('expenses', 'exp_transport', 'Vehicle Maintenance', 'exp_vehmaintenance_modal');
  addDropdownCatandModal('expenses', 'exp_transport', 'Public Transport', 'exp_pubtransport_modal');
  addDropdownCatandModal('expenses', 'exp_transport', 'Taxi / Ride Sharing', 'exp_taxi_modal');
  addDropdownCatandModal('expenses', 'exp_transport', 'Tolls / Parking etc', 'exp_tolls_modal');

  addDropdown('expenses', 'exp_other', 'Other', 'rgb(255, 97, 25)');
  addDropdownCatandModal('expenses', 'exp_other', 'Regular Donations', 'exp_donations_modal');
  addDropdownCatandModal('expenses', 'exp_other', 'Voluntary Saving', 'exp_savings_modal');
  addDropdownCatandModal('expenses', 'exp_other', 'Voluntary Super', 'exp_super_modal');
  addDropdownCatandModal('expenses', 'exp_other', 'Kiwisaver', 'exp_kiwisaver_modal');
  addDropdownCatandModal('expenses', 'exp_other', 'Other', 'exp_other_other_modal');

  addDropdown('expenses', 'exp_loans', 'Loans and Liabilities', 'rgb(245, 136, 44)');
  // this one should link dynamically to liabilities
  
  addFormValidation('expenses');

  /// Preferences section
  addSection('preferences', 'Preferences');

  // Lenders
  addForm('preferences', 'Lenders', 'bank', 'lenders', 'Current and preferred lenders');
  addQA('lenders', 'Who do you bank with now?', 'answer_lenders_current', 'checklist', undefined, true);
  addChecklist('answer_lenders_current', {'':[
    'ANZ', 'ASB', 'BNZ', 'Westpac', 'AIA', 'asap', 'Avanti Finance', 'Bank of China', 'Basecorp Finance', 'BizCap', 'CFML Loans',
    'China Construction Bank', 'Chubb', 'Cressida Capital', 'DBR', 'Finbase', 'First Mortgage Trust', 'Funding Partners',
    'General Finance', 'Heartland Bank', 'ICBC', 'Kiwibank', 'Liberty', 'Midlands Funds Management', 'Prospa', 'resimac', 'sbs bank',
    'Select', 'Southern Cross Partners', 'The Cooperative Bank', 'TSB', 'Unity', 'Other'
  ]}); // add textarea for other
  addQA('lenders', 'Are you happy with your current bank?', 'answer_lenders_currentHappy', 'toggle', undefined, true);
  addToggle('answer_lenders_currentHappy', ['Yes', 'No'], 'Yes');
  addQA('lenders', 'Why?', 'answer_lenders_happyWhy', 'textarea', undefined, false); // make conditional
  addQA('lenders', "Are there any particular lenders you'd like us to look at?", 'answer_lenders_preferredYesNo', 'toggle', undefined, true);
  addToggle('answer_lenders_preferredYesNo', ['Yes', 'No'], 'Yes');
  addQA('lenders', 'Which lenders?', 'answer_lenders_preferred', 'checklist', undefined, false); // make conditional
  addChecklist('answer_lenders_preferred', {'':[
    'ANZ', 'ASB', 'BNZ', 'Westpac', 'AIA', 'asap', 'Avanti Finance', 'Bank of China', 'Basecorp Finance', 'BizCap', 'CFML Loans',
    'China Construction Bank', 'Chubb', 'Cressida Capital', 'DBR', 'Finbase', 'First Mortgage Trust', 'Funding Partners',
    'General Finance', 'Heartland Bank', 'ICBC', 'Kiwibank', 'Liberty', 'Midlands Funds Management', 'Prospa', 'resimac', 'sbs bank',
    'Select', 'Southern Cross Partners', 'The Cooperative Bank', 'TSB', 'Unity', 'Other'
  ]}); // add textarea for other
  addQA('lenders', 'Why do you prefer these lenders?', 'answer_lenders_preferWhy', 'textarea', undefined, false); // make conditional
  addFormValidation('lenders');

  // Loan features
  addForm('preferences', 'Loan features', 'checked-form', 'loanFeatures', "Preferences for your loan",
    "What are you looking for in a loan?");
  addQA('loanFeatures', 'Rate Preferences?', 'answer_features_rate', 'modal-select', 'Choose one', true);
  addModal('loanFeatures', 'modal_rate_fixed', 'Fixed Rate', true);
  addQA('modal_rate_fixed', 'Why is this important to you?', 'answer_fixed_why', 'checklist', undefined, false);
  addChecklist('answer_fixed_why', {'':['Certainty of repayments', 'Make budgeting easier', 'Other']}); // textarea for other
  addQA('modal_rate_fixed', 'Fixed rate duration', 'answer_fixed_duration', 'select', undefined, false);
  addOptions('answer_fixed_duration', ['6 months', '1 year', '18 months', '2 years', '3 years', '4 years', '5 years']);
  addModal('loanFeatures', 'modal_rate_floating', 'Floating Rate', true);
  addQA('modal_rate_floating', 'Why is this important to you?', 'answer_floating_why', 'checklist', undefined, false);
  addChecklist('answer_floating_why', {'':['Take advantage of future decreases', 'Flexibility with repayment', 'Other']}); // textarea for other
  addModal('loanFeatures', 'modal_rate_combo', 'Fixed & Floating Combo', true);
  addQA('modal_rate_combo', 'Why is this important to you?', 'answer_combo_why', 'checklist', undefined, false);
  addChecklist('answer_combo_why', {'':['Take advantage of future decreases', 'Flexibility with repayment', 'Make budgeting easier', 'Other']}); // textarea for other
  addQA('modal_rate_combo', 'Fixed rate duration', 'answer_combo_duration', 'select', undefined, false);
  addOptions('answer_combo_duration', ['6 months', '1 year', '18 months', '2 years', '3 years', '4 years', '5 years']);
  addModalSelect('answer_features_rate', {
    'Fixed': 'modal_rate_fixed', 'Floating': 'modal_rate_floating', 'Fixed & floating combo': 'modal_rate_combo'
  }, false);

  addQA('loanFeatures', 'Repayment Preferences?', 'answer_features_repayment', 'modal-select', 'Choose one or more', true);
  addModal('loanFeatures', 'modal_repayment_principal', 'Principal And Interest', true);
  addQA('modal_repayment_principal', 'Why is this important to you?', 'answer_principal_why', 'checklist', undefined, false);
  addChecklist('answer_principal_why', {'':[
    'Minimise interest paid over life of loan', 'Higher lending limit', 'Lower deposit required', 'Build up equity from the start', 'Other'
  ]});
  addQA('modal_repayment_principal', 'Repayment Frequency', 'answer_principal_freq', 'select', undefined, false);
  addOptions('answer_principal_freq', ['Weekly', 'Fortnightly', 'Monthly']);
  addModal('loanFeatures', 'modal_repayment_interest', 'Interest Only Repayments', true);
  addQA('modal_repayment_interest', 'Why is this important to you?', 'answer_interest_why', 'checklist', undefined, false);
  addChecklist('answer_interest_why', {'':[
    'Accommodate temporary reduction in income', 'Accommodate anticipated non-recurring expense item', 'Variable and unpredictable income',
    'Recommended by an independent financial adviser/accountant', 'Taxation or accounting reasons', 'Other'
  ]}); // textarea for other
  addQA('modal_repayment_interest', 'Interest Only Period', 'answer_interest_period', 'select', undefined, false);
  addOptions('answer_interest_period', ['1 year', '2 years', '3 years', '4 years', '5 years']);
  addQA('modal_repayment_interest', 'Repayment Frequency', 'answer_interest_freq', 'select', undefined, false);
  addOptions('answer_interest_freq', ['Weekly', 'Fortnightly', 'Monthly']);
  addModal('loanFeatures', 'modal_repayment_revolving', 'Revolving Credit Facility', true);
  addQA('modal_repayment_revolving', 'Why is this important to you?', 'answer_revolving_why', 'checklist', undefined, false);
  addChecklist('answer_revolving_why', {'':[
    'Assists with investment purchases and tax planning', 'Anticipated variable cash flows', 'Allows access to funds at any time',
    'Flexibility to manage repayments', 'Ongoing need for funds - planning to make a few purchases over a period of time', 'Other'
  ]}); // textarea for other
  addModalSelect('answer_features_repayment', {
    'Principal and interest': 'modal_repayment_principal',
    'Interest only repayment': 'modal_repayment_interest',
    'Revolving credit facility': 'modal_repayment_revolving'
  }, true);

  addQA('loanFeatures', 'Feature Preferences?', 'answer_features_feature', 'modal-select', 'Choose one or more', true);
  addModal('loanFeatures', 'modal_feature_offset', 'Offset Account', true);
  addQA('modal_feature_offset', 'Why is this important to you?', 'answer_offset_why', 'checklist', undefined, false);
  addChecklist('answer_offset_why', {'':['Quicker Loan Repayment', 'Access To Funds', 'Tax', 'Other']}); // textarea for other
  addModal('loanFeatures', 'modal_feature_redraw', 'Redraw', true);
  addQA('modal_feature_redraw', 'Why is this important to you?', 'answer_redraw_why', 'checklist', undefined, false);
  addChecklist('answer_redraw_why', {'':['Access to prepaid funds', 'Other']}); // textarea for other
  addModalSelect('answer_features_feature', {'Offset account': 'modal_feature_offset', 'Redraw': 'modal_feature_redraw'}, true);
  addFormValidation('loanFeatures');

  /// Looking ahead section
  addSection('looking_ahead', 'Looking ahead');

  // Future plans
  addForm('looking_ahead', 'Future plans', 'road', 'futurePlans', "Check you're all set for the future", "Your retirement plans");
  addQA('futurePlans', "What age are you planning to retire?", 'answer_future_retire', 'number', "years old", true);
  addQA('futurePlans', "Will you be retiring during the loan term?", 'answer_future_duringLoan', 'toggle', undefined, true);
  addToggle('answer_future_duringLoan', ["Yes", "No"], "No");
  addQA('futurePlans', "How would you repay the loan?", 'answer_future_repaymentMethod', 'checklist', undefined, true);
  addChecklist('answer_future_repaymentMethod', {
    '':['Repayment of loan prior to retirement', 'Downsizing home', 'Sale of assets', 'Superannuation', 'Kiwisaver',
      'Savings','Income from other investments', "Co-applicant's income", "Other (please specify)"]
  }); // add textarea for other
  // there is more to this but leaving for now
  addFormValidation('futurePlans');

  /// Services section
  addSection('services', 'Services');
  addForm('services', 'Services', 'umbrella', 'servicesForm', "Let's talk about your team", "Have you considered the following?");
  addQA('servicesForm', "Life & Health", 'answer_services_lifeHealth', 'toggle', "Do you need protection for you and your loved ones to give financial security if an accident or illness was to occur?", true);
  addToggle('answer_services_lifeHealth', ["Yes, I'd like to chat", "Not right now"], "Not right now");
  addQA('servicesForm', "General Insurance", 'answer_services_genIns', 'toggle', "Do you need to protect the stuff you own from accidental damage, loss or theft?", true);
  addToggle('answer_services_genIns', ["Yes, I'd like to chat", "Not right now"], "Not right now");
  addQA('servicesForm', "UK Pension Transfers", 'answer_services_ukPension', 'toggle', "Do you have a UK Pension that needs to be transferred home?", true);
  addToggle('answer_services_ukPension', ["Yes, I'd like to chat", "Not right now"], "Not right now");
  addQA('servicesForm', "Asset Finance", 'answer_services_assetFin', 'toggle', "Do you need funds for new or used assets, including: vehicles, plant or equipment?", true);
  addToggle('answer_services_assetFin', ["Yes, I'd like to chat", "Not right now"], "Not right now");
  addQA('servicesForm', "Currency Exchange", 'answer_services_currEx', 'toggle', "Are you wanting to buy or sell overseas dollars?", true);
  addToggle('answer_services_currEx', ["Yes, I'd like to chat", "Not right now"], "Not right now");
  addQA('servicesForm', "KiwiSaver", 'answer_services_kiwisaver', 'toggle', "Do you need advice around which provider and fund is best for you?", true);
  addToggle('answer_services_kiwisaver', ["Yes, I'd like to chat", "Not right now"], "Not right now");
  addFormValidation('servicesForm');

  /// Declaration section
  addSection('declaration', 'Declaration');
  addForm('declaration', 'Declaration', 'documents', 'declarationForm', "Confirm this information is correct","");
  addQA('declarationForm', "I/we confirm that the information above is provided is correct to the best of my/our knowledge", 'answer_declaration_checked', 'checkbox', '', true);
  addFormValidation('declarationForm');
}