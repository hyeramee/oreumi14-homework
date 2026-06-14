const scores = [85, 92, 58, 74, 66, 100, 43];
const names = ["민수", "지은", "도윤", "서연", "하준", "유나", "지호"];

// 문제 1. 등급구하기
function getGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

console.log(getGrade(92)); // A
console.log(getGrade(74)); // C
console.log(getGrade(43)); // F

//문제 2. 합격 여부 구하기
function isPassed(score) {
  return score >= 60;
}

console.log(isPassed(85)); // true
console.log(isPassed(43)); // false

//문제 3. 평균 점수 구하기
function getAverage(scores) {
  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    total += scores[i];
  }
  return total / scores.length;
}

console.log(getAverage(scores)); // 73.42857142857143

//문제 4. 합격 점수만 모으기
function getPassedScores(scores) {
  return scores.filter((score) => score >= 60);
}

console.log(getPassedScores(scores)); // [85, 92, 74, 66, 100]

// 문제 5. 점수 설명 문장 만들기
function getScoreMessages(scores) {
  return scores.map(
    (score) => score + "점은 " + getGrade(score) + "등급입니다.",
  );
}

console.log(getScoreMessages(scores));

// 문제 6. 전체 리포트 출력하기
function printScoreReport(scores) {
  scores.forEach((score) => {
    const grade = getGrade(score);
    const result = isPassed(score) ? "합격" : "불합격";
    console.log(score + "점: " + grade + "등급, " + result);
  });
}

printScoreReport(scores);

// 문제 7. 최종 요약 출력하기
function printSummary(scores) {
  console.log("평균 점수: " + getAverage(scores) + "점");
  console.log("합격 점수: " + getPassedScores(scores).join(","));
  console.log("점수 설명:");
  getScoreMessages(scores).forEach((message) => console.log(message));
}

printSummary(scores);

// 도전 문제
function printNamedScoreReport(names, scores) {
  names.forEach((name, i) => {
    const grade = getGrade(scores[i]);
    const result = isPassed(scores[i]) ? "합격" : "불합격";
    console.log(name + ": " + scores[i] + "점, " + grade + "등급, " + result);
  });
}

printNamedScoreReport(names, scores);
