const form = document.querySelector("#patient-form");
const riskSummary = document.querySelector("#risk-summary");
const riskTitle = document.querySelector("#risk-title");
const riskScore = document.querySelector("#risk-score");
const treeScore = document.querySelector("#tree-score");
const forestScore = document.querySelector("#forest-score");
const treeBar = document.querySelector("#tree-bar");
const forestBar = document.querySelector("#forest-bar");
const confidenceScore = document.querySelector("#confidence-score");
const confidenceBar = document.querySelector("#confidence-bar");

function calculateDemoRisk(formData) {
  let points = 0;

  points += Number(formData.age) >= 55 ? 12 : Number(formData.age) >= 45 ? 8 : 3;
  points += Number(formData.sex) === 1 ? 7 : 3;
  points += [12, 18, 8, 0][Number(formData.cp)];
  points += Number(formData.trestbps) >= 140 ? 12 : Number(formData.trestbps) >= 130 ? 7 : 3;
  points += Number(formData.chol) >= 240 ? 12 : Number(formData.chol) >= 200 ? 7 : 3;
  points += Number(formData.fbs) === 1 ? 7 : 2;
  points += [2, 7, 10][Number(formData.restecg)];
  points += Number(formData.thalach) < 120 ? 12 : Number(formData.thalach) < 150 ? 7 : 2;
  points += Number(formData.exang) === 1 ? 12 : 3;
  points += Number(formData.oldpeak) >= 2 ? 12 : Number(formData.oldpeak) >= 1 ? 7 : 2;
  points += [2, 8, 12][Number(formData.slope)];
  points += Number(formData.ca) * 6;
  points += [0, 3, 8, 13][Number(formData.thal)];

  return Math.min(92, Math.max(8, points));
}

form.addEventListener("submit", (event) => {
  event.prevent = true;
  event.preventDefault();

  const formData = Object.fromEntries(new FormData(form).entries());
  const forestRisk = calculateDemoRisk(formData);
  const treeRisk = Math.min(92, Math.max(8, forestRisk + (forestRisk >= 50 ? 6 : -5)));
  const lowRisk = forestRisk < 50;

  riskSummary.classList.toggle("low", lowRisk);
  riskTitle.textContent = lowRisk ? "Risque faible" : "Risque élevé";
  riskScore.textContent = `${forestRisk}%`;
  treeScore.textContent = `${treeRisk}%`;
  forestScore.textContent = `${forestRisk}%`;
  treeBar.style.width = `${treeRisk}%`;
  forestBar.style.width = `${forestRisk}%`;
  confidenceScore.textContent = `${forestRisk >= 50 ? 84 : 79}%`;
  confidenceBar.style.width = `${forestRisk >= 50 ? 84 : 79}%`;

  document.querySelector(".result-card").scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
});
