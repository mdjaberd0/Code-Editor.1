// js/script.js

// This will hold the current lesson number the user is on
let currentLessonIndex = 0;

// This will run when the page fully loads
document.addEventListener('DOMContentLoaded', function() {
  console.log("CodeLearner App Loaded!");
  
  // Load the first lesson when the app starts
  loadLesson(currentLessonIndex);
  
  // Add event listeners to the buttons
  document.getElementById('run-button').addEventListener('click', handleRunCode);
  document.getElementById('next-lesson').addEventListener('click', goToNextLesson);
  document.getElementById('prev-lesson').addEventListener('click', goToPreviousLesson);
});

// Function to load a lesson based on its index in the courseData array
function loadLesson(lessonIndex) {
  // Check if the index is valid
  if (lessonIndex < 0 || lessonIndex >= courseData.length) {
    alert("No more lessons!");
    return;
  }
  
  // Get the lesson object from our courseData array (from lessons.js)
  const lesson = courseData[lessonIndex];
  currentLessonIndex = lessonIndex; // Update the current index
  
  // 1. Update the Lesson Content Section
  const contentElement = document.getElementById('lesson-content');
  contentElement.innerHTML = `
        <h2>${lesson.title}</h2>
        <div>${lesson.content}</div>
        <h3>Exercise:</h3>
        <p><strong>${lesson.exercise}</strong></p>
    `;
  
  // 2. Update the Code Editor with the default code for this lesson
  const editorElement = document.getElementById('code-editor');
  editorElement.value = lesson.defaultCode;
  
  // 3. Clear the Output Section
  const outputElement = document.getElementById('output');
  outputElement.textContent = "Results will appear here...";
  
  // 4. Update the Progress Bar (optional visual feedback)
  updateProgressBar();
  
  // 5. Manage Navigation Button States
  // Disable "Previous" button on the first lesson
  document.getElementById('prev-lesson').disabled = (lessonIndex === 0);
  // Disable "Next" button on the last lesson (for now)
  document.getElementById('next-lesson').disabled = (lessonIndex === courseData.length - 1);
}

// Function to handle the "Run Code" button click
async function handleRunCode() {
  const lesson = courseData[currentLessonIndex];
  const code = document.getElementById('code-editor').value;
  const outputElement = document.getElementById('output');
  
  // Show a "loading" message
  outputElement.textContent = "Running code...";
  
  // Use the function from jdoodle-api.js to run the code
  // We pass the code and the language for this specific lesson
  const result = await runCode(code, lesson.language);
  
  // Display the result in the output area
  outputElement.textContent = result;
}

// Function to navigate to the next lesson
function goToNextLesson() {
  // Load the lesson at the next index
  loadLesson(currentLessonIndex + 1);
}

// Function to navigate to the previous lesson
function goToPreviousLesson() {
  // Load the lesson at the previous index
  loadLesson(currentLessonIndex - 1);
}

// (Optional) Function to update a progress bar
function updateProgressBar() {
  const progressBarElement = document.getElementById('progress-bar');
  if (progressBarElement) {
    const progress = ((currentLessonIndex + 1) / courseData.length) * 100;
    progressBarElement.style.width = progress + '%';
    progressBarElement.textContent = `Lesson ${currentLessonIndex + 1} of ${courseData.length}`;
  }
}