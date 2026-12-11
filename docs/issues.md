## Platform Improvement

## Exams
I would like to add a placement test for students, where they can access the website, complete the test, and the results are sent to me from each student.

The result should specify the student's proficiency level:
* A1 or A2
* B1 or B2
* C1 or C2 (with C1 representing the advanced level)

The test must be progressive in difficulty, covering:

1. Beginner/Weak-level students
2. Intermediate-level students
3. Advanced-level students
4. Highly advanced (proficient) students
This will allow for an accurate assessment of each student's level.

Regarding the structure of the test:
* All questions must be in a multiple-choice (MCQ) format; even if the test includes reading passages, the accompanying questions must also be multiple-choice.
* The test should assess:
(a) Grammar and vocabulary
(b) Critical thinking
(c) Inferencing and reference skills (e.g., identifying what a specific underlined pronoun or word refers to, or drawing conclusions based on the text).

## AI Chat
- The stop AI button doesn't work; if I click it, the AI doesn't stop, it keeps generating the response and consuming credits.
- The interactive quiz is now messy: I myself don't even understand the problem with it so far. In the one test I ran after the latest changes, instead of generating a quiz in one card with next and previous buttons to go through the questions, it generated 3 cards, 2 of which where 1-question each, the 3rd was a quiz on its own and a score to it. But then in another test, it generated the quiz correctly, five questions in one card. If the problem is from the model itself not the tooling, try to make the tooling way simpler for the model.

## Application
Make the website an installable app.

Online First rules (for users that install the app):
- When the user is only, they always and always pull the code from the host, not the offline cached code. We aren't going to use a service worker version, because I always forget to increament it when updating.
- When the user is offline, the cached code gets displayed with a very tiny offline banner at the bottom of the screen, that has a cancel button.
- When the user is online they always update the cached code.
- Users that didn't instal the app never cache anything at all.

## SEO & GEO
Improve the SEO and GEO of the website:
- Sign it in Google Search Console and bing search, too.