import React, {use, useState} from 'react';

function Home() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);

    // Fonction pour ajouter une tâche
    const addTask = () => {
        // Création d'un nouvel objet tâche avec un ID unique (timestamp)
        const newTask = {
            id: Date.now(),
            text: task
        };

        // On met à jour le tableau en ajoutant la nouvelle tâche
        // On utilise le "spread operator" (...) pour garder les anciennes tâches
        setTasks([...tasks, newTask]);

        // On vide le champ de saisie
        setTask("");
    }

    //Fonction pour supprimer une tâche
    const deleteTask = (id) => {
        // On filtre le tableau : on ne garde que les tâches dont l'ID est différent
        const updatedTasks = tasks.filter((task) => task.id !== task.id);
        setTasks(updatedTasks);
    }
    return (
        <div style={{padding: "20px"}}>
            <h1>Application de Gestion de Tâches</h1>

            {/*Zone de saisie*/}
            <div>
                <input
                    type="text"
                    placeholder="Ajouter une tâche"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                />
                <button onClick={addTask}>Ajouter</button>
            </div>

            {/*Affichage de la liste*/}
            <ul style={{marginTop: "20px"}}>
                {tasks.map((task) => (
                    <li key={task.id} style={{ marginBottom: "10px"}}>
                         {task.text}
                        <button onClick={() => deleteTask(task.id)}
                                style={{marginLeft: "10px", color: "red"}}>
                            Supprimer
                        </button>
                    </li>
                ))}
            </ul>
            {/*Message si la liste est vide*/}
            {tasks.length === 0 && <p>Aucune tâche pour le moment</p>}
        </div>
    );


}

export default Home;