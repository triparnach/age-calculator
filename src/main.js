import datepicker from "js-datepicker";
import { DateTime } from "luxon";
import "js-datepicker/dist/datepicker.min.css";

const form = document.querySelector("#age-form");
const birthdateInput = document.querySelector("#birthdate");
const formMessage = document.querySelector("#form-message");
const result = document.querySelector("#result");
const resultCaption = document.querySelector("#result-caption");

const yearsOutput = document.querySelector("#years");
const monthsOutput = document.querySelector("#months");
const daysOutput = document.querySelector("#days");

let selectedBirthDate = null;

// Let the calendar fill this field, rather than accepting typed date text.
birthdateInput.readOnly = true;

datepicker(birthdateInput, {
  maxDate: new Date(),
  respectDisabledReadOnly: false,
  onSelect: (_picker, date) => {
    selectedBirthDate = date ?? null;
    formMessage.textContent = "";
    result.hidden = true;
  },
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";

  if (!selectedBirthDate) {
    result.hidden = true;
    formMessage.textContent = "Please choose your birth date from the calendar.";
    return;
  }

  const birthDate = DateTime.fromJSDate(selectedBirthDate).startOf("day");
  const today = DateTime.now().startOf("day");

  if (!birthDate.isValid) {
    result.hidden = true;
    formMessage.textContent = "That date is invalid. Please choose another date.";
    return;
  }

  if (birthDate.toMillis() > today.toMillis()) {
    result.hidden = true;
    formMessage.textContent = "Your birth date can’t be in the future.";
    return;
  }

  const age = today.diff(birthDate, ["years", "months", "days"]).toObject();

  yearsOutput.textContent = String(Math.trunc(age.years ?? 0));
  monthsOutput.textContent = String(Math.trunc(age.months ?? 0));
  daysOutput.textContent = String(Math.trunc(age.days ?? 0));

  resultCaption.textContent =
    `Born ${birthDate.toLocaleString(DateTime.DATE_FULL)}.`;

  result.hidden = false;
});
