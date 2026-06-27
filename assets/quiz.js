/* Quiz Widget Interactive Script */
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.quiz-widget').forEach(function(quiz) {
      var correctAnswer = quiz.getAttribute('data-correct');
      var explanation = quiz.getAttribute('data-explanation');
      var options = quiz.querySelectorAll('.quiz-option');
      var feedback = quiz.querySelector('.quiz-feedback');

      options.forEach(function(opt) {
        opt.addEventListener('click', function() {
          if (quiz.classList.contains('answered')) return;
          quiz.classList.add('answered');

          var selected = this.getAttribute('data-value');
          var isCorrect = selected === correctAnswer;

          this.classList.add(isCorrect ? 'correct' : 'incorrect');

          if (!isCorrect) {
            options.forEach(function(o) {
              if (o.getAttribute('data-value') === correctAnswer) {
                o.classList.add('correct');
              }
            });
          }

          var icon = isCorrect ? '✅' : '❌';
          var status = isCorrect ? '回答正确！' : '回答错误，正确答案是 ' + correctAnswer + '。';
          
          feedback.classList.add('show', isCorrect ? 'correct' : 'incorrect');
          feedback.innerHTML = '<div style="font-weight:600;font-size:1rem;margin-bottom:0.5rem;">' + icon + ' ' + status + '</div><div class="explanation">' + explanation + '</div>';
        });
      });
    });
  });
})();
