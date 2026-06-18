import NewTask from "./NewTask"

const Tasks = () => {
    return (
        <div>
            <h2>Minhas Tarefas</h2>
            <NewTask description="Comprar leite proteína" />
            <NewTask/>
        </div>
    );
};

export default Tasks;