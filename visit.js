const stages = ["Intake", "Visual field", "Exam handoff"];
let stage = 0, side = 0, intakeDone = false, fieldDone = false;
const display = document.querySelector("#display");
function action(label, fn, secondary = false) {
  const button = document.createElement("button");
  button.className = secondary ? "second" : "act";
  button.textContent = label;
  button.onclick = fn;
  return button;
}
function render() {
  document.querySelectorAll("[data-stage]").forEach(b => b.setAttribute("aria-pressed", Number(b.dataset.stage) === stage));
  document.querySelectorAll("[data-side]").forEach(b => b.setAttribute("aria-pressed", Number(b.dataset.side) === side));
  const sheet = document.createElement("div");
  sheet.className = "sheet";
  const stamp = document.createElement("span"), title = document.createElement("h3"), body = document.createElement("p"), buttons = document.createElement("div");
  stamp.className = "stamp";
  stamp.textContent = (side === 0 ? "Patient phone" : "Practice workspace") + "  /  " + stages[stage];
  buttons.className = "actions";
  function switchView() { side = 1 - side; render(); }
  const otherView = () => action(side === 0 ? "See practice view" : "See patient view", switchView, true);
  if (stage === 0 && side === 0) {
    title.textContent = intakeDone ? "Your update is ready for review." : "Any changes to your eye drops?";
    body.textContent = intakeDone ? "You reported that one eye drop has changed. Your care team can clarify the details during your visit." : "Your list includes two eye drops. In this example, you’ve had a change since your last visit.";
    if (!intakeDone) buttons.append(action("Report a change", () => { intakeDone = true; render(); }));
  } else if (stage === 0) {
    title.textContent = intakeDone ? "Eye drop change reported" : "Medication update pending";
    body.textContent = intakeDone ? "The patient reported a change to their eye drops. Confirm the medication and current use during workup." : "The patient has started intake. Their medication update will appear here when submitted.";
  } else if (stage === 1 && side === 0) {
    title.textContent = fieldDone ? "Visual field complete" : "Your visual field test is next.";
    body.textContent = fieldDone ? "Your team can see that testing is complete." : "The team helps you fit the headset. The visual field test runs on the headset while you are seated.";
    if (!fieldDone) buttons.append(action("Simulate test completion", () => { fieldDone = true; render(); }));
  } else if (stage === 1) {
    title.textContent = fieldDone ? "Visual field ready for review" : "Visual field scheduled";
    body.textContent = fieldDone ? "Testing is complete. The clinician can review the field before seeing the patient." : "The field is still pending. Confirm headset fit and assist the patient as needed.";
  } else {
    title.textContent = side === 0 ? "Your visit so far" : "Before rooming the patient";
    body.textContent = (intakeDone ? "Medication change reported." : "Medication update pending.") + " " + (fieldDone ? "Visual field complete." : "Visual field pending.") + (side === 0 ? " Your team will call you for the exam." : " Review open items and coordinate the next room.");
  }
  buttons.append(otherView());
  if (stage === 2) buttons.append(action("Restart visit", () => { stage = side = 0; intakeDone = fieldDone = false; render(); }, true));
  sheet.append(stamp, title, body, buttons); display.replaceChildren(sheet);
}
document.querySelectorAll("[data-side]").forEach(b => b.onclick = () => { side = Number(b.dataset.side); render(); });
document.querySelectorAll("[data-stage]").forEach(b => b.onclick = () => { stage = Number(b.dataset.stage); render(); });
document.querySelectorAll("[data-count]").forEach(b => b.onclick = () => {
  const visits = Number(b.dataset.count) * 200;
  document.querySelector("#money").textContent = "$" + (visits * 250).toLocaleString("en-US");
  document.querySelector("#math").textContent = visits.toLocaleString("en-US") + " additional visits × $250 collected per visit";
  document.querySelectorAll("[data-count]").forEach(other => other.setAttribute("aria-pressed", other === b));
});
render();
