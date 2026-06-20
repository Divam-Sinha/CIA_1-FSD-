const muscle_input = document.getElementById("muscle");
const exercise_input = document.getElementById("exercise");
const set_input = document.getElementById("sets");
const rep_input = document.getElementById("reps");
const addbtn = document.getElementById("addbtn");
const workout_list = document.getElementById("workoutlist");

let workouts = JSON.parse(localStorage.getItem("workouts")) || [];

displayworkouts();

addbtn.addEventListener("click", () => {
    const muscle = muscle_input.value;
    const exercise = exercise_input.value;
    const set = set_input.value;
    const rep = rep_input.value;

    if (!muscle || !exercise || !set || !rep) {
        alert("Values not entered properly");
        return;
    }

    const workout = {
        muscle,
        exercise,
        set,
        rep
    };

    workouts.push(workout);

    localStorage.setItem("workouts", JSON.stringify(workouts));

    displayworkouts();

    muscle_input.value = "";
    exercise_input.value = "";
    set_input.value = "";
    rep_input.value = "";
});

function displayworkouts() {
    workout_list.innerHTML = "";

    workouts.forEach((workout, index) => {
        workout_list.innerHTML += `
        <div class="bg-gray-800 text-white p-4 rounded-lg mt-4">
            <h2>Muscle: ${workout.muscle}</h2>
            <p>Exercise: ${workout.exercise}</p>
            <p>Sets: ${workout.set}</p>
            <p>Reps: ${workout.rep}</p>

            <button
                onclick="deleteWorkout(${index})"
                class="bg-red-500 px-4 py-2 rounded mt-3">
                Delete
            </button>
        </div>`;
    });
}

function deleteWorkout(index) {
    workouts.splice(index, 1);

    localStorage.setItem("workouts", JSON.stringify(workouts));

    displayworkouts();
}