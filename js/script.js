// Simple navigation toggle for mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if(menuToggle && navLinks) {
  menuToggle.addEventListener('click', function() {
    navLinks.classList.toggle('active');
  });
}
// ROI CALCULATOR
function calcROI() {
  const emp = parseInt(document.getElementById('employees').value) || 0;
  const rate = parseFloat(document.getElementById('rate').value) || 0;
  const hours = parseFloat(document.getElementById('hours').value) || 0;
  const monthly = emp * rate * hours * 4;
  const annual = monthly * 12;
  document.getElementById('monthlyWaste').textContent = '$' + monthly.toLocaleString();
  document.getElementById('yearlyWaste').textContent = '$' + annual.toLocaleString();
  document.getElementById('potentialSavings').textContent = '$' + annual.toLocaleString();
}
document.getElementById('roiCalcBtn').addEventListener('click', calcROI);
// Initial value
calcROI();